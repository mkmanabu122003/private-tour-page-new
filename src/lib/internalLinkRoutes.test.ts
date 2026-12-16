import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Every internal page link must land on a route in AppRoutes.tsx (or on a
// netlify.toml redirect, which internalRedirectLinks.test.ts then flags).
// A link to a path with no route, such as /es/contacto instead of
// /es/contact, shows readers the 404 page.
const root = path.resolve(__dirname, "../..");
const srcDir = path.join(root, "src");

const routes = [...readFileSync(path.join(srcDir, "AppRoutes.tsx"), "utf8").matchAll(/path="([^"]+)"/g)]
  .map((m) => m[1])
  .filter((p) => p !== "*");

const redirectSources = [
  ...readFileSync(path.join(root, "netlify.toml"), "utf8").matchAll(/^\s*from\s*=\s*"([^"]+)"/gm),
].map((m) => m[1])
  // "/*" is the single-page-app fallback to index.html, not a redirect.
  .filter((from) => from !== "/*");

const toRegExp = (p: string) =>
  new RegExp(
    "^" +
      p
        .split("/")
        .map((seg) => (seg.startsWith(":") ? "[^/]+" : seg === "*" ? ".*" : seg.replace(/[.+?^${}()|[\]\\]/g, "\\$&")))
        .join("/") +
      "$",
  );

const known = [...routes, ...redirectSources].map(toRegExp);

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) return walk(full);
    return /\.(ts|tsx)$/.test(name) && !/\.test\.(ts|tsx)$/.test(name) ? [full] : [];
  });

// to="…", href="…", and data fields such as link: "…" / tourPath: "…"
const linkPattern =
  /(?:\b(?:to|href)=\{?|\b(?:to|href|link|path|tourPath|readMorePath):\s*)["'`](\/[^"'`?#\s${}]*)["'`?#]/g;

// The article template holds placeholder slugs (/blog/your-slug) by design.
const TEMPLATE = path.join("src", "components", "blog", "BlogArticleTemplate.tsx");

const links = walk(srcDir)
  .filter((file) => path.relative(root, file) !== TEMPLATE)
  .flatMap((file) =>
  [...readFileSync(file, "utf8").matchAll(linkPattern)].map((m) => ({
    file: path.relative(root, file),
    to: m[1],
  })),
);

// Static files (images, PDFs, feeds) are not routes.
const isPageLink = (to: string) => !/\.[a-z0-9]+$/i.test(to.split("/").pop() ?? "");

describe("internal links land on a route", () => {
  it("finds the routes and the links", () => {
    expect(routes).toContain("/es/contact");
    expect(links.length).toBeGreaterThan(100);
  });

  it("has no link to a path without a route", () => {
    const broken = links
      .filter((l) => isPageLink(l.to))
      .filter((l) => {
        const p = l.to === "/" ? "/" : l.to.replace(/\/$/, "");
        return !known.some((re) => re.test(p));
      })
      .map((l) => `${l.file}: ${l.to}`);
    expect(broken).toEqual([]);
  });
});
