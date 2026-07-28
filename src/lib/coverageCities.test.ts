import { describe, expect, it } from "vitest";
import { coverageCities } from "./coverageCities";

describe("coverageCities", () => {
  it("has twelve uniquely located cities with location hrefs", () => {
    expect(coverageCities).toHaveLength(12);
    expect(new Set(coverageCities.map((c) => c.id)).size).toBe(12);
    expect(new Set(coverageCities.map((c) => `${c.lat},${c.lng}`)).size).toBe(12);
    coverageCities.forEach((city, i) => {
      expect(city.index).toBe(String(i + 1).padStart(2, "0"));
      expect(city.href).toBe(`/locations/same-day-courier-${city.id}`);
      expect(city.description.length).toBeGreaterThan(20);
    });
  });
});
