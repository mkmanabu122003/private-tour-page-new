// @vitest-environment node
import { readFileSync } from "node:fs";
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
    expect(html).toContain("https://tokyo-kanamachi-inn.tri-as.co.jp/img/hero-1600.webp");
    expect(html).toContain("used with the owner");
  });

  it("uses the inn's own photos for the hero, the blog card and the share image", () => {
    const { html, helmet } = render("/blog/stay-near-shibamata");
    expect(html).not.toContain("asakusa-backstreet-local");
    const meta = helmet?.meta.toString() ?? "";
    expect(meta).toContain("https://tokyo-kanamachi-inn.tri-as.co.jp/img/og.jpg");
    const root = path.resolve(__dirname, "../../..");
    const index = readFileSync(path.join(root, "src/pages/blog/BlogIndex.tsx"), "utf8");
    const entry = index.slice(index.indexOf('slug: "stay-near-shibamata"'));
    expect(entry.slice(0, entry.indexOf("},"))).toContain("tokyo-kanamachi-inn.tri-as.co.jp/img/hero-1600.webp");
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
