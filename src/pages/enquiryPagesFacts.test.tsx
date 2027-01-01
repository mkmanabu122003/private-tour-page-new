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

// Toshogu's own price list (toshogu.jp): 1,600 yen, 2,400 with the treasure museum.
describe("Nikko figures", () => {
  it.each([
    ["/blog/hakone-vs-nikko-day-trip", "¥1,600", /Toshogu[^<]{0,20}¥1,300/],
    ["/es/blog/hakone-vs-nikko-excursion", "¥1.600", /Toshogu[^<]{0,20}¥1\.300/],
    ["/es/blog/excursion-nikko-desde-tokio", "1.600 yenes", /1\.300 yenes/],
  ])("%s shows the current Toshogu admission", (url, current, old) => {
    const page = html(url);
    expect(page).toContain(current);
    expect(page).not.toMatch(old);
  });

  it("the limited express isn't quoted at the regular round-trip fare", () => {
    expect(html("/blog/nikko-day-trip-from-tokyo")).toContain("3,050 to 3,540 yen");
    expect(html("/es/blog/excursion-nikko-desde-tokio")).toContain("3.050 y 3.540 yenes");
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
