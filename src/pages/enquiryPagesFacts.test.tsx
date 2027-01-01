// @vitest-environment node
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

const html = (url: string) => render(url).html.replace(/<!-- -->/g, "");

// Since the Licensed Guide Interpreter Act was revised in January 2018, the
// license protects the title, not the work (Japan Tourism Agency).
describe("guide license wording", () => {
  it.each(["/about", "/blog/private-mount-fuji-tour-2026"])("%s doesn't claim that only licensed guides are legal", (url) => {
    const page = html(url).replace(/\s+/g, " ");
    expect(page).not.toMatch(/legally recognized/i);
    expect(page).toMatch(/only people who passed the exam and registered may use (this|the) title/);
  });

  it.each(["/es/about", "/es/blog/tour-privado-monte-fuji-2026"])("%s doesn't claim it in Spanish", (url) => {
    const page = html(url).replace(/\s+/g, " ");
    expect(page).not.toMatch(/legalmente reconocid/i);
    expect(page).toMatch(/solo quienes aprobaron el examen y se registraron pueden usar (este|el) título/);
  });
});

describe("pages people use to enquire", () => {
  it("the inquiry form's example date isn't last year's", () => {
    expect(html("/contact")).not.toMatch(/Oct 2026/);
    expect(html("/es/contact")).not.toMatch(/oct 2026/);
  });

  it("the mobile menu button has a name in the page's language", () => {
    expect(html("/contact")).toContain('aria-label="Open menu"');
    expect(html("/es/contact")).toContain('aria-label="Abrir menú"');
  });

  // Remove after February 26, 2027, with HakoneRopewayNotice.
  it("the Hakone itinerary mentions the replacement bus", () => {
    expect(html("/tours/hakone-day-trip")).toContain("replacement bus from January 12 to February 26, 2027");
    expect(html("/es/tours/hakone-day-trip")).toContain("en autobús del 12 de enero al 26 de febrero de 2027");
  });
});
