// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

// Renders the article through the same entry point the prerender step uses,
// so a page that fails to render (or falls through to the 404 page) fails CI.
const NOT_FOUND = ["Oops! Page not found", "Tour not found"];
const SLUG = "/blog/tokyo-skytree-vs-tokyo-tower";

describe("Tokyo Skytree vs Tokyo Tower article", () => {
  it("renders with the official heights, prices, FAQ and Asakusa contact link", () => {
    const { html, helmet } = render(SLUG);
    for (const marker of NOT_FOUND) expect(html).not.toContain(marker);
    expect(html).toContain("Tokyo Skytree vs Tokyo Tower: Which One to Pick in 2027");
    expect(html).toContain("Frequently Asked Questions");
    // Tokyo Skytree official ticket page (variable pricing from April 1, 2026).
    expect(html).toContain("From ¥1,800");
    expect(html).toContain("¥500 more each");
    // Tokyo Tower official fee page.
    expect(html).toContain("Main Deck (150 m)");
    expect(html).toContain("¥3,300 online");
    expect(html).toContain("/contact?tour=asakusa#inquiry-form");
    const links = helmet?.link.toString() ?? "";
    expect(links).toContain(`https://tanuki-tabi-travel.com${SLUG}`);
    const title = helmet?.title.toString() ?? "";
    expect(title).toContain("Tokyo Skytree vs Tokyo Tower 2027");
  });

  it("keeps the title and description within the SEO limits", () => {
    const src = readFileSync(path.resolve(__dirname, "TokyoSkytreeVsTokyoTower.tsx"), "utf8");
    const title = src.match(/title="([^"]+)"\n\s+description=/)?.[1] ?? "";
    const description = src.match(/description="([^"]+)"/)?.[1] ?? "";
    expect(title.length).toBeGreaterThan(0);
    expect(title.length).toBeLessThanOrEqual(60);
    expect(description.length).toBeGreaterThan(0);
    expect(description.length).toBeLessThanOrEqual(155);
  });

  it("is listed in the blog index and the sitemap, and two related guides link to it", () => {
    const root = path.resolve(__dirname, "../../..");
    const index = readFileSync(path.join(root, "src/pages/blog/BlogIndex.tsx"), "utf8");
    const sitemap = readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
    expect(index).toContain('slug: "tokyo-skytree-vs-tokyo-tower"');
    expect(sitemap).toContain(`https://tanuki-tabi-travel.com${SLUG}</loc>`);
    for (const from of ["/blog/rainy-day-tokyo", "/blog/tokyo-3-day-itinerary"]) {
      const { html } = render(from);
      expect(html).toContain(`href="${SLUG}"`);
    }
  });
});
