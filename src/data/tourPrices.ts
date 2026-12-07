/**
 * Shared tour price catalog. Listing pages, sticky bars, tour JSON-LD, and the
 * Netlify auto-reply (`netlify/functions/tourCatalog.cjs`) all read this JSON.
 * Do not hardcode yen amounts in pages or email templates.
 *
 * `amount` / `displayEn` is the English-guided price, `amountEs` / `displayEs`
 * the Spanish-guided price shown on the /es/ pages.
 */
import catalog from "./tourPrices.json";
import peakSeason from "./peakSeason.json";

export type TourPriceId = keyof typeof catalog;
export type PriceLang = "en" | "es";

export const TOUR_PRICES = catalog;
export const PEAK_SEASON = peakSeason;

function rowFor(id: string) {
  const row = catalog[id as TourPriceId];
  if (!row) {
    throw new Error(`No site price for tour "${id}"`);
  }
  return row;
}

export function formatYen(amount: number): string {
  return `¥${amount.toLocaleString("en-US")}`;
}

export function siteDisplayPrice(id: string, lang: PriceLang): string {
  const row = rowFor(id);
  return lang === "es" ? row.displayEs : row.displayEn;
}

/** Base (non-peak) group price in yen, or null for quote-only tours. */
export function tourAmount(id: string, lang: PriceLang): number | null {
  const row = rowFor(id);
  return lang === "es" ? row.amountEs : row.amount;
}

/** Same as tourAmount but throws for quote-only tours. For fixed-price pages. */
export function fixedTourAmount(id: string, lang: PriceLang): number {
  const amount = tourAmount(id, lang);
  if (amount == null) throw new Error(`Tour "${id}" has no fixed ${lang} price`);
  return amount;
}

export function peakAmount(amount: number): number {
  const raised = (amount * (100 + PEAK_SEASON.surchargePercent)) / 100;
  return Math.ceil(raised / PEAK_SEASON.roundUpTo) * PEAK_SEASON.roundUpTo;
}

/** e.g. "Cherry blossom (...) and autumn leaves (...) dates: +15% (¥92,000)". */
export function peakSeasonLine(id: string | undefined, lang: PriceLang): string | null {
  const row = id ? catalog[id as TourPriceId] : undefined;
  const amount = row ? (lang === "es" ? row.amountEs : row.amount) : null;
  if (amount == null) return null;
  const summary = lang === "es" ? PEAK_SEASON.summaryEs : PEAK_SEASON.summaryEn;
  return `${summary} (${formatYen(peakAmount(amount))})`;
}

export function isQuotedTourPrice(id: string): boolean {
  const row = catalog[id as TourPriceId];
  return !row || row.amount == null;
}

export function formatAutoReplyPrice(id: string, lang: PriceLang): string {
  const row = rowFor(id);
  const display = lang === "es" ? row.displayEs : row.displayEn;
  if (row.amount == null) return display;
  return lang === "es" ? `${display} para tu grupo` : `${display} for your group`;
}

/**
 * Display price with the "From" / "Desde" prefix used across the site
 * (peak dates cost more, so a fixed yen figure is a starting price).
 * Text prices ("Tailored to your trip") and prices that already carry the
 * prefix ("From ¥50,000") are returned unchanged.
 */
export function withFrom(display: string, lang: PriceLang): string {
  if (!display.startsWith("¥")) return display;
  return `${lang === "es" ? "Desde" : "From"} ${display}`;
}

/** Per-group note shown next to a yen price; empty for text prices. */
export function perGroupNote(display: string, lang: PriceLang): string | undefined {
  if (!/¥/.test(display)) return undefined;
  return lang === "es" ? "por grupo" : "per group";
}
