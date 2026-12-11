import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Internal links should point at the page a reader actually lands on, not at
// a URL that netlify.toml 301-redirects somewhere else. A link through a
// redirect costs a hop, and for /es/tours/tokyo-food-tour and
// /es/tours/tokyo-night-tour it dropped Spanish readers on the generic tour
// list instead of the page about the tour they clicked.
const root = path.resolve(__dirname, "../..");
const srcDir = path.join(root, "src");

const redirectSources = [
  ...readFileSync(path.join(root, "netlify.toml"), "utf8").matchAll(/^\s*from\s*=\s*"([^"]+)"/gm),
]
  .map((m) => m[1])
  .filter((from) => from.startsWith("/") && !from.includes("*") && !from.includes(":"));

// Known open item, left for an owner decision: this Spanish article is still a
// route and in the sitemap, but netlify.toml force-redirects it to
// /es/blog/vale-la-pena-contratar-guia.
const knownExceptions = new Set(["/es/blog/guia-licencia-oficial-japon"]);

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) return walk(full);
    return /\.(ts|tsx)$/.test(name) && !/\.test\.(ts|tsx)$/.test(name) ? [full] : [];
  });

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const files = walk(srcDir).map((file) => ({
  file: path.relative(root, file),
  src: readFileSync(file, "utf8"),
}));

describe("internal links avoid redirected URLs", () => {
  it("reads the redirect sources from netlify.toml", () => {
    expect(redirectSources).toContain("/es/tours/tokyo-food-tour");
    expect(redirectSources).toContain("/es/tours/tokyo-night-tour");
  });

  it.each(redirectSources.filter((from) => !knownExceptions.has(from)).map((from) => [from]))(
    "no link points at %s",
    (from) => {
      // to="…", href="…", and data fields such as link: "…" / tourPath: "…"
      const pattern = new RegExp(
        `(?:\\b(?:to|href)=\\{?|\\b(?:to|href|link|path|tourPath|readMorePath):\\s*)["'\`]${escape(from)}(?:[?#"'\`])`,
      );
      const offenders = files.filter((f) => pattern.test(f.src)).map((f) => f.file);
      expect(offenders).toEqual([]);
    },
  );
});
