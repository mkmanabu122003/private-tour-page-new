import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

// Renders these articles through the same entry point the prerender
// step uses, so a page that fails to render (or falls through to the 404
// page) fails CI instead of breaking the Netlify build.
const NOT_FOUND = ["Oops! Page not found", "Tour not found"];

const renderPage = (url: string) => {
  const { html } = render(url);
  for (const marker of NOT_FOUND) expect(html).not.toContain(marker);
  return html;
};

describe("cherry blossom guides (EN/ES) are set up for 2027", () => {
  it("English guide plans for 2027 with the JMA averages", () => {
    const html = renderPage("/blog/tokyo-cherry-blossom-guide");
    expect(html).toContain("When Will Cherry Blossoms Bloom in Tokyo in 2027?");
    expect(html).toContain("March 24");
    expect(html).toContain("March 31");
    expect(html).not.toContain("2026 Cherry Blossom Forecast");
    expect(html).not.toContain("¥800 for 30 minutes");
    expect(html).toContain("/contact?tour=custom#inquiry-form");
  });

  it("Spanish guide matches and shows its FAQ", () => {
    const html = renderPage("/es/blog/cerezos-en-flor-tokio");
    expect(html).toContain("¿Cuándo Florecerán los Cerezos en Tokio en 2027?");
    expect(html).toContain("Preguntas Frecuentes");
    expect(html).toContain("Sección 01");
    expect(html).not.toContain("Pronóstico de Cerezos en Flor en Tokio 2026");
    expect(html).toContain("/es/contact?tour=custom#inquiry-form");
  });
});
