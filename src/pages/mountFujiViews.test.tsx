// @vitest-environment node
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

// Figures checked January 1, 2027: Tokyo Metropolitan Government visibility records
// (ten-year average, fiscal 2016-2025), Bunkyo City, Shibuya Sky, Tokyo City View.
const html = (url: string) => render(url).html.replace(/<!-- -->/g, "");
const faqAnswers = (page: string): Record<string, string> => {
  const block = [...page.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .map((m) => JSON.parse(m[1]))
    .find((d) => d["@type"] === "FAQPage");
  return Object.fromEntries(
    block.mainEntity.map((q: { name: string; acceptedAnswer: { text: string } }) => [q.name, q.acceptedAnswer.text]),
  );
};
const visible = (page: string) =>
  page
    .replace(/<script.*?<\/script>/gs, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");

describe("Where to see Mt. Fuji from Tokyo (EN/ES)", () => {
  const en = html("/blog/mount-fuji-from-tokyo");
  const es = html("/es/blog/monte-fuji-se-ve-desde-tokio");

  it("shows the city's monthly records instead of the old estimates", () => {
    expect(en).toContain("20.5");
    expect(en).toContain("about 115 days");
    expect(es).toContain("20,5");
    expect(es).toContain("115 días");
    expect(en).not.toMatch(/40-60%|10-20%/);
    expect(es).not.toMatch(/40-60%|10-20%|50-60%|entre un 40%/);
  });

  it("says the Bunkyo deck has reopened and the Roppongi Sky Deck has closed", () => {
    expect(en).toContain("reopened on November 30, 2026");
    expect(en).not.toMatch(/Don(&#x27;|')t make a trip there|closed for renovation until/);
    expect(en).toContain("closed to the public in 2024");
    expect(es).toContain("reabrió el 30 de noviembre de 2026");
    expect(es).not.toMatch(/No hagas el viaje|cerrado por obras hasta/);
    expect(es).toContain("cerró al público en 2024");
    expect(es).not.toContain("Roppongi Hills Sky Deck");
  });

  it("quotes the online Shibuya Sky prices and does not send readers to a closed deck at dawn", () => {
    for (const p of ["¥2,700", "¥3,400"]) expect(en).toContain(p);
    for (const p of ["2.700 yenes", "3.400"]) expect(es).toContain(p);
    expect(es).not.toContain("en Shinjuku al amanecer");
    expect(es).not.toContain("Government Building al amanecer");
  });

  it("keeps the rewritten FAQ answers identical in the page and the structured data", () => {
    const enFaq = faqAnswers(en);
    const esFaq = faqAnswers(es);
    const enText = visible(en);
    const esText = visible(es);
    for (const q of ["Can you see Mt. Fuji from Tokyo all year round?", "What's the best free Fuji viewpoint in Tokyo right now?"]) {
      expect(enFaq[q], q).toBeTruthy();
      expect(enText).toContain(enFaq[q]);
    }
    for (const q of [
      "¿Se ve el Monte Fuji desde Tokio todo el año?",
      "¿Cuántos días al año se ve el Monte Fuji desde Tokio?",
      "¿En qué meses se ve mejor el Monte Fuji desde Tokio?",
      "¿Cuál es el mejor mirador gratuito?",
      "¿Cuándo se puede ver el Monte Fuji desde Tokio?",
    ]) {
      expect(esFaq[q], q).toBeTruthy();
      expect(esText).toContain(esFaq[q]);
    }
  });

  it("the private tour guides use the same records", () => {
    expect(html("/blog/private-mount-fuji-tour-2026")).toContain("two mornings in three in December and January");
    expect(html("/es/blog/tour-privado-monte-fuji-2026")).toContain("dos de cada tres mañanas en diciembre y enero");
  });
});
