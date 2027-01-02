// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";
import { PEAK_SEASON } from "@/data/tourPrices";

// Renders the article through the same entry point the prerender step uses,
// so a page that fails to render (or falls through to the 404 page) fails CI.
const NOT_FOUND = ["Oops! Page not found", "Tour not found", "Página no encontrada"];
const html = (url: string) => render(url).html.replace(/<!-- -->/g, "");

describe("Tokio en marzo (ES)", () => {
  it("renders with its official figures, FAQ and Spanish contact link", () => {
    const page = html("/es/blog/tokio-en-marzo");
    for (const marker of NOT_FOUND) expect(page).not.toContain(marker);
    expect(page).toContain("Tokio en Marzo 2027: Clima, Cerezos y Semana Santa");
    expect(page).toContain("Preguntas Frecuentes");
    expect(page).toContain("Última actualización: enero de 2027");
    expect(page).toContain("/es/contact?tour=asakusa#inquiry-form");
    // Shared parts follow the page language: no English labels or English tour links.
    expect(page).not.toContain("Book Now");
    expect(page).not.toContain('href="/tours/');
  });

  it("gives the same figures as the English article", () => {
    const es = html("/es/blog/tokio-en-marzo");
    const en = html("/blog/tokyo-in-march");
    const pairs: Array<[string, string]> = [
      ["9.4 °C", "9.4°C"],
      ["116.0 mm", "116.0 mm"],
      ["17:36", "5:36 PM"],
      ["18:01", "6:01 PM"],
      ["plena floración hacia el 27 de marzo", "full bloom around March 27"],
      ["domingo 7 de marzo", "Sunday, March 7"],
      ["40,000", "40,000"],
    ];
    for (const [a, b] of pairs) {
      expect(es).toContain(a);
      expect(en).toContain(b);
    }
  });

  it("states the cherry blossom surcharge exactly as peakSeason.json has it", () => {
    const sakura = PEAK_SEASON.windows.find((w) => w.start === "03-20");
    expect(sakura?.end).toBe("04-10");
    expect(html("/es/blog/tokio-en-marzo")).toContain(
      `${PEAK_SEASON.surchargePercent}% más del 20 de marzo al 10 de abril`,
    );
  });

  it("gives weekdays that match the 2027 calendar", () => {
    const days = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
    const rows = [...html("/es/blog/tokio-en-marzo").matchAll(/(Dom|Lun|Mar|Mié|Jue|Vie|Sáb) (\d{1,2}) mar/g)];
    expect(rows.length).toBeGreaterThanOrEqual(4);
    for (const [, day, date] of rows) {
      expect(day).toBe(days[new Date(Date.UTC(2027, 2, Number(date))).getUTCDay()]);
    }
  });

  it("is linked from related guides and listed in the Spanish blog index and the sitemap", () => {
    for (const url of ["/es/blog/tokio-en-febrero", "/es/blog/tokio-en-abril", "/es/blog/cerezos-en-flor-tokio"]) {
      expect(html(url)).toContain('href="/es/blog/tokio-en-marzo"');
    }
    const root = path.resolve(__dirname, "../../../..");
    const index = readFileSync(path.join(root, "src/pages/es/blog/EsBlogIndex.tsx"), "utf8");
    const sitemap = readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
    expect(index).toContain('slug: "tokio-en-marzo"');
    expect(sitemap).toContain("https://tanuki-tabi-travel.com/es/blog/tokio-en-marzo</loc>");
  });
});
