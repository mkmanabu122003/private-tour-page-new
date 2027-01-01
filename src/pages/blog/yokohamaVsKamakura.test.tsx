// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";
import { siteDisplayPrice } from "@/data/tourPrices";

// Renders the article through the same entry point the prerender step uses,
// so a page that fails to render (or falls through to the 404 page) fails CI.
const NOT_FOUND = ["Oops! Page not found", "Tour not found"];
const SLUG = "/blog/yokohama-vs-kamakura-day-trip";
const html = (url: string) => render(url).html.replace(/<!-- -->/g, "");

describe("Yokohama vs Kamakura article", () => {
  it("renders with the current fares, the closures, the FAQ and the contact link", () => {
    const page = html(SLUG);
    for (const marker of NOT_FOUND) expect(page).not.toContain(marker);
    expect(page).toContain("Yokohama vs Kamakura: Which Day Trip from Tokyo in 2027?");
    expect(page).toContain("Frequently Asked Questions");
    expect(page).toContain("¥1,040");
    expect(page).toContain("¥440");
    expect(page).toContain("closed on December 31, 2025");
    expect(page).toContain(siteDisplayPrice("kamakura-day-trip", "en"));
    expect(page).toContain("/contact?tour=kamakura-day-trip#inquiry-form");
    const links = render(SLUG).helmet?.link.toString() ?? "";
    expect(links).toContain(`https://tanuki-tabi-travel.com${SLUG}`);
  });

  it("the day-cost table adds up", () => {
    // Yokohama: JR ¥530 x 2 + Minatomirai Line ¥230 x 2. Kamakura: JR ¥1,040 x 2 + Enoden ¥200 x 2 + ¥300 + ¥400.
    expect(530 * 2 + 230 * 2).toBe(1520);
    expect(1040 * 2 + 200 * 2 + 300 + 400).toBe(3180);
    const page = html(SLUG);
    expect(page).toContain("¥1,520–2,020");
    expect(page).toContain("¥3,180");
  });

  it("keeps the title and description within the SEO limits", () => {
    const src = readFileSync(path.resolve(__dirname, "YokohamaVsKamakura.tsx"), "utf8");
    const title = src.match(/title="([^"]+)"\n\s+description=/)?.[1] ?? "";
    const description = src.match(/description="([^"]+)"/)?.[1] ?? "";
    expect(title.length).toBeGreaterThan(0);
    expect(title.length).toBeLessThanOrEqual(60);
    expect(description.length).toBeGreaterThan(0);
    expect(description.length).toBeLessThanOrEqual(155);
  });

  it("is listed in the blog index and the sitemap, and both city guides link to it", () => {
    const root = path.resolve(__dirname, "../../..");
    const index = readFileSync(path.join(root, "src/pages/blog/BlogIndex.tsx"), "utf8");
    const sitemap = readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
    expect(index).toContain('slug: "yokohama-vs-kamakura-day-trip"');
    expect(sitemap).toContain(`https://tanuki-tabi-travel.com${SLUG}</loc>`);
    for (const from of ["/blog/yokohama-day-trip-from-tokyo", "/blog/kamakura-day-trip-from-tokyo"]) {
      expect(html(from)).toContain(`href="${SLUG}"`);
    }
  });
});
