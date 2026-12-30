// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

// Facts checked on December 30-31, 2026 against Shibuya Sky, MAGNET by SHIBUYA109, the
// Tokyo Metropolitan Government, Shinjuku Gyoen, JR East and GO TOKYO pages.
// These guards keep the old errors from coming back.
const html = (url: string) => render(url).html.replace(/<!-- -->/g, "");
const EN = ["/blog/harajuku-vs-shibuya-vs-shinjuku", "/blog/shinjuku-guide", "/blog/shibuya-harajuku-guide"];
const ES = ["/es/blog/harajuku-shibuya-shinjuku", "/es/blog/guia-shinjuku", "/es/blog/guia-shibuya-harajuku"];

describe("Harajuku, Shibuya and Shinjuku articles", () => {
  it("do not repeat claims the official pages contradict", () => {
    const wrong = [
      /11 PM \(north tower\)/,
      /11 PM \(torre norte\)/,
      /torre sur cierra a las 5:30/,
      /south tower closes at 5:30/,
      /Mag(&#x27;|')s Park/,
      /Nicolas G\. Hayek/,
      /Mikkeller/,
      /only one stop apart/,
      /una sola parada en la línea JR Yamanote/,
      /Guinness/,
      /7 minutes, ¥160/,
      /shinjuku-gyoen-garden\.webp/,
      /and Odakyu department stores/,
      /Takashimaya y Odakyu/,
    ];
    for (const url of [...EN, ...ES]) {
      const page = html(url);
      expect(page.length).toBeGreaterThan(5000);
      for (const pattern of wrong) expect(page, `${url} ${pattern}`).not.toMatch(pattern);
    }
  });

  it("give the current Shibuya Sky online prices", () => {
    for (const url of [EN[0], EN[2]]) {
      expect(html(url)).toContain("¥2,700");
      expect(html(url)).toContain("¥3,400");
    }
    expect(html(ES[0])).toContain("3.400 yenes");
    expect(html(ES[2])).toContain("¥3.400");
  });
});

describe("Harajuku, Shibuya o Shinjuku (ES)", () => {
  const url = "/es/blog/harajuku-shibuya-shinjuku";

  it("renders with its official figures, FAQ and Spanish links", () => {
    const page = html(url);
    for (const marker of ["Oops! Page not found", "Página no encontrada"]) expect(page).not.toContain(marker);
    expect(page).toContain("Harajuku, Shibuya o Shinjuku: ¿Cuál Elegir?");
    expect(page).toContain("Preguntas Frecuentes");
    expect(page).toContain("199 yenes");
    expect(page).toContain("última entrada a las 21:20");
    expect(page).toContain("/es/contact?tour=custom#inquiry-form");
    expect(page).not.toContain("Book Now");
    expect(page).not.toContain('href="/tours/');
  });

  it("is paired with the English article and listed in the index, guides and sitemap", () => {
    for (const file of ["es/blog/EsHarajukuShibuyaShinjuku.tsx", "blog/HarajukuVsShibuyaVsShinjuku.tsx"]) {
      const source = readFileSync(path.join(process.cwd(), "src/pages", file), "utf8");
      expect(source).toContain('{ lang: "en", path: "/blog/harajuku-vs-shibuya-vs-shinjuku" }');
      expect(source).toContain(`{ lang: "es", path: "${url}" }`);
    }
    for (const from of ["/es/blog", "/es/blog/guia-shinjuku", "/es/blog/guia-shibuya-harajuku"]) {
      expect(html(from), from).toContain(`href="${url}"`);
    }
    const sitemap = readFileSync(path.join(process.cwd(), "public/sitemap.xml"), "utf8");
    expect(sitemap).toContain(`<loc>https://tanuki-tabi-travel.com${url}</loc>`);
  });

  it("links only to Spanish pages that exist", () => {
    const links = [...html(url).matchAll(/href="(\/es\/[^"#?]*)"/g)].map((m) => m[1]);
    expect(links.length).toBeGreaterThan(5);
    for (const link of new Set(links)) {
      expect(render(link).html, link).not.toContain("Página no encontrada");
      expect(render(link).html, link).not.toContain("Oops! Page not found");
    }
  });
});
