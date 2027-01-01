// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";
import { PEAK_SEASON } from "@/data/tourPrices";

// Renders the article through the same entry point the prerender step uses,
// so a page that fails to render (or falls through to the 404 page) fails CI.
const NOT_FOUND = ["Oops! Page not found", "Tour not found", "Página no encontrada"];
const html = (url: string) => render(url).html.replace(/<!-- -->/g, "");

describe("Tokyo in March article", () => {
  it("renders with its official figures, FAQ and Asakusa contact link", () => {
    const page = html("/blog/tokyo-in-march");
    for (const marker of NOT_FOUND) expect(page).not.toContain(marker);
    expect(page).toContain("Tokyo in March 2027: Weather, Cherry Blossoms and What");
    expect(page).toContain("Frequently Asked Questions");
    // JMA normals, NAOJ sunset and holidays, first 2027 bloom forecast, marathon date.
    expect(page).toContain("9.4°C");
    expect(page).toContain("116.0 mm");
    expect(page).toContain("6:01 PM");
    expect(page).toContain("Monday, March 22");
    expect(page).toContain("full bloom around March 27");
    expect(page).toContain("Sunday, March 7");
    expect(page).toContain("/contact?tour=asakusa#inquiry-form");
    const links = render("/blog/tokyo-in-march").helmet?.link.toString() ?? "";
    expect(links).toContain("https://tanuki-tabi-travel.com/blog/tokyo-in-march");
  });

  it("states the cherry blossom surcharge exactly as peakSeason.json has it", () => {
    const sakura = PEAK_SEASON.windows.find((w) => w.start === "03-20");
    expect(sakura?.end).toBe("04-10");
    expect(html("/blog/tokyo-in-march")).toContain(
      `${PEAK_SEASON.surchargePercent}% more during cherry blossom season, from March 20 to April 10`,
    );
  });

  it("is listed in the blog index and the sitemap, and related guides link to it", () => {
    const root = path.resolve(__dirname, "../../..");
    const index = readFileSync(path.join(root, "src/pages/blog/BlogIndex.tsx"), "utf8");
    const sitemap = readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
    expect(index).toContain('slug: "tokyo-in-march"');
    expect(sitemap).toContain("https://tanuki-tabi-travel.com/blog/tokyo-in-march</loc>");
    for (const url of ["/blog/tokyo-in-february", "/blog/tokyo-cherry-blossom-guide"]) {
      expect(html(url)).toContain('href="/blog/tokyo-in-march"');
    }
  });
});

describe("2027 cherry blossom forecast in the existing guides", () => {
  it("English and Spanish guides carry the December 17 forecast, in the FAQ and the JSON-LD", () => {
    const en = html("/blog/tokyo-cherry-blossom-guide");
    expect(en.split("full bloom around March 27").length - 1).toBeGreaterThanOrEqual(3);
    expect(en).not.toContain("forecasts aren");
    const es = html("/es/blog/cerezos-en-flor-tokio");
    expect(es.split("plena floración hacia el 27 de marzo").length - 1).toBeGreaterThanOrEqual(3);
    expect(es).not.toContain("todavía no han salido");
    const easter = html("/es/blog/semana-santa-tokio-2027");
    expect(easter.split("plena floración hacia el 27 de marzo").length - 1).toBeGreaterThanOrEqual(3);
    expect(easter).not.toContain("todavía no se ha publicado");
    expect(easter).not.toContain("Todavía no hay pronóstico");
  });
});
