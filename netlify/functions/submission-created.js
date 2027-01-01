// Netlify Function: Auto-reply on form submission
// Triggered automatically when a Netlify Form receives a submission
// https://docs.netlify.com/functions/trigger-on-events/

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const SLACK_WEBHOOK_URL = process.env.SLACK_WEBHOOK_URL;
const MANABU_EMAIL = "info@tanuki-tabi-travel.com";

const { buildNotificationSubject } = require("../../server/inquiry/inquirySubject.cjs");
const { assessSubmission } = require("../../server/inquiry/inquiryGate.cjs");
const { buildAutoReply, tourInfo } = require("../../server/inquiry/autoReply.cjs");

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
    var customerEmail = buildAutoReply(data, isSpanish);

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
