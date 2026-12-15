import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// The Spanish Tsukiji vs Toyosu FAQ used to quote an old food-tour price
// (¥45.000). The tour that covers Tsukiji is the Tsukiji & Ginza walk; its
// price comes from src/data/tourPrices.json, and food is paid at the stalls.
const read = (rel: string) => readFileSync(path.resolve(__dirname, rel), "utf8");
const esVsToyosu = read("../es/blog/EsTsukijiVsToyosu.tsx");

describe("Tsukiji tour price in the Spanish Tsukiji vs Toyosu FAQ", () => {
  it("does not hardcode the old ¥45.000 food-tour price", () => {
    expect(esVsToyosu).not.toMatch(/¥45[.,]000/);
    expect(esVsToyosu).not.toMatch(/tour gastronómico privado por Tokio/);
  });

  it("reads the Spanish Tsukiji & Ginza price from the catalog in the closing box, the visible FAQ and JSON-LD", () => {
    const uses = esVsToyosu.match(/siteDisplayPrice\("tsukiji-ginza", "es"\)/g) ?? [];
    expect(uses).toHaveLength(3);
    expect(esVsToyosu).toMatch(/lo que comas lo pagas en cada puesto/);
  });
});
