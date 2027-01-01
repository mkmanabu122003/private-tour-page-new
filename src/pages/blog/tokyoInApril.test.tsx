// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";
import { PEAK_SEASON } from "@/data/tourPrices";

// Renders the article through the same entry point the prerender step uses,
// so a page that fails to render (or falls through to the 404 page) fails CI.
const NOT_FOUND = ["Oops! Page not found", "Tour not found", "Página no encontrada"];
const html = (url: string) => render(url).html.replace(/<!-- -->/g, "");

describe("Tokyo in April article", () => {
  it("renders with its official figures, FAQ and Yanaka contact link", () => {
    const page = html("/blog/tokyo-in-april");
    for (const marker of NOT_FOUND) expect(page).not.toContain(marker);
    expect(page).toContain("Tokyo in April 2027: Weather, Flowers and Golden Week");
    expect(page).toContain("Frequently Asked Questions");
    // JMA normals, NAOJ sunset, Cabinet Office holiday, sumo tour stops, museum exhibition.
    expect(page).toContain("14.3°C");
    expect(page).toContain("133.7 mm");
    expect(page).toContain("6:26 PM");
    expect(page).toContain("Thursday, April 29");
    expect(page).toContain("Wednesday, April 14");
    expect(page).toContain("Thursday, April 15");
    expect(page).toContain("/contact?tour=yanaka#inquiry-form");
    const links = render("/blog/tokyo-in-april").helmet?.link.toString() ?? "";
    expect(links).toContain("https://tanuki-tabi-travel.com/blog/tokyo-in-april");
  });

  it("names weekdays that match the 2027 calendar", () => {
    const weekday = (month: number, day: number) =>
      new Date(Date.UTC(2027, month - 1, day)).toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" });
    const expected: Array<[number, number, string]> = [
      [4, 4, "Sun"], [4, 8, "Thu"], [4, 10, "Sat"], [4, 11, "Sun"], [4, 14, "Wed"],
      [4, 15, "Thu"], [4, 17, "Sat"], [4, 20, "Tue"], [4, 29, "Thu"],
    ];
    const page = html("/blog/tokyo-in-april");
    for (const [m, d, name] of expected) {
      expect(weekday(m, d)).toBe(name);
      expect(page).toContain(`${name} Apr ${d}`);
    }
    expect(weekday(5, 3)).toBe("Mon");
    expect(weekday(5, 5)).toBe("Wed");
  });

  it("states the cherry blossom surcharge exactly as peakSeason.json has it", () => {
    const sakura = PEAK_SEASON.windows.find((w) => w.start === "03-20");
    expect(sakura?.end).toBe("04-10");
    expect(html("/blog/tokyo-in-april")).toContain(
      `${PEAK_SEASON.surchargePercent}% more during cherry blossom season, from March 20 to April 10`,
    );
  });

  it("is listed in the blog index and the sitemap, and related guides link to it", () => {
    const root = path.resolve(__dirname, "../../..");
    const index = readFileSync(path.join(root, "src/pages/blog/BlogIndex.tsx"), "utf8");
    const sitemap = readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
    expect(index).toContain('slug: "tokyo-in-april"');
    expect(sitemap).toContain("https://tanuki-tabi-travel.com/blog/tokyo-in-april</loc>");
    for (const url of ["/blog/best-time-to-visit-tokyo", "/blog/sumo-in-tokyo"]) {
      expect(html(url)).toContain('href="/blog/tokyo-in-april"');
    }
  });
});
