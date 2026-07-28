// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { serviceItemListSchema } from "@/lib/schema";
import { transportServices } from "@/lib/transportServices";
import Home, { metadata } from "./page";

const source = readFileSync("src/app/(site)/page.tsx", "utf8");

vi.mock("@/components/sections/Hero", () => ({
  default: () => <section>Hero</section>,
}));
vi.mock("@/components/sections/TrustBar", () => ({
  default: () => <section>Trust Bar</section>,
}));
vi.mock("@/components/sections/TransportServicesBento", () => ({
  default: () => <section data-testid="transport-bento">Transport Services</section>,
}));
vi.mock("@/components/sections/DeliveryJourney", () => ({
  default: () => <section data-testid="delivery-journey">How We Deliver</section>,
}));
vi.mock("@/components/sections/Industries", () => ({
  default: () => <section data-testid="industries">Industries</section>,
}));
vi.mock("@/components/sections/Testimonials", () => ({
  default: () => <section>Testimonials</section>,
}));
vi.mock("@/components/sections/CoverageSection", () => ({
  default: () => (
    <section data-testid="coverage-section">Coverage Section</section>
  ),
}));
vi.mock("@/components/sections/TradingAccountCTA", () => ({
  default: () => <section>Trading Account</section>,
}));
vi.mock("@/components/sections/FAQ", () => ({
  default: () => <section>FAQ</section>,
}));
vi.mock("@/components/ReviewPill", () => ({
  default: () => <aside>Review Pill</aside>,
}));

vi.mock("@/components/sections/TransportServicesDispatchQueue", () => {
  throw new Error("The homepage must not import TransportServicesDispatchQueue");
});
vi.mock("@/components/sections/TransportServicesRouteBook", () => {
  throw new Error("The homepage must not import TransportServicesRouteBook");
});
vi.mock("@/components/sections/ServicesGrid", () => {
  throw new Error("The homepage must not import ServicesGrid");
});

// If the retired carousel is imported again, importing the homepage fails.
vi.mock("@/components/sections/TransportServicesCarousel", () => {
  throw new Error("The homepage must not import TransportServicesCarousel");
});

describe("homepage transport integration", () => {
  it("mounts the approved editorial pair before Industries", () => {
    const { container } = render(<Home />);
    const sectionOrder = Array.from(
      container.querySelectorAll<HTMLElement>(
        '[data-testid="transport-bento"], [data-testid="delivery-journey"]',
      ),
      (section) =>
        section.dataset.testid === "transport-bento"
          ? "TransportServicesBento"
          : "DeliveryJourney",
    );
    const journey = screen.getByTestId("delivery-journey");

    expect(sectionOrder).toEqual([
      "TransportServicesBento",
      "DeliveryJourney",
    ]);
    expect(journey.nextElementSibling).toBe(screen.getByTestId("industries"));
    expect(source).not.toContain("TransportServicesDispatchQueue");
    expect(source).not.toContain("TransportServicesRouteBook");
    expect(source).not.toContain("<ServicesGrid");
    expect(source).not.toContain("WhyUs");
  });

  it("emits the complete transport-services ItemList JSON-LD", () => {
    const { container } = render(<Home />);
    const script = container.querySelector<HTMLScriptElement>(
      'script[type="application/ld+json"]',
    );

    expect(script).toBeInTheDocument();
    expect(JSON.parse(script?.textContent ?? "{}")).toEqual(
      serviceItemListSchema(transportServices),
    );
  });

  it("mounts CoverageSection after Testimonials and before TradingAccountCTA", () => {
    render(<Home />);
    const coverage = screen.getByTestId("coverage-section");

    expect(screen.getByText("Testimonials").nextElementSibling).toBe(coverage);
    expect(coverage.nextElementSibling).toBe(
      screen.getByText("Trading Account"),
    );
  });

  it("preserves the exact homepage metadata", () => {
    expect(metadata.title).toBe(
      "Dedicated Transport & Delivery Solutions UK & EU | Same Day Courier",
    );
    expect(metadata.description).toBe(
      "Dedicated same day courier services across the UK and Europe. One vehicle, one job. Van collection is aimed within the hour, subject to availability, with direct delivery to destination. Temperature controlled, hazardous, HIAB and AOG transport, available 24/7. Rated 4.8/5 on Trustpilot.",
    );
    expect(metadata.alternates?.canonical).toBe(
      "https://samedayscourier.com/",
    );
  });
});
