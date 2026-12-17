// @vitest-environment node
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";
import tourPrices from "@/data/tourPrices.json";

// The free tour vs private guide articles compare against my 3-hour walking
// tour. The Spanish article must use the Spanish rate from the price list,
// and neither article names a booking platform (CLAUDE.md rule).
const html = (url: string) => render(url).html.replace(/<!-- -->/g, "");

describe("free tour vs private guide articles", () => {
  it("Spanish article uses the Spanish 3-hour rate everywhere", () => {
    const page = html("/es/blog/tour-gratis-vs-guia-privado-tokio");
    const es = tourPrices.asakusa.amountEs as number;
    const dotted = `¥${es.toLocaleString("en-US").replace(/,/g, ".")}`;
    expect(page).toContain(`${dotted} (¥${(es / 2).toLocaleString("en-US").replace(/,/g, ".")}/persona)`);
    expect(page).toContain(`${dotted} (¥${(es / 4).toLocaleString("en-US").replace(/,/g, ".")}/persona)`);
    expect(page).not.toContain("¥45.000");
    expect(page).not.toContain("Viator");
  });

  it("English article uses the English 3-hour rate and names no platform", () => {
    const page = html("/blog/free-walking-tour-vs-private-tokyo");
    const en = tourPrices.asakusa.amount as number;
    expect(page).toContain(`¥${en.toLocaleString("en-US")} (¥${(en / 4).toLocaleString("en-US")}/person)`);
    expect(page).not.toContain("Viator");
  });
});
