// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";
import { tierAmount, tierForGroup } from "@/data/groupTierPrices";

// The night tour comparison articles list my own night tour (food and drinks
// included) from groupTierPrices.json, not the old "premium ¥80,000" guess.
const yen = (n: number, sep: string) => `¥${n.toLocaleString("en-US").replace(/,/g, sep)}`;

describe("night tour comparison articles follow the price list", () => {
  it("English article shows the night tour tiers for 2 and 4 people", () => {
    const { html: raw } = render("/blog/best-tokyo-night-tour-2026");
    const html = raw.replace(/<!-- -->/g, "");
    const two = tierAmount(tierForGroup("tokyo-night-tour", 2)!, "en") as number;
    const four = tierAmount(tierForGroup("tokyo-night-tour", 4)!, "en") as number;
    expect(html).toMatch(
      new RegExp(`My private night tour \\(food &amp; drinks included\\)</td>.*?${yen(two, ",")}.*?${yen(four, ",")}.*?${yen(Math.round(four / 4), ",")}`),
    );
    expect(html).not.toContain("mid-market");
    expect(html).toContain(yen(two, ","));
    expect(html).toContain(yen(four, ","));
    expect(html).toContain(`starts at ${yen(two, ",")} per group for 1–2 people`);
    expect(html).not.toContain("Premium concierge");
  });

  it("Spanish article shows the Spanish night tour tiers", () => {
    const { html: raw } = render("/es/blog/mejor-tour-nocturno-tokio-2026");
    const html = raw.replace(/<!-- -->/g, "");
    const two = tierAmount(tierForGroup("tokyo-night-tour", 2)!, "es") as number;
    const four = tierAmount(tierForGroup("tokyo-night-tour", 4)!, "es") as number;
    expect(html).toMatch(
      new RegExp(`Mi tour nocturno privado \\(comida y bebidas incluidas\\)</td>.*?${yen(two, ".")}.*?${yen(four, ".")}`),
    );
    expect(html).not.toContain("gama media");
    expect(html).toContain(yen(two, "."));
    expect(html).toContain(yen(four, "."));
    expect(html).toContain(`cuesta desde ${yen(two, ".")} por grupo de 1–2 personas`);
    expect(html.toLowerCase()).not.toContain("concierge premium");
  });

  it("neither source hard-codes the old ¥80,000 premium row", () => {
    for (const f of [
      "src/pages/blog/BestTokyoNightTour2026.tsx",
      "src/pages/es/blog/EsMejorTourNocturnoTokio2026.tsx",
    ]) {
      const src = readFileSync(path.resolve(process.cwd(), f), "utf-8");
      expect(src).not.toMatch(/¥120[.,]000/);
      expect(src).not.toMatch(/[Pp]remium concierge|[Cc]oncierge premium/);
    }
  });
});
