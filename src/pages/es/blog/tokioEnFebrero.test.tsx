// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";
import { PEAK_SEASON } from "@/data/tourPrices";

// Renders the article through the same entry point the prerender step uses,
// so a page that fails to render (or falls through to the 404 page) fails CI.
const NOT_FOUND = ["Oops! Page not found", "Tour not found", "Página no encontrada"];

describe("Tokio en febrero (ES)", () => {
  it("renders with its official dates, FAQ and Spanish contact link", () => {
    const { html } = render("/es/blog/tokio-en-febrero");
    for (const marker of NOT_FOUND) expect(html).not.toContain(marker);
    expect(html).toContain("Tokio en Febrero 2027: Clima, Eventos y Qué Ver");
    expect(html).toContain("Preguntas Frecuentes");
    // JMA 1991–2020 normals, NAOJ sunset times, Cabinet Office holidays.
    expect(html).toContain("6.1 °C");
    expect(html).toContain("17:08");
    expect(html).toContain("Martes 23 de febrero");
    expect(html).toContain("/es/contact?tour=asakusa#inquiry-form");
    // Shared parts follow the page language: no English labels or English tour links.
    expect(html).not.toContain("Book Now");
    expect(html).not.toContain('href="/tours/');
  });

  it("says February is outside the peak-season surcharge, matching peakSeason.json", () => {
    for (const w of PEAK_SEASON.windows) {
      expect(w.start.startsWith("02-") || w.end.startsWith("02-")).toBe(false);
    }
    const { html } = render("/es/blog/tokio-en-febrero");
    expect(html).toContain("se aplican los precios normales");
  });

  it("links to the English article and back via the hreflang links in the helmet", () => {
    for (const url of ["/es/blog/tokio-en-febrero", "/blog/tokyo-in-february"]) {
      const { helmet } = render(url);
      const links = helmet?.link.toString() ?? "";
      expect(links).toContain("https://tanuki-tabi-travel.com/es/blog/tokio-en-febrero");
      expect(links).toContain("https://tanuki-tabi-travel.com/blog/tokyo-in-february");
    }
  });

  it("is linked from the January guide and listed in the Spanish blog index and the sitemap", () => {
    expect(render("/es/blog/tokio-en-enero").html).toContain('href="/es/blog/tokio-en-febrero"');
    const root = path.resolve(__dirname, "../../../..");
    const index = readFileSync(path.join(root, "src/pages/es/blog/EsBlogIndex.tsx"), "utf8");
    const sitemap = readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
    expect(index).toContain('slug: "tokio-en-febrero"');
    expect(sitemap).toContain("https://tanuki-tabi-travel.com/es/blog/tokio-en-febrero</loc>");
  });
});
