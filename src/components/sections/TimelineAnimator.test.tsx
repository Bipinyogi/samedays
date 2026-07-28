// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import TimelineAnimator from "./TimelineAnimator";

const gsapContextRevert = vi.fn();
const gsapFromTo = vi.fn();
const gsapTimeline = vi.fn(() => ({
  fromTo: vi.fn().mockReturnThis(),
}));
const matchMediaAdd = vi.fn();
const registerPlugin = vi.fn();

vi.mock("gsap", () => ({
  gsap: {
    registerPlugin,
    context: vi.fn((fn: () => void) => {
      fn();
      return { revert: gsapContextRevert };
    }),
    matchMedia: vi.fn(() => ({
      add: matchMediaAdd.mockImplementation(
        (_query: string, create: () => void) => {
          create();
          return () => undefined;
        },
      ),
    })),
    fromTo: gsapFromTo,
    timeline: gsapTimeline,
  },
}));

vi.mock("gsap/ScrollTrigger", () => ({
  ScrollTrigger: { create: vi.fn() },
}));

function stubMatchMedia(reduced: boolean) {
  let current = reduced;
  let changeListener: EventListener | null = null;

  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      get matches() {
        if (query.includes("prefers-reduced-motion: reduce")) return current;
        if (query.includes("prefers-reduced-motion: no-preference")) {
          return !current;
        }
        if (query.includes("min-width: 1024px")) return true;
        return false;
      },
      media: query,
      onchange: null,
      addEventListener: vi.fn((type: string, listener: EventListener) => {
        if (type === "change") changeListener = listener;
      }),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  );

  return {
    setReduced(next: boolean) {
      current = next;
      act(() => changeListener?.(new Event("change")));
    },
  };
}

function stubIntersectionObserver(immediate = true) {
  class MockIntersectionObserver {
    observe = vi.fn(() => {
      if (immediate) {
        this.callback(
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

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  vi.unstubAllGlobals();
});

describe("TimelineAnimator", () => {
  it("marks js-ready and stays static under reduced motion without loading GSAP", async () => {
    stubMatchMedia(true);
    stubIntersectionObserver(true);

    render(
      <TimelineAnimator>
        <div data-testid="journey-stage">
          <span data-testid="mobile-route-progress" style={{ transform: "scaleY(1)" }} />
          <span data-testid="desktop-route-progress" style={{ transform: "scaleX(1)" }} />
          <div data-testid="mobile-vehicle-marker" style={{ transform: "translate3d(0px, 100%, 0px)" }} />
          <div data-testid="desktop-vehicle-marker" style={{ transform: "translate3d(100%, -50%, 0px)" }} />
          <li data-testid="journey-chapter">Step</li>
        </div>
      </TimelineAnimator>,
    );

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
    expect(gsapFromTo).not.toHaveBeenCalled();
    expect(screen.getByTestId("journey-chapter").style.opacity).toBe("");
  });

  it("initializes scrub and step reveals when motion is allowed", async () => {
    stubMatchMedia(false);
    stubIntersectionObserver(true);

    render(
      <TimelineAnimator>
        <div data-testid="journey-stage">
          <span data-testid="mobile-route-progress" style={{ transform: "scaleY(1)" }} />
          <span data-testid="desktop-route-progress" style={{ transform: "scaleX(1)" }} />
          <div data-testid="mobile-vehicle-marker" style={{ transform: "translate3d(0px, 100%, 0px)" }} />
          <div data-testid="desktop-vehicle-marker" style={{ transform: "translate3d(100%, -50%, 0px)" }} />
          <li data-testid="journey-chapter">Step</li>
        </div>
      </TimelineAnimator>,
    );

    await waitFor(() => {
      expect(screen.getByTestId("timeline-animator")).toHaveAttribute(
        "data-timeline-motion",
        "animate",
      );
    });

    expect(registerPlugin).toHaveBeenCalled();
    expect(gsapTimeline).toHaveBeenCalled();
    expect(gsapFromTo).toHaveBeenCalled();
  });

  it("reverts the GSAP context on unmount", async () => {
    stubMatchMedia(false);
    stubIntersectionObserver(true);

    const { unmount } = render(
      <TimelineAnimator>
        <div data-testid="journey-stage">
          <span data-testid="desktop-route-progress" />
          <div data-testid="desktop-vehicle-marker" />
          <li data-testid="journey-chapter">Step</li>
        </div>
      </TimelineAnimator>,
    );

    await waitFor(() => {
      expect(gsapTimeline).toHaveBeenCalled();
    });

    unmount();
    expect(gsapContextRevert).toHaveBeenCalled();
  });
});
