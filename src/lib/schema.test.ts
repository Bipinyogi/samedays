import { describe, expect, it } from "vitest";
import { transportServices } from "./transportServices";
import { serviceItemListSchema } from "./schema";

describe("serviceItemListSchema", () => {
  it("renders all seven services in their dispatch order", () => {
    const schema = serviceItemListSchema(transportServices) as {
      itemListElement: Array<{ position: number; item: { name: string } }>;
    };
    expect(schema.itemListElement).toHaveLength(7);
    expect(schema.itemListElement.map((item) => item.position)).toEqual([
      1, 2, 3, 4, 5, 6, 7,
    ]);
    expect(schema.itemListElement.map(({ item }) => item.name)).toEqual(
      transportServices.map((service) => service.name),
    );
  });

  it("omits URLs for service routes that do not exist", () => {
    const schema = serviceItemListSchema(transportServices) as {
      itemListElement: Array<{ item: { url?: string; name: string } }>;
    };
    expect(schema.itemListElement[0].item.url).toBe(
      "https://samedayscourier.com/same-day-uk",
    );
    schema.itemListElement
      .slice(1)
      .forEach(({ item }) => expect(item).not.toHaveProperty("url"));
  });

  it("emits a URL for every non-null href", () => {
    const serviceWithEmptyHref = { ...transportServices[0], href: "" };
    const schema = serviceItemListSchema([serviceWithEmptyHref]) as {
      itemListElement: Array<{ item: { url?: string } }>;
    };

    expect(schema.itemListElement[0].item).toHaveProperty(
      "url",
      "https://samedayscourier.com",
    );
  });
});
