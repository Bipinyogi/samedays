# Transport Services Editorial Route Book and Journey Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the visually repetitive transport and delivery accordions with a service-selection Route Book and a separate consignment Journey narrative.

**Architecture:** Reuse the safe typed `transportServices` model and homepage `ItemList` schema. Build two independent client components: a shared-media service selector and a scroll-progress delivery story. Integrate both on the homepage while retaining old components unmounted until the new pair passes final review.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript 5, Tailwind CSS 3, Next Image, Vitest, Testing Library, Playwright Core with local Chrome.

## Global Constraints

- All seven transport H3 headings and summaries remain visible without interaction.
- Only `/same-day-uk` is linked; missing transport routes remain non-links.
- Keep existing route-safe `ItemList` JSON-LD.
- Do not claim GDP/MHRA certification or unqualified timing guarantees.
- “What We Move” and “How We Deliver” must use visibly different structures.
- Route Book rows never expand or change height.
- Journey uses five chapters and one final CTA, not repeated links.
- Maintain WCAG AA, 44px controls, keyboard/touch support, and reduced-motion behaviour.
- No horizontal overflow at 375px, 768px, 1024px, or 1440px.
- Do not edit `Hero.tsx` or `QuoteForm.tsx`.
- Preserve unrelated uncommitted work and do not commit without explicit authorization.

---

## File Map

- Create `src/components/sections/TransportServicesRouteBook.tsx`: shared-image service selector.
- Create `src/components/sections/TransportServicesRouteBook.test.tsx`: selection, semantics, content, and route tests.
- Create `src/components/sections/DeliveryJourney.tsx`: five-step consignment narrative and progress marker.
- Create `src/components/sections/DeliveryJourney.test.tsx`: copy, order, CTA, and reduced-motion tests.
- Modify `src/app/page.tsx`: mount the new pair.
- Modify `src/app/page.test.tsx`: assert section order and removal of old patterns.
- Create `scripts/verify-editorial-services.mjs`: real-browser responsive and interaction verification.
- Modify `package.json`: replace the stale verifier script name.
- Leave `TransportServicesDispatchQueue.tsx`, `TransportServicesCarousel.tsx`, and `ServicesGrid.tsx` unmounted for later cleanup.

---

### Task 1: Build the Editorial Route Book

**Files:**
- Create: `src/components/sections/TransportServicesRouteBook.tsx`
- Create: `src/components/sections/TransportServicesRouteBook.test.tsx`

**Interfaces:**
- Consumes: `transportServices` and `TransportService` from `src/lib/transportServices.ts`
- Produces: default component `TransportServicesRouteBook`

- [ ] **Step 1: Write the failing component tests**

Create tests that assert:

```tsx
// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { createElement } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { transportServices } from "@/lib/transportServices";
import TransportServicesRouteBook from "./TransportServicesRouteBook";

vi.mock("next/image", () => ({
  default: ({
    fill: _fill,
    priority: _priority,
    ...props
  }: Record<string, unknown>) => createElement("img", props),
}));

describe("TransportServicesRouteBook", () => {
  it("keeps all seven service headings and summaries visible", () => {
    render(<TransportServicesRouteBook />);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(7);
    for (const service of transportServices) {
      expect(screen.getByText(service.name)).toBeVisible();
      expect(screen.getByText(service.summary)).toBeVisible();
    }
  });

  it("selects a service without changing the index structure", async () => {
    const user = userEvent.setup();
    render(<TransportServicesRouteBook />);
    const control = screen.getByRole("button", {
      name: /temperature controlled transport/i,
    });
    await user.click(control);
    expect(control).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("-25°C to +25°C capability")).toBeVisible();
    expect(
      screen.getByAltText(/refrigerated vehicle used for temperature/i),
    ).toBeVisible();
  });

  it("links only the live Same Day UK route", () => {
    render(<TransportServicesRouteBook />);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute("href", "/same-day-uk");
  });

  it("hides inactive images from assistive technology", () => {
    render(<TransportServicesRouteBook />);
    const media = screen.getAllByTestId("route-book-media");
    expect(media.filter((node) => node.getAttribute("aria-hidden") === "true"))
      .toHaveLength(6);
  });
});
```

- [ ] **Step 2: Run the test to verify RED**

Run:

```bash
npm test -- src/components/sections/TransportServicesRouteBook.test.tsx
```

Expected: FAIL because the component does not exist.

- [ ] **Step 3: Implement the Route Book**

Create a client component with:

```tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  transportServices,
  type TransportService,
} from "@/lib/transportServices";

function MediaStage({
  activeIndex,
  service,
}: {
  activeIndex: number;
  service: TransportService;
}) {
  return (
    <div className="relative min-h-[420px] overflow-hidden bg-navy md:min-h-[620px]">
      {transportServices.map((item, index) => (
        <div
          key={item.code}
          data-testid="route-book-media"
          aria-hidden={index !== activeIndex}
          className={`absolute inset-0 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
            index === activeIndex
              ? "scale-100 opacity-100"
              : "pointer-events-none scale-[1.015] opacity-0"
          }`}
        >
          <Image
            src={item.image}
            alt={index === activeIndex ? item.imageAlt : ""}
            fill
            sizes="(min-width: 1024px) 56vw, 100vw"
            className="object-cover"
          />
        </div>
      ))}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(110deg,rgba(12,18,37,.18)_0%,rgba(12,18,37,.34)_50%,rgba(12,18,37,.94)_100%)]"
      />
      <div className="absolute inset-x-0 bottom-0 grid gap-4 p-6 text-white md:grid-cols-[1fr_auto] md:items-end md:p-10">
        <div>
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-orange">
            {service.code} · {service.status}
          </p>
          <p className="mt-2 max-w-lg font-display text-3xl font-bold uppercase leading-none md:text-5xl">
            {service.proofPoints[0]}
          </p>
        </div>
        {service.href && service.anchor ? (
          <Link
            href={service.href}
            className="inline-flex min-h-11 items-center justify-center border border-white/50 px-5 font-semibold text-white transition-colors hover:border-orange hover:text-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange"
          >
            {service.anchor}
          </Link>
        ) : (
          <span className="text-xs font-semibold uppercase tracking-wider text-white/60">
            Specialist page coming soon
          </span>
        )}
      </div>
    </div>
  );
}

export default function TransportServicesRouteBook() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = transportServices[activeIndex];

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
          <p className="max-w-[68ch] text-base leading-7 text-navy/70">
            Fully dedicated transport for urgent and specialist loads across
            the UK and Europe. Compare same-day, cold-chain, ADR, HIAB,
            aviation and FORS capabilities, with one vehicle assigned to one
            job and no co-loading.
          </p>
        </header>

        <div className="mt-12 grid overflow-hidden border border-navy/15 lg:grid-cols-[56%_44%]">
          <MediaStage activeIndex={activeIndex} service={activeService} />
          <div className="relative bg-warm-bg">
            <span
              aria-hidden="true"
              style={{
                height: `${100 / transportServices.length}%`,
                transform: `translateY(${activeIndex * 100}%)`,
              }}
              className="absolute left-0 top-0 hidden w-1 bg-orange transition-transform duration-300 ease-out motion-reduce:transition-none lg:block"
            />
            <ol className="grid h-full grid-rows-7">
              {transportServices.map((service, index) => (
                <li key={service.code} className="border-b border-navy/12 last:border-b-0">
                  <button
                    type="button"
                    aria-pressed={index === activeIndex}
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    className="grid min-h-20 h-full w-full grid-cols-[4rem_1fr_auto] items-center gap-3 px-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange md:px-6"
                  >
                    <span className={`text-xs font-semibold tabular-nums ${index === activeIndex ? "text-orange-dark" : "text-navy/45"}`}>
                      {service.code}
                    </span>
                    <span>
                      <h3 className="font-display text-xl font-bold uppercase leading-none text-navy md:text-2xl">
                        {service.name}
                      </h3>
                      <span className="mt-1 block text-sm text-navy/60">
                        {service.summary}
                      </span>
                    </span>
                    <span aria-hidden="true" className={index === activeIndex ? "text-orange-dark" : "text-navy/35"}>
                      →
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
```

Adjust only implementation details needed for valid HTML (an H3 must not be nested illegally) and robust responsive layout; preserve the approved composition.

- [ ] **Step 4: Run tests, lint, and TypeScript**

Run:

```bash
npm test -- src/components/sections/TransportServicesRouteBook.test.tsx
npx eslint src/components/sections/TransportServicesRouteBook.tsx src/components/sections/TransportServicesRouteBook.test.tsx
npx tsc --noEmit
```

Expected: all exit `0`.

---

### Task 2: Build the Consignment Journey

**Files:**
- Create: `src/components/sections/DeliveryJourney.tsx`
- Create: `src/components/sections/DeliveryJourney.test.tsx`

**Interfaces:**
- Produces: default component `DeliveryJourney`

- [ ] **Step 1: Write the failing content and behaviour tests**

The tests must verify:

```tsx
// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import DeliveryJourney from "./DeliveryJourney";

describe("DeliveryJourney", () => {
  it("renders the five journey chapters in order", () => {
    render(<DeliveryJourney />);
    expect(screen.getAllByRole("heading", { level: 3 }).map((node) => node.textContent))
      .toEqual([
        "Brief the Job",
        "Confirm Collection",
        "Drive Direct",
        "Stay Updated",
        "Receive Proof",
      ]);
  });

  it("answers how a dedicated courier service works", () => {
    render(<DeliveryJourney />);
    expect(screen.getByText(/one vehicle is assigned to one job/i)).toBeVisible();
    expect(screen.getByText(/proof of delivery/i)).toBeVisible();
  });

  it("uses one focused contact action", () => {
    render(<DeliveryJourney />);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute("href", "tel:03300430093");
  });

  it("provides reduced-motion fallbacks on animated markers", () => {
    const { container } = render(<DeliveryJourney />);
    expect(
      container.querySelectorAll("[class*='motion-reduce']").length,
    ).toBeGreaterThan(0);
  });
});
```

- [ ] **Step 2: Verify RED**

Run:

```bash
npm test -- src/components/sections/DeliveryJourney.test.tsx
```

Expected: FAIL because the component does not exist.

- [ ] **Step 3: Implement the journey**

Use this exact content model:

```ts
const journey = [
  {
    number: "01",
    title: "Brief the Job",
    copy: "Share the collection, destination, load, timing and handling requirements.",
  },
  {
    number: "02",
    title: "Confirm Collection",
    copy: "We select a suitable dedicated vehicle and confirm the collection plan.",
  },
  {
    number: "03",
    title: "Drive Direct",
    copy: "One vehicle is assigned to one job, with no depot handling or co-loading.",
  },
  {
    number: "04",
    title: "Stay Updated",
    copy: "Progress updates and exception communication keep your team informed.",
  },
  {
    number: "05",
    title: "Receive Proof",
    copy: "Delivery is confirmed with proof of delivery and job completion details.",
  },
] as const;
```

Implement a client component that:

- tracks a `0..1` scroll progress value with one passive scroll listener and `requestAnimationFrame`;
- sets progress to `1` when `prefers-reduced-motion` matches;
- renders a vertical route line below `md` and a horizontal route line at `md+`;
- renders two decorative vehicle markers, one per orientation;
- keeps all five chapters in DOM order;
- uses one `tel:03300430093` CTA;
- includes a 45–60 word introduction beginning with the conversational answer:

```text
A dedicated courier service starts with the job brief, then one suitable vehicle is assigned to one job. We confirm collection, drive directly without co-loading, keep your team updated and close the movement with proof of delivery. The result is a clear chain from booking to destination, available for urgent UK and European transport.
```

Use a deep navy background, white typography, orange route line, uneven desktop step spacing, and no cards.

- [ ] **Step 4: Run tests, lint, and TypeScript**

Run:

```bash
npm test -- src/components/sections/DeliveryJourney.test.tsx
npx eslint src/components/sections/DeliveryJourney.tsx src/components/sections/DeliveryJourney.test.tsx
npx tsc --noEmit
```

Expected: all exit `0`.

---

### Task 3: Integrate the Differentiated Pair

**Files:**
- Modify: `src/app/page.tsx`
- Modify: `src/app/page.test.tsx`

**Interfaces:**
- Consumes: `TransportServicesRouteBook`, `DeliveryJourney`
- Preserves: `transportServices`, `serviceItemListSchema`, `jsonLd`

- [ ] **Step 1: Update the homepage integration test first**

Adjust mocks and assertions so the test requires:

```tsx
expect(sectionOrder).toEqual([
  "TransportServicesRouteBook",
  "DeliveryJourney",
]);
expect(source).not.toContain("TransportServicesDispatchQueue");
expect(source).not.toContain("<ServicesGrid");
```

Keep existing JSON-LD and metadata assertions.

- [ ] **Step 2: Run the page test to verify RED**

Run:

```bash
npm test -- src/app/page.test.tsx
```

Expected: FAIL because the homepage still renders the old pair.

- [ ] **Step 3: Replace the homepage imports and renders**

Replace:

```tsx
import TransportServicesDispatchQueue from "@/components/sections/TransportServicesDispatchQueue";
import ServicesGrid from "@/components/sections/ServicesGrid";
```

with:

```tsx
import TransportServicesRouteBook from "@/components/sections/TransportServicesRouteBook";
import DeliveryJourney from "@/components/sections/DeliveryJourney";
```

Replace:

```tsx
<TransportServicesDispatchQueue />
<ServicesGrid />
```

with:

```tsx
<TransportServicesRouteBook />
<DeliveryJourney />
```

Do not change section order elsewhere or the existing JSON-LD.

- [ ] **Step 4: Run focused and full static verification**

Run:

```bash
npm test -- src/app/page.test.tsx src/components/sections/TransportServicesRouteBook.test.tsx src/components/sections/DeliveryJourney.test.tsx src/lib/transportServices.test.ts src/lib/schema.test.ts
npx tsc --noEmit
npm run lint
npm run build
```

Expected: all pass.

---

### Task 4: Add Real-Browser Verification for Both Sections

**Files:**
- Create: `scripts/verify-editorial-services.mjs`
- Modify: `package.json`

- [ ] **Step 1: Create the verifier**

Adapt the existing Playwright-Core verifier pattern. The new script must:

- accept `CHROME_PATH` with the macOS Chrome path as fallback;
- start `next start` against an existing `.next` build;
- test 375px and 768px with touch enabled;
- test 1024px and 1440px with real mouse hover;
- verify no horizontal overflow;
- verify seven visible service titles and summaries;
- select a service by tap, keyboard focus, and desktop hover;
- verify shared image/proof/status update;
- verify only one route-book link and that it points to `/same-day-uk`;
- verify inactive images are hidden from the accessibility tree;
- verify the journey has five ordered chapters and one phone CTA;
- verify horizontal desktop and vertical mobile route orientation;
- emulate reduced motion and verify marker movement is disabled/static;
- assert all active images load with `naturalWidth > 0`;
- verify `WhyUs` follows `DeliveryJourney`.

Emit one stable PASS line per viewport and a final PASS line.

- [ ] **Step 2: Replace the package verifier script**

Replace:

```json
"verify:dispatch-queue": "node scripts/verify-dispatch-queue.mjs"
```

with:

```json
"verify:editorial-services": "node scripts/verify-editorial-services.mjs"
```

Do not remove `playwright-core`.

- [ ] **Step 3: Run full final verification**

Run:

```bash
npm test
npx tsc --noEmit
npm run lint
npm run build
npm run verify:editorial-services
```

Expected:

- all tests pass;
- TypeScript and ESLint exit `0`;
- production build succeeds;
- all four runtime viewport checks pass.

- [ ] **Step 4: Perform final source review**

Confirm:

- old Dispatch Queue, Carousel, and ServicesGrid are unmounted;
- no old verifier script is referenced in `package.json`;
- ItemList JSON-LD remains unchanged;
- only `/same-day-uk` is linked in the Route Book;
- no unsupported claims were introduced;
- no edits occurred in Hero or QuoteForm;
- no commit was created.

---

## Self-Review Results

- Spec coverage: both differentiated section identities, SEO visibility, interaction, accessibility, motion, responsive behaviour, and route safety map to tasks.
- Placeholder scan: every task has concrete copy, interfaces, commands, and expected results.
- Type consistency: both new component names match the planned homepage imports.
- Scope: no missing landing pages or unrelated homepage sections are included.
