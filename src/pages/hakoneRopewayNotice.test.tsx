// @vitest-environment node
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

// Hakone Ropeway maintenance, January 12 to February 26, 2027 (Odakyu Hakone notice).
// Delete this file together with src/components/blog/HakoneRopewayNotice.tsx.
const html = (url: string) => render(url).html.replace(/<!-- -->/g, "");

const EN = [
  "/blog/kawaguchiko-vs-hakone-for-mt-fuji",
  "/blog/hakone-day-trip-guide-vs-solo",
  "/blog/hakone-vs-nikko-day-trip",
  "/blog/is-hakone-worth-visiting",
  "/blog/kamakura-vs-hakone-vs-nikko-day-trip",
  "/blog/private-mount-fuji-tour-2026",
];
const ES = [
  "/es/blog/kawaguchiko-vs-hakone-monte-fuji",
  "/es/blog/excursion-hakone-desde-tokio",
  "/es/blog/hakone-vs-nikko-excursion",
  "/es/blog/vale-la-pena-visitar-hakone",
  "/es/blog/comparativa-excursiones",
  "/es/blog/tour-privado-monte-fuji-2026",
];

describe("Hakone Ropeway maintenance notice", () => {
  it.each(EN)("%s warns about the closed section", (url) => {
    const page = html(url);
    expect(page).toContain("Ropeway works, January 12 to February 26, 2027");
    expect(page).toContain("Togendai–Ubako–Owakudani");
  });

  it.each(ES)("%s warns about the closed section", (url) => {
    const page = html(url);
    expect(page).toContain("Obras en el teleférico, del 12 de enero al 26 de febrero de 2027");
    expect(page).toContain("Togendai–Ubako–Owakudani");
  });
});

describe("Kawaguchiko vs Hakone figures", () => {
  it("English and Spanish pages show the official figures, not the old estimates", () => {
    const en = html("/blog/kawaguchiko-vs-hakone-for-mt-fuji");
    const es = html("/es/blog/kawaguchiko-vs-hakone-monte-fuji");
    expect(en).toContain("830 meters");
    expect(en).toContain("61–79%");
    expect(en).toContain("¥8,400");
    expect(en).not.toMatch(/60-70%|Ferris wheel|~¥4,500/);
    expect(es).toContain("830 metros");
    expect(es).toContain("61–79 %");
    expect(es).toContain("¥8.400");
    expect(es).not.toMatch(/60-70%|~¥4\.500/);
  });

  it("the Mt. Fuji guide quotes the current Fuji Excursion fare", () => {
    const page = html("/blog/mount-fuji-from-tokyo");
    expect(page).toContain("¥4,200");
    expect(page).not.toContain("¥4,130");
  });
});
