// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

// Renders the article through the same entry point the prerender step uses,
// so a page that fails to render (or falls through to the 404 page) fails CI.
const NOT_FOUND = ["Oops! Page not found", "Tour not found"];
const SLUG = "/blog/meiji-jingu-shrine-guide";

describe("Meiji Jingu shrine guide", () => {
  it("renders with the official gate hours, fees, FAQ and Shibuya-Harajuku contact link", () => {
    const { html, helmet } = render(SLUG);
    for (const marker of NOT_FOUND) expect(html).not.toContain(marker);
    expect(html).toContain("Meiji Jingu Shrine Guide 2027: Hours, Etiquette and What to See");
    expect(html).toContain("Frequently Asked Questions");
    // Meiji Jingu official "How to visit" page: January and December gate times.
    expect(html).toContain("6:40 AM");
    expect(html).toContain("4:20 PM");
    expect(html).toContain("4:00 PM");
    // Official museum and garden pages.
    expect(html).toContain("¥1,000");
    expect(html).toContain("¥500 maintenance contribution");
    expect(html).toContain("/contact?tour=shibuya-harajuku#inquiry-form");
    const links = helmet?.link.toString() ?? "";
    expect(links).toContain(`https://tanuki-tabi-travel.com${SLUG}`);
    const title = helmet?.title.toString() ?? "";
    expect(title).toContain("Meiji Jingu Shrine Guide 2027");
  });

  it("lists all twelve months in the gate-hours table", () => {
    const { html } = render(SLUG);
    for (const month of ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]) {
      expect(html).toContain(`<td class="scenario">${month}</td>`);
    }
  });

  it("keeps the title and description within the SEO limits", () => {
    const src = readFileSync(path.resolve(__dirname, "MeijiJinguShrineGuide.tsx"), "utf8");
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
    expect(index).toContain('slug: "meiji-jingu-shrine-guide"');
    expect(sitemap).toContain(`https://tanuki-tabi-travel.com${SLUG}</loc>`);
    for (const from of ["/blog/shibuya-harajuku-guide", "/blog/new-year-in-tokyo"]) {
      const { html } = render(from);
      expect(html).toContain(`href="${SLUG}"`);
    }
  });
});
