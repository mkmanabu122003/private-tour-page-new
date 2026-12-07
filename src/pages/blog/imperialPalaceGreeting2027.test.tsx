import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

// Renders both language versions through the prerender entry point and
// checks the 2027 New Year Greeting schedule and the February 23 greeting.
const NOT_FOUND = ["Oops! Page not found", "Tour not found"];

const renderPage = (url: string) => {
  const { html } = render(url);
  for (const marker of NOT_FOUND) expect(html).not.toContain(marker);
  return html;
};

describe("Imperial Palace article: public greetings", () => {
  it("English version shows the 2027 New Year Greeting and the birthday greeting", () => {
    const html = renderPage("/blog/imperial-palace-tokyo-tour-2026");
    expect(html).toContain("2027 schedule (Saturday, January 2)");
    expect(html).toContain("9:30 AM to 2:10 PM");
    expect(html).toContain("February 23: the Emperor");
    expect(html).not.toContain("2026 schedule (reference)");
    expect(html).not.toContain("Only on January 2");
  });

  it("Spanish version is in sync", () => {
    const html = renderPage("/es/blog/tour-palacio-imperial-tokio-2026");
    expect(html).toContain("Programa de 2027 (sábado 2 de enero)");
    expect(html).toContain("23 de febrero: el saludo por el cumpleaños del Emperador");
    expect(html).not.toContain("Programa de 2026 (referencia)");
    expect(html).not.toContain("Solo el 2 de enero");
  });
});
