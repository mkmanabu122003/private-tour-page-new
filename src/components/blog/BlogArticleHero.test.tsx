// @vitest-environment node
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

// The hero byline and date label follow the article's language: Spanish
// articles (back link into /es) must not show "By … · Last updated".
const textOf = (html: string) => html.replace(/<!-- -->/g, "");

describe("BlogArticleHero byline language", () => {
  it("shows a Spanish byline and date label on a Spanish article", () => {
    const html = textOf(render("/es/blog/guia-izakayas-tokio").html);
    expect(html).toContain("Por Manabu, guía-intérprete con licencia nacional");
    expect(html).toContain("Última actualización: abril de 2026");
    expect(html).not.toContain("Last updated");
    expect(html).not.toContain("By Manabu");
  });

  it("keeps the English byline on an English article, without a doubled label", () => {
    const html = textOf(render("/blog/tokyo-izakaya-guide").html);
    expect(html).toContain("By Manabu, Licensed Tour Guide");
    expect(html).toContain("Last updated December 2026");
    expect(html).not.toContain("Last updated Last updated");
  });
});
