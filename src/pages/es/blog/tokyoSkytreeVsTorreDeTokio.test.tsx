// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

// Renders the article through the same entry point the prerender step uses,
// so a page that fails to render (or falls through to the 404 page) fails CI.
const NOT_FOUND = ["Oops! Page not found", "Tour not found", "Página no encontrada"];
const SLUG = "/es/blog/tokyo-skytree-vs-torre-de-tokio";
const EN_SLUG = "/blog/tokyo-skytree-vs-tokyo-tower";
const root = path.resolve(__dirname, "../../../..");

describe("Tokyo Skytree o Torre de Tokio (ES)", () => {
  it("renders with the official prices, FAQ and Spanish contact link", () => {
    const { html } = render(SLUG);
    for (const marker of NOT_FOUND) expect(html).not.toContain(marker);
    expect(html).toContain("Tokyo Skytree o Torre de Tokio: ¿Cuál Elegir en 2027?");
    expect(html).toContain("Preguntas Frecuentes");
    expect(html).toContain("Desde ¥1,800");
    expect(html).toContain("¥3,300 en línea");
    expect(html).toContain("/es/contact?tour=asakusa#inquiry-form");
    // Shared parts follow the page language: no English labels or English tour links.
    expect(html).not.toContain("Book Now");
    expect(html).not.toContain('href="/tours/');
  });

  it("is connected to the English article by hreflang in both directions", () => {
    for (const url of [SLUG, EN_SLUG]) {
      const links = render(url).helmet?.link.toString() ?? "";
      expect(links).toContain(`https://tanuki-tabi-travel.com${SLUG}`);
      expect(links).toContain(`https://tanuki-tabi-travel.com${EN_SLUG}`);
    }
  });

  it("keeps the title and description within the SEO limits", () => {
    const src = readFileSync(path.join(root, "src/pages/es/blog/EsTokyoSkytreeVsTorreDeTokio.tsx"), "utf8");
    const title = src.match(/title="([^"]+)"\n\s+description=/)?.[1] ?? "";
    const description = src.match(/description="([^"]+)"/)?.[1] ?? "";
    expect(title.length).toBeGreaterThan(0);
    expect(title.length).toBeLessThanOrEqual(60);
    expect(description.length).toBeGreaterThan(0);
    expect(description.length).toBeLessThanOrEqual(155);
  });

  it("is listed in the Spanish index and the sitemap, and two related guides link to it", () => {
    const index = readFileSync(path.join(root, "src/pages/es/blog/EsBlogIndex.tsx"), "utf8");
    const sitemap = readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
    expect(index).toContain('slug: "tokyo-skytree-vs-torre-de-tokio"');
    expect(sitemap).toContain(`https://tanuki-tabi-travel.com${SLUG}</loc>`);
    for (const from of ["/es/blog/dia-de-lluvia-en-tokio", "/es/blog/itinerario-tokio-3-dias"]) {
      expect(render(from).html).toContain(`href="${SLUG}"`);
    }
  });
});
