// @vitest-environment node
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

// Facts checked on December 30, 2026 against Senso-ji, Asakusa Shrine, Taito City,
// Tobu and Tokyo Metro pages. These guards keep the old errors from coming back.
const html = (url: string) => render(url).html.replace(/<!-- -->/g, "");
const EN = ["/blog/asakusa-guide", "/blog/senso-ji-most-visited-temple"];
const ES = [
  "/es/blog/asakusa-tokio-guia",
  "/es/blog/guia-asakusa",
  "/es/blog/guia-asakusa-completa",
  "/es/blog/sensoji-templo-mas-visitado",
];

describe("Asakusa and Senso-ji articles", () => {
  it("do not repeat claims the official pages contradict", () => {
    const wrong = [
      /ten-minute walk across the Sumida/i,
      /Skytree(:<\/strong>)?[^.<]{0,20}\b10 min(utos)? a pie/,
      /right next to the five-story pagoda/,
      /justo al lado de la pagoda de cinco pisos/,
      /lantern was donated by/,
      /farolillo actual fue donado/,
      /west through the quieter residential streets and Nitenmon/,
      /oeste a través de las calles residenciales más tranquilas y la Puerta Nitenmon/,
      /covered sections of Nakamise/i,
      /secciones cubiertas de Nakamise/i,
      /around ¥300/,
      /2[.,]8 mill/,
    ];
    for (const url of [...EN, ...ES]) {
      const page = html(url);
      expect(page.length).toBeGreaterThan(5000);
      for (const pattern of wrong) expect(page, `${url} ${pattern}`).not.toMatch(pattern);
    }
  });

  it("give the 2027 Sanja Matsuri dates from Asakusa Shrine", () => {
    expect(html("/blog/asakusa-guide")).toContain("Friday, May 14 to Sunday, May 16");
    expect(html("/es/blog/guia-asakusa-completa")).toContain("del 14 al 16 de mayo de 2027");
    expect(html("/es/blog/guia-asakusa")).toContain("del 14 al 16 de mayo en 2027");
  });

  it("say that the Denboin garden is normally closed", () => {
    for (const url of EN) expect(html(url)).toContain("not normally open to the public");
    for (const url of ["/es/blog/guia-asakusa", "/es/blog/sensoji-templo-mas-visitado"]) {
      expect(html(url)).toContain("No suele estar abierto al público");
    }
  });
});
