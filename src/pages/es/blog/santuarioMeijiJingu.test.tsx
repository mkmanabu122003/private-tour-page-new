// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

// Renders the article through the same entry point the prerender step uses,
// so a page that fails to render (or falls through to the 404 page) fails CI.
const NOT_FOUND = ["Oops! Page not found", "Tour not found", "Página no encontrada"];
const SLUG = "/es/blog/santuario-meiji-jingu-tokio";
const EN_SLUG = "/blog/meiji-jingu-shrine-guide";
const html = (url: string) => render(url).html.replace(/<!-- -->/g, "");

const to24h = (time: string) => {
  const [, h, m, half] = time.match(/^(\d+):(\d+) (AM|PM)$/) ?? [];
  return `${half === "PM" ? Number(h) + 12 : Number(h)}:${m}`;
};

describe("Santuario Meiji Jingu (ES)", () => {
  it("renders with the official hours, fees, FAQ and Spanish contact link", () => {
    const page = html(SLUG);
    for (const marker of NOT_FOUND) expect(page).not.toContain(marker);
    expect(page).toContain("Santuario Meiji Jingu 2027: Horarios, Etiqueta y Qué Ver");
    expect(page).toContain("Preguntas Frecuentes");
    expect(page).toContain("1.000 yenes");
    expect(page).toContain("500 yenes");
    expect(page).toContain("/es/contact?tour=shibuya-harajuku#inquiry-form");
    expect(page).not.toContain("Book Now");
    expect(page).not.toContain('href="/tours/');
  });

  it("lists the same gate hours as the English guide", () => {
    const row = /<td class="scenario">[^<]+<\/td><td>(\d+:\d+(?: [AP]M)?)<\/td><td>(\d+:\d+(?: [AP]M)?)<\/td>/g;
    const es = [...html(SLUG).matchAll(row)].map((m) => [m[1], m[2]]);
    const en = [...html(EN_SLUG).matchAll(row)].map((m) => [to24h(m[1]), to24h(m[2])]);
    expect(es).toHaveLength(12);
    expect(es).toEqual(en);
  });

  it("is paired with the English guide by hreflang in both directions", () => {
    for (const url of [SLUG, EN_SLUG]) {
      const links = render(url).helmet?.link.toString() ?? "";
      expect(links).toContain(`https://tanuki-tabi-travel.com${SLUG}`);
      expect(links).toContain(`https://tanuki-tabi-travel.com${EN_SLUG}`);
    }
  });

  it("keeps the title and description within the SEO limits", () => {
    const src = readFileSync(path.resolve(__dirname, "EsSantuarioMeijiJingu.tsx"), "utf8");
    const title = src.match(/title="([^"]+)"\n\s+description=/)?.[1] ?? "";
    const description = src.match(/description="([^"]+)"/)?.[1] ?? "";
    expect(title.length).toBeGreaterThan(0);
    expect(title.length).toBeLessThanOrEqual(60);
    expect(description.length).toBeGreaterThan(0);
    expect(description.length).toBeLessThanOrEqual(155);
  });

  it("is listed in the blog index and the sitemap, and related guides link to it", () => {
    const root = path.resolve(__dirname, "../../../..");
    const sitemap = readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
    expect(sitemap).toContain(`https://tanuki-tabi-travel.com${SLUG}</loc>`);
    for (const from of ["/es/blog", "/es/blog/guia-shibuya-harajuku", "/es/blog/ano-nuevo-en-tokio", "/es/blog/etiqueta-templos-santuarios"]) {
      expect(html(from)).toContain(`href="${SLUG}"`);
    }
  });
});
