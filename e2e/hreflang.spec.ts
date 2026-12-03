import { expect, test } from "@playwright/test";

const BASE_URL = "https://tanuki-tabi-travel.com";

// EN/ES article pairs whose hreflang sets must match each other exactly:
// each page lists itself, its translation and the same x-default.
const PAIRS = [
  ["/blog/tokyo-private-tour-guide-cost", "/es/blog/cuanto-cuesta-guia-privado-tokio"],
  ["/blog/asakusa-guide", "/es/blog/asakusa-tokio-guia"],
] as const;

const alternates = (html: string) =>
  Object.fromEntries(
    [...html.matchAll(/<link[^>]*rel="alternate"[^>]*>/g)].map(([tag]) => [
      /hreflang="([^"]+)"/i.exec(tag)?.[1],
      /href="([^"]+)"/.exec(tag)?.[1],
    ]),
  );

test.describe("hreflang", () => {
  for (const [en, es] of PAIRS) {
    test(`${en} and ${es} reference each other`, async ({ request }) => {
      const expected = {
        en: `${BASE_URL}${en}`,
        es: `${BASE_URL}${es}`,
        "x-default": `${BASE_URL}${en}`,
      };
      for (const path of [en, es]) {
        const res = await request.get(path);
        expect(res.status(), path).toBe(200);
        expect(alternates(await res.text()), path).toEqual(expected);
      }
    });
  }
});
