/**
 * Auto-reply price table. Reads the same JSON the site listing pages use.
 * Do not hardcode yen amounts here. Keep the require() path static so Netlify
 * can bundle the JSON with this function.
 */
const tourPrices = require("../../src/data/tourPrices.json");
const peakSeason = require("../../src/data/peakSeason.json");

function getTourPriceRow(slug) {
  return tourPrices[slug] || null;
}

function getTourPriceDisplay(slug, lang) {
  const row = getTourPriceRow(slug);
  if (!row) return undefined;
  return lang === "es" ? row.displayEs : row.displayEn;
}

/** Line shown in the Resend auto-reply. Quote-only tours omit "for your group". */
function formatAutoReplyPrice(slug, lang) {
  const row = getTourPriceRow(slug);
  if (!row) return undefined;
  const display = lang === "es" ? row.displayEs : row.displayEn;
  if (row.amount == null) return display;
  return lang === "es" ? display + " para tu grupo" : display + " for your group";
}

function peakAmount(amount) {
  const raised = (amount * (100 + peakSeason.surchargePercent)) / 100;
  return Math.ceil(raised / peakSeason.roundUpTo) * peakSeason.roundUpTo;
}

/** Peak-season note for the auto-reply. Quote-only tours get none. */
function formatAutoReplyPeakNote(slug, lang) {
  const row = getTourPriceRow(slug);
  if (!row) return undefined;
  const amount = lang === "es" ? row.amountEs : row.amount;
  if (amount == null) return undefined;
  const summary = lang === "es" ? peakSeason.summaryEs : peakSeason.summaryEn;
  return summary + " (¥" + peakAmount(amount).toLocaleString("en-US") + ")";
}

module.exports = {
  tourPrices,
  peakSeason,
  getTourPriceDisplay,
  formatAutoReplyPrice,
  formatAutoReplyPeakNote,
};
