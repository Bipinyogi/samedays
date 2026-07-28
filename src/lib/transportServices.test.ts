import { describe, expect, it } from "vitest";
import { transportServices } from "./transportServices";

describe("transportServices", () => {
  it("contains seven unique dispatch services", () => {
    expect(transportServices).toHaveLength(7);
    expect(new Set(transportServices.map((service) => service.code)).size).toBe(7);
  });

  it("only links to routes that currently exist", () => {
    const linked = transportServices.filter((service) => service.href);
    expect(linked).toEqual([
      expect.objectContaining({
        code: "SD-01",
        href: "/same-day-uk",
      }),
    ]);
  });

  it("does not publish unsupported compliance claims", () => {
    const copy = JSON.stringify(transportServices).toLowerCase();
    expect(copy).not.toContain("gdp compliant");
    expect(copy).not.toContain("mhra compliant");
    expect(copy).not.toContain("collection guaranteed within");
    expect(copy).not.toContain("bronze, silver & gold");
    expect(copy).toContain("fors operator accreditation");
  });

  it("qualifies the one-hour collection statement", () => {
    const sameDay = transportServices.find((service) => service.code === "SD-01");
    expect(sameDay?.proofPoints.join(" ")).toMatch(
      /\bvan\b.*60 minutes.*subject to availability/i,
    );
  });
});
