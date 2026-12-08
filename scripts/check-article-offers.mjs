// Checks the booking links placed inside blog articles (ARTICLE_OFFERS in
// src/lib/affiliates.ts) and the pages that use them.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const read = (p) => readFileSync(p, "utf8");
const affiliates = read("src/lib/affiliates.ts");
const block = affiliates.slice(affiliates.indexOf("export const ARTICLE_OFFERS"));
let failed = 0;
const record = (ok, msg) => {
  if (!ok) failed++;
  console.log(`${ok ? "✓" : "✗"} ${msg}`);
};

const offers = [...block.matchAll(/slug: "([^"]+)",\s*partner: (\w+),[\s\S]*?destination:\s*"([^"]+)"/g)].map(
  (m) => ({ slug: m[1], partner: m[2], destination: m[3] }),
);
record(offers.length > 0, `${offers.length} article offers found`);

for (const o of offers) {
  const url = new URL(o.destination);
  if (o.partner === "KLOOK") {
    const site = decodeURIComponent(url.searchParams.get("k_site") || "");
    record(
      url.host === "affiliate.klook.com" && url.searchParams.get("aid") === "146850" && /^\d+$/.test(url.searchParams.get("aff_adid") || ""),
      `${o.slug}: Klook tracking params`,
    );
    record(/^https:\/\/www\.klook\.com\/(es\/)?activity\/\d+-[a-z0-9-]+\/$/.test(site), `${o.slug}: lands on a Klook product page`);
    record(o.slug.endsWith("-es") === site.includes("klook.com/es/"), `${o.slug}: language matches the Klook page`);
  } else if (o.partner === "GYG") {
    record(
      url.host === "www.getyourguide.com" && url.searchParams.get("partner_id") === "CFU5FYK" && /-t\d+\/$/.test(url.pathname),
      `${o.slug}: GetYourGuide product link with partner_id`,
    );
  } else {
    record(false, `${o.slug}: unknown partner ${o.partner}`);
  }
}

const allSlugs = new Set([...affiliates.matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]));
const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".tsx") ? [p] : [];
  });
const used = new Set();
for (const file of walk("src/pages")) {
  const src = read(file);
  const slugs = [...src.matchAll(/<AffiliateLink slug="([^"]+)"/g)].map((m) => m[1]);
  if (slugs.length === 0) continue;
  for (const s of slugs) {
    used.add(s);
    record(allSlugs.has(s), `${file}: slug ${s} is in the registry`);
    record(file.includes("/es/") === s.endsWith("-es"), `${file}: ${s} matches page language`);
  }
  if (file.includes("/blog/")) {
    record(src.includes("<AffiliateDisclosure"), `${file}: has the affiliate notice`);
    const linkLines = src.split("\n").filter((l) => l.includes("<AffiliateLink"));
    record(!linkLines.some((l) => /klook/i.test(l)), `${file}: booking-link copy does not name Klook`);
  }
}
for (const o of offers) record(used.has(o.slug), `${o.slug} is used on a page`);

if (failed) {
  console.error(`\n${failed} check(s) failed`);
  process.exit(1);
}
console.log("\n✓ Article offer checks passed");
