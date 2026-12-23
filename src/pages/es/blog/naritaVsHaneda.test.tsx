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
});
