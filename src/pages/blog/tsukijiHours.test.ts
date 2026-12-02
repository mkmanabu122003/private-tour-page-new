import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Facts checked on 2026-12-02 against tsukiji.or.jp (English shopping hints,
// visitor FAQ, 2026 year-end notice, Tsukiji Uogashi page):
// - visitors are recommended to come 9:00–14:00; each shop sets its own hours
// - many shops close Sundays, national holidays and designated Wednesdays,
//   but about one-third (mostly restaurants) open on Sundays/holidays
// - most shops are closed until January 4
// - before 9:00 the Uogashi building gives priority to professional buyers
const read = (rel: string) => readFileSync(path.resolve(__dirname, rel), "utf8");

const pages = {
  en: read("./TsukijiMarketGuide.tsx"),
  es: read("../es/blog/EsGuiaTsukiji.tsx"),
};

describe("Tsukiji guide opening hours", () => {
  it("does not claim the market is closed every Sunday or every Wednesday", () => {
    expect(pages.en).not.toMatch(/closed Sundays & Wednesdays/);
    expect(pages.en).not.toMatch(/closed every Sunday/);
    expect(pages.es).not.toMatch(/cerrado (todos los )?domingos/);
  });

  it("does not state a single 5 AM–2 PM opening time for every weekday", () => {
    expect(pages.en).not.toMatch(/>5:00 AM – 2:00 PM</);
    expect(pages.es).not.toMatch(/>5:00 – 14:00</);
  });

  it("uses the official 9:00–14:00 visiting recommendation", () => {
    expect(pages.en).toMatch(/9:00 AM–2:00 PM/);
    expect(pages.es).toMatch(/entre las 9:00 y las 14:00/);
  });

  it("covers national holidays and the one-third of shops open on Sundays", () => {
    expect(pages.en).toMatch(/National holidays/);
    expect(pages.en).toMatch(/about one-third/i);
    expect(pages.es).toMatch(/Festivos/);
    expect(pages.es).toMatch(/un tercio/);
  });

  it("does not give a fixed Dec 30 – Jan 4 New Year closure", () => {
    expect(pages.en).not.toMatch(/December 30 through January 4/);
    expect(pages.es).not.toMatch(/del 30 de diciembre al 4 de enero/);
    expect(pages.en).toMatch(/closed until January 4/);
    expect(pages.es).toMatch(/cierran hasta el 4 de enero/);
  });

  it("describes the pre-9 AM Uogashi rule as priority, not a permit requirement", () => {
    expect(pages.en).toMatch(/prioriti[sz]ed for profession/);
    expect(pages.en).not.toMatch(/advance permission|permit required/i);
    expect(pages.es).toMatch(/prioridad a los (compradores )?profesionales/);
  });
});

describe("Tsukiji guide year-end wording", () => {
  it("does not claim the market asks tourists to avoid late December", () => {
    expect(pages.en).not.toMatch(/asks tourists to consider visiting outside/);
  });
});
