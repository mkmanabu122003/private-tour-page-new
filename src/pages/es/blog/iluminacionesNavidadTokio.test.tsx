// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

// Renders the article through the same entry point the prerender step uses,
// so a page that fails to render (or falls through to the 404 page) fails CI.
const NOT_FOUND = ["Oops! Page not found", "Tour not found", "Página no encontrada"];

const renderPage = (url: string) => {
  const { html } = render(url);
  for (const marker of NOT_FOUND) expect(html).not.toContain(marker);
  return html;
};

describe("Luces de Navidad en Tokio (ES)", () => {
  it("renders with its sections, FAQ and Spanish contact link", () => {
    const html = renderPage("/es/blog/iluminaciones-navidad-tokio");
    expect(html).toContain("Luces de Navidad en Tokio 2026: Las Mejores Iluminaciones de Invierno");
    expect(html).toContain("Preguntas Frecuentes");
    expect(html).toContain("14 de febrero de 2027");
    expect(html).toContain("/es/contact?tour=tokyo-night-tour#inquiry-form");
    // Shared parts follow the page language: no English labels or English tour links.
    expect(html).not.toContain("Book Now");
    expect(html).not.toContain('href="/tours/');
  });

  it("links to the English article and back via the hreflang links in the helmet", () => {
    for (const url of ["/es/blog/iluminaciones-navidad-tokio", "/blog/tokyo-winter-illuminations"]) {
      const { helmet } = render(url);
      const links = helmet?.link.toString() ?? "";
      expect(links).toContain("https://tanuki-tabi-travel.com/es/blog/iluminaciones-navidad-tokio");
      expect(links).toContain("https://tanuki-tabi-travel.com/blog/tokyo-winter-illuminations");
    }
  });

  it("is listed in the Spanish blog index and the sitemap", () => {
    const root = path.resolve(__dirname, "../../../..");
    const index = readFileSync(path.join(root, "src/pages/es/blog/EsBlogIndex.tsx"), "utf8");
    const sitemap = readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
    expect(index).toContain('slug: "iluminaciones-navidad-tokio"');
    expect(sitemap).toContain("https://tanuki-tabi-travel.com/es/blog/iluminaciones-navidad-tokio</loc>");
  });
});
