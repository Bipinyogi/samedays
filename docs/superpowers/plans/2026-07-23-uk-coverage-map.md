# UK Coverage Map Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the homepage text-only city grid with a shared Leaflet UK coverage board (map + claim-safe panel + selector) and mount the same section on `/v2`.

**Architecture:** One typed `coverageCities` data module feeds a Server `CoverageSection` that SSR-renders headings and city copy, wrapping a Client `CoverageMapBoard` that lazy-loads Leaflet near the viewport, syncs marker/selector selection, and updates a claim-safe detail panel.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript, Tailwind CSS 3, Leaflet + OSM/Carto tiles, Vitest + Testing Library.

## Global Constraints

- Preserve existing brand tokens: navy, orange `#FF3E13`, Barlow Condensed / Plus Jakarta Sans — do **not** switch to Inter or blue accents from generic design-system suggestions.
- Claim-safe panel only: no ETA, fleet counts, radius miles, invented routes, or “LIVE” telemetry language.
- All twelve city names + descriptions remain in server-rendered HTML (SEO / no-JS).
- Leaflet loads only via dynamic import when the section is near the viewport; clean up with `map.remove()` on unmount.
- Selector buttons ≥44px touch targets, `aria-pressed`, visible focus rings, `cursor-pointer`.
- Respect `prefers-reduced-motion: reduce` (no marker pulse/glow animation).
- Reserve fixed map height to avoid CLS.
- Soften any “within the hour” intro with “subject to availability”.
- Do not build `/locations/*` pages in this plan.
- Do not commit unless the user explicitly asks (checkbox commit steps are optional gates).

## UI/UX Pro Max Checklist (section-specific)

- Keyboard: city selection works without using the map; tab order = selector → panel CTAs.
- Color is not the only selected-state cue (`aria-pressed` + filled selector cell + larger marker).
- Motion: 150–300ms opacity/transform for panel crossfade only; skip under reduced motion.
- Performance: `next/dynamic` or IntersectionObserver-gated `import("leaflet")`; never top-level Leaflet on the homepage bundle path.
- Mobile: no page-level horizontal scroll; selector may use internal horizontal scroll with `gap-2` between targets.
- Contrast: orange-on-navy and white-on-orange CTAs must meet WCAG AA.

## File Map

| File | Responsibility |
|------|----------------|
| Create `src/lib/coverageCities.ts` | Typed city data: id, name, description, lat, lng, href, index |
| Create `src/lib/coverageCities.test.ts` | 12 cities, unique ids/coords/hrefs, index format |
| Create `src/components/sections/CoverageMapBoard.tsx` | Client: selector, panel, lazy Leaflet map |
| Create `src/components/sections/CoverageMapBoard.test.tsx` | Selection + claim-safe assertions (mock Leaflet) |
| Create `src/components/sections/CoverageSection.tsx` | Server shell: header + board + SSR city list fallback |
| Create `src/components/sections/CoverageSection.test.tsx` | Heading, 12 SSR cities, no claim-unsafe strings |
| Modify `src/components/sections/QuoteForm.tsx` | Add stable `id="quote"` on outer form wrapper |
| Modify `src/app/(site)/page.tsx` | Replace `CityGrid` with `CoverageSection` |
| Modify `src/app/(site)/page.test.tsx` | Expect CoverageSection mock / order |
| Modify `src/app/v2/page.tsx` | Replace placeholder coverage block with `CoverageSection` |
| Modify `package.json` / lockfile | Add `leaflet` + `@types/leaflet` |
| Optional CSS | Scoped Leaflet overrides in board module or `globals.css` under `.coverage-map` |
| Leave unmounted | `CityGrid.tsx` (delete only after homepage swap + tests pass, or delete in Task 5) |

---

### Task 1: Shared coverage city data

**Files:**
- Create: `src/lib/coverageCities.ts`
- Create: `src/lib/coverageCities.test.ts`

**Interfaces:**
- Produces:
```ts
export type CoverageCity = {
  id: string;
  name: string;
  description: string;
  lat: number;
  lng: number;
  href: string;
  index: string; // "01"…"12"
};
export const coverageCities: readonly CoverageCity[];
export function getCoverageCity(id: string): CoverageCity | undefined;
```

- [ ] **Step 1: Write the failing test**

```ts
// src/lib/coverageCities.test.ts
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --run src/lib/coverageCities.test.ts`  
Expected: FAIL (module missing)

- [ ] **Step 3: Implement data module**

Use these approximate city-center coordinates (WGS84):

| City | lat | lng |
|------|-----|-----|
| London | 51.5074 | -0.1278 |
| Manchester | 53.4808 | -2.2426 |
| Birmingham | 52.4862 | -1.8904 |
| Leeds | 53.8008 | -1.5491 |
| Bristol | 51.4545 | -2.5879 |
| Edinburgh | 55.9533 | -3.1883 |
| Glasgow | 55.8642 | -4.2518 |
| Liverpool | 53.4084 | -2.9916 |
| Nottingham | 52.9548 | -1.1581 |
| Sheffield | 53.3811 | -1.4701 |
| Cardiff | 51.4816 | -3.1791 |
| Newcastle | 54.9783 | -1.6178 |

Copy blurbs from current `CityGrid.tsx`. `id` = lowercase city name.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- --run src/lib/coverageCities.test.ts`  
Expected: PASS

- [ ] **Step 5: Commit (only if user asked)**

```bash
git add src/lib/coverageCities.ts src/lib/coverageCities.test.ts
git commit -m "Add shared UK coverage city coordinates and copy."
```

---

### Task 2: Stable quote anchor

**Files:**
- Modify: `src/components/sections/QuoteForm.tsx`
- Modify: related test if one asserts form markup (create a minimal assertion in Coverage tests later if none)

**Interfaces:**
- Produces: DOM node `#quote` wrapping the quote form root

- [ ] **Step 1: Add `id="quote"` to the outermost form/section element in `QuoteForm`**

```tsx
<form id="quote" ...>
```
(or the outermost wrapper if not a `<form>` — prefer the interactive form root)

- [ ] **Step 2: Smoke-check**

Run: `npm test -- --run` (quick filter for QuoteForm if present)  
Expected: no regressions

- [ ] **Step 3: Commit (only if user asked)**

---

### Task 3: CoverageMapBoard (client) with mocked Leaflet

**Files:**
- Create: `src/components/sections/CoverageMapBoard.tsx`
- Create: `src/components/sections/CoverageMapBoard.test.tsx`
- Modify: `package.json` (add `leaflet`, `@types/leaflet`)

**Interfaces:**
- Consumes: `coverageCities`, `CoverageCity` from `@/lib/coverageCities`
- Produces: `export default function CoverageMapBoard()`

**Behavior:**
- State: `selectedId` default `coverageCities[0].id` (London).
- Selector: `<button type="button" aria-pressed={...}>` for each city (`{index} {name}`).
- Panel: index label, `<h3>{name}</h3>`, description, `<a href="#quote">Quote from {name}</a>`, `<Link href={href}>Same day {name} →</Link>`.
- Map pane: fixed-height container `data-testid="coverage-map"`; IntersectionObserver (`rootMargin: "200px"`) then `import("leaflet")` + `import("leaflet/dist/leaflet.css")`.
- Tiles: Carto Dark Matter (`https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png`) with attribution including OSM + CARTO.
- Fit bounds to all city lat/lng with padding; orange DivIcon/circle markers; selected larger; label on selected only.
- Reduced motion: skip CSS pulse class on selected marker.
- Cleanup: `map.remove()` on unmount.

- [ ] **Step 1: Install deps**

```bash
npm install leaflet
npm install -D @types/leaflet
```

- [ ] **Step 2: Write failing selection test (mock leaflet)**

```ts
vi.mock("leaflet", () => ({
  default: {
    map: vi.fn(() => ({
      setView: vi.fn().mockReturnThis(),
      fitBounds: vi.fn().mockReturnThis(),
      remove: vi.fn(),
      eachLayer: vi.fn(),
    })),
    tileLayer: vi.fn(() => ({ addTo: vi.fn() })),
    marker: vi.fn(() => ({ addTo: vi.fn(), on: vi.fn(), setIcon: vi.fn() })),
    divIcon: vi.fn(),
    latLngBounds: vi.fn(),
  },
}));
```

Assert: clicking Newcastle selector updates panel heading and `aria-pressed`; panel text must not include `/ETA|fleet|radius|LIVE/i`.

- [ ] **Step 3: Run test — expect FAIL**

Run: `npm test -- --run src/components/sections/CoverageMapBoard.test.tsx`

- [ ] **Step 4: Implement `CoverageMapBoard.tsx`**

Keep Leaflet init inside `useEffect`; do not import leaflet at module top level.

- [ ] **Step 5: Run test — expect PASS**

- [ ] **Step 6: Commit (only if user asked)**

---

### Task 4: CoverageSection (server) shell

**Files:**
- Create: `src/components/sections/CoverageSection.tsx`
- Create: `src/components/sections/CoverageSection.test.tsx`

**Interfaces:**
- Consumes: `coverageCities`, `CoverageMapBoard`
- Produces: `export default function CoverageSection()`

**Markup sketch:**

```tsx
<section aria-labelledby="coverage-heading" className="bg-navy py-16 text-white md:py-24">
  <div className="container">
    <header>...</header>
    {/* SSR list for crawlers / no-JS — visually can be sr-only if board duplicates UI,
        OR render noscript-friendly list visible by default and hide when board hydrates.
        Prefer: always-visible board; also render an <ol> of links in a visually hidden
        region for SEO if board is client-only for the list. Spec requires SSR copy —
        render the city <ol> in the server tree (can be the same nodes passed as children
        or a dedicated sr-only/SEO list). */}
    <CoverageMapBoard />
  </div>
</section>
```

Concrete SSR approach (locked): Server renders an `<ol data-testid="coverage-city-ssr">` with all twelve `<li><a href><h3>` + description. Client board is the visual UI. Style the SSR list `sr-only` so sighted users see the board once JS loads; without JS, override with a small `noscript` block that shows the list visibly — **or** simpler: do not `sr-only` the list on first paint; use CSS `.js-coverage-ready .coverage-ssr-list { @apply sr-only }` toggled by the board after mount (same progressive-enhancement pattern as TimelineAnimator).

Intro copy (qualified):

> Dedicated vehicles based across major UK cities. Van collection is aimed within the hour, subject to availability, wherever your consignment starts.

Heading: `Same day, right across the UK`

- [ ] **Step 1: Write failing SSR test** — 12 cities in `coverage-city-ssr`, heading text, no `LIVE`/`ETA` strings in section HTML.

- [ ] **Step 2: Implement section**

- [ ] **Step 3: Tests pass**

- [ ] **Step 4: Commit (only if user asked)**

---

### Task 5: Homepage integration

**Files:**
- Modify: `src/app/(site)/page.tsx`
- Modify: `src/app/(site)/page.test.tsx`
- Delete: `src/components/sections/CityGrid.tsx` (after swap)

- [ ] **Step 1: Update homepage test mock** from `CityGrid` → `CoverageSection` (`data-testid="coverage-section"`). Assert it still sits after Testimonials and before TradingAccountCTA.

- [ ] **Step 2: Swap import/mount in `page.tsx`**

- [ ] **Step 3: Delete `CityGrid.tsx`**

- [ ] **Step 4: Run** `npm test -- --run src/app/\(site\)/page.test.tsx` — PASS

- [ ] **Step 5: Commit (only if user asked)**

---

### Task 6: `/v2` integration

**Files:**
- Modify: `src/app/v2/page.tsx`

- [ ] **Step 1: Remove local `cities` tuple array and the placeholder `[ UK COVERAGE MAP ]` block + numbered list for coverage.**

- [ ] **Step 2: Import and mount `<CoverageSection />` inside the coverage section chrome** (keep `SectionKicker` `05 / COVERAGE` if desired above the shared section, or drop duplicate heading — prefer keep kicker + let CoverageSection provide H2, or hide CoverageSection’s duplicate kicker. Locked: keep v2 `SectionKicker`, render `<CoverageSection />` below it, and add optional prop later only if double headings look wrong — if double H2, pass nothing; instead strip v2’s old H2/paragraph and let CoverageSection own them).

Locked layout for v2:

```tsx
<section style={{ background: NAVY, ... }}>
  <div className="container">
    <SectionKicker text="05 / COVERAGE" ... />
    <CoverageSection />
  </div>
</section>
```

If `CoverageSection` includes its own `<section>`, nest carefully — better: export inner content or accept `asFragment`. **Locked:** make `CoverageSection` the outer `<section>` and in v2 replace the whole coverage `<section>...</section>` with `<CoverageSection />` only (kicker can move inside CoverageSection as optional `eyebrow` prop defaulting to null; v2 passes `eyebrow="05 / COVERAGE"`).

Minimal API:

```ts
type CoverageSectionProps = { eyebrow?: string };
```

- [ ] **Step 3: Manual check `/v2` in browser** — shared map appears; no duplicate city arrays in file.

- [ ] **Step 4: Commit (only if user asked)**

---

### Task 7: Visual polish + verification

**Files:**
- Possibly modify: `src/app/globals.css` (`.coverage-map .leaflet-container`, attribution contrast)
- Tests already created

- [ ] **Step 1: Ensure map container `min-h-[18rem] lg:min-h-[32rem]`, border `border-white/15`, panel padding matches mockup density without inventing stats.**

- [ ] **Step 2: Selected selector = `bg-orange text-navy`; unselected = bordered white/15; focus-visible ring orange.**

- [ ] **Step 3: Run full unit suite**

Run: `npm test -- --run`  
Expected: all PASS

- [ ] **Step 4: Manual browser checklist**
  - [ ] `/` coverage: 12 orange dots on dark UK map
  - [ ] Click selector + marker updates panel
  - [ ] `#quote` CTA scrolls to quote form
  - [ ] JS disabled / slow: city list still readable
  - [ ] Reduced motion: no pulse
  - [ ] 375px: no horizontal page overflow
  - [ ] `/v2` uses same board

- [ ] **Step 5: Commit (only if user asked)**

---

## Done when

All acceptance criteria in `docs/superpowers/specs/2026-07-23-uk-coverage-map-design.md` are met, unit tests pass, and homepage + `/v2` both show the shared Leaflet coverage board with claim-safe panels.
