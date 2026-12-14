// @vitest-environment node
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

// Renders the article through the same entry point the prerender step uses,
// so a page that fails to render (or falls through to the 404 page) fails CI.
const NOT_FOUND = ["Oops! Page not found", "Tour not found"];

describe("Where to stay near Shibamata article", () => {
  it("renders with its sections, FAQ, disclosure and contact link", () => {
    const { html, helmet } = render("/blog/stay-near-shibamata");
    for (const marker of NOT_FOUND) expect(html).not.toContain(marker);
    expect(html).toContain("Where to Stay Near Shibamata: A Base in Old Tokyo");
    expect(html).toContain("Frequently Asked Questions");
    expect(html).toContain("No referral fees or other payments are involved");
    expect(html).toContain("M130057084");
    expect(html).toContain("/contact?tour=custom#inquiry-form");
    const links = helmet?.link.toString() ?? "";
    expect(links).toContain("https://tanuki-tabi-travel.com/blog/stay-near-shibamata");
  });

  it("credits the inn's photos and links to its official site", () => {
    const { html } = render("/blog/stay-near-shibamata");
    expect(html).toContain("https://tokyo-kanamachi-inn.tri-as.co.jp/en/");
    expect(html).toContain("/images/blog/kanamachi-inn-living-room-1.webp");
    expect(html).toContain("/images/blog/kanamachi-inn-exterior-entrance.webp");
    expect(html).not.toContain("tokyo-kanamachi-inn.tri-as.co.jp/img/");
    expect(html).toContain("used with the owner");
  });

  it("serves the inn's photos from this site for the hero, the blog card and the share image", () => {
    const root0 = path.resolve(__dirname, "../../..");
    for (const f of ["living-room-1", "living-room-2", "kitchen", "bedroom", "bathroom", "exterior-entrance"]) {
      expect(existsSync(path.join(root0, `public/images/blog/kanamachi-inn-${f}.webp`))).toBe(true);
    }
    expect(existsSync(path.join(root0, "public/images/og/kanamachi-inn.jpg"))).toBe(true);
    const { html, helmet } = render("/blog/stay-near-shibamata");
    expect(html).not.toContain("asakusa-backstreet-local");
    const meta = helmet?.meta.toString() ?? "";
    expect(meta).toContain("https://tanuki-tabi-travel.com/images/og/kanamachi-inn.jpg");
    const root = path.resolve(__dirname, "../../..");
    const index = readFileSync(path.join(root, "src/pages/blog/BlogIndex.tsx"), "utf8");
    const entry = index.slice(index.indexOf('slug: "stay-near-shibamata"'));
    expect(entry.slice(0, entry.indexOf("},"))).toContain("/images/blog/kanamachi-inn-living-room-1.webp");
  });

  it("is listed in the blog index and the sitemap, and linked from the shitamachi guide", () => {
    const root = path.resolve(__dirname, "../../..");
    const index = readFileSync(path.join(root, "src/pages/blog/BlogIndex.tsx"), "utf8");
    const sitemap = readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
    expect(index).toContain('slug: "stay-near-shibamata"');
    expect(sitemap).toContain("https://tanuki-tabi-travel.com/blog/stay-near-shibamata</loc>");
    const { html } = render("/blog/old-tokyo-shitamachi");
    expect(html).toContain('href="/blog/stay-near-shibamata"');
  });
});
