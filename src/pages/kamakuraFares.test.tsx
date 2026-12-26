// @vitest-environment node
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

// JR East's March 14, 2026 fare revision raised Tokyo–Kamakura (51–60 km) to
// ¥1,040 (¥1,034 with an IC card). These pages still quoted about ¥950.
const html = (url: string) => render(url).html.replace(/<!-- -->/g, "");

const PAGES = [
  "/blog/kamakura-day-trip-from-tokyo",
  "/blog/kamakura-day-trip-guide-vs-solo",
  "/blog/kamakura-vs-hakone-vs-nikko-day-trip",
  "/es/blog/kamakura-desde-tokio",
  "/es/blog/kamakura-con-guia-vs-solo",
  "/es/blog/comparativa-excursiones",
];

describe("Kamakura and Enoshima fares", () => {
  it.each(PAGES)("%s quotes the current JR fare", (url) => {
    const page = html(url);
    expect(page).toMatch(/1[.,]040/);
    expect(page).not.toMatch(/¥ ?9(45|50)\b|\b950 yenes|1[.,]900/);
  });

  it.each(["/blog/enoshima-day-trip-from-tokyo", "/es/blog/excursion-enoshima-desde-tokio"])(
    "%s quotes the current Odakyu fare and Escar price",
    (url) => {
      const page = html(url);
      expect(page).toContain("¥650");
      expect(page).toContain("¥500");
      expect(page).not.toContain("¥640");
      expect(page).not.toContain("¥360");
    },
  );

  it("the guide-vs-solo cost table adds up", () => {
    // JR ¥2,080 + Enoden ¥400 + Great Buddha ¥300 + Hasedera ¥400 = ¥3,180.
    for (const url of ["/blog/kamakura-day-trip-guide-vs-solo", "/es/blog/kamakura-con-guia-vs-solo"]) {
      const page = html(url);
      expect(page).toContain("~¥2,080");
      expect(page).toContain("~¥3,200");
      expect(page).not.toMatch(/¥3,[48]00/);
    }
  });
});
