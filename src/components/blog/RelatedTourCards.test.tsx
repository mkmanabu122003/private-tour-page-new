import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { RelatedTourCards } from "./RelatedTourCards";

vi.mock("@/lib/ga4", () => ({
  trackBookNowClick: vi.fn(),
}));

// .btn-accent-sm is py-2.5 + text-sm (40px tall). On phones (<640px) the
// booking CTA must reach the 44px minimum tap target.
const MOBILE_TAP_TARGET = "max-sm:min-h-[44px]";

describe("RelatedTourCards booking CTA", () => {
  it("keeps every English Book Now link at least 44px tall on mobile", () => {
    render(
      <MemoryRouter>
        <RelatedTourCards tourIds={["asakusa", "tsukiji-ginza"]} />
      </MemoryRouter>
    );
    const ctas = screen.getAllByRole("link", { name: /Book Now/i });
    expect(ctas).toHaveLength(2);
    for (const cta of ctas) {
      expect(cta).toHaveClass("btn-accent-sm", MOBILE_TAP_TARGET);
    }
    // Each card's booking link opens the inquiry form with its own tour selected.
    expect(ctas[0]).toHaveAttribute("href", "/contact?tour=asakusa#inquiry-form");
    expect(ctas[1]).toHaveAttribute("href", "/contact?tour=tsukiji-ginza#inquiry-form");
  });

  it("keeps the Spanish Reservar Ahora link at least 44px tall on mobile", () => {
    render(
      <MemoryRouter>
        <RelatedTourCards tourIds={["asakusa"]} lang="es" />
      </MemoryRouter>
    );
    const cta = screen.getByRole("link", { name: /Reservar Ahora/i });
    expect(cta).toHaveClass("btn-accent-sm", MOBILE_TAP_TARGET);
    expect(cta).toHaveAttribute("href", "/es/contact?tour=asakusa#inquiry-form");
  });

  it("uses Spanish cards and links on /es pages even when lang is not passed", () => {
    render(
      <MemoryRouter initialEntries={["/es/blog/guia-tsukiji"]}>
        <RelatedTourCards tourIds={["tsukiji-ginza"]} showViewAll />
      </MemoryRouter>
    );
    expect(screen.getByText("Explora Tokio con un Guía con Licencia")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Reservar Ahora/i })).toHaveAttribute(
      "href",
      "/es/contact?tour=tsukiji-ginza#inquiry-form"
    );
    expect(screen.getByRole("link", { name: /Ver Todos los Tours/i })).toHaveAttribute("href", "/es/tours");
    expect(screen.queryByText(/Book Now/i)).not.toBeInTheDocument();
  });

  it("shows the catalog price (food included) on the food and night tour cards", () => {
    const { unmount } = render(
      <MemoryRouter>
        <RelatedTourCards tourIds={["tokyo-food-tour", "tokyo-night-tour"]} lang="en" />
      </MemoryRouter>
    );
    expect(screen.getByText("From ¥65,000, food included")).toBeInTheDocument();
    expect(screen.getByText("From ¥70,000, food and drinks included")).toBeInTheDocument();
    expect(screen.queryByText(/Contact for quote/i)).not.toBeInTheDocument();
    unmount();

    render(
      <MemoryRouter>
        <RelatedTourCards tourIds={["tokyo-food-tour", "tokyo-night-tour"]} lang="es" />
      </MemoryRouter>
    );
    expect(screen.getByText("Desde ¥70,000, comida incluida")).toBeInTheDocument();
    expect(screen.getByText("Desde ¥75,000, comida y bebidas incluidas")).toBeInTheDocument();
    expect(screen.queryByText(/Consultar precio/i)).not.toBeInTheDocument();
  });
});
