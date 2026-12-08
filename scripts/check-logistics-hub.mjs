#!/usr/bin/env node
/**
 * Content-contract checks for the Logistics Hub (EN + ES) and /go plumbing.
 * Run: npm run test:logistics
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf-8");

const en = read("src/pages/Logistics.tsx");
const es = read("src/pages/es/EsLogistics.tsx");
const pages = en + "\n" + es;
const affiliatesAll = read("src/lib/affiliates.ts");
// Hub offers only; article offers (ARTICLE_OFFERS) are checked by check-article-offers.mjs.
const affiliates = affiliatesAll.slice(0, affiliatesAll.indexOf("export const ARTICLE_OFFERS"));
const ga4 = read("src/lib/ga4.ts");
const goPage = read("src/pages/AffiliateGo.tsx");
const routes = read("src/AppRoutes.tsx");

const failures = [];
const record = (ok, msg) => {
  if (ok) console.log(`  OK  ${msg}`);
  else {
    console.error(`  FAIL ${msg}`);
    failures.push(msg);
  }
};

console.log("=== Logistics hub content contract ===");

const expectedSlugs = ["esim", "pocket-wifi", "shinkansen", "highway-bus", "airport-transfer"];

for (const slug of expectedSlugs) {
  record(en.includes(`slug="${slug}"`), `EN links ${slug}`);
  record(es.includes(`slug="${slug}-es"`), `ES links ${slug}-es`);
  record(affiliates.includes(`slug: "${slug}"`), `registry has ${slug}`);
  record(affiliates.includes(`slug: "${slug}-es"`), `registry has ${slug}-es`);
}
record(!/slug="TODO_/.test(pages), "no TODO_ placeholder links left on hub pages");

// Every live destination must be a Klook link-converter URL for aid 146850 that
// lands on a single product page or the airport-transfer search (never a tour list).
const destinations = [...affiliates.matchAll(/"(https:\/\/[^"]+)"/g)].map((m) => m[1]);
record(destinations.length === expectedSlugs.length * 2, `registry has ${expectedSlugs.length * 2} live destinations`);
for (const d of destinations) {
  const url = new URL(d);
  const site = decodeURIComponent(url.searchParams.get("k_site") || "");
  record(
    url.host === "affiliate.klook.com" && url.searchParams.get("aid") === "146850" && /^\d+$/.test(url.searchParams.get("aff_adid") || ""),
    `Klook tracking params present (${url.searchParams.get("aff_adid")})`,
  );
  record(
    /^https:\/\/www\.klook\.com\/(es\/)?(activity\/\d+-[a-z0-9-]+|airport-transfers)\/$/.test(site),
    `lands on a Klook product page: ${site.replace("https://www.klook.com", "")}`,
  );
}
for (const m of affiliates.matchAll(/slug: "([^"]+)-es",[\s\S]*?"(https:[^"]+)"/g)) {
  record(decodeURIComponent(m[2]).includes("klook.com/es/"), `${m[1]}-es lands on the Spanish Klook page`);
}

record(en.includes('to="/contact"') || en.includes('INQUIRY_PATH = "/contact"'), "EN inquiry CTA → /contact");
record(es.includes('to="/es/contact"') || es.includes('INQUIRY_PATH = "/es/contact"'), "ES inquiry CTA → /es/contact");

record(routes.includes('path="/logistics"'), "EN route /logistics");
record(routes.includes('path="/es/logistics"'), "ES route /es/logistics");
record(routes.includes('path="/go/:slug"'), "/go/:slug route");

const orderKeysEn = [
  "Plan the logistics — then enjoy the trip",
  "Start with a private tour",
  "Inquire about a private tour",
  "Which of these do you actually need?",
  "1) Stay online: eSIM or Pocket WiFi?",
  "2) City to city: Shinkansen",
  "3) Budget longer hops: highway buses",
  "4) Airport run: private transfer",
  'id="section-faq"',
  "Closing note",
];
let last = -1;
for (const key of orderKeysEn) {
  const idx = en.indexOf(key);
  record(idx > last, `EN order: ${key.replace(/[<>]/g, "")}`);
  last = idx;
}

const firstAffiliateCta = en.indexOf("Check the Japan eSIM");
const ownCta = en.indexOf("Inquire about a private tour");
const disclosure = en.indexOf("Some links below are affiliate links");
record(ownCta > -1 && firstAffiliateCta > ownCta, "EN own-tour CTA before first affiliate CTA");
record(disclosure > ownCta && disclosure < firstAffiliateCta, "EN disclosure between own CTA and affiliate CTAs");
record(!en.includes("<details") && !es.includes("<details"), "disclosure is not a collapsed details element");

const esOwn = es.indexOf("Consultar un tour privado");
const esAff = es.indexOf("Ver la eSIM para Japón");
const esDisc = es.indexOf("Algunos enlaces de abajo son enlaces de afiliados");
record(esOwn > -1 && esAff > esOwn, "ES own-tour CTA before first affiliate CTA");
record(esDisc > esOwn && esDisc < esAff, "ES disclosure between own CTA and affiliate CTAs");

record((en.match(/<h1\b/g) || []).length === 1, "EN has exactly one H1");
record((es.match(/<h1\b/g) || []).length === 1, "ES has exactly one H1");
record(!pages.includes("[VERIFY"), "no [VERIFY] markers left on hub pages");
record(!/\$\d|USD/.test(pages), "no USD prices on hub pages");

const forbidden = [
  "your guide",
  "su guía",
  "Manabu",
  "we arrange",
  "gestionamos",
  "reservamos por ustedes",
  "vosotros",
  "vuestro",
];
for (const needle of forbidden) {
  const re = new RegExp(needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
  record(!re.test(pages), `forbidden string absent: ${needle}`);
}

// The booking partner (Klook) is not named on the hub pages; only the /go registry knows it.
const bannedHosts = ["airalo", "holafly", "klook", "viator", "getyourguide"];
for (const host of bannedHosts) {
  record(!new RegExp(host, "i").test(pages), `no ${host} mention on hub pages`);
}

record(ga4.includes('event", "affiliate_click"') || ga4.includes('event", \'affiliate_click\''), "GA4 affiliate_click emitter exists");
record(ga4.includes("shouldTrackAffiliateClick"), "GA4 defers to TODO_ production guard");
record(affiliatesAll.includes("import.meta.env.PROD"), "TODO_ clicks gated on production builds");
record(goPage.includes("isTodoSlug") && goPage.includes("placeholder"), "Go page keeps TODO_ on a placeholder");
record(!/window\.location\.(assign|replace)\(.*https/.test(goPage), "Go page does not hard-code a partner URL redirect");
record(
  en.includes("HubTable") && es.includes("HubTable") && read("src/components/logistics/HubTable.tsx").includes("hub-table-scroll"),
  "tables wrapped for mobile scroll",
);

if (failures.length) {
  console.error(`\n${failures.length} check(s) failed.`);
  process.exit(1);
}
console.log("\n✓ Logistics hub checks passed");
