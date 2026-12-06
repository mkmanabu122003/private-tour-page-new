import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GygLink } from "./GygLink";

describe("GygLink", () => {
  it("renders a sponsored, trackable in-text link", () => {
    render(
      <p>
        It's ticketed, so{" "}
        <GygLink query="Shibuya Sky" campaign="shibuya-harajuku-guide">
          book online in advance
        </GygLink>
        .
      </p>,
    );
    const link = screen.getByRole("link", { name: "book online in advance" });
    expect(link).toHaveAttribute("rel", "sponsored nofollow noopener noreferrer");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("data-affiliate", "getyourguide");
    expect(link).toHaveAttribute("data-placement", "inline-text");
    expect(link.getAttribute("href")).toBe(
      "https://www.getyourguide.com/s/?q=Shibuya+Sky&partner_id=CFU5FYK&cmp=shibuya-harajuku-guide",
    );
  });

  it("links Spanish articles to the Spanish site", () => {
    render(
      <GygLink query="Shibuya Sky" campaign="es-guia-shibuya-harajuku" lang="es">
        reserva online
      </GygLink>,
    );
    expect(screen.getByRole("link").getAttribute("href")).toMatch(/^https:\/\/www\.getyourguide\.es\/s\//);
  });
});
