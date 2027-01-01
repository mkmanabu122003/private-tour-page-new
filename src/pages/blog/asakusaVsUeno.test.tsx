// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

// Renders the article through the same entry point the prerender step uses,
// so a page that fails to render (or falls through to the 404 page) fails CI.
const NOT_FOUND = ["Oops! Page not found", "Tour not found"];
const SLUG = "/blog/asakusa-vs-ueno";

describe("Asakusa vs Ueno article", () => {
  it("renders with the official hours and prices, the FAQ and the contact link", () => {
    const { html, helmet } = render(SLUG);
    for (const marker of NOT_FOUND) expect(html).not.toContain(marker);
    expect(html).toContain("Asakusa vs Ueno: Which to Visit First in 2027");
    expect(html).toContain("Frequently Asked Questions");
    // Senso-ji main hall opens 30 minutes later from October to March.
    expect(html).toContain("opening at 6:30 AM from October to March");
    // Ueno Zoo has had no giant pandas since January 2026.
    expect(html).toContain("Are there still pandas at Ueno Zoo?");
    expect(html).toContain("doesn&#x27;t keep giant pandas");
    expect(html).toContain("/contact?tour=custom#inquiry-form");
    const links = helmet?.link.toString() ?? "";
    expect(links).toContain(`https://tanuki-tabi-travel.com${SLUG}`);
    const title = helmet?.title.toString() ?? "";
    expect(title).toContain("Asakusa vs Ueno 2027");
  });

  it("keeps the title and description within the SEO limits", () => {
    const src = readFileSync(path.resolve(__dirname, "AsakusaVsUeno.tsx"), "utf8");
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
    expect(index).toContain('slug: "asakusa-vs-ueno"');
    expect(sitemap).toContain(`https://tanuki-tabi-travel.com${SLUG}</loc>`);
    for (const from of ["/blog/asakusa-guide", "/blog/where-to-stay-in-tokyo-area-guide"]) {
      const { html } = render(from);
      expect(html).toContain(`href="${SLUG}"`);
    }
  });
});
