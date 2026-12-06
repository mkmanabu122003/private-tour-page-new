/**
 * Affiliate link builders.
 *
 * Every outbound affiliate URL on the site is built here, so the partner ID,
 * domains and tracking parameters can be changed in one place.
 *
 * GetYourGuide
 * - `partner_id` attributes the booking to our partner account.
 * - `cmp` is a free-form campaign label GetYourGuide reports back per click.
 *   We pass the article slug so earnings can be traced to the page that sent
 *   the visitor.
 * - Links point at GetYourGuide's search page (`/s/?q=`) rather than single
 *   activity IDs: search results stay valid when individual listings are
 *   delisted, and they always show live prices and availability.
 */

/**
 * GetYourGuide partner ID.
 * Must match "Account Details" in the GetYourGuide Partner Portal. If it is
 * wrong, every click goes unattributed — check it there before deploying.
 */
export const GYG_PARTNER_ID = "R298411";

export type AffiliateLang = "en" | "es";

const GYG_SEARCH_BASE: Record<AffiliateLang, string> = {
  en: "https://www.getyourguide.com/s/",
  es: "https://www.getyourguide.es/s/",
};

/** Lowercase, dash-separated, at most 60 chars. Keeps `cmp` readable in GYG reports. */
export function toCampaign(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/^\/+|\/+$/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export interface GygSearchOptions {
  /** What the visitor would type into GetYourGuide's search box, e.g. "Tokyo food tour". */
  query: string;
  /** Article slug or other label, reported back by GetYourGuide as `cmp`. */
  campaign: string;
  lang?: AffiliateLang;
}

export function gygSearchUrl({ query, campaign, lang = "en" }: GygSearchOptions): string {
  const q = query.trim();
  if (!q) throw new Error("gygSearchUrl: query must not be empty");
  const url = new URL(GYG_SEARCH_BASE[lang]);
  url.searchParams.set("q", q);
  url.searchParams.set("partner_id", GYG_PARTNER_ID);
  const cmp = toCampaign(campaign);
  if (cmp) url.searchParams.set("cmp", cmp);
  return url.toString();
}

/** `rel` for every affiliate link: Google's paid-link label plus safe new-tab behaviour. */
export const AFFILIATE_REL = "sponsored nofollow noopener noreferrer";
