import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { GygPicks } from "./GygPicks";

const items = [
  { label: "Tsukiji food tours", query: "Tsukiji food tour" },
  { label: "teamLab tickets", query: "teamLab Tokyo", note: "Book a timed entry." },
];

describe("GygPicks", () => {
  it("marks every link as a sponsored, trackable affiliate link", () => {
    render(
      <MemoryRouter>
        <GygPicks items={items} campaign="tsukiji-market-guide" placement="mid-article" />
      </MemoryRouter>,
    );
    const links = screen.getAllByRole("link", { name: /tours|tickets/i });
    expect(links).toHaveLength(2);
    for (const link of links) {
      expect(link).toHaveAttribute("rel", "sponsored nofollow noopener noreferrer");
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("data-affiliate", "getyourguide");
      expect(link).toHaveAttribute("data-campaign", "tsukiji-market-guide");
      expect(link).toHaveAttribute("data-placement", "mid-article");
      expect(link.getAttribute("href")).toMatch(/^https:\/\/www\.getyourguide\.com\/s\/\?q=/);
    }
    expect(screen.getByText("Affiliate links")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "How this works" })).toHaveAttribute("href", "/affiliate-disclosure");
  });

  it("renders Spanish copy and the Spanish disclosure page", () => {
    render(
      <MemoryRouter>
        <GygPicks items={items} campaign="es-guia-tsukiji" lang="es" />
      </MemoryRouter>,
    );
    expect(screen.getByText("Enlaces de afiliado")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Cómo funciona" })).toHaveAttribute("href", "/es/affiliate-disclosure");
  });

  it("keeps the partner's name out of the box's text, in English and Spanish", () => {
    for (const lang of ["en", "es"] as const) {
      const { container, unmount } = render(
        <MemoryRouter>
          <GygPicks items={items} campaign="x" lang={lang} />
        </MemoryRouter>,
      );
      expect(container.textContent).not.toMatch(/getyourguide/i);
      unmount();
    }
  });

  it("renders nothing without items", () => {
    const { container } = render(
      <MemoryRouter>
        <GygPicks items={[]} campaign="x" />
      </MemoryRouter>,
    );
    expect(container).toBeEmptyDOMElement();
  });
});
