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
  it("do not repeat corrected errors", () => {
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
      /¥500-1[,.]500/,
      /under the train tracks/,
      /bajo las vías del tren/,
      /and Odakyu department stores/,
      /Takashimaya y Odakyu/,
    ];
    const night = ["/blog/best-tokyo-night-tour-2026", "/es/blog/mejor-tour-nocturno-tokio-2026"];
    for (const url of [...EN, ...ES, ...night]) {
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

describe("Observation deck, garden and FAQ data", () => {
  it("give the south deck, north deck and garden hours", () => {
    expect(html(EN[0])).toContain("9:30 AM - 10:00 PM (last entry 9:30 PM)");
    expect(html(EN[1])).toContain("closes at 5:30 PM (last entry 5 PM)");
    expect(html(ES[1])).toContain("cierra a las 5:30 PM (última entrada a las 5 PM)");
    expect(html(ES[0])).toContain("los días en que cierra el sur, abre hasta las 22:00");
    expect(html(EN[0])).toContain("except June 11 to July 31");
  });

  it("keep the FAQ structured data identical to the visible answers", () => {
    const plain = (t: string) =>
      t
        .replace(/<[^>]+>/g, "")
        .replace(/&#x27;/g, "'")
        .replace(/&quot;/g, '"')
        .replace(/&amp;/g, "&")
        .replace(/\s+/g, " ");
    for (const url of [EN[0], EN[1], ES[0], ES[1]]) {
      const page = html(url);
      const scripts = [...page.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
      const faq = scripts.map((m) => JSON.parse(m[1])).find((d) => d["@type"] === "FAQPage");
      expect(faq, url).toBeTruthy();
      const body = plain(page.replace(/<script[\s\S]*?<\/script>/g, ""));
      for (const item of faq.mainEntity) {
        expect(body, url).toContain(item.name);
        expect(body, url).toContain(item.acceptedAnswer.text);
      }
    }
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
