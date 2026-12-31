// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";
import { PEAK_SEASON } from "@/data/tourPrices";

// Renders the article through the same entry point the prerender step uses,
// so a page that fails to render (or falls through to the 404 page) fails CI.
const NOT_FOUND = ["Oops! Page not found", "Tour not found", "Página no encontrada"];

describe("Tokio en abril (ES)", () => {
  it("renders with its official figures, FAQ and Spanish contact link", () => {
    const { html } = render("/es/blog/tokio-en-abril");
    for (const marker of NOT_FOUND) expect(html).not.toContain(marker);
    expect(html).toContain("Tokio en Abril 2027: Clima, Flores y Golden Week");
    expect(html).toContain("Preguntas Frecuentes");
    // JMA 1991–2020 normals, NAOJ sunset times, Cabinet Office holidays.
    expect(html).toContain("14.3 °C");
    expect(html).toContain("133.7 mm");
    expect(html).toContain("18:26");
    expect(html).toContain("Jueves 29 de abril");
    expect(html).toContain("/es/contact?tour=yanaka#inquiry-form");
    // Shared parts follow the page language: no English labels or English tour links.
    expect(html).not.toContain("Book Now");
    expect(html).not.toContain('href="/tours/');
  });

  it("matches the cherry blossom surcharge window in peakSeason.json", () => {
    const blossom = PEAK_SEASON.windows.find((w) => w.start.startsWith("03-"));
    expect(blossom?.end).toBe("04-10");
    const { html } = render("/es/blog/tokio-en-abril");
    const text = html.replace(/<!-- -->/g, "");
    expect(text).toContain(`${PEAK_SEASON.surchargePercent}% más hasta el 10 de abril`);
    expect(text).toContain("Desde el 11 de abril se aplican los precios normales");
  });

  it("gives weekdays that match the 2027 calendar", () => {
    const { html } = render("/es/blog/tokio-en-abril");
    const days = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
    const rows = [...html.matchAll(/(Dom|Lun|Mar|Mié|Jue|Vie|Sáb) (\d{1,2}) abr/g)];
    expect(rows.length).toBeGreaterThanOrEqual(7);
    for (const [, day, date] of rows) {
      expect(day).toBe(days[new Date(Date.UTC(2027, 3, Number(date))).getUTCDay()]);
    }
  });

  it("is linked from related guides and listed in the Spanish blog index and the sitemap", () => {
    expect(render("/es/blog/tokio-en-febrero").html).toContain('href="/es/blog/tokio-en-abril"');
    expect(render("/es/blog/mejor-epoca-visitar-tokio").html).toContain('href="/es/blog/tokio-en-abril"');
    const root = path.resolve(__dirname, "../../../..");
    const index = readFileSync(path.join(root, "src/pages/es/blog/EsBlogIndex.tsx"), "utf8");
    const sitemap = readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
    expect(index).toContain('slug: "tokio-en-abril"');
    expect(sitemap).toContain("https://tanuki-tabi-travel.com/es/blog/tokio-en-abril</loc>");
  });
});
