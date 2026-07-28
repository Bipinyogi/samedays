# Transport Services Dispatch Queue Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the homepage transport carousel with a distinctive, accessible dispatch queue that presents seven accurate service-intent clusters without linking to missing pages.

**Architecture:** Put authoritative service content in one server-safe typed data module. Render an interactive client component from that data, while the server homepage builds matching `ItemList` JSON-LD. Use one active row at a time, CSS-preserved crawlable details, keyboard/touch disclosure controls, and a keyword-rich link only for the live `/same-day-uk` route.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript 5, Tailwind CSS 3, Next Image, Vitest, Testing Library.

## Global Constraints

- Keep all seven service names, summaries, proof points, and descriptions rendered in the DOM.
- Do not link to missing service routes.
- The only live transport detail link is `/same-day-uk`.
- Remove the `/transport-services` CTA until that route exists.
- Do not claim GDP or MHRA certification.
- Qualify one-hour collection as vans only and subject to availability.
- Phrase FORS as operator accreditation, not universal vehicle accreditation.
- Maintain WCAG AA contrast, visible keyboard focus, `aria-expanded`, and reduced-motion support.
- Preserve the separate `ServicesGrid` “How We Deliver” section.
- Do not edit `Hero.tsx` or `QuoteForm.tsx`.
- Do not create commits unless the user explicitly authorizes them.

---

## File Map

- Create `src/lib/transportServices.ts`: authoritative typed service content and route availability.
- Create `src/lib/transportServices.test.ts`: copy, route, and unsupported-claim tests.
- Modify `src/lib/schema.ts`: add an `ItemList` builder that omits URLs for missing routes.
- Create `src/lib/schema.test.ts`: schema behaviour tests.
- Create `src/components/sections/TransportServicesDispatchQueue.tsx`: interactive queue UI.
- Create `src/components/sections/TransportServicesDispatchQueue.test.tsx`: accessibility and interaction tests.
- Modify `src/app/page.tsx`: replace the carousel, add JSON-LD, and qualify metadata copy.
- Modify `package.json` and `package-lock.json`: add the test runner and DOM testing dependencies.

---

### Task 1: Add the Authoritative Transport Service Model

**Files:**
- Create: `src/lib/transportServices.ts`
- Create: `src/lib/transportServices.test.ts`
- Modify: `package.json`
- Modify: `package-lock.json`

**Interfaces:**
- Produces:

```ts
export type TransportService = {
  code: string;
  name: string;
  summary: string;
  description: string;
  proofPoints: readonly [string, string];
  status: string;
  image: string;
  imageAlt: string;
  href: string | null;
  anchor: string | null;
};

export const transportServices: readonly TransportService[];
```

- [ ] **Step 1: Install the focused test tooling**

Run:

```bash
npm install --save-dev vitest @testing-library/react @testing-library/user-event @testing-library/jest-dom jsdom
```

Add this script to `package.json`:

```json
"test": "vitest run"
```

Expected: package installation exits `0`, and `package-lock.json` records the installed versions.

- [ ] **Step 2: Write the failing service-data tests**

Create `src/lib/transportServices.test.ts`:

```ts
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
  });

  it("qualifies the one-hour collection statement", () => {
    const sameDay = transportServices.find((service) => service.code === "SD-01");
    expect(sameDay?.proofPoints.join(" ")).toMatch(
      /vans.*subject to availability/i,
    );
  });
});
```

- [ ] **Step 3: Run the test to verify it fails**

Run:

```bash
npm test -- src/lib/transportServices.test.ts
```

Expected: FAIL because `src/lib/transportServices.ts` does not exist.

- [ ] **Step 4: Add the typed service data**

Create `src/lib/transportServices.ts` with this shape and content:

```ts
export type TransportService = {
  code: string;
  name: string;
  summary: string;
  description: string;
  proofPoints: readonly [string, string];
  status: string;
  image: string;
  imageAlt: string;
  href: string | null;
  anchor: string | null;
};

export const transportServices = [
  {
    code: "SD-01",
    name: "Same Day Courier UK",
    summary: "Dedicated UK delivery, one vehicle and one job.",
    description:
      "Urgent same day courier transport with no co-loading and direct door-to-door delivery across the UK mainland.",
    proofPoints: [
      "Van collection aimed within 60 minutes, subject to availability",
      "24/7 dedicated vehicle coverage",
    ],
    status: "UK nationwide",
    image: "/services/same-day-uk.jpg",
    imageAlt: "Dedicated same day courier van travelling on a UK route",
    href: "/same-day-uk",
    anchor: "Same day courier UK — dedicated door-to-door service",
  },
  {
    code: "EU-02",
    name: "European Dedicated Transport",
    summary: "Door-to-door UK and European road freight.",
    description:
      "Dedicated European transport with no groupage and support for EORI, incoterms, commodity codes and commercial invoices.",
    proofPoints: [
      "In-house customs paperwork support",
      "Dedicated load with no groupage",
    ],
    status: "UK ↔ Europe",
    image: "/services/european-dedicated-transport.jpg",
    imageAlt: "Dedicated European road freight vehicle carrying a direct load",
    href: null,
    anchor: null,
  },
  {
    code: "TC-03",
    name: "Temperature Controlled Transport",
    summary: "Dedicated cold-chain transport from -25°C to +25°C.",
    description:
      "Temperature controlled courier services for pharmaceutical, food, chilled and frozen supply chains across the UK.",
    proofPoints: [
      "-25°C to +25°C capability",
      "Temperature logs available on request",
    ],
    status: "Cold chain",
    image: "/services/temperature-controlled.webp",
    imageAlt: "Refrigerated vehicle used for temperature controlled transport",
    href: null,
    anchor: null,
  },
  {
    code: "ADR-04",
    name: "Hazardous Freight Transport",
    summary: "Dedicated dangerous-goods movements across the UK and Europe.",
    description:
      "ADR hazardous freight transport using trained drivers, compliant vehicles and the required documentation for Classes 2–9.",
    proofPoints: [
      "ADR-trained drivers",
      "Dangerous goods Classes 2–9",
    ],
    status: "UK & Europe",
    image: "/services/hazardous-freight.jpg",
    imageAlt: "Specialist vehicle and operator handling hazardous freight",
    href: null,
    anchor: null,
  },
  {
    code: "HCM-05",
    name: "HIAB Crane & Moffett Transport",
    summary: "Specialist delivery with lifting and unloading on site.",
    description:
      "HIAB crane lorries and Moffett-mounted forklifts for plant, machinery, building materials and construction-site deliveries.",
    proofPoints: [
      "On-site lifting and unloading",
      "Load and site assessment before dispatch",
    ],
    status: "Specialist lift",
    image: "/services/hiab-crane-moffett.jpg",
    imageAlt: "HIAB crane vehicle lifting a heavy load at a delivery site",
    href: null,
    anchor: null,
  },
  {
    code: "AOG-06",
    name: "Aircraft on Ground Courier",
    summary: "Priority aviation logistics for urgent aircraft parts.",
    description:
      "AOG courier transport for time-critical aircraft components delivered directly to airports, hangars and MRO teams.",
    proofPoints: [
      "24/7 priority aviation response",
      "Proof of delivery for critical parts",
    ],
    status: "Aviation priority",
    image: "/services/aircraft-on-ground.webp",
    imageAlt: "Time-critical aircraft component prepared for AOG courier delivery",
    href: null,
    anchor: null,
  },
  {
    code: "FORS-07",
    name: "FORS Accredited Transport",
    summary: "Safety-led transport for construction and major projects.",
    description:
      "FORS transport supporting London construction, TfL supply chains and projects with strict operator-compliance requirements.",
    proofPoints: [
      "FORS operator: Bronze, Silver & Gold",
      "Safety-led project transport",
    ],
    status: "Project compliant",
    image: "/services/fors-transport.jpg",
    imageAlt: "FORS transport vehicle serving a safety-led construction project",
    href: null,
    anchor: null,
  },
] as const satisfies readonly TransportService[];
```

- [ ] **Step 5: Run the service-data tests**

Run:

```bash
npm test -- src/lib/transportServices.test.ts
```

Expected: PASS with four passing tests.

---

### Task 2: Add Safe Homepage Service Structured Data

**Files:**
- Modify: `src/lib/schema.ts`
- Create: `src/lib/schema.test.ts`

**Interfaces:**
- Consumes: `TransportService` from `src/lib/transportServices.ts`
- Produces:

```ts
export function serviceItemListSchema(
  services: readonly TransportService[],
): object;
```

- [ ] **Step 1: Write the failing schema tests**

Create `src/lib/schema.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { transportServices } from "./transportServices";
import { serviceItemListSchema } from "./schema";

describe("serviceItemListSchema", () => {
  it("renders all seven services in their dispatch order", () => {
    const schema = serviceItemListSchema(transportServices) as {
      itemListElement: Array<{ position: number }>;
    };
    expect(schema.itemListElement).toHaveLength(7);
    expect(schema.itemListElement.map((item) => item.position)).toEqual([
      1, 2, 3, 4, 5, 6, 7,
    ]);
  });

  it("omits URLs for service routes that do not exist", () => {
    const schema = serviceItemListSchema(transportServices) as {
      itemListElement: Array<{ item: { url?: string; name: string } }>;
    };
    expect(schema.itemListElement[0].item.url).toBe(
      "https://samedayscourier.com/same-day-uk",
    );
    expect(schema.itemListElement.slice(1).every(({ item }) => !item.url)).toBe(
      true,
    );
  });
});
```

- [ ] **Step 2: Run the schema test to verify it fails**

Run:

```bash
npm test -- src/lib/schema.test.ts
```

Expected: FAIL because `serviceItemListSchema` is not exported.

- [ ] **Step 3: Implement the ItemList builder**

Append to `src/lib/schema.ts`:

```ts
import type { TransportService } from "@/lib/transportServices";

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
        ...(service.href ? { url: `${SITE_URL}${service.href}` } : {}),
      },
    })),
  };
}
```

- [ ] **Step 4: Run the schema tests**

Run:

```bash
npm test -- src/lib/schema.test.ts
```

Expected: PASS with two passing tests.

---

### Task 3: Build the Interactive Dispatch Queue

**Files:**
- Create: `src/components/sections/TransportServicesDispatchQueue.tsx`
- Create: `src/components/sections/TransportServicesDispatchQueue.test.tsx`

**Interfaces:**
- Consumes: `transportServices` and `TransportService`
- Produces: default React component `TransportServicesDispatchQueue`

- [ ] **Step 1: Write failing component interaction tests**

Create `src/components/sections/TransportServicesDispatchQueue.test.tsx`:

```tsx
// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import TransportServicesDispatchQueue from "./TransportServicesDispatchQueue";

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => <img {...props} />,
}));

describe("TransportServicesDispatchQueue", () => {
  it("renders seven semantic service headings and only one live link", () => {
    render(<TransportServicesDispatchQueue />);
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
    render(<TransportServicesDispatchQueue />);
    const european = screen.getByRole("button", {
      name: /european dedicated transport/i,
    });
    expect(european).toHaveAttribute("aria-expanded", "false");
    await user.click(european);
    expect(european).toHaveAttribute("aria-expanded", "true");
  });

  it("keeps specialist service descriptions in the DOM", () => {
    render(<TransportServicesDispatchQueue />);
    expect(
      screen.getByText(/temperature controlled courier services/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/adr hazardous freight transport/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the component test to verify it fails**

Run:

```bash
npm test -- src/components/sections/TransportServicesDispatchQueue.test.tsx
```

Expected: FAIL because the component does not exist.

- [ ] **Step 3: Implement the queue component**

Create `src/components/sections/TransportServicesDispatchQueue.tsx` with:

```tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  transportServices,
  type TransportService,
} from "@/lib/transportServices";

function DispatchRow({
  service,
  active,
  onActivate,
  onToggle,
}: {
  service: TransportService;
  active: boolean;
  onActivate: () => void;
  onToggle: () => void;
}) {
  return (
    <li className="border-b border-navy/15">
      <article
        onMouseEnter={onActivate}
        onFocusCapture={onActivate}
        className={`group relative overflow-hidden transition-[min-height,background-color] duration-500 ease-out motion-reduce:transition-none ${
          active
            ? "min-h-[220px] bg-navy text-white"
            : "min-h-[88px] bg-transparent text-navy"
        }`}
      >
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(min-width: 1024px) 58vw, 100vw"
          className={`object-cover object-center transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
            active ? "scale-[1.03] opacity-30" : "scale-100 opacity-0"
          }`}
        />
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-[linear-gradient(90deg,#001756_0%,rgba(0,23,86,.94)_55%,rgba(0,23,86,.35)_100%)] transition-opacity duration-500 motion-reduce:transition-none ${
            active ? "opacity-100" : "opacity-0"
          }`}
        />
        <span
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-0.5 origin-left bg-orange transition-transform duration-500 ease-out motion-reduce:transition-none ${
            active ? "scale-x-100" : "scale-x-0"
          }`}
        />

        <button
          type="button"
          aria-expanded={active}
          aria-controls={`service-${service.code}`}
          onClick={onToggle}
          className="relative grid min-h-[88px] w-full grid-cols-[4.5rem_1fr_auto] items-center gap-4 px-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange md:grid-cols-[6rem_minmax(0,1fr)_auto] md:px-8"
        >
          <span className={`font-medium tabular-nums ${active ? "text-orange" : "text-navy/45"}`}>
            {service.code}
          </span>
          <span>
            <span className="block font-display text-2xl font-bold uppercase leading-none tracking-wide md:text-4xl">
              {service.name}
            </span>
            <span className={`mt-1 block text-sm ${active ? "text-white/70" : "text-navy/60"}`}>
              {service.summary}
            </span>
          </span>
          <span className={`text-2xl transition-transform duration-300 motion-reduce:transition-none ${active ? "rotate-45 text-orange" : ""}`}>
            +
          </span>
        </button>

        <div
          id={`service-${service.code}`}
          className={`relative grid overflow-hidden px-4 pb-7 transition-[grid-template-rows,opacity] duration-500 motion-reduce:transition-none md:grid-cols-[6rem_minmax(0,1fr)_minmax(18rem,34rem)] md:gap-4 md:px-8 ${
            active
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="min-h-0 overflow-hidden md:col-start-3">
            <p className="text-sm leading-6 text-white/85">
              {service.description}
            </p>
            <ul className="mt-3 space-y-1 text-xs uppercase tracking-wider text-white/65">
              {service.proofPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {service.href && service.anchor ? (
              <Link
                href={service.href}
                className="mt-4 inline-flex min-h-11 items-center font-semibold text-orange underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange"
              >
                {service.anchor}
              </Link>
            ) : (
              <span className="mt-4 block text-xs font-semibold uppercase tracking-wider text-white/50">
                Specialist page coming soon
              </span>
            )}
          </div>
        </div>
      </article>
    </li>
  );
}

export default function TransportServicesDispatchQueue() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="transport-services-heading"
      className="bg-warm-bg py-24 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1418px] px-4 md:px-8">
        <header className="grid gap-6 border-t border-navy/20 pt-6 lg:grid-cols-[1fr_minmax(22rem,36rem)] lg:items-end">
          <div>
            <p className="section-eyebrow">What We Move</p>
            <h2
              id="transport-services-heading"
              className="mt-4 font-display text-5xl font-bold uppercase leading-none text-navy md:text-7xl"
            >
              Transport Services
            </h2>
          </div>
          <div>
            <p className="max-w-[68ch] text-base leading-7 text-navy/70">
              Fully dedicated transport across the UK and Europe: one vehicle,
              one job and no co-loading, with specialist cold-chain, ADR, HIAB,
              AOG and FORS capability available 24/7.
            </p>
            <p className="mt-4 font-display text-sm font-bold uppercase tracking-[0.18em] text-orange">
              7 dedicated services · UK &amp; Europe · 24/7
            </p>
          </div>
        </header>

        <ul role="list" className="mt-12 border-t border-navy/15">
          {transportServices.map((service, index) => (
            <DispatchRow
              key={service.code}
              service={service}
              active={activeIndex === index}
              onActivate={() => setActiveIndex(index)}
              onToggle={() =>
                setActiveIndex((current) => (current === index ? null : index))
              }
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
```

During implementation, split visual primitives only if the file exceeds a readable size; do not add abstractions that have only one use.

- [ ] **Step 4: Run the component tests**

Run:

```bash
npm test -- src/components/sections/TransportServicesDispatchQueue.test.tsx
```

Expected: PASS with three passing tests.

- [ ] **Step 5: Check component lint diagnostics**

Run:

```bash
npx eslint src/components/sections/TransportServicesDispatchQueue.tsx
```

Expected: exit `0`.

---

### Task 4: Integrate the Queue and Homepage JSON-LD

**Files:**
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes:
  - `TransportServicesDispatchQueue`
  - `transportServices`
  - `serviceItemListSchema`
  - `jsonLd`

- [ ] **Step 1: Replace the carousel import and render**

Replace:

```tsx
import TransportServicesCarousel from "@/components/sections/TransportServicesCarousel";
```

with:

```tsx
import TransportServicesDispatchQueue from "@/components/sections/TransportServicesDispatchQueue";
import { transportServices } from "@/lib/transportServices";
import { jsonLd, serviceItemListSchema } from "@/lib/schema";
```

Replace:

```tsx
<TransportServicesCarousel />
```

with:

```tsx
<TransportServicesDispatchQueue />
```

- [ ] **Step 2: Add the service ItemList JSON-LD**

At the start of the returned fragment, add:

```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={jsonLd(serviceItemListSchema(transportServices))}
/>
```

- [ ] **Step 3: Qualify the homepage metadata claim**

Change the description fragment:

```text
collected within the hour
```

to:

```text
van collection aimed within the hour, subject to availability
```

Expected result: metadata remains natural and avoids an unqualified guarantee.

- [ ] **Step 4: Run focused tests**

Run:

```bash
npm test -- src/lib/transportServices.test.ts src/lib/schema.test.ts src/components/sections/TransportServicesDispatchQueue.test.tsx
```

Expected: all tests PASS.

- [ ] **Step 5: Run project verification**

Run:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Expected:

- TypeScript exits `0`
- ESLint exits `0`
- Next.js production build completes successfully

- [ ] **Step 6: Perform responsive and accessibility smoke checks**

Review the homepage at:

- 375px mobile
- 768px tablet
- 1024px laptop
- 1440px desktop

Confirm:

- no horizontal overflow
- service summaries are visible at rest
- one disclosure can be opened by keyboard and touch
- `aria-expanded` matches the visual state
- focus rings remain visible
- reduced-motion removes image and pulse movement
- text remains readable over every active image
- only Same Day UK is an actionable internal link
- “How We Deliver” remains directly below the queue

---

## Self-Review Results

- Spec coverage: all visual, responsive, accessibility, SEO, claim-safety, and route-safety requirements map to a task.
- Placeholder scan: every implementation step contains concrete code, commands, and expected results.
- Type consistency: `TransportService`, `transportServices`, and `serviceItemListSchema()` signatures match across all tasks.
- Scope: the plan does not build the six missing landing pages or redesign “How We Deliver.”
