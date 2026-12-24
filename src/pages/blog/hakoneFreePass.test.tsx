// @vitest-environment node
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

// Odakyu's Hakone Freepass has cost ¥7,100 (Shinjuku, 2 days, adult) since
// October 1, 2025, and it never includes the Romancecar's limited-express fee.
// These pages still quoted the old ¥6,100, and two said the Romancecar was covered.
const html = (url: string) => render(url).html.replace(/<!-- -->/g, "");

const PAGES = [
  "/tours/hakone-day-trip",
  "/blog/is-hakone-worth-visiting",
  "/blog/private-mount-fuji-tour-2026",
  "/es/tours/hakone-day-trip",
  "/es/blog/vale-la-pena-visitar-hakone",
  "/es/blog/tour-privado-monte-fuji-2026",
  "/es/blog/itinerario-tokio-5-dias",
];

describe("Hakone Free Pass price", () => {
  it.each(PAGES)("%s quotes the current pass price", (url) => {
    const page = html(url);
    expect(page).toMatch(/7[.,]100/);
    expect(page).not.toMatch(/6[.,]100/);
  });

  it("says the Romancecar fee is separate", () => {
    expect(html("/blog/is-hakone-worth-visiting")).not.toContain("covers round-trip Romancecar");
    expect(html("/es/blog/vale-la-pena-visitar-hakone")).not.toContain("cubre ida y vuelta del Romancecar");
    expect(html("/tours/hakone-day-trip")).toContain("¥1,200 extra each way");
    expect(html("/es/tours/hakone-day-trip")).toContain("¥1,200 más por trayecto");
  });
});
