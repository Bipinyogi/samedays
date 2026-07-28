# Transport Services Dispatch Queue Design

## Goal

Replace the generic image-card carousel in the homepage “What We Move / Transport Services” section with a distinctive operational dispatch queue. The section should communicate speed, control, specialist capability, and UK/EU coverage while improving accessibility, crawlability, and internal-link relevance.

First-page rankings cannot be guaranteed. This design prioritises accurate search-intent matching, useful visible copy, semantic HTML, strong internal-link context, and removal of unsupported claims.

## Design Direction

### Concept

The section resembles a live transport manifest rather than a product-card template. Seven full-width service rows sit on a ghost-white operational surface. Each row combines a route code, service name, concise proof point, coverage marker, and directional action.

The memorable brand gesture is an orange “route pulse” that crosses the active row and terminates at its action arrow. This references dispatch tracking and the motion in the company logo without using decorative card effects.

### Visual Language

- Canvas: ghost white with tinted navy rules, not isolated white cards.
- Typography: Barlow Condensed for operational headings; Plus Jakarta Sans for descriptions and metadata.
- Colour: deep navy carries structure; orange is reserved for active status and actions.
- Images: one narrow fleet image band appears only in the active row, entering from the right beneath a directional navy mask.
- Shape: minimal radius and no repeated card shadows, pills, or persistent image overlays.
- Density: generous row height at rest, controlled information density when active.

## Section Anatomy

### Header

- Eyebrow: `What We Move`
- H2: `Transport Services`
- Intro copy: 50–80 words explaining fully dedicated UK and European transport, one vehicle per job, no co-loading, and specialist capabilities.
- Status line: `7 dedicated services · UK & Europe · 24/7`
- Remove the current “View All Services” link until `/transport-services` exists.

### Dispatch Rows

Each service is an `<article>` inside a semantic list.

Resting row:

- route code, for example `SD-01`
- keyword-aligned H3 service title
- one concise operational proof
- coverage/status marker
- action arrow
- approximately 88px high on desktop

Active row:

- approximately 220px high on desktop
- service image enters from the right as a cropped horizontal strip
- directional navy mask preserves text contrast
- orange route pulse animates across the row
- concise description and up to two proof points become visible
- context-rich action appears only when its destination route exists

Only one row is active at a time on desktop. Hover and keyboard focus activate a row.

### Responsive Behaviour

- Desktop: hover/focus interaction with title and proof summary always visible.
- Tablet: tap-to-expand rows with a clearly visible disclosure control.
- Mobile: accessible accordion behaviour using buttons with `aria-expanded`; descriptions remain available without hover.
- SEO copy remains rendered in the DOM at all breakpoints. Visibility changes use CSS and accessible disclosure state, not content removal.
- Reduced-motion preferences disable image and route-pulse movement.

## Services and Search Intent

### 1. Same Day UK

- Route code: `SD-01`
- Primary intent: same day courier UK; dedicated courier UK; urgent courier UK
- Visible proof: `Van collection aimed within 60 minutes, subject to availability`
- Supporting copy: dedicated vehicle, one job, no co-loading, direct door-to-door UK delivery
- Live link: `/same-day-uk`
- Anchor: `Same day courier UK — dedicated door-to-door service`

### 2. European Dedicated Transport

- Route code: `EU-02`
- Primary intent: European dedicated transport UK; UK EU courier; customs clearance courier UK
- Visible proof: `In-house customs paperwork support`
- Supporting copy: dedicated door-to-door transport between the UK and Europe, with EORI, incoterm, commodity-code, and commercial-invoice support
- Route missing: `/european-dedicated-transport`
- Action remains non-linked until the route exists

### 3. Temperature Controlled

- Route code: `TC-03`
- Primary intent: temperature controlled transport UK; cold chain courier UK; chilled delivery UK
- Visible proof: `-25°C to +25°C dedicated transport`
- Supporting copy: monitored pharmaceutical, food, chilled, and frozen supply-chain transport; temperature logs available on request
- Route missing: `/temperature-controlled-transport`
- Do not claim GDP or MHRA certification

### 4. Hazardous Freight (ADR)

- Route code: `ADR-04`
- Primary intent: hazardous freight transport UK; ADR courier UK; dangerous goods transport UK
- Visible proof: `ADR-trained drivers · Classes 2–9`
- Supporting copy: compliant vehicles and documentation for dedicated hazardous-goods movements across the UK and Europe
- Route missing: `/hazardous-freight`

### 5. HIAB Crane & Moffett

- Route code: `HCM-05`
- Primary intent: HIAB transport UK; Moffett delivery UK; heavy lift courier UK
- Visible proof: `On-site lifting and unloading`
- Supporting copy: HIAB crane lorries and Moffett-mounted forklifts for plant, machinery, materials, and construction-site deliveries
- Route missing: `/hiab-crane-and-moffett`

### 6. Aircraft on Ground (AOG)

- Route code: `AOG-06`
- Primary intent: AOG courier UK; aircraft on ground delivery; aviation spare parts courier
- Visible proof: `24/7 priority aviation response`
- Supporting copy: dedicated movement of urgent aircraft parts to airports, hangars, and MRO teams, with proof of delivery
- Route missing: `/aircraft-on-ground-aog`

### 7. FORS Transport

- Route code: `FORS-07`
- Primary intent: FORS transport service; FORS accredited courier; FORS haulier UK
- Visible proof: `FORS operator: Bronze, Silver & Gold`
- Supporting copy: compliant transport for London construction, TfL supply chains, major projects, and safety-led sites
- Route missing: `/fors-transport`
- Avoid implying every subcontracted vehicle individually holds all three tiers

## SEO, GEO, and AEO Structure

### Semantic HTML

```text
section[aria-labelledby]
  header
    p eyebrow
    h2
    p intro
  ul
    li
      article
        h3
        p description
        ul proof points
        a (only when route exists)
```

- Use descriptive image alt text for meaningful service images.
- Keep one H3 per service.
- Keep descriptions visible or accessibly expandable on every breakpoint.
- Do not use generic anchors such as “Learn more” or “Explore specifications.”
- Do not create links to missing routes.

### Structured Data

Add an `ItemList` JSON-LD block containing seven `ListItem` entries. Only include a `url` for a service when its landing page exists. Each entry may contain a nested `Service` with provider and area-served data.

Do not duplicate FAQ schema in this section because the homepage already includes a dedicated FAQ component.

## Claims and Content Safety

- Qualify collection within one hour as applying to vans and being subject to availability.
- Do not claim GDP or MHRA certification.
- Use “ADR-trained drivers,” not unverified broader certification language.
- Phrase FORS as operator accreditation and verify Bronze, Silver, and Gold status before publication.
- Do not claim universal real-time tracking until operations confirms it.
- Keep Trustpilot ratings and counts synchronised with the live source.
- Confirm the canonical phone number remains `0330 043 0093`.

## Component Architecture

- Replace the homepage use of `TransportServicesCarousel` with a focused `TransportServicesDispatchQueue`.
- Keep service content in one typed data array.
- Split the row into small internal units:
  - `DispatchRow`
  - `RouteCode`
  - `ServiceProof`
  - `ServiceMedia`
- Track one active desktop row and independently controlled mobile disclosures.
- Preserve the existing “How We Deliver” section below the transport queue.
- Leave the existing unmounted carousel component available until the new section is accepted, then remove it in a separate cleanup.

## Acceptance Criteria

- The section does not resemble a generic card carousel.
- All seven service names and accurate proof points are visible without relying on hover.
- Desktop supports hover and keyboard activation.
- Mobile supports tap expansion with correct `aria-expanded` state.
- Missing routes are not linked.
- `/same-day-uk` uses keyword-rich anchor text.
- No unsupported certification claims remain.
- No horizontal overflow at 375px, 768px, 1024px, or 1440px.
- Text contrast meets WCAG AA.
- Reduced-motion mode removes nonessential movement.
- TypeScript, lint, and production build checks pass.

## Out of Scope

- Building the six missing service landing pages.
- Creating `/transport-services`.
- Redesigning the “How We Deliver” section.
- Changing homepage metadata beyond removing unsupported or misleading claims.
