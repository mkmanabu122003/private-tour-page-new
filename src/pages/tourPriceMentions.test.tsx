// @vitest-environment node
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";
import { BOOKING_RULES } from "@/data/bookingRules";
import { TOUR_PRICES } from "@/data/tourPrices";

// Articles that quote our own tour prices in their text. If the price table
// changes, these fail until the articles are updated too.
const grouped = (n: number, sep: string) => `¥${n.toString().replace(/\B(?=(\d{3})+$)/g, sep)}`;
const EN_DAY_TRIP = TOUR_PRICES["hakone-day-trip"].amount!;
const ES_DAY_TRIP = TOUR_PRICES["hakone-day-trip"].amountEs!;

const PAGES: Array<{ url: string; dayTrip: string; stale: RegExp[] }> = [
  {
    url: "/blog/tokyo-private-tour-guide-cost",
    dayTrip: grouped(EN_DAY_TRIP, ","),
    stale: [/¥70,000\s?[-–]\s?¥?80,000/, /¥10,000~/],
  },
  {
    url: "/blog/is-it-worth-hiring-a-tour-guide-in-tokyo",
    dayTrip: grouped(EN_DAY_TRIP, ","),
    stale: [/¥70,000\s?(?:[-–]|to)\s?¥?80,000/, /¥10,000~/],
  },
  {
    url: "/es/blog/cuanto-cuesta-guia-privado-tokio",
    dayTrip: grouped(ES_DAY_TRIP, ","),
    stale: [/¥60,000\s?[-–]\s?¥?80,000/, /medio día[^.]{0,40}¥40,000/i, /¥10,000~/],
  },
  {
    url: "/es/blog/vale-la-pena-contratar-guia",
    dayTrip: grouped(ES_DAY_TRIP, "."),
    stale: [/¥25\.000 y/, /¥50\.000 y ¥60\.000/, /¥30\.000/, /30\.000 ¥/],
  },
  {
    url: "/es/blog/monte-fuji-se-ve-desde-tokio",
    dayTrip: grouped(ES_DAY_TRIP, "."),
    stale: [/¥70\.000/],
  },
  {
    url: "/es/blog/tour-privado-monte-fuji-2026",
    dayTrip: grouped(ES_DAY_TRIP, "."),
    stale: [/¥70\.000/],
  },
];

describe("tour prices quoted in articles match the price table", () => {
  it.each(PAGES)("$url", ({ url, dayTrip, stale }) => {
    const { html } = render(url);
    const text = html.replace(/<!-- -->/g, "");
    expect(text).toContain(dayTrip);
    for (const pattern of stale) expect(text).not.toMatch(pattern);
  });

  it("quotes the custom Tokyo rates as they are in bookingRules.json", () => {
    const en = render("/blog/is-it-worth-hiring-a-tour-guide-in-tokyo").html;
    const es = render("/es/blog/vale-la-pena-contratar-guia").html;
    for (const r of BOOKING_RULES.customTokyo) {
      expect(en).toContain(`${grouped(r.amount, ",")} for ${r.hours} hours`);
      expect(es).toContain(`${grouped(r.amountEs, ".")} por ${r.hours} horas`);
    }
  });
});
