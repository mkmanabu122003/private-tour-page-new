import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { BlogArticleAside, BlogArticleToc } from "./BlogArticleSidebar";

const items = [{ num: "01", label: "Intro", href: "#section-01" }];

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <BlogArticleToc items={items} />
      <BlogArticleAside glance={[{ label: "A", value: "B" }]} />
    </MemoryRouter>
  );

describe("blog sidebar labels follow the page language", () => {
  it("shows English labels on English pages", () => {
    renderAt("/blog/tsukiji-market-guide");
    expect(screen.getByText("On this page")).toBeInTheDocument();
    expect(screen.getByText("Guide Note")).toBeInTheDocument();
    expect(screen.getByText("At a Glance")).toBeInTheDocument();
    expect(screen.getByText(/^I'm Manabu/)).toBeInTheDocument();
  });

  it("shows Spanish labels and note on /es pages", () => {
    renderAt("/es/blog/guia-tsukiji");
    expect(screen.getByText("En esta página")).toBeInTheDocument();
    expect(screen.getByText("Nota del guía")).toBeInTheDocument();
    expect(screen.getByText("De un vistazo")).toBeInTheDocument();
    expect(screen.getByText(/^Soy Manabu/)).toBeInTheDocument();
    expect(screen.queryByText("Guide Note")).not.toBeInTheDocument();
  });

  it("keeps labels a page passes explicitly", () => {
    render(
      <MemoryRouter initialEntries={["/es/blog/x"]}>
        <BlogArticleToc items={items} label="Custom" />
      </MemoryRouter>
    );
    expect(screen.getByText("Custom")).toBeInTheDocument();
  });
});
