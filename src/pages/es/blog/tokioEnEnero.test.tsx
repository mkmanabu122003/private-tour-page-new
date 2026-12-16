// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";
import { PEAK_SEASON } from "@/data/tourPrices";

// Renders the article through the same entry point the prerender step uses,
// so a page that fails to render (or falls through to the 404 page) fails CI.
const NOT_FOUND = ["Oops! Page not found", "Tour not found", "Página no encontrada"];

describe("Tokio en enero (ES)", () => {
  it("renders with its official dates, FAQ and Spanish contact link", () => {
    const { html } = render("/es/blog/tokio-en-enero");
    for (const marker of NOT_FOUND) expect(html).not.toContain(marker);
    expect(html).toContain("Tokio en Enero 2027: Clima, Eventos y Qué Está Abierto");
    expect(html).toContain("Preguntas Frecuentes");
    // JMA 1991–2020 normals, NAOJ sunset times, Cabinet Office holidays.
    expect(html).toContain("5.4 °C");
    expect(html).toContain("16:38");
    expect(html).toContain("Lunes 11 de enero");
    expect(html).toContain("/es/contact?tour=asakusa#inquiry-form");
    // Shared parts follow the page language: no English labels or English tour links.
    expect(html).not.toContain("Book Now");
    expect(html).not.toContain('href="/tours/');
  });

  it("says January is outside the peak-season surcharge, matching peakSeason.json", () => {
    for (const w of PEAK_SEASON.windows) {
      expect(w.start.startsWith("01-") || w.end.startsWith("01-")).toBe(false);
    }
    const { html } = render("/es/blog/tokio-en-enero");
    expect(html).toContain("se aplican los precios normales");
  });

  it("links to the English article and back via the hreflang links in the helmet", () => {
    for (const url of ["/es/blog/tokio-en-enero", "/blog/tokyo-in-january"]) {
      const { helmet } = render(url);
      const links = helmet?.link.toString() ?? "";
      expect(links).toContain("https://tanuki-tabi-travel.com/es/blog/tokio-en-enero");
      expect(links).toContain("https://tanuki-tabi-travel.com/blog/tokyo-in-january");
    }
  });

  it("is listed in the Spanish blog index and the sitemap", () => {
    const root = path.resolve(__dirname, "../../../..");
    const index = readFileSync(path.join(root, "src/pages/es/blog/EsBlogIndex.tsx"), "utf8");
    const sitemap = readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
    expect(index).toContain('slug: "tokio-en-enero"');
    expect(sitemap).toContain("https://tanuki-tabi-travel.com/es/blog/tokio-en-enero</loc>");
  });
});
