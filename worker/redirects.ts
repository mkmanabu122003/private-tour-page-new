import table from "./redirects.json";

const redirects: Record<string, string> = table;

/** Target of a retired URL, or null. Expects a path without trailing slash. */
export function redirectFor(path: string): string | null {
  if (Object.hasOwn(redirects, path)) return redirects[path];
  for (const [from, to] of Object.entries(redirects)) {
    if (!from.endsWith("/*")) continue;
    const base = from.slice(0, -2);
    if (path === base || path.startsWith(base + "/")) return to;
  }
  return null;
}
