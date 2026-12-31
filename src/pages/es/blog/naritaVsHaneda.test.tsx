// @vitest-environment node
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

// Renders the article through the same entry point the prerender step uses,
// so a page that fails to render (or falls through to the 404 page) fails CI.
const NOT_FOUND = ["Oops! Page not found", "Tour not found", "Página no encontrada"];
const html = (url: string) => render(url).html.replace(/<!-- -->/g, "");

describe("Narita o Haneda (ES)", () => {
  it("renders with the operators' fares, FAQ and Spanish contact link", () => {
    const page = html("/es/blog/narita-vs-haneda");
    for (const marker of NOT_FOUND) expect(page).not.toContain(marker);
    expect(page).toContain("Narita o Haneda: ¿Qué Aeropuerto de Tokio Elegir?");
    expect(page).toContain("Preguntas Frecuentes");
    // Fares checked on each operator's site, December 2026.
    expect(page).toContain("2.470 yenes");
    expect(page).toContain("3.600 yenes");
    expect(page).toContain("1.400 yenes");
    expect(page).toContain("/es/contact?tour=custom#inquiry-form");
    expect(page).not.toContain("Book Now");
    expect(page).not.toContain('href="/tours/');
  });

  it("English article uses the same Narita bus and N'EX fares", () => {
    const page = html("/blog/narita-vs-haneda");
    expect(page).toContain("¥3,600");
    expect(page).toContain("¥3,330");
    expect(page).not.toContain("¥3,200");
    expect(page).not.toContain("Peach, ZIPAIR, AirAsia, Scoot");
  });

  it("English article has the verified last trains and taxi fares, and none of the old unverified claims", () => {
    const page = html("/blog/narita-vs-haneda");
    for (const marker of NOT_FOUND) expect(page).not.toContain(marker);
    // Operators' pages, December 24, 2026.
    expect(page).toContain("12:08 AM Keikyu");
    expect(page).toContain("12:10 AM Monorail");
    expect(page).toContain("¥31,500–32,500");
    expect(page).toContain("joint kiosks");
    // Removed: unsourced averages, wrong last trains, a stop the N'EX doesn't serve, old taxi ranges.
    for (const old of ["48 minutes", "under 5 minutes", "express lane", "23:44", "23:48", "Shinjuku, Ikebukuro, and Yokohama", "¥28,770", "¥6,000", "AirAsia"]) {
      expect(page).not.toContain(old);
    }
  });

  it("English FAQ text and its JSON-LD are the same", () => {
    const page = html("/blog/narita-vs-haneda");
    const ld = [...page.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
      .map((m) => JSON.parse(m[1]))
      .find((d) => d["@type"] === "FAQPage");
    expect(ld.mainEntity).toHaveLength(8);
    const text = page
      .replace(/<script.*?<\/script>/gs, "")
      .replace(/&#x27;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, "&");
    for (const item of ld.mainEntity) {
      expect(text).toContain(item.name);
      expect(text).toContain(item.acceptedAnswer.text);
    }
  });

  it("both articles carry the dated train disruption notice", () => {
    expect(html("/blog/narita-vs-haneda")).toContain("checked on the morning of December 25, 2026");
    expect(html("/es/blog/narita-vs-haneda")).toContain("revisado la mañana del 25 de diciembre de 2026");
  });
});
