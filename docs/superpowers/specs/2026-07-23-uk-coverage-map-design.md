# UK Coverage Map Section Design

**Date:** 2026-07-23  
**Status:** Approved for planning (Approach A)  
**Surfaces:** Homepage (`/`) and design comp (`/v2`)

## Goal

Replace the text-only city grid with an interactive UK coverage experience:

- a real geographic map of Great Britain (Leaflet + OpenStreetMap);
- orange/red markers for the twelve coverage cities;
- a claim-safe detail panel that updates when a city is selected;
- the same shared implementation on the homepage and `/v2`.

The section should feel like a dispatch coverage board for a UK same-day operator, not a generic map widget or card grid.

## Decisions (locked)

| Decision | Choice |
|----------|--------|
| Map stack | Leaflet + OpenStreetMap (no Mapbox/Google API key) |
| Surfaces | Homepage and `/v2` |
| Interaction | Full mockup behavior (select city → update panel + highlight marker) |
| Panel content | Claim-safe only (no ETA, fleet counts, or invented route metrics) |
| Architecture | Approach A — shared coverage data module + shared section component |

## Design Principles

- One interaction idea: pick a coverage city, see where it sits on the UK and what that hub covers.
- Keep all city names and blurbs in server-rendered HTML for SEO and no-JS users.
- Map markers are progressive enhancement on top of that list.
- Orange is reserved for selected/active coverage cues and primary CTAs.
- No fabricated operational statistics.
- Prefer a single shared source of truth for the twelve cities (homepage, footer links can migrate later; v2 must use the shared module).

## Information Architecture

### Shared data module

Create `src/lib/coverageCities.ts` exporting a typed array of:

| Field | Purpose |
|-------|---------|
| `id` | Stable key (slug), e.g. `london` |
| `name` | Display name |
| `description` | Short claim-safe coverage blurb |
| `lat` / `lng` | WGS84 coordinates for the city marker |
| `href` | Location page path, e.g. `/locations/same-day-courier-london` |
| `index` | Display number `01`–`12` |

Initial copy starts from the existing `CityGrid` blurbs. Coordinates are fixed city-center points (not street addresses).

### Section structure

1. **Header** — eyebrow optional; H2 “Same day, right across the UK”; one supporting sentence.
2. **Stage** — bordered two-pane board:
   - Left: Leaflet map of the UK with coverage markers.
   - Right: claim-safe detail panel for the selected city.
3. **City selector** — numbered controls `01`–`12` (horizontal on desktop; wrap or scroll on mobile). Selecting a control, a marker, or a list item sets the active city.

### Claim-safe detail panel

Show only:

- coverage index label (e.g. `12 · COVERAGE`);
- city name (H3);
- description paragraph;
- primary CTA: `Quote from {city}` → scrolls/focuses the existing homepage quote form in the hero (add a stable `id="quote"` on the quote form wrapper if missing);
- secondary text link: `Same day {city} →` → `href` location URL.

Do **not** show:

- collection ETA minutes;
- active fleet counts;
- coverage radius miles;
- invented “key routes” chips;
- “LIVE” badges that imply a real-time feed.

## Visual Design

### Overall

- Navy section background aligned with existing brand (`#0C1225` / site navy).
- White headings; muted white/opacity body copy.
- Orange (`#FF3E13`) for selected city control, selected marker, and primary CTA button.
- Thin light borders on the stage and selector cells (dispatch-board feel, not soft cards).

### Map

- Viewport framed on Great Britain so London, Cardiff, Glasgow, Edinburgh, and Newcastle are all visible without panning on desktop.
- Dark basemap treatment: either Carto dark/nolabels tiles **or** OSM standard tiles with a CSS filter that keeps labels legible. Prefer tiles that keep OSM attribution requirements satisfiable.
- Always show OSM attribution in a small, readable control.
- Markers: solid orange dots for all cities; selected marker larger with a soft glow/halo and an optional floating city name label.
- Do not cluster markers (only twelve points).
- Reserve a fixed map height (e.g. ~28–36rem desktop) to avoid CLS when Leaflet mounts.

### Selector

- Outlined cells with index + city name.
- Selected cell: filled orange, dark text (or white text if contrast requires — verify WCAG AA).
- Keyboard operable (`button` elements, `aria-pressed`).

### Responsive

| Breakpoint | Behavior |
|------------|----------|
| `< lg` | Stack: header → map → panel → selector (horizontal scroll or 2-col wrap). Map height shorter (~18–22rem). |
| `lg+` | Side-by-side map \| panel; selector full width under the stage. |

## Component Architecture

```
CoverageSection (Server Component)
├── header + SSR city list (visually may be the selector source of truth)
└── CoverageMapBoard (Client Component)
    ├── Leaflet map (dynamic import, near-viewport init)
    ├── detail panel (selected city)
    └── city selector controls
```

- Homepage: replace `<CityGrid />` with `<CoverageSection />` (or evolve `CityGrid` into this section and keep the export name only if tests require it — prefer a clear `CoverageSection` name and update imports).
- `/v2`: remove the placeholder map box and inline city list; mount the same `<CoverageSection />` (or a thin wrapper that passes a `variant="v2"` only if spacing/kicker differs — default to zero variants unless layout forces it).
- Isolate Leaflet CSS import inside the client map module so it does not leak globally beyond this section.

### Progressive enhancement & a11y

- Default (no JS): header, full list of cities with links and descriptions visible; no empty map hole if possible — show a static UK outline image or keep the list as the primary UI and treat the map pane as optional enhancement.
- Preferred no-JS fallback: render the claim-safe list (all twelve cities) in the panel/list area; map pane shows a muted placeholder with text “UK coverage map loads with JavaScript” only if needed — never hide city copy behind JS.
- `prefers-reduced-motion: reduce`: no marker pulse/glow animation; instant selection changes.
- Focus management: selecting a city via selector updates panel content without trapping focus on the map.
- Map markers are supplementary; screen-reader users rely on the selector buttons and linked city names.

### Performance

- Install `leaflet` (+ `@types/leaflet` for TS).
- Dynamic `import("leaflet")` only when the section intersects the viewport (rootMargin ~200px).
- Do not load Leaflet on initial LCP-critical path.
- Clean up map instance on unmount (`map.remove()`).

## SEO & Claims

- Preserve crawlable H2 and per-city H3 (or linked city names with accessible text).
- Keep existing location URL pattern: `/locations/same-day-courier-{city}`.
- Soften any “within the hour” intro copy to stay consistent with site-wide qualification (“subject to availability”) if that sentence remains.
- No live/telemetry language.

## Out of Scope

- Building the actual `/locations/*` pages.
- Real-time vehicle tracking.
- Clustering, draw tools, geocoding, or address search.
- Mapbox, Google Maps, or paid tile APIs.
- Migrating Footer city links in the first implementation (optional follow-up to import from `coverageCities`).
- Curved route lines between cities.

## Acceptance Criteria

1. Homepage coverage section shows a real UK map with twelve orange coverage markers.
2. Selecting a city via selector or marker updates the detail panel (name, blurb, CTAs) and highlights that marker.
3. Panel contains no ETA, fleet, radius, or invented route metrics.
4. City names and descriptions remain present in server-rendered HTML.
5. `/v2` uses the same shared component/data (no duplicate city arrays for this section).
6. Leaflet loads lazily near viewport; unmount cleans up the map.
7. Reduced-motion users get static selection without marker pulse animations.
8. Existing homepage section order remains otherwise unchanged (Coverage still sits where `CityGrid` sits today).
9. Unit tests cover data shape (12 cities, unique coords/hrefs) and selection behavior for the client board (mocked Leaflet).

## Open Follow-ups (non-blocking)

- Align Footer city list to `coverageCities`.
- Add soft postcode-area labels later only if marketing supplies approved strings per city.
