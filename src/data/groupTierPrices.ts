/**
 * Food-included tours (Tokyo Food Tour, Tokyo Night Tour) are priced by group
 * size, because the food grows with every guest. Amounts live in
 * groupTierPrices.json only; the tour pages and the Netlify auto-reply
 * (`netlify/functions/tourCatalog.cjs`) read it. Peak dates add +15% to the
 * whole price, rounded up to the next ¥1,000 (same rule as every other tour).
 */
import tiers from "./groupTierPrices.json";
import { formatYen, peakAmount, PEAK_SEASON, type PriceLang } from "./tourPrices";

export type TieredTourId = keyof typeof tiers;

export interface GroupTier {
  minSize: number;
  maxSize: number;
  amount: number;
  amountEs: number;
  fullDayAmount?: number;
  fullDayAmountEs?: number;
}

export const GROUP_TIER_PRICES = tiers;

export function tiersFor(id: TieredTourId): GroupTier[] {
  return tiers[id].tiers as GroupTier[];
}

export function tierAmount(tier: GroupTier, lang: PriceLang, fullDay = false): number | null {
  if (fullDay) {
    const amount = lang === "es" ? tier.fullDayAmountEs : tier.fullDayAmount;
    return amount ?? null;
  }
  return lang === "es" ? tier.amountEs : tier.amount;
}

/** The tier for a group size, or null outside the listed sizes (7+ is quoted). */
export function tierForGroup(id: TieredTourId, groupSize: number): GroupTier | null {
  return tiersFor(id).find((t) => groupSize >= t.minSize && groupSize <= t.maxSize) ?? null;
}

/** "1–2 people" / "1–2 personas" */
export function tierLabel(tier: GroupTier, lang: PriceLang): string {
  return `${tier.minSize}–${tier.maxSize} ${lang === "es" ? "personas" : "people"}`;
}

export function hasFullDay(id: TieredTourId): boolean {
  return tiersFor(id).every((t) => t.fullDayAmount != null);
}

export function maxTierSize(id: TieredTourId): number {
  const list = tiersFor(id);
  return list[list.length - 1].maxSize;
}

/** Peak-date note for the tier table, e.g. "... dates: +15% on the total (1–2 people: ¥75,000)". */
export function tierPeakNote(id: TieredTourId, lang: PriceLang): string {
  const first = tiersFor(id)[0];
  const peak = formatYen(peakAmount(tierAmount(first, lang) as number));
  const summary = lang === "es" ? PEAK_SEASON.summaryEs : PEAK_SEASON.summaryEn;
  return lang === "es"
    ? `${summary} sobre el total (por ejemplo, ${tierLabel(first, "es")}: ${peak})`
    : `${summary} on the total (for example, ${tierLabel(first, "en")}: ${peak})`;
}

export { formatYen, peakAmount };
