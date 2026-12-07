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

describe("Año Nuevo en Tokio (ES)", () => {
  it("renders with its sections, FAQ and Spanish contact link", () => {
    const html = renderPage("/es/blog/ano-nuevo-en-tokio");
    expect(html).toContain("Año Nuevo en Tokio 2027: Hatsumode, Trenes y Qué Está Abierto");
    expect(html).toContain("Preguntas Frecuentes");
    expect(html).toContain("2 de enero de 2027");
    expect(html).toContain("/es/contact?tour=asakusa#inquiry-form");
  });

  it("links to the English article and back via the hreflang links in the helmet", () => {
    for (const url of ["/es/blog/ano-nuevo-en-tokio", "/blog/new-year-in-tokyo"]) {
      const { helmet } = render(url);
      const links = helmet?.link.toString() ?? "";
      expect(links).toContain("https://tanuki-tabi-travel.com/es/blog/ano-nuevo-en-tokio");
      expect(links).toContain("https://tanuki-tabi-travel.com/blog/new-year-in-tokyo");
    }
  });

  it("is listed in the Spanish blog index and the sitemap", () => {
    const root = path.resolve(__dirname, "../../../..");
    const index = readFileSync(path.join(root, "src/pages/es/blog/EsBlogIndex.tsx"), "utf8");
    const sitemap = readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
    expect(index).toContain('slug: "ano-nuevo-en-tokio"');
    expect(sitemap).toContain("https://tanuki-tabi-travel.com/es/blog/ano-nuevo-en-tokio</loc>");
  });
});
