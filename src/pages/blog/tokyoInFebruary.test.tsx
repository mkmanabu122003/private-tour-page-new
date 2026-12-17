// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";
import { PEAK_SEASON } from "@/data/tourPrices";

// Renders the article through the same entry point the prerender step uses,
// so a page that fails to render (or falls through to the 404 page) fails CI.
const NOT_FOUND = ["Oops! Page not found", "Tour not found"];

describe("Tokyo in February article", () => {
  it("renders with its official figures, FAQ and Asakusa contact link", () => {
    const { html, helmet } = render("/blog/tokyo-in-february");
    for (const marker of NOT_FOUND) expect(html).not.toContain(marker);
    expect(html).toContain("Tokyo in February 2027: Weather, Events and What");
    expect(html).toContain("Frequently Asked Questions");
    // JMA 1991–2020 normals, NAOJ sunset times, Cabinet Office holidays.
    expect(html).toContain("6.1°C");
    expect(html).toContain("5:35 PM");
    expect(html).toContain("Thursday, February 11");
    expect(html).toContain("Tuesday, February 23");
    // Tokyo Metropolitan Government, Mukojima Hyakkaen plum festival 2027.
    expect(html).toContain("February 6 to 28");
    expect(html).toContain("/contact?tour=asakusa#inquiry-form");
    const links = helmet?.link.toString() ?? "";
    expect(links).toContain("https://tanuki-tabi-travel.com/blog/tokyo-in-february");
  });

  it("says February is outside the peak-season surcharge, matching peakSeason.json", () => {
    for (const w of PEAK_SEASON.windows) {
      expect(w.start.startsWith("02-") || w.end.startsWith("02-")).toBe(false);
    }
    const { html } = render("/blog/tokyo-in-february");
    expect(html).toContain("the regular tour prices apply");
  });

  it("is listed in the blog index and the sitemap, and the January guide links to it", () => {
    const root = path.resolve(__dirname, "../../..");
    const index = readFileSync(path.join(root, "src/pages/blog/BlogIndex.tsx"), "utf8");
    const sitemap = readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
    expect(index).toContain('slug: "tokyo-in-february"');
    expect(sitemap).toContain("https://tanuki-tabi-travel.com/blog/tokyo-in-february</loc>");
    const { html } = render("/blog/tokyo-in-january");
    expect(html).toContain('href="/blog/tokyo-in-february"');
  });
});
