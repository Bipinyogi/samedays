// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import DeliveryJourney from "./DeliveryJourney";

const introduction =
  "A dedicated courier service starts with the job brief, then one suitable vehicle is assigned to one job. We confirm collection, drive directly without co-loading, keep your team updated and close the movement with proof of delivery. The result is a clear chain from booking to destination, available for urgent UK and European transport.";

const chapters = [
  [
    "Brief the Job",
    "Share the collection, destination, load, timing and handling requirements.",
  ],
  [
    "Confirm Collection",
    "We select a suitable dedicated vehicle and confirm the collection plan.",
  ],
  [
    "Drive Direct",
    "One vehicle is assigned to one job, with no depot handling or co-loading.",
  ],
  [
    "Stay Updated",
    "Progress updates and exception communication keep your team informed.",
  ],
  [
    "Receive Proof",
    "Delivery is confirmed with proof of delivery and job completion details.",
  ],
] as const;

function mockMotionPreference(matches = false) {
  let currentMatches = matches;
  let changeListener: EventListener | null = null;
  const addEventListener = vi.fn();
  const removeEventListener = vi.fn();
  addEventListener.mockImplementation(
    (type: string, listener: EventListener) => {
      if (type === "change") changeListener = listener;
    },
  );

  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      get matches() {
        if (query.includes("prefers-reduced-motion: reduce")) {
          return currentMatches;
        }
        if (query.includes("prefers-reduced-motion: no-preference")) {
          return !currentMatches;
        }
        if (query.includes("min-width: 1024px")) {
          return true;
        }
        return false;
      },
      media: query,
      onchange: null,
      addEventListener,
      removeEventListener,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  );

  return {
    addEventListener,
    removeEventListener,
    setMatches(nextMatches: boolean) {
      currentMatches = nextMatches;
      act(() => changeListener?.(new Event("change")));
    },
  };
}

function mockIntersectionObserver(immediate = false) {
  const observe = vi.fn();
  const disconnect = vi.fn();

  class MockIntersectionObserver {
    private callback: IntersectionObserverCallback;
    observe = vi.fn();
    unobserve = vi.fn();
    disconnect = disconnect;
    root = null;
    rootMargin = "";
    thresholds: number[] = [];
    takeRecords = () => [] as IntersectionObserverEntry[];

    constructor(callback: IntersectionObserverCallback) {
      this.callback = callback;
      this.observe.mockImplementation(() => {
        observe();
        if (immediate) {
          callback(
            [
              {
                isIntersecting: true,
                target: document.createElement("div"),
              } as IntersectionObserverEntry,
            ],
            this as unknown as IntersectionObserver,
          );
        }
      });
    }
  }

  vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);

  return { observe, disconnect };
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("DeliveryJourney", () => {
  it("renders the exact introduction and chapter copy in order", () => {
    mockMotionPreference(true);
    mockIntersectionObserver();
    render(<DeliveryJourney />);

    const intro = screen.getByTestId("journey-introduction");
    expect(intro).toHaveTextContent(introduction);
    expect(intro.textContent?.trim().split(/\s+/)).toHaveLength(54);

    const renderedChapters = screen.getAllByTestId("journey-chapter");
    expect(renderedChapters).toHaveLength(5);

    expect(
      renderedChapters.map((chapter) => [
        chapter.querySelector("h3")?.textContent,
        chapter.querySelector("p")?.textContent,
      ]),
    ).toEqual(chapters);
  });

  it("uses one focused contact action", () => {
    mockMotionPreference(true);
    mockIntersectionObserver();
    render(<DeliveryJourney />);

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute("href", "tel:03300430093");
  });

  it("keeps the route vertical below lg and horizontal from lg", () => {
    mockMotionPreference(true);
    mockIntersectionObserver();
    const { container } = render(<DeliveryJourney />);

    const stage = screen.getByTestId("journey-stage");
    expect(stage).toHaveAttribute("data-mobile-route", "vertical");
    expect(stage).toHaveAttribute("data-desktop-route", "horizontal");
    expect(stage.className).not.toContain("md:grid-cols-5");

    const mobileRoute = screen.getByTestId("mobile-route");
    const desktopRoute = screen.getByTestId("desktop-route");
    expect(mobileRoute.className).toContain("lg:hidden");
    expect(mobileRoute.className).not.toContain("md:hidden");
    expect(desktopRoute.className).toContain("hidden");
    expect(desktopRoute.className).toContain("lg:block");
    expect(desktopRoute.className).not.toContain("md:block");

    const routePositions = screen
      .getAllByTestId("journey-chapter")
      .map((chapter) => chapter.getAttribute("data-route-x"));
    expect(routePositions).toEqual(["4", "22", "48", "74", "96"]);

    screen.getAllByTestId("journey-chapter").forEach((chapter) => {
      expect(chapter.className).toContain("lg:absolute");
      expect(chapter.className).toContain("lg:left-[var(--journey-x)]");
      expect(chapter.className).not.toContain("md:absolute");
      expect(chapter.style.left).toBe("");
      expect(chapter.querySelector("[data-route-node]")).toBeInTheDocument();
    });

    expect(
      container.querySelectorAll("[class*='motion-reduce']").length,
    ).toBeGreaterThan(0);
  });

  it("keeps 240px desktop panels separated at minimum lg width", () => {
    mockMotionPreference(true);
    mockIntersectionObserver();
    render(<DeliveryJourney />);

    const contentWidth = 1_024 - 64;
    const panelWidth = 240;
    const intervals = screen.getAllByTestId("journey-chapter").map((chapter) => {
      const anchor =
        (Number(chapter.getAttribute("data-route-x")) / 100) * contentWidth;
      const alignment = chapter.getAttribute("data-panel-align");
      const rawStart =
        alignment === "start"
          ? anchor
          : alignment === "end"
            ? anchor - panelWidth
            : anchor - panelWidth / 2;
      const rawEnd = rawStart + panelWidth;

      return {
        placement: chapter.getAttribute("data-route-placement"),
        start: Math.max(0, rawStart),
        end: Math.min(contentWidth, rawEnd),
      };
    });

    expect(intervals[0].start).toBeGreaterThanOrEqual(0);
    expect(intervals[4].end).toBeLessThanOrEqual(contentWidth);
    intervals.forEach(({ start, end }) => {
      expect(end - start).toBeCloseTo(panelWidth);
    });

    for (const placement of ["above", "below"]) {
      const row = intervals.filter(
        (interval) => interval.placement === placement,
      );
      row.slice(1).forEach((interval, index) => {
        expect(interval.start).toBeGreaterThanOrEqual(row[index].end);
      });
    }
  });

  it("keeps chapter content visible without baked opacity-0 in markup", () => {
    mockMotionPreference(true);
    mockIntersectionObserver();
    render(<DeliveryJourney />);

    screen.getAllByTestId("journey-chapter").forEach((chapter) => {
      expect(chapter.className).not.toMatch(/opacity-0/);
      expect(chapter.style.opacity).toBe("");
    });
  });

  it("renders a static completed route for reduced motion", async () => {
    mockMotionPreference(true);
    mockIntersectionObserver();
    render(<DeliveryJourney />);

    await waitFor(() => {
      expect(screen.getByTestId("timeline-animator")).toHaveAttribute(
        "data-js-ready",
        "true",
      );
    });

    expect(screen.getByTestId("timeline-animator")).toHaveAttribute(
      "data-timeline-motion",
      "static",
    );
    expect(screen.getByTestId("mobile-route-progress")).toHaveStyle({
      transform: "scaleY(1)",
    });
    expect(screen.getByTestId("desktop-route-progress")).toHaveStyle({
      transform: "scaleX(1)",
    });
    expect(screen.getByTestId("mobile-vehicle-marker")).toHaveStyle({
      transform: "translate3d(0px, 100%, 0px)",
    });
    expect(screen.getByTestId("desktop-vehicle-marker")).toHaveStyle({
      transform: "translate3d(100%, -50%, 0px)",
    });
  });

  it("completes the route when reduced-motion preference turns on", async () => {
    const controllable = mockMotionPreference(false);
    mockIntersectionObserver(false);
    render(<DeliveryJourney />);

    await waitFor(() => {
      expect(screen.getByTestId("timeline-animator")).toHaveAttribute(
        "data-js-ready",
        "true",
      );
    });

    controllable.setMatches(true);

    await waitFor(() => {
      expect(screen.getByTestId("mobile-route-progress")).toHaveStyle({
        transform: "scaleY(1)",
      });
      expect(screen.getByTestId("desktop-route-progress")).toHaveStyle({
        transform: "scaleX(1)",
      });
      expect(screen.getByTestId("mobile-vehicle-marker")).toHaveStyle({
        transform: "translate3d(0px, 100%, 0px)",
      });
      expect(screen.getByTestId("desktop-vehicle-marker")).toHaveStyle({
        transform: "translate3d(100%, -50%, 0px)",
      });
      expect(screen.getByTestId("timeline-animator")).toHaveAttribute(
        "data-timeline-motion",
        "static",
      );
    });
  });
});
