// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

// Renders the article through the same entry point the prerender step uses,
// so a page that fails to render (or falls through to the 404 page) fails CI.
const NOT_FOUND = ["Oops! Page not found", "Tour not found"];

describe("Tokyo plum blossoms article", () => {
  it("renders with its sections, FAQ and Yanaka contact link", () => {
    const { html, helmet } = render("/blog/tokyo-plum-blossoms");
    for (const marker of NOT_FOUND) expect(html).not.toContain(marker);
    expect(html).toContain("Plum Blossoms in Tokyo 2027: Where and When to See Ume");
    expect(html).toContain("Frequently Asked Questions");
    expect(html).toContain("Koishikawa Korakuen");
    expect(html).toContain("/contact?tour=yanaka#inquiry-form");
    const links = helmet?.link.toString() ?? "";
    expect(links).toContain("https://tanuki-tabi-travel.com/blog/tokyo-plum-blossoms");
  });

  it("carries the same facts as the Spanish version (peak, night viewing, Hanegi 2027)", () => {
    const { html } = render("/blog/tokyo-plum-blossoms");
    expect(html).toContain("mid-February to early March");
    expect(html).toContain("夜神梅");
    expect(html).toContain("Tokugawa Yorifusa");
    expect(html).toContain("February 6 to 28, 2027");
    const es = render("/es/blog/ciruelos-en-flor-tokio").html;
    expect(es).toContain("del 6 al 28 de febrero de 2027");
  });

  it("gives the announced 2027 dates for the two Metropolitan gardens in both languages", () => {
    const { html } = render("/blog/tokyo-plum-blossoms");
    expect(html).toContain("Feb 6 – 28, 2027");
    expect(html).toContain("Feb 8 – Mar 8 (2026)");
    expect(html).not.toContain("The 2027 festivals hadn&#x27;t been announced yet");
    const es = render("/es/blog/ciruelos-en-flor-tokio").html;
    expect(es).toContain("6 – 28 feb 2027");
    expect(es).not.toContain("Los festivales de 2027 todavía no se habían anunciado");
    const feb = render("/blog/tokyo-in-february").html;
    expect(feb).toContain("Mukojima Hyakkaen and Koishikawa Korakuen Feb 6–28");
  });

  it("is listed in the blog index and the sitemap", () => {
    const root = path.resolve(__dirname, "../../..");
    const index = readFileSync(path.join(root, "src/pages/blog/BlogIndex.tsx"), "utf8");
    const sitemap = readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
    expect(index).toContain('slug: "tokyo-plum-blossoms"');
    expect(sitemap).toContain("https://tanuki-tabi-travel.com/blog/tokyo-plum-blossoms</loc>");
  });
});
