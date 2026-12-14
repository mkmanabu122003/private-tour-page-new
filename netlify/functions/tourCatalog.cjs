/**
 * Auto-reply price table. Reads the same JSON the site listing pages use.
 * Do not hardcode yen amounts here. Keep the require() path static so Netlify
 * can bundle the JSON with this function.
 */
const tourPrices = require("../../src/data/tourPrices.json");
const peakSeason = require("../../src/data/peakSeason.json");
const bookingRules = require("../../src/data/bookingRules.json");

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

/** Total travelers in a form value like "2 adults, 1 children" (sum of numbers). */
function totalGuests(groupSize) {
  const nums = String(groupSize || "").match(/\d+/g);
  if (!nums) return 0;
  return nums.reduce((sum, n) => sum + Number(n), 0);
}

function yen(amount) {
  return "¥" + amount.toLocaleString("en-US");
}

/** Large-group note for the auto-reply; undefined for groups of up to 6. */
function formatAutoReplyGroupNote(groupSize, lang) {
  const total = totalGuests(groupSize);
  const g = bookingRules.largeGroup;
  if (total < g.minSize) return undefined;
  if (total > g.maxSize) {
    return lang === "es"
      ? "Para grupos de " + (g.maxSize + 1) + " o más personas trabajamos con dos guías y te enviaremos un presupuesto aparte."
      : "For groups of " + (g.maxSize + 1) + " or more we work with two guides and will send you a separate quote.";
  }
  return lang === "es"
    ? "Grupos de " + g.minSize + " a " + g.maxSize + " personas: +" + yen(g.halfDaySurcharge) + " (medio día) o +" + yen(g.fullDaySurcharge) + " (día completo)."
    : "Groups of " + g.minSize + " to " + g.maxSize + ": +" + yen(g.halfDaySurcharge) + " (half day) or +" + yen(g.fullDaySurcharge) + " (full day).";
}

module.exports = {
  tourPrices,
  peakSeason,
  bookingRules,
  totalGuests,
  formatAutoReplyGroupNote,
  getTourPriceDisplay,
  formatAutoReplyPrice,
  formatAutoReplyPeakNote,
};
