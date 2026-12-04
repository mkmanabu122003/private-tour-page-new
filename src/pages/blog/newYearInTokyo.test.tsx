import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

// Renders this article through the same entry point the prerender
// step uses, so a page that fails to render (or falls through to the 404
// page) fails CI instead of breaking the Netlify build.
const NOT_FOUND = ["Oops! Page not found", "Tour not found"];

const renderPage = (url: string) => {
  const { html } = render(url);
  for (const marker of NOT_FOUND) expect(html).not.toContain(marker);
  return html;
};

describe("New Year in Tokyo article", () => {
  it("renders with its sections and FAQ", () => {
    const html = renderPage("/blog/new-year-in-tokyo");
    expect(html).toContain("New Year in Tokyo 2027: Hatsumode, Trains and What&#x27;s Open");
    expect(html).toContain("Frequently Asked Questions");
    expect(html).toContain("January 2, 2027");
    expect(html).toContain("/contact?tour=asakusa#inquiry-form");
  });

  it("is listed in the blog index and the sitemap", () => {
    const root = path.resolve(__dirname, "../../..");
    const index = readFileSync(path.join(root, "src/pages/blog/BlogIndex.tsx"), "utf8");
    const sitemap = readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
    expect(index).toContain('slug: "new-year-in-tokyo"');
    expect(sitemap).toContain("https://tanuki-tabi-travel.com/blog/new-year-in-tokyo</loc>");
  });
});
