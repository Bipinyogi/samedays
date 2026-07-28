// JSON-LD builders. contentplan.md requires breadcrumb schema on every page
// and Service schema on every service page, so these live here rather than
// being re-inlined per route.
//
// All inputs are static literals from our own copy — never user input — so the
// rendered `JSON.stringify` output is safe in a <script type="application/ld+json">.

import type { TransportService } from "@/lib/transportServices";

export const SITE_URL = "https://samedayscourier.com";

export const ORG = {
  "@type": "Organization",
  name: "Same Day Courier",
  url: SITE_URL,
  telephone: "+44-330-043-0093",
  email: "transport@samedayscourier.com",
} as const;

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.path}`,
    })),
  };
}

export function serviceSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    url: `${SITE_URL}${path}`,
    provider: ORG,
    areaServed: [
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Place", name: "Europe" },
    ],
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function serviceItemListSchema(
  services: readonly TransportService[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Transport Services",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.name,
        description: service.description,
        provider: ORG,
        areaServed: [
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "Place", name: "Europe" },
        ],
        ...(service.href !== null
          ? { url: `${SITE_URL}${service.href}` }
          : {}),
      },
    })),
  };
}

/** Render helper — keeps the dangerouslySetInnerHTML call in one place. */
export function jsonLd(schema: object) {
  return { __html: JSON.stringify(schema) };
}
