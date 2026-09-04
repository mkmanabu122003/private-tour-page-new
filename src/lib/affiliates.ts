/**
 * Affiliate offer registry for /go/{slug} redirects (Logistics Hub).
 *
 * Every destination is a Klook affiliate link made with the Klook link
 * converter (website: Tanuki Tabi Travel, aid 146850). Each link has its own
 * aff_adid, and label1/label2 in Klook say which hub block and language sent
 * the click. Make new links in the Klook dashboard; do not hand-build them.
 *
 * Each offer exists once per language: "-es" slugs point at klook.com/es/…
 * so Spanish readers land on the Spanish page.
 *
 * TODO_ slugs are still supported for future placeholders: they must never
 * point at a real partner URL and never redirect.
 */

export const KLOOK = "klook";

/** Safe stand-in until a real partner URL is configured. Not a navigable URL. */
export const PLACEHOLDER_DESTINATION = "placeholder:unconfigured";

export type AffiliateOffer = {
  slug: string;
  partner: string;
  /** Human-readable name of what the link books, for analytics and reviews. */
  label: string;
  destination: string;
};

export const AFFILIATE_OFFERS: readonly AffiliateOffer[] = [
  {
    slug: "esim",
    partner: KLOOK,
    label: "Japan eSIM (SoftBank 5G / IIJ docomo 4G)",
    // Klook link converter, Tanuki Tabi Travel, label1="logistics-hub-esim", label2="en"
    destination:
      "https://affiliate.klook.com/redirect?aid=146850&aff_adid=1626875&k_site=https%3A%2F%2Fwww.klook.com%2Factivity%2F109393-japan-esim-high-speed-internet-qr-code-voucher%2F",
  },
  {
    slug: "esim-es",
    partner: KLOOK,
    label: "Japan eSIM (SoftBank 5G / IIJ docomo 4G)",
    // Klook link converter, Tanuki Tabi Travel, label1="logistics-hub-esim", label2="es"
    destination:
      "https://affiliate.klook.com/redirect?aid=146850&aff_adid=1626882&k_site=https%3A%2F%2Fwww.klook.com%2Fes%2Factivity%2F109393-japan-esim-high-speed-internet-qr-code-voucher%2F",
  },
  {
    slug: "pocket-wifi",
    partner: KLOOK,
    label: "Pocket WiFi with airport pickup (Ninja WiFi)",
    // Klook link converter, Tanuki Tabi Travel, label1="logistics-hub-wifi", label2="en"
    destination:
      "https://affiliate.klook.com/redirect?aid=146850&aff_adid=1626876&k_site=https%3A%2F%2Fwww.klook.com%2Factivity%2F16399-unlimited-4g-lte-wifi-japan-airport-pickup-ninja-wifi%2F",
  },
  {
    slug: "pocket-wifi-es",
    partner: KLOOK,
    label: "Pocket WiFi with airport pickup (Ninja WiFi)",
    // Klook link converter, Tanuki Tabi Travel, label1="logistics-hub-wifi", label2="es"
    destination:
      "https://affiliate.klook.com/redirect?aid=146850&aff_adid=1626883&k_site=https%3A%2F%2Fwww.klook.com%2Fes%2Factivity%2F16399-unlimited-4g-lte-wifi-japan-airport-pickup-ninja-wifi%2F",
  },
  {
    slug: "shinkansen",
    partner: KLOOK,
    label: "Shinkansen tickets",
    // Klook link converter, Tanuki Tabi Travel, label1="logistics-hub-shinkansen", label2="en"
    destination:
      "https://affiliate.klook.com/redirect?aid=146850&aff_adid=1626878&k_site=https%3A%2F%2Fwww.klook.com%2Factivity%2F81022-shinkansen%2F",
  },
  {
    slug: "shinkansen-es",
    partner: KLOOK,
    label: "Shinkansen tickets",
    // Klook link converter, Tanuki Tabi Travel, label1="logistics-hub-shinkansen", label2="es"
    destination:
      "https://affiliate.klook.com/redirect?aid=146850&aff_adid=1626884&k_site=https%3A%2F%2Fwww.klook.com%2Fes%2Factivity%2F81022-shinkansen%2F",
  },
  {
    slug: "highway-bus",
    partner: KLOOK,
    label: "Tokyo–Kawaguchiko highway bus",
    // Klook link converter, Tanuki Tabi Travel, label1="logistics-hub-highway-bus", label2="en"
    destination:
      "https://affiliate.klook.com/redirect?aid=146850&aff_adid=1626879&k_site=https%3A%2F%2Fwww.klook.com%2Factivity%2F240429-japan-bus%2F",
  },
  {
    slug: "highway-bus-es",
    partner: KLOOK,
    label: "Tokyo–Kawaguchiko highway bus",
    // Klook link converter, Tanuki Tabi Travel, label1="logistics-hub-highway-bus", label2="es"
    destination:
      "https://affiliate.klook.com/redirect?aid=146850&aff_adid=1626885&k_site=https%3A%2F%2Fwww.klook.com%2Fes%2Factivity%2F240429-japan-bus%2F",
  },
  {
    slug: "airport-transfer",
    partner: KLOOK,
    label: "Private airport transfers",
    // Klook link converter, Tanuki Tabi Travel, label1="logistics-hub-airport-transfer", label2="en"
    destination:
      "https://affiliate.klook.com/redirect?aid=146850&aff_adid=1626880&k_site=https%3A%2F%2Fwww.klook.com%2Fairport-transfers%2F",
  },
  {
    slug: "airport-transfer-es",
    partner: KLOOK,
    label: "Private airport transfers",
    // Klook link converter, Tanuki Tabi Travel, label1="logistics-hub-airport-transfer", label2="es"
    destination:
      "https://affiliate.klook.com/redirect?aid=146850&aff_adid=1626887&k_site=https%3A%2F%2Fwww.klook.com%2Fes%2Fairport-transfers%2F",
  },
];

const bySlug = new Map(AFFILIATE_OFFERS.map((offer) => [offer.slug, offer]));

export function getAffiliateOffer(slug: string): AffiliateOffer | undefined {
  return bySlug.get(slug);
}

export function isTodoSlug(slug: string): boolean {
  return slug.startsWith("TODO_");
}

export function isUnconfiguredDestination(destination: string): boolean {
  return (
    destination === PLACEHOLDER_DESTINATION ||
    destination.startsWith("placeholder:")
  );
}

/**
 * Preview/debug only: Vite dev, or an explicit ?affiliate_debug=1 /
 * localStorage flag. Production builds on the live host never treat TODO_
 * slugs as trackable unless that debug override is set.
 */
export function isAffiliateDebugMode(): boolean {
  if (import.meta.env.DEV) return true;
  if (typeof window === "undefined") return false;
  try {
    if (new URLSearchParams(window.location.search).get("affiliate_debug") === "1") {
      return true;
    }
    if (window.localStorage.getItem("affiliate_debug") === "1") return true;
  } catch {
    /* ignore */
  }
  return false;
}

/**
 * TODO_ slugs must not fire `affiliate_click` in production builds.
 * Preview/debug verification (Vite DEV or affiliate_debug) is allowed.
 */
export function shouldTrackAffiliateClick(slug: string): boolean {
  if (!isTodoSlug(slug)) return true;
  if (import.meta.env.PROD && !isAffiliateDebugMode()) return false;
  return isAffiliateDebugMode();
}

export function goPath(slug: string): string {
  return `/go/${slug}`;
}
