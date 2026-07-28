// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { coverageCities } from "@/lib/coverageCities";
import CoverageSection from "./CoverageSection";

function stubIntersectionObserver() {
  class MockIntersectionObserver {
    observe = vi.fn();
    unobserve = vi.fn();
    disconnect = vi.fn();
    root = null;
    rootMargin = "";
    thresholds: number[] = [];
    takeRecords = () => [];
  }

  vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
}

function stubMatchMedia() {
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  );
}

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  vi.unstubAllGlobals();
});

describe("CoverageSection", () => {
  it("renders the coverage heading", () => {
    stubMatchMedia();
    stubMatchMedia();
    stubIntersectionObserver();
    render(<CoverageSection />);

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Same day, right across the UK",
      }),
    ).toBeInTheDocument();
  });

  it("qualifies the within-the-hour claim with subject to availability", () => {
    stubMatchMedia();
    stubIntersectionObserver();
    render(<CoverageSection />);

    expect(screen.getByText(/subject to availability/i)).toBeInTheDocument();
  });

  it("renders an SSR ol with all twelve coverage cities (heading, description, link)", () => {
    stubMatchMedia();
    stubIntersectionObserver();
    render(<CoverageSection />);

    const list = screen.getByTestId("coverage-city-ssr");
    expect(list.tagName).toBe("OL");
    expect(list.querySelectorAll("li")).toHaveLength(12);

    for (const city of coverageCities) {
      const heading = within(list).getByRole("heading", {
        level: 3,
        name: city.name,
      });
      expect(heading).toBeInTheDocument();
      expect(list.textContent).toContain(city.description);

      const link = within(list).getByRole("link", {
        name: new RegExp(`Same day ${city.name}`, "i"),
      });
      expect(link).toHaveAttribute("href", city.href);
    }
  });

  it("renders an optional eyebrow when provided", () => {
    stubMatchMedia();
    stubIntersectionObserver();
    render(<CoverageSection eyebrow="UK Network" />);

    expect(screen.getByText("UK Network")).toBeInTheDocument();
  });

  it("omits the eyebrow when not provided", () => {
    stubMatchMedia();
    stubIntersectionObserver();
    render(<CoverageSection />);

    expect(screen.queryByText("UK Network")).not.toBeInTheDocument();
  });

  it("mounts the client CoverageMapBoard alongside the SSR list", () => {
    stubMatchMedia();
    stubIntersectionObserver();
    render(<CoverageSection />);

    expect(screen.getByTestId("coverage-map")).toBeInTheDocument();
  });

  it("stays claim-safe: no LIVE, ETA, fleet, or radius language anywhere in the section", () => {
    stubMatchMedia();
    stubIntersectionObserver();
    const { container } = render(<CoverageSection />);

    const section = container.querySelector("section");
    expect(section).not.toBeNull();
    const text = section!.textContent ?? "";

    expect(text).not.toMatch(/\bETA\b/i);
    expect(text).not.toMatch(/\bLIVE\b/i);
    expect(text).not.toMatch(/\bfleet\b/i);
    expect(text).not.toMatch(/\bradius\b/i);
  });
});
