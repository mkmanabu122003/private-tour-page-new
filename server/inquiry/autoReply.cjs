/**
 * The automatic confirmation a customer receives after sending the inquiry
 * form (EN and ES). Used by the Cloudflare Worker (worker/) and, until it is
 * removed, by the old Netlify function.
 */
const FROM_EMAIL = "Manabu | Tanuki Tabi Travel <info@tanuki-tabi-travel.com>";

/** Everything the visitor typed is escaped before it reaches the HTML body. */
function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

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
            ${date ? `<tr><td style="padding: 4px 0;">Date:</td><td style="padding: 4px 0;">${escapeHtml(date)}</td></tr>` : ""}
            ${groupSize ? `<tr><td style="padding: 4px 0;">Group size:</td><td style="padding: 4px 0;">${escapeHtml(groupSize)}</td></tr>` : ""}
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

  <p style="font-size: 16px; line-height: 1.6;">Hi ${escapeHtml(firstName)},</p>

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
            ${date ? `<tr><td style="padding: 4px 0;">Fecha:</td><td style="padding: 4px 0;">${escapeHtml(date)}</td></tr>` : ""}
            ${groupSize ? `<tr><td style="padding: 4px 0;">Grupo:</td><td style="padding: 4px 0;">${escapeHtml(groupSize)}</td></tr>` : ""}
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

  <p style="font-size: 16px; line-height: 1.6;">Hola ${escapeHtml(firstName)},</p>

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

/** @param {boolean} isSpanish which form was used (contact-es vs contact) */
function buildAutoReply(data, isSpanish) {
  return isSpanish ? buildCustomerEmailEs(data) : buildCustomerEmail(data);
}

module.exports = { buildAutoReply, tourInfo };
