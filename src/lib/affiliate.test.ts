import { describe, expect, it } from "vitest";
import { GYG_PARTNER_ID, gygSearchUrl, toCampaign } from "./affiliate";

describe("gygSearchUrl", () => {
  it("builds an English search link with partner_id and cmp", () => {
    const url = new URL(gygSearchUrl({ query: "Tokyo food tour", campaign: "/blog/sushi-guide-tokyo" }));
    expect(url.origin + url.pathname).toBe("https://www.getyourguide.com/s/");
    expect(url.searchParams.get("q")).toBe("Tokyo food tour");
    expect(url.searchParams.get("partner_id")).toBe(GYG_PARTNER_ID);
    expect(url.searchParams.get("cmp")).toBe("blog-sushi-guide-tokyo");
  });

  it("uses the Spanish GetYourGuide domain for es", () => {
    const url = new URL(gygSearchUrl({ query: "Tokio", campaign: "x", lang: "es" }));
    expect(url.hostname).toBe("www.getyourguide.es");
  });

  it("rejects an empty query", () => {
    expect(() => gygSearchUrl({ query: "  ", campaign: "x" })).toThrow();
  });
});

describe("toCampaign", () => {
  it("normalises slugs and caps length", () => {
    expect(toCampaign("/es/blog/Guía Tsukiji/")).toBe("es-blog-gu-a-tsukiji");
    expect(toCampaign("a".repeat(80))).toHaveLength(60);
  });
});
