import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { GROUP_TIER_PRICES, tierAmount, tierForGroup, tiersFor, type TieredTourId } from "./groupTierPrices";
import { TOUR_PRICES, formatYen, peakAmount } from "./tourPrices";

const IDS = Object.keys(GROUP_TIER_PRICES) as TieredTourId[];

function runCatalog(expr: string): string {
  return execFileSync(
    "node",
    ["-e", `const c=require("./netlify/functions/tourCatalog.cjs"); process.stdout.write(String(${expr}))`],
    { encoding: "utf8", cwd: process.cwd() },
  );
}

describe("food-included tours priced by group size", () => {
  it("approved 2026-12 prices (half day, English guide)", () => {
    expect(tiersFor("tokyo-food-tour").map((t) => t.amount)).toEqual([65000, 79000, 93000]);
    expect(tiersFor("tokyo-night-tour").map((t) => t.amount)).toEqual([70000, 88000, 106000]);
    expect(tiersFor("tokyo-food-tour").map((t) => t.fullDayAmount)).toEqual([75000, 89000, 103000]);
  });

  it("tiers cover 1–6 people without gaps", () => {
    for (const id of IDS) {
      const tiers = tiersFor(id);
      expect(tiers[0].minSize, id).toBe(1);
      for (let i = 1; i < tiers.length; i++) {
        expect(tiers[i].minSize, id).toBe(tiers[i - 1].maxSize + 1);
      }
      expect(tiers[tiers.length - 1].maxSize, id).toBe(6);
      expect(tierForGroup(id, 7), id).toBeNull();
    }
  });

  it("Spanish guide adds ¥5,000 (half day) and ¥10,000 (full day), as on other tours", () => {
    for (const id of IDS) {
      for (const t of tiersFor(id)) {
        expect(t.amountEs - t.amount, id).toBe(5000);
        if (t.fullDayAmount != null) {
          expect((t.fullDayAmountEs as number) - t.fullDayAmount, id).toBe(10000);
          expect(t.fullDayAmount - t.amount, id).toBe(10000);
        }
      }
    }
  });

  it("catalog 'From' price is the smallest tier", () => {
    for (const id of IDS) {
      const first = tiersFor(id)[0];
      expect(TOUR_PRICES[id].displayEn).toBe(`From ${formatYen(first.amount)}`);
      expect(TOUR_PRICES[id].displayEs).toBe(`Desde ${formatYen(first.amountEs)}`);
    }
  });

  it("peak dates add 15% to the whole group price", () => {
    expect(peakAmount(tierAmount(tiersFor("tokyo-food-tour")[0], "en") as number)).toBe(75000);
    expect(peakAmount(tierAmount(tiersFor("tokyo-night-tour")[2], "en") as number)).toBe(122000);
  });

  it("auto-reply quotes the price for the inquiring group", () => {
    expect(runCatalog(`c.formatAutoReplyTierPrice("tokyo-food-tour", "3 adults, 1 children", "en")`)).toBe(
      "¥79,000 for your group (food included)",
    );
    expect(runCatalog(`c.formatAutoReplyTierPrice("tokyo-night-tour", "2 adults", "es")`)).toBe(
      "¥75,000 para tu grupo (comida y bebidas incluidas)",
    );
    expect(runCatalog(`c.formatAutoReplyTierPeakNote("tokyo-food-tour", "2 adults", "en")`)).toContain("+15% (¥75,000)");
    expect(runCatalog(`c.formatAutoReplyTierGroupNote("tokyo-food-tour", "8 adults", "en")`)).toContain("separate quote");
    expect(runCatalog(`c.formatAutoReplyTierGroupNote("tokyo-food-tour", "6 adults", "en")`)).toBe("undefined");
    expect(runCatalog(`c.formatAutoReplyTierPrice("asakusa", "2 adults", "en")`)).toBe("undefined");
  });

  it("submission-created uses the tiered lines for food-included tours", () => {
    const src = readFileSync("netlify/functions/submission-created.js", "utf8");
    expect(src).toContain("formatAutoReplyTierPrice");
    expect(src).toContain("isTieredTour(tourType)");
  });

  it("food and night pages render the shared tier table, not hardcoded prices", () => {
    for (const [file, id] of [
      ["src/pages/tours/TokyoFoodTour.tsx", "tokyo-food-tour"],
      ["src/pages/tours/TokyoNightTour.tsx", "tokyo-night-tour"],
    ] as const) {
      const src = readFileSync(file, "utf8");
      expect(src).toContain(`<GroupTierPriceTable id="${id}"`);
      expect(src).not.toMatch(/tourPrice=\{\d/);
      expect(src).not.toContain("¥50,000");
    }
  });

  it("Tsukiji & Ginza no longer lists food as included", () => {
    const en = readFileSync("src/pages/TourDetail.tsx", "utf8");
    const es = readFileSync("src/pages/es/tours/EsTsukijiGinza.tsx", "utf8");
    expect(en).not.toContain("¥500-800");
    expect(es).not.toContain("¥500-800");
  });
});
