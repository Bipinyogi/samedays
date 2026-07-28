// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { createElement } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { transportServices } from "@/lib/transportServices";
import TransportServicesDispatchQueue from "./TransportServicesDispatchQueue";

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => {
    const imageProps = { ...props };
    delete imageProps.fill;
    return createElement("img", imageProps);
  },
}));

describe("TransportServicesDispatchQueue", () => {
  it("provides a readable 50–80 word specialist transport introduction", () => {
    render(createElement(TransportServicesDispatchQueue));
    const introduction = screen.getByText(
      /fully dedicated UK and European transport/i,
    );
    const words = introduction.textContent?.trim().split(/\s+/) ?? [];

    expect(words.length).toBeGreaterThanOrEqual(50);
    expect(words.length).toBeLessThanOrEqual(80);
    expect(introduction).toHaveTextContent(/one vehicle.*one job.*no co-loading/i);
    expect(introduction).toHaveTextContent(/same-day/i);
    expect(introduction).toHaveTextContent(/cold-chain/i);
    expect(introduction).toHaveTextContent(/ADR/i);
    expect(introduction).toHaveTextContent(/HIAB/i);
    expect(introduction).toHaveTextContent(/AOG/i);
    expect(introduction).toHaveTextContent(/FORS/i);
  });

  it("renders seven semantic service headings and only one live link", () => {
    render(createElement(TransportServicesDispatchQueue));
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(7);
    expect(screen.getAllByRole("link")).toHaveLength(1);
    expect(
      screen.getByRole("link", {
        name: /same day courier uk — dedicated door-to-door service/i,
      }),
    ).toHaveAttribute("href", "/same-day-uk");
  });

  it("updates the expanded row from its disclosure button", async () => {
    const user = userEvent.setup();
    render(createElement(TransportServicesDispatchQueue));
    const european = screen.getByRole("button", {
      name: /european dedicated transport/i,
    });
    expect(european).toHaveAttribute("aria-expanded", "false");
    await user.click(european);
    expect(european).toHaveAttribute("aria-expanded", "true");
  });

  it("collapses the active row from its disclosure button", async () => {
    const user = userEvent.setup();
    render(createElement(TransportServicesDispatchQueue));
    const sameDay = screen.getByRole("button", {
      name: /same day courier uk/i,
    });

    expect(sameDay).toHaveAttribute("aria-expanded", "true");
    await user.click(sameDay);
    expect(sameDay).toHaveAttribute("aria-expanded", "false");
  });

  it("activates an inactive row on hover without collapsing it", () => {
    render(createElement(TransportServicesDispatchQueue));
    const european = screen.getByRole("button", {
      name: /european dedicated transport/i,
    });

    fireEvent.mouseEnter(european.closest("article")!);
    expect(european).toHaveAttribute("aria-expanded", "true");
    fireEvent.mouseEnter(european.closest("article")!);
    expect(european).toHaveAttribute("aria-expanded", "true");
  });

  it("activates a row when its disclosure receives keyboard focus", () => {
    render(createElement(TransportServicesDispatchQueue));
    const european = screen.getByRole("button", {
      name: /european dedicated transport/i,
    });

    fireEvent.focus(european);
    expect(european).toHaveAttribute("aria-expanded", "true");
  });

  it("connects every disclosure to its detail panel", () => {
    render(createElement(TransportServicesDispatchQueue));

    for (const button of screen.getAllByRole("button")) {
      const panelId = button.getAttribute("aria-controls");
      expect(panelId).toBeTruthy();
      expect(document.getElementById(panelId!)).toBeInTheDocument();
    }
  });

  it("hides inactive details from assistive technology and focus navigation", () => {
    render(createElement(TransportServicesDispatchQueue));
    const sameDay = screen.getByRole("button", {
      name: /same day courier uk/i,
    });
    const european = screen.getByRole("button", {
      name: /european dedicated transport/i,
    });
    const activePanel = document.getElementById(
      sameDay.getAttribute("aria-controls")!,
    )!;
    const inactivePanel = document.getElementById(
      european.getAttribute("aria-controls")!,
    )!;

    expect(activePanel).toHaveAttribute("aria-hidden", "false");
    expect(activePanel).not.toHaveAttribute("inert");
    expect(inactivePanel).toHaveAttribute("aria-hidden", "true");
    expect(inactivePanel).toHaveAttribute("inert");
  });

  it("does not reactivate a row when focus targets its inactive details", () => {
    render(createElement(TransportServicesDispatchQueue));
    const european = screen.getByRole("button", {
      name: /european dedicated transport/i,
    });
    fireEvent.focus(european);

    const sameDayLink = document.querySelector<HTMLAnchorElement>(
      'a[href="/same-day-uk"]',
    )!;
    fireEvent.focus(sameDayLink);

    expect(european).toHaveAttribute("aria-expanded", "true");
  });

  it("clears pointer state when an interaction is cancelled", () => {
    render(createElement(TransportServicesDispatchQueue));
    const european = screen.getByRole("button", {
      name: /european dedicated transport/i,
    });

    fireEvent.mouseEnter(european.closest("article")!);
    fireEvent.pointerDown(european);
    fireEvent.pointerCancel(european);
    fireEvent.click(european);

    expect(european).toHaveAttribute("aria-expanded", "false");
  });

  it("keeps specialist service descriptions in the DOM", () => {
    render(createElement(TransportServicesDispatchQueue));
    expect(
      screen.getByText(/temperature controlled courier services/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/adr hazardous freight transport/i),
    ).toBeInTheDocument();
  });

  it("keeps every summary and proof point in the DOM", () => {
    render(createElement(TransportServicesDispatchQueue));

    for (const service of transportServices) {
      expect(screen.getByText(service.summary)).toBeInTheDocument();
      for (const proofPoint of service.proofPoints) {
        expect(screen.getAllByText(proofPoint).length).toBeGreaterThan(0);
      }
    }
  });

  it("shows every service status and designated proof in its resting row", () => {
    render(createElement(TransportServicesDispatchQueue));

    for (const service of transportServices) {
      const disclosure = screen.getByRole("button", {
        name: new RegExp(service.name, "i"),
      });

      expect(disclosure).toHaveTextContent(service.status);
      expect(disclosure).toHaveTextContent(service.proofPoints[0]);
    }
  });

  it("hides inactive service images from the accessibility tree", () => {
    render(createElement(TransportServicesDispatchQueue));

    for (const [index, service] of transportServices.entries()) {
      const image = document.querySelector<HTMLImageElement>(
        `img[alt="${service.imageAlt}"]`,
      );
      expect(image?.parentElement).toHaveAttribute(
        "aria-hidden",
        index === 0 ? "false" : "true",
      );
    }
  });

  it("provides reduced-motion fallbacks for every animated element", () => {
    const { container } = render(createElement(TransportServicesDispatchQueue));
    const animatedElements = container.querySelectorAll(
      '[class*="transition-"]',
    );

    expect(animatedElements.length).toBeGreaterThan(0);
    for (const element of animatedElements) {
      expect(element).toHaveClass("motion-reduce:transition-none");
    }
  });
});
