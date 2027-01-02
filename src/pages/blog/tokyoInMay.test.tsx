// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";
import { PEAK_SEASON } from "@/data/tourPrices";

const NOT_FOUND = ["Oops! Page not found", "Tour not found", "Página no encontrada"];
const html = (url: string) => render(url).html.replace(/<!-- -->/g, "");

describe("Tokyo in May article", () => {
  it("renders with its official figures, FAQ and Asakusa contact link", () => {
    const page = html("/blog/tokyo-in-may");
    for (const marker of NOT_FOUND) expect(page).not.toContain(marker);
    expect(page).toContain("Tokyo in May 2027: Golden Week, Festivals and Weather");
    expect(page).toContain("Frequently Asked Questions");
    // JMA normals, NAOJ sunset, Asakusa Shrine and Japan Sumo Association 2027 schedules.
    expect(page).toContain("18.8°C");
    expect(page).toContain("139.7 mm");
    expect(page).toContain("6:50 PM");
    expect(page).toContain("May 14 to 16");
    expect(page).toContain("Saturday, April 10");
    expect(page).toContain("/contact?tour=asakusa#inquiry-form");
    const links = render("/blog/tokyo-in-may").helmet?.link.toString() ?? "";
    expect(links).toContain("https://tanuki-tabi-travel.com/blog/tokyo-in-may");
  });

  it("gives the Kanda Matsuri days from the shrine's 2027 calendar", () => {
    const page = html("/blog/tokyo-in-may");
    expect(page).toContain("main procession on Saturday, May 15");
    expect(page).toContain("neighborhood mikoshi on Sunday, May 16");
  });

  it("says regular prices apply in May, in line with peakSeason.json", () => {
    for (const w of PEAK_SEASON.windows) {
      expect(w.end < "05-01" || w.start > "05-31").toBe(true);
    }
    expect(html("/blog/tokyo-in-may")).toContain(`${PEAK_SEASON.surchargePercent}% more in cherry blossom season`);
  });

  it("is listed in the blog index and the sitemap, and related guides link to it", () => {
    const root = path.resolve(__dirname, "../../..");
    const index = readFileSync(path.join(root, "src/pages/blog/BlogIndex.tsx"), "utf8");
    const sitemap = readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
    expect(index).toContain('slug: "tokyo-in-may"');
    expect(sitemap).toContain("https://tanuki-tabi-travel.com/blog/tokyo-in-may</loc>");
    for (const url of ["/blog/best-time-to-visit-tokyo", "/blog/sumo-in-tokyo"]) {
      expect(html(url)).toContain('href="/blog/tokyo-in-may"');
    }
  });
});
