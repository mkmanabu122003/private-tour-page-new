import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Facts checked on 2026-12-02 against tsukiji.or.jp (English calendar and
// shopping hints, visitor FAQ, Tsukiji Uogashi page):
// - no single opening time; visitors are recommended to come 9:00–14:00
// - many shops close Sundays, national holidays and designated Wednesdays,
//   but about one-third (mostly restaurants) open on Sundays/holidays
// - before 9:00 professional buyers get priority
// These articles mention Tsukiji Outer Market hours alongside other topics.
const read = (rel: string) => readFileSync(path.resolve(__dirname, rel), "utf8");

const en = {
  ginzaWalk: read("./GinzaToTsukijiWalkingRoute.tsx"),
  toyosuVsOuter: read("./ToyosuVsTsukijiOuter.tsx"),
  outerVsInner: read("./TsukijiOuterVsInnerMarket.tsx"),
  foodWalk: read("./TsukijiToGinzaFoodWalk.tsx"),
  vsToyosu: read("./TsukijiVsToyosu.tsx"),
};
const es = {
  ginzaWalk: read("../es/blog/EsDeGinzaATsukijiAPie.tsx"),
  toyosuVsOuter: read("../es/blog/EsToyosuVsTsukijiExterior.tsx"),
  outerVsInner: read("../es/blog/EsTsukijiExteriorVsInterior.tsx"),
  foodWalk: read("../es/blog/EsRutaGastronomicaTsukijiGinza.tsx"),
  vsToyosu: read("../es/blog/EsTsukijiVsToyosu.tsx"),
};

describe("Tsukiji Outer Market hours in related articles", () => {
  it("does not say the outer market is closed every Sunday", () => {
    for (const src of Object.values(en)) {
      expect(src).not.toMatch(/closed Sundays/);
      expect(src).not.toMatch(/Sundays \+ select Wednesdays/);
      expect(src).not.toMatch(/No — most stalls are closed on Sundays/);
    }
    for (const src of Object.values(es)) {
      expect(src).not.toMatch(/cerrad[oa] domingos/);
      expect(src).not.toMatch(/Domingos (\+|y) (algunos|ciertos) miércoles</);
      expect(src).not.toMatch(/No — la mayoría (de los puestos )?cierra (los )?domingos/);
    }
  });

  it("does not treat Wednesday as a weekly rest day", () => {
    expect(en.foodWalk).not.toMatch(/close on Sundays and Wednesdays/);
    expect(es.foodWalk).not.toMatch(/cierran los domingos y miércoles/);
  });

  it("does not give a single 5 AM opening time for the outer market", () => {
    expect(en.ginzaWalk).not.toMatch(/Most shops: <strong[^>]*>5:00 AM/);
    expect(en.ginzaWalk).not.toMatch(/5 AM market opening/);
    expect(es.ginzaWalk).not.toMatch(/apertura del mercado a las 5:00/);
    for (const src of [en.toyosuVsOuter, en.outerVsInner, en.vsToyosu]) {
      expect(src).not.toMatch(/~5 AM ?[–-] ?2 PM/);
    }
    for (const src of [es.toyosuVsOuter, es.outerVsInner, es.vsToyosu]) {
      expect(src).not.toMatch(/~5:00 ?[–-] ?14:00/);
    }
  });

  it("gives the official 9:00–14:00 visiting window", () => {
    expect(en.ginzaWalk).toMatch(/9:00 AM &ndash; 2:00 PM/);
    expect(es.ginzaWalk).toMatch(/9:00&ndash;14:00/);
    for (const src of [en.toyosuVsOuter, en.outerVsInner, en.vsToyosu]) {
      expect(src).toMatch(/9 AM ?[–-] ?2 PM|9:00 AM–2:00 PM/);
    }
    for (const src of [es.toyosuVsOuter, es.outerVsInner, es.vsToyosu]) {
      expect(src).toMatch(/9:00 ?[–-] ?14:00|de 9:00 a 14:00/);
    }
  });

  it("mentions national holidays and the Sunday/holiday partial opening", () => {
    for (const src of Object.values(en)) expect(src).toMatch(/holidays/);
    for (const src of Object.values(es)) expect(src).toMatch(/festivos/);
    for (const src of [en.ginzaWalk, en.toyosuVsOuter, en.foodWalk]) {
      expect(src).toMatch(/one-third/);
    }
    for (const src of [es.ginzaWalk, es.toyosuVsOuter, es.foodWalk]) {
      expect(src).toMatch(/un tercio/);
    }
  });

  it("recommends arriving around 9 AM, not 8 AM", () => {
    for (const src of Object.values(en)) {
      expect(src).not.toMatch(/sweet spot is (around )?8:00 AM|arriving by 8:00 AM|Best time[^\n]*8:00 AM|Tsukiji Outer at 8(:00)? AM|arrive around 8:00 AM|Tsukiji 7:30 AM/);
    }
    for (const src of Object.values(es)) {
      expect(src).not.toMatch(/momento ideal es a las 8:00|llegar a las 8:00|~8:00 entre semana|Tsukiji Exterior a las 8:00|Llegarás cerca de las 8:00|Tsukiji 7:30/);
    }
    expect(en.vsToyosu).toMatch(/The sweet spot is 9:00 AM/);
    expect(es.vsToyosu).toMatch(/El momento ideal es a las 9:00/);
    expect(en.ginzaWalk).toMatch(/You'll arrive around 9:00 AM/);
    expect(es.ginzaWalk).toMatch(/Llegarás cerca de las 9:00/);
    expect(en.ginzaWalk).not.toMatch(/Hongan-ji around 6:30 AM/);
    expect(es.ginzaWalk).not.toMatch(/Hongan-ji hacia las 6:30/);
  });

  it("keeps the FAQ structured data in step with the visible answers", () => {
    expect(en.ginzaWalk.match(/catch the market first thing in the morning/g)).toHaveLength(2);
    expect(es.ginzaWalk.match(/llegar al mercado a primera hora/g)).toHaveLength(2);
    expect(en.toyosuVsOuter.match(/Partly\. Many shops close on Sundays and national holidays/g)).toHaveLength(2);
    expect(es.toyosuVsOuter.match(/En parte\. Muchas tiendas cierran (los )?domingos y festivos/g)).toHaveLength(2);
  });
});
