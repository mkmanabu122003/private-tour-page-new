// @vitest-environment node
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

// Checked against Tobu Railway, Ekitan, Kawagoe City and Kitain Temple on
// December 28–29, 2026. Keeps the English and Spanish articles in step.
const PAGES = [
  { url: "/blog/kawagoe-day-trip-from-tokyo", pass: "¥1,200", oldPass: "¥700" },
  { url: "/es/blog/excursion-kawagoe-desde-tokio", pass: "¥1.200", oldPass: "¥700" },
];

describe("Kawagoe articles (EN/ES)", () => {
  it.each(PAGES)("$url shows current fares and the current pass", ({ url, pass, oldPass }) => {
    const { html } = render(url);
    expect(html).toContain("¥490");
    expect(html).toContain("¥980");
    expect(html).toContain(pass);
    expect(html).not.toContain(oldPass);
    expect(html).not.toContain("¥480");
  });

  it.each(PAGES)("$url keeps the temple and fire history right", ({ url }) => {
    const { html } = render(url);
    for (const fact of ["538", "1638", "1792", "1893", "1894"]) expect(html).toContain(fact);
    expect(html).not.toMatch(/\b540\b/);
    expect(html).not.toContain("900%");
  });
});
