// Netlify Function: Auto-reply on form submission
// Triggered automatically when a Netlify Form receives a submission
// https://docs.netlify.com/functions/trigger-on-events/

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const SLACK_WEBHOOK_URL = process.env.SLACK_WEBHOOK_URL;
const FROM_EMAIL = "Manabu | Tanuki Tabi Travel <info@tanuki-tabi-travel.com>";
const MANABU_EMAIL = "info@tanuki-tabi-travel.com";

const {
  formatAutoReplyPrice,
  formatAutoReplyPeakNote,
  formatAutoReplyGroupNote,
  isTieredTour,
  formatAutoReplyTierPrice,
  formatAutoReplyTierPeakNote,
  formatAutoReplyTierGroupNote,
} = require("./tourCatalog.cjs");

/** Price, peak and group lines for the auto-reply (tiered food tours or flat-priced tours). */
function priceLines(tourType, groupSize, lang) {
  if (isTieredTour(tourType)) {
    return {
      priceLine: formatAutoReplyTierPrice(tourType, groupSize, lang),
      peakNote: formatAutoReplyTierPeakNote(tourType, groupSize, lang),
      groupNote: formatAutoReplyTierGroupNote(tourType, groupSize, lang),
    };
  }
  const priceLine = formatAutoReplyPrice(tourType, lang);
  return {
    priceLine,
    peakNote: formatAutoReplyPeakNote(tourType, lang),
    groupNote: priceLine ? formatAutoReplyGroupNote(groupSize, lang) : undefined,
  };
}
const { buildNotificationSubject } = require("./inquirySubject.cjs");
const { assessSubmission } = require("./inquiryGate.cjs");

const tourInfo = {
  asakusa: { name: "Asakusa Walking Tour", duration: "3 hours" },
  yanaka: { name: "Ueno & Yanaka Discovery", duration: "4 hours" },
  "shibuya-harajuku": { name: "Shibuya & Harajuku Tour", duration: "3.5 hours" },
  "tsukiji-ginza": { name: "Tsukiji & Ginza Tour", duration: "3 hours" },
  "imperial-palace": { name: "Imperial Palace & Marunouchi", duration: "2.5 hours" },
  "tokyo-food-tour": { name: "Tokyo Food Tour", duration: "3-4 hours" },
  "tokyo-night-tour": { name: "Tokyo Night Tour", duration: "3-4 hours" },
  "kamakura-day-trip": { name: "Kamakura Day Trip", duration: "7-8 hours" },
  "hakone-day-trip": { name: "Hakone Day Trip", duration: "8-10 hours" },
  "nikko-day-trip": { name: "Nikko Day Trip", duration: "9-10 hours" },
  custom: { name: "Custom Private Tour", duration: "Flexible" },
};

function buildCustomerEmail(data) {
  const { name, email, tourType, date, groupSize } = data;
  const tour = tourInfo[tourType];
  const firstName = (name || "").split(" ")[0] || "there";
  const { priceLine, peakNote, groupNote } = priceLines(tourType, groupSize, "en");

  const tourSection = tour
    ? `
        <div style="background: #f8f6f3; border-radius: 8px; padding: 20px; margin: 20px 0;">
          <p style="margin: 0 0 8px; font-weight: 600; color: #2d2a26;">Your Inquiry</p>
          <table style="width: 100%; font-size: 14px; color: #5a554e;">
            <tr><td style="padding: 4px 0;">Tour:</td><td style="padding: 4px 0; font-weight: 500; color: #2d2a26;">${tour.name}</td></tr>
            ${date ? `<tr><td style="padding: 4px 0;">Date:</td><td style="padding: 4px 0;">${date}</td></tr>` : ""}
            ${groupSize ? `<tr><td style="padding: 4px 0;">Group size:</td><td style="padding: 4px 0;">${groupSize}</td></tr>` : ""}
            ${priceLine ? `<tr><td style="padding: 4px 0;">Price:</td><td style="padding: 4px 0; font-weight: 500; color: #2d2a26;">${priceLine}</td></tr>` : ""}
            ${peakNote ? `<tr><td style="padding: 4px 0;"></td><td style="padding: 4px 0; font-size: 13px;">${peakNote}</td></tr>` : ""}
            ${groupNote ? `<tr><td style="padding: 4px 0;"></td><td style="padding: 4px 0; font-size: 13px;">${groupNote}</td></tr>` : ""}
            <tr><td style="padding: 4px 0;">Duration:</td><td style="padding: 4px 0;">${tour.duration}</td></tr>
          </table>
        </div>`
    : "";

  return {
    from: FROM_EMAIL,
    to: email,
    subject: `Got it, ${firstName}! Manabu will reply within 24 hours`,
    html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; padding: 20px; color: #2d2a26;">

  <p style="font-size: 16px; line-height: 1.6;">Hi ${firstName},</p>

  <p style="font-size: 16px; line-height: 1.6;">
    Thank you for reaching out! I received your booking request and will send you
    a <strong>personalized tour plan within 24 hours</strong>.
  </p>

  ${tourSection}

  <p style="font-size: 16px; line-height: 1.6;">
    <strong>What happens next:</strong>
  </p>
  <ol style="font-size: 15px; line-height: 1.8; color: #5a554e;">
    <li>I'll review your request and plan a route based on your interests</li>
    <li>Within 24 hours you'll receive a detailed itinerary and a quote</li>
    <li>Once you're happy with the plan, I'll check availability with our licensed guides within 1 business day</li>
    <li>You pay by PayPal invoice (no PayPal account needed). Your tour is confirmed once payment arrives</li>
  </ol>

  <p style="font-size: 14px; line-height: 1.6; color: #5a554e;">
    Can't wait to show you Tokyo!
  </p>

  <p style="font-size: 15px; line-height: 1.6;">
    Manabu<br>
    <span style="font-size: 13px; color: #8a8480;">
      National Government Licensed Guide Interpreter<br>
      Tanuki Tabi Travel &middot; 500+ tours &middot; 4.86&#9733;
    </span>
  </p>

  <hr style="border: none; border-top: 1px solid #e8e4df; margin: 24px 0;">

  <p style="font-size: 12px; color: #b0aaa3; line-height: 1.5;">
    This is an automated confirmation. Manabu will personally follow up with your custom tour plan.
    If you have urgent questions, reply directly to this email.
  </p>

</body>
</html>`,
  };
}

function buildCustomerEmailEs(data) {
  const { name, email, tourType, date, groupSize } = data;
  const tour = tourInfo[tourType];
  const firstName = (name || "").split(" ")[0] || "Hola";
  const { priceLine, peakNote, groupNote } = priceLines(tourType, groupSize, "es");

  const tourSection = tour
    ? `
        <div style="background: #f8f6f3; border-radius: 8px; padding: 20px; margin: 20px 0;">
          <p style="margin: 0 0 8px; font-weight: 600; color: #2d2a26;">Tu Consulta</p>
          <table style="width: 100%; font-size: 14px; color: #5a554e;">
            <tr><td style="padding: 4px 0;">Tour:</td><td style="padding: 4px 0; font-weight: 500; color: #2d2a26;">${tour.name}</td></tr>
            ${date ? `<tr><td style="padding: 4px 0;">Fecha:</td><td style="padding: 4px 0;">${date}</td></tr>` : ""}
            ${groupSize ? `<tr><td style="padding: 4px 0;">Grupo:</td><td style="padding: 4px 0;">${groupSize}</td></tr>` : ""}
            ${priceLine ? `<tr><td style="padding: 4px 0;">Precio:</td><td style="padding: 4px 0; font-weight: 500; color: #2d2a26;">${priceLine}</td></tr>` : ""}
            ${peakNote ? `<tr><td style="padding: 4px 0;"></td><td style="padding: 4px 0; font-size: 13px;">${peakNote}</td></tr>` : ""}
            ${groupNote ? `<tr><td style="padding: 4px 0;"></td><td style="padding: 4px 0; font-size: 13px;">${groupNote}</td></tr>` : ""}
            <tr><td style="padding: 4px 0;">Duraci&oacute;n:</td><td style="padding: 4px 0;">${tour.duration}</td></tr>
          </table>
        </div>`
    : "";

  return {
    from: FROM_EMAIL,
    to: email,
    subject: `Recibido, ${firstName}! Manabu te respondera en 24 horas`,
    html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; padding: 20px; color: #2d2a26;">

  <p style="font-size: 16px; line-height: 1.6;">Hola ${firstName},</p>

  <p style="font-size: 16px; line-height: 1.6;">
    Gracias por escribirme. He recibido tu solicitud y te enviar&eacute; un
    <strong>plan de tour personalizado en menos de 24 horas</strong>.
  </p>

  ${tourSection}

  <p style="font-size: 16px; line-height: 1.6;">
    <strong>Pr&oacute;ximos pasos:</strong>
  </p>
  <ol style="font-size: 15px; line-height: 1.8; color: #5a554e;">
    <li>Revisar&eacute; tu solicitud y planificar&eacute; una ruta seg&uacute;n tus intereses</li>
    <li>En menos de 24 horas recibir&aacute;s un itinerario detallado y un presupuesto</li>
    <li>Cuando el plan te convenza, consultar&eacute; la disponibilidad de nuestros gu&iacute;as certificados en 1 d&iacute;a h&aacute;bil</li>
    <li>Pagas con una factura de PayPal (no necesitas cuenta de PayPal). El tour queda confirmado al recibir el pago</li>
  </ol>

  <p style="font-size: 14px; line-height: 1.6; color: #5a554e;">
    Estoy deseando ense&ntilde;arte Tokio!
  </p>

  <p style="font-size: 15px; line-height: 1.6;">
    Manabu<br>
    <span style="font-size: 13px; color: #8a8480;">
      Gu&iacute;a Int&eacute;rprete con Licencia Nacional del Gobierno de Jap&oacute;n<br>
      Tanuki Tabi Travel &middot; 500+ tours &middot; 4.86&#9733;
    </span>
  </p>

  <hr style="border: none; border-top: 1px solid #e8e4df; margin: 24px 0;">

  <p style="font-size: 12px; color: #b0aaa3; line-height: 1.5;">
    Esta es una confirmaci&oacute;n autom&aacute;tica. Manabu te escribir&aacute; personalmente con tu plan de tour.
    Si tienes alguna pregunta urgente, responde directamente a este correo.
  </p>

</body>
</html>`,
  };
}

// The admin copy carries the same body as the customer confirmation, but it is
// addressed to Manabu and takes the per-submission subject rather than the
// customer-facing one, so it threads with that submission's Netlify
// notification instead of with every other inquiry from the same first name.
function buildAdminCopy(customerEmail, guestEmail, subject) {
  return {
    ...customerEmail,
    to: MANABU_EMAIL,
    subject: subject,
    reply_to: guestEmail,
  };
}

async function sendEmail(payload) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + RESEND_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error("Resend API error: " + res.status + " " + error);
  }

  return res.json();
}

function buildSlackMessage(data, isSpanish) {
  const { name, email, tourType, date, groupSize, message, country, city, language, adults, children } =
    data;
  const tour = tourInfo[tourType];
  const lang = isSpanish ? "ES" : "EN";
  const preferredLang = language === "es" ? "ES" : language === "en" ? "EN" : lang;
  const tourLabel = tour ? tour.name : tourType || "Not specified";
  const groupLabel =
    groupSize ||
    [adults ? `${adults} adults` : "", children ? `${children} children` : ""]
      .filter(Boolean)
      .join(", ") ||
    "-";

  const headerText = `:jp: New Booking Inquiry (${lang}) — ${name || "Unknown"}`;

  return {
    text: headerText,
    blocks: [
      {
        type: "header",
        text: { type: "plain_text", text: headerText, emoji: true },
      },
      {
        type: "section",
        fields: [
          { type: "mrkdwn", text: `*Name:*\n${name || "-"}` },
          { type: "mrkdwn", text: `*Email:*\n<mailto:${email}|${email}>` },
          { type: "mrkdwn", text: `*Tour:*\n${tourLabel}` },
          { type: "mrkdwn", text: `*Date / period:*\n${date || "-"}` },
          { type: "mrkdwn", text: `*Group:*\n${groupLabel}` },
          { type: "mrkdwn", text: `*Form language:*\n${lang}` },
          { type: "mrkdwn", text: `*Preferred language:*\n${preferredLang}` },
          { type: "mrkdwn", text: `*Country:*\n${country || "-"}` },
          { type: "mrkdwn", text: `*City:*\n${city || "-"}` },
        ],
      },
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: `*Message:*\n>${(message || "-").replace(/\n/g, "\n>")}`,
        },
      },
    ],
  };
}

/**
 * Optional staging lead write. Skips unless both env vars are set.
 * Does not talk to production Supabase. This repo has no Supabase client.
 * Table name is a placeholder until a staging schema exists.
 */
async function maybeWriteStagingLead(data, isSpanish) {
  const url = process.env.SUPABASE_STAGING_URL;
  const key = process.env.SUPABASE_STAGING_ANON_KEY || process.env.SUPABASE_STAGING_KEY;
  if (!url || !key || String(url).startsWith("TODO_") || String(key).startsWith("TODO_")) {
    console.log("Supabase staging env not set — skipping lead write");
    return { skipped: true };
  }

  const endpoint = String(url).replace(/\/$/, "") + "/rest/v1/inquiries";
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: "Bearer " + key,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      name: data.name || null,
      email: data.email || null,
      country: data.country || null,
      date: data.date || null,
      group_size: data.groupSize || null,
      adults: data.adults || null,
      children: data.children || null,
      city: data.city || null,
      language: data.language || (isSpanish ? "es" : "en"),
      tour_type: data.tourType || null,
      message: data.message || null,
      form_name: isSpanish ? "contact-es" : "contact",
    }),
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error("Supabase staging write failed: " + res.status + " " + error);
  }
  return { ok: true };
}

async function postToSlack(data, isSpanish) {
  if (!SLACK_WEBHOOK_URL) {
    console.log("SLACK_WEBHOOK_URL not set — skipping Slack notification");
    return { skipped: true };
  }

  const res = await fetch(SLACK_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(buildSlackMessage(data, isSpanish)),
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error("Slack webhook error: " + res.status + " " + error);
  }

  return { ok: true };
}

// Netlify event-triggered function — must use exports.handler
exports.handler = async function (event, context) {
  var body = JSON.parse(event.body);
  var payload = body.payload;

  // Only process contact forms (EN and ES)
  var formName = payload.form_name;
  var isSpanish = formName === "contact-es";

  if (formName !== "contact" && !isSpanish) {
    return { statusCode: 200, body: "Skipped: not a contact form" };
  }

  var data = payload.data || {};
  var submissionId = payload.id;

  // Drop what the real form could not have sent (see inquiryGate.cjs) before
  // it reaches Slack or Resend. The submission itself stays in Netlify Forms.
  // 200 on purpose: a non-2xx would only make Netlify retry the event.
  var verdict = assessSubmission(data);
  if (!verdict.ok) {
    console.log(
      JSON.stringify({
        event: "submission_rejected",
        timestamp: new Date().toISOString(),
        submissionId: submissionId || null,
        formName: formName,
        reason: verdict.reason,
      })
    );
    return { statusCode: 200, body: "Skipped: " + verdict.reason };
  }

  if (!RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not set in environment variables");
    return { statusCode: 500, body: "Missing API key" };
  }

  var notificationSubject = buildNotificationSubject(submissionId, formName);

  // Operational log. Carries what is needed to trace one inquiry through the
  // pipeline, and deliberately not the message body.
  console.log(
    JSON.stringify({
      event: "submission_received",
      timestamp: new Date().toISOString(),
      submissionId: submissionId || null,
      formName: formName,
      customerEmail: data.email || null,
      language: isSpanish ? "es" : "en",
      notificationSubject: notificationSubject,
      confirmationAttempted: true,
    })
  );

  try {
    var customerEmail = isSpanish
      ? buildCustomerEmailEs(data)
      : buildCustomerEmail(data);

    var results = await Promise.all([
      sendEmail(customerEmail),
      sendEmail(buildAdminCopy(customerEmail, data.email, notificationSubject)),
      postToSlack(data, isSpanish).catch(function (err) {
        console.error("Slack notification failed (non-fatal):", err.message);
        return { error: err.message };
      }),
      maybeWriteStagingLead(data, isSpanish).catch(function (err) {
        console.error("Staging lead write failed (non-fatal):", err.message);
        return { error: err.message };
      }),
    ]);

    console.log(
      JSON.stringify({
        event: "submission_processed",
        timestamp: new Date().toISOString(),
        submissionId: submissionId || null,
        formName: formName,
        customerEmail: data.email || null,
        language: isSpanish ? "es" : "en",
        confirmationResult: "sent",
        adminCopyResult: "sent",
        slackResult: results[2] && results[2].error ? "failed" : "ok",
        stagingLeadResult: results[3] && results[3].error ? "failed" : "ok",
      })
    );

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true }),
    };
  } catch (error) {
    console.error(
      JSON.stringify({
        event: "submission_failed",
        timestamp: new Date().toISOString(),
        submissionId: submissionId || null,
        formName: formName,
        customerEmail: data.email || null,
        confirmationResult: "failed",
        error: error.message,
      })
    );
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message }),
    };
  }
};
