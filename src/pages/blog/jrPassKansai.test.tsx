// @vitest-environment node
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

// JR West stopped selling the paper JR Kansai Area Pass on 2026-09-30
// (JR West ticket database). The JR Pass articles must not quote its old
// "from ¥2,800" price and should point to the 3-day Kansai Mini Pass instead.
const html = (url: string) => render(url).html.replace(/<!-- -->/g, "");

describe("JR Pass articles: Kansai regional passes", () => {
  it("English article no longer quotes the old Kansai Area Pass price", () => {
    const page = html("/blog/japan-rail-pass-worth-it");
    expect(page).not.toContain("Kansai Area Pass from");
    expect(page).toContain("3-day Kansai Mini Pass for ¥3,000");
    expect(page).toContain("stopped selling on September 30, 2026");
  });

  it("Spanish article no longer quotes the old Kansai Area Pass price", () => {
    const page = html("/es/blog/japan-rail-pass-vale-la-pena");
    expect(page).not.toContain("desde 2.800 yenes");
    expect(page).toContain("Kansai Mini Pass");
    expect(page).toContain("dejó de venderse el 30 de septiembre de 2026");
  });
});
