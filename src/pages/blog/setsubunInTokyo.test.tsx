// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

// Renders the article through the same entry point the prerender step uses,
// so a page that fails to render (or falls through to the 404 page) fails CI.
const NOT_FOUND = ["Oops! Page not found", "Tour not found"];

describe("Setsubun in Tokyo article", () => {
  it("renders with its sections, FAQ and Asakusa contact link", () => {
    const { html, helmet } = render("/blog/setsubun-in-tokyo");
    for (const marker of NOT_FOUND) expect(html).not.toContain(marker);
    expect(html).toContain("Setsubun in Tokyo 2027: Where to See the Bean-Throwing");
    expect(html).toContain("Frequently Asked Questions");
    expect(html).toContain("Kanda Myojin");
    expect(html).toContain("/contact?tour=asakusa#inquiry-form");
    const links = helmet?.link.toString() ?? "";
    expect(links).toContain("https://tanuki-tabi-travel.com/blog/setsubun-in-tokyo");
  });

  it("is listed in the blog index and the sitemap", () => {
    const root = path.resolve(__dirname, "../../..");
    const index = readFileSync(path.join(root, "src/pages/blog/BlogIndex.tsx"), "utf8");
    const sitemap = readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
    expect(index).toContain('slug: "setsubun-in-tokyo"');
    expect(sitemap).toContain("https://tanuki-tabi-travel.com/blog/setsubun-in-tokyo</loc>");
  });
});
