/**
 * Auto-reply price table. Reads the same JSON the site listing pages use.
 * Do not hardcode yen amounts here. Keep the require() path static so Netlify
 * can bundle the JSON with this function.
 */
const tourPrices = require("../../src/data/tourPrices.json");
const peakSeason = require("../../src/data/peakSeason.json");
const bookingRules = require("../../src/data/bookingRules.json");
const groupTierPrices = require("../../src/data/groupTierPrices.json");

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

function isTieredTour(slug) {
  return Boolean(groupTierPrices[slug]);
}

function tierFor(slug, groupSize) {
  const row = groupTierPrices[slug];
  if (!row) return null;
  const total = totalGuests(groupSize);
  return row.tiers.find((t) => total >= t.minSize && total <= t.maxSize) || null;
}

function tierLabel(tier, lang) {
  return tier.minSize + "–" + tier.maxSize + (lang === "es" ? " personas" : " people");
}

/**
 * Price line for food-included tours priced by group size. Known size of 1–6:
 * that group's price. Unknown or 7+: the full tier list. Other tours: undefined.
 */
function formatAutoReplyTierPrice(slug, groupSize, lang) {
  const row = groupTierPrices[slug];
  if (!row) return undefined;
  const includes = lang === "es" ? row.includesEs : row.includesEn;
  const tier = tierFor(slug, groupSize);
  if (tier) {
    const amount = lang === "es" ? tier.amountEs : tier.amount;
    return lang === "es"
      ? yen(amount) + " para tu grupo (" + includes + ")"
      : yen(amount) + " for your group (" + includes + ")";
  }
  const list = row.tiers
    .map((t) => tierLabel(t, lang) + " " + yen(lang === "es" ? t.amountEs : t.amount))
    .join(" · ");
  return list + " (" + includes + ")";
}

/** Peak note for tiered tours: that group's peak price, or the rule alone. */
function formatAutoReplyTierPeakNote(slug, groupSize, lang) {
  if (!isTieredTour(slug)) return undefined;
  const summary = lang === "es" ? peakSeason.summaryEs : peakSeason.summaryEn;
  const tier = tierFor(slug, groupSize);
  if (!tier) return summary + (lang === "es" ? " sobre el total" : " on the total");
  const amount = lang === "es" ? tier.amountEs : tier.amount;
  return summary + " (" + yen(peakAmount(amount)) + ")";
}

/** Group note for tiered tours: a quote for groups above the last tier. */
function formatAutoReplyTierGroupNote(slug, groupSize, lang) {
  const row = groupTierPrices[slug];
  if (!row) return undefined;
  const max = row.tiers[row.tiers.length - 1].maxSize;
  if (totalGuests(groupSize) <= max) return undefined;
  return lang === "es"
    ? "Para grupos de " + (max + 1) + " o más personas te enviaremos un presupuesto aparte."
    : "For groups of " + (max + 1) + " or more we'll send you a separate quote.";
}

module.exports = {
  groupTierPrices,
  isTieredTour,
  formatAutoReplyTierPrice,
  formatAutoReplyTierPeakNote,
  formatAutoReplyTierGroupNote,
  tourPrices,
  peakSeason,
  bookingRules,
  totalGuests,
  formatAutoReplyGroupNote,
  getTourPriceDisplay,
  formatAutoReplyPrice,
  formatAutoReplyPeakNote,
};
