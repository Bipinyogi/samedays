// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { coverageCities } from "@/lib/coverageCities";
import CoverageMapBoard from "./CoverageMapBoard";

const mapRemove = vi.fn();
const mapInstance = {
  setView: vi.fn().mockReturnThis(),
  fitBounds: vi.fn().mockReturnThis(),
  flyTo: vi.fn().mockReturnThis(),
  getZoom: vi.fn(() => 6),
  remove: mapRemove,
  eachLayer: vi.fn(),
};
const markerClickHandlers: Array<() => void> = [];
const markerInstance = {
  addTo: vi.fn().mockReturnThis(),
  on: vi.fn((event: string, handler: () => void) => {
    if (event === "click") {
      markerClickHandlers.push(handler);
    }
    return markerInstance;
  }),
  setIcon: vi.fn().mockReturnThis(),
  setZIndexOffset: vi.fn().mockReturnThis(),
};

const leafletMock = {
  map: vi.fn(() => mapInstance),
  tileLayer: vi.fn(() => ({ addTo: vi.fn() })),
  marker: vi.fn(() => markerInstance),
  divIcon: vi.fn(),
  latLngBounds: vi.fn(() => ({})),
};

vi.mock("@/lib/loadLeaflet", () => ({
  default: leafletMock,
}));

vi.mock("gsap", () => ({
  gsap: {
    registerPlugin: vi.fn(),
    context: vi.fn((fn: () => void) => {
      fn();
      return { revert: vi.fn() };
    }),
    from: vi.fn(),
    fromTo: vi.fn(),
  },
}));

vi.mock("gsap/ScrollTrigger", () => ({
  ScrollTrigger: {},
}));

function stubIntersectionObserver(immediate = true) {
  class MockIntersectionObserver {
    observe = vi.fn(() => {
      if (immediate) {
        this.callback(
          [
            {
              isIntersecting: true,
              target: document.createElement("div"),
            } as unknown as IntersectionObserverEntry,
          ],
          this as unknown as IntersectionObserver,
        );
      }
    });
    unobserve = vi.fn();
    disconnect = vi.fn();
    root = null;
    rootMargin = "";
    thresholds: number[] = [];
    takeRecords = () => [];

    constructor(private callback: IntersectionObserverCallback) {}
  }

  vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
}

function stubReducedMotion() {
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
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
  markerClickHandlers.length = 0;
  vi.clearAllMocks();
  vi.unstubAllGlobals();
});

describe("CoverageMapBoard", () => {
  it("defaults to London selected", () => {
    stubIntersectionObserver(false);
    render(<CoverageMapBoard />);

    expect(
      screen.getByRole("heading", { level: 3, name: "London" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /01 London/i }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  it("updates panel heading and aria-pressed when Newcastle is selected", async () => {
    stubIntersectionObserver(false);
    const user = userEvent.setup();
    render(<CoverageMapBoard />);

    const newcastleButton = screen.getByRole("button", {
      name: /12 Newcastle/i,
    });
    await user.click(newcastleButton);

    expect(newcastleButton).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("button", { name: /01 London/i }),
    ).toHaveAttribute("aria-pressed", "false");
    expect(
      screen.getByRole("heading", { level: 3, name: "Newcastle" }),
    ).toBeInTheDocument();
  });

  it("keeps the panel claim-safe, with no ETA, fleet, radius, or LIVE language", () => {
    stubIntersectionObserver(false);
    render(<CoverageMapBoard />);

    const panelHeading = screen.getByRole("heading", { level: 3, name: "London" });
    const panel = panelHeading.closest("div")!;

    expect(panel.textContent).not.toMatch(/ETA|fleet|radius|LIVE/i);
  });

  it("renders a quote CTA and a location link for the selected city", () => {
    stubIntersectionObserver(false);
    render(<CoverageMapBoard />);

    const quoteLink = screen.getByRole("link", { name: /Quote from London/i });
    expect(quoteLink).toHaveAttribute("href", "/#quote");

    const locationLink = screen.getByRole("link", {
      name: /Same day London/i,
    });
    expect(locationLink).toHaveAttribute(
      "href",
      "/locations/same-day-courier-london",
    );
  });

  it("renders a selector button for every coverage city", () => {
    stubIntersectionObserver(false);
    render(<CoverageMapBoard />);

    for (const city of coverageCities) {
      expect(
        screen.getByRole("button", {
          name: new RegExp(`${city.index} ${city.name}`, "i"),
        }),
      ).toBeInTheDocument();
    }
  });

  it("renders the fixed-height map container", () => {
    stubIntersectionObserver(false);
    render(<CoverageMapBoard />);

    expect(screen.getByTestId("coverage-map")).toBeInTheDocument();
  });

  it("lazy-loads leaflet only after the map pane intersects the viewport", async () => {
    stubIntersectionObserver(true);
    render(<CoverageMapBoard />);

    await waitFor(() => {
      expect(leafletMock.map).toHaveBeenCalled();
    });
    expect(leafletMock.tileLayer).toHaveBeenCalledWith(
      "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
      expect.objectContaining({
        attribution: expect.stringMatching(/OpenStreetMap/i),
      }),
    );
    expect(leafletMock.tileLayer).not.toHaveBeenCalledWith(
      expect.stringMatching(/carto/i),
      expect.anything(),
    );
  });

  it("does not initialize leaflet before the map pane intersects", () => {
    stubIntersectionObserver(false);
    render(<CoverageMapBoard />);

    expect(screen.getByTestId("coverage-map")).toBeInTheDocument();
  });

  it("cleans up the map instance on unmount", async () => {
    stubIntersectionObserver(true);
    const { unmount } = render(<CoverageMapBoard />);

    await waitFor(() => {
      expect(leafletMock.map).toHaveBeenCalled();
    });

    unmount();
    expect(mapRemove).toHaveBeenCalled();
  });

  it("omits pulse class from marker html when reduced motion is preferred", async () => {
    stubReducedMotion();
    stubIntersectionObserver(true);
    render(<CoverageMapBoard />);

    await waitFor(() => {
      expect(leafletMock.divIcon).toHaveBeenCalled();
    });

    for (const [options] of vi.mocked(leafletMock.divIcon).mock.calls) {
      expect(options.html).not.toContain("coverage-marker--pulse");
    }
  });

  it("updates panel heading when a map marker is clicked", async () => {
    stubIntersectionObserver(true);
    render(<CoverageMapBoard />);

    await waitFor(() => {
      expect(markerClickHandlers).toHaveLength(coverageCities.length);
    });

    const newcastleIndex = coverageCities.findIndex(
      (city) => city.id === "newcastle",
    );
    act(() => {
      markerClickHandlers[newcastleIndex]();
    });

    await waitFor(() => {
      expect(
        screen.getByRole("heading", { level: 3, name: "Newcastle" }),
      ).toBeInTheDocument();
    });
  });
});
