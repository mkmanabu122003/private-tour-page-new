import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Every page that declares hreflang alternates must list itself (matching its
// canonicalPath) and an x-default, so search engines get a complete set.
const pagesDir = path.resolve(__dirname, "../pages");

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) return walk(full);
    return /\.tsx$/.test(name) && !/\.test\.tsx$/.test(name) ? [full] : [];
  });

const declarations = walk(pagesDir).flatMap((file) => {
  const src = readFileSync(file, "utf8");
  const block = /hreflang=\{\[([\s\S]*?)\]\}/.exec(src)?.[1];
  if (!block) return [];
  const canonical = /canonicalPath="([^"]+)"/.exec(src)?.[1];
  const langs = Object.fromEntries(
    [...block.matchAll(/lang: "([^"]+)", path: "([^"]+)"/g)].map((m) => [m[1], m[2]]),
  );
  return [{ file: path.relative(pagesDir, file), canonical, langs }];
});

describe("hreflang coverage", () => {
  it("finds the pages that declare hreflang", () => {
    expect(declarations.length).toBeGreaterThan(100);
  });

  it.each(declarations.map((d) => [d.file, d] as const))("%s has x-default and a self reference", (_file, d) => {
    expect(d.langs["x-default"]).toBeDefined();
    expect(Object.entries(d.langs).some(([lang, p]) => lang !== "x-default" && p === d.canonical)).toBe(true);
  });

  it.each(declarations.filter((d) => d.langs.en).map((d) => [d.file, d] as const))(
    "%s points x-default at its English page",
    (_file, d) => {
      expect(d.langs["x-default"]).toBe(d.langs.en);
    },
  );

  // Blog articles declare hreflang literally in both files of a pair (tour pages
  // build theirs from shared data, which the prerendered-HTML audit covers).
  const byCanonical = new Map(declarations.map((d) => [d.canonical, d]));
  const blogPairs = declarations.filter((d) => d.langs.en && d.langs.es && /^(es\/)?blog\//.test(d.file));

  it.each(blogPairs.map((d) => [d.file, d] as const))(
    "%s and its translation list each other with the same set",
    (_file, d) => {
      const other = d.canonical === d.langs.en ? d.langs.es : d.langs.en;
      expect(byCanonical.get(other)?.langs).toEqual(d.langs);
    },
  );
});
