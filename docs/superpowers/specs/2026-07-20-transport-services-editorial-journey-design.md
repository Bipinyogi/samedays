# Transport Services Editorial Route Book and Delivery Journey Design

## Goal

Replace the repeated accordion grammar used by “What We Move” and “How We Deliver” with two intentionally different section identities:

1. an editorial service-selection experience for transport capability;
2. a narrative journey explaining what happens after a customer books.

The result should feel specific to a professional UK logistics operator, not like a collection of reusable AI-generated cards.

## Design Principles

- Use one clear interaction idea per section.
- Keep copy concise, factual, and search-intent aligned.
- Prefer documentary fleet photography over decorative effects.
- Avoid repeated cards, identical grids, pills, glass panels, and generic “Learn More” CTAs.
- Preserve visible headings and summaries for crawlability.
- Use orange only for active route/action cues.
- Keep claims supported by the existing content plan.

## Section One: What We Move

### Concept

An **Editorial Route Book** helps visitors compare seven specialist transport capabilities without expanding rows.

### Desktop Composition

Use a two-column layout:

- Left, approximately 56%: one shared cinematic image stage.
- Right, approximately 44%: a seven-item numbered service index.

The image stage contains:

- the active service photograph;
- a restrained directional navy wash with opactict of ( 20%);
- the active service code;
- one verified operational proof;
- a coverage/status line.

The service index contains all seven services at once. Each row shows:

- route code;
- keyword-aligned H3 title;
- one visible 8–14 word summary;
- a directional action marker.

Rows never change height. Hover, keyboard focus, and tap update the shared image and proof panel. A narrow orange route indicator moves vertically beside the selected row.

### Mobile Composition

- Shared image stage appears above the index.
- Tapping an index row updates the stage.
- All seven H3 titles and summaries stay visible.
- Index controls use native buttons with `aria-pressed` or equivalent selected-state semantics.
- The only live internal link remains `/same-day-uk`; missing routes remain non-links.

### Visual Treatment

- Background: warm/ghost white.
- No card borders or shadows around individual services.
- Thin navy hairlines separate index rows.
- Active row uses weight and orange movement, not a filled box.
- Image stage uses an editorial crop and small caption typography.
- Image transition uses opacity and transform only.
- Reduced-motion mode crossfades without movement.

### Service Copy Pattern

Each service includes:

- concise H3 matching transactional intent;
- visible short summary;
- one verified proof in the image caption;
- one status/coverage phrase;
- longer description retained in structured data, not repeated visually.

The existing safe service model remains authoritative.

## Section Two: How We Deliver

### Concept

A **Consignment Journey** tells one urgent job from booking to completion. It must not reuse the service index, accordion, or image-stage interaction.

### Journey Chapters

1. **Brief the Job**
   - Share collection, destination, load, timing, and handling requirements.
2. **Confirm Collection**
   - A suitable dedicated vehicle is selected and dispatched.
3. **Drive Direct**
   - One vehicle carries one job with no depot handling or co-loading.
4. **Stay Updated**
   - The customer receives progress updates and exception communication.
5. **Receive Proof**
   - Delivery is confirmed with proof of delivery and job completion details.

### Desktop Composition

- Deep navy section background.
- One continuous orange route line runs horizontally.
- Five chapters sit along the route with deliberately uneven spacing.
- Each chapter uses:
  - a large step number;
  - a verb-led H3;
  - one concise sentence.
- A small vehicle marker progresses along the route as the section enters the viewport.
- The section ends with one focused quote CTA, not five repeated links.

### Mobile Composition

- Route becomes vertical.
- Chapters stack in reading order.
- Orange route line remains continuous.
- Vehicle marker progress follows vertical scroll.
- No horizontal scrolling.

### Motion

- Motion communicates journey progress only.
- Use transform and opacity; never animate layout dimensions.
- Reduced-motion mode shows the final static route and removes marker movement.

## SEO, GEO, and AEO

### What We Move

- Keep one H2 and seven keyword-aligned H3 headings.
- Keep every short summary visible in HTML.
- Preserve the safe `ItemList` JSON-LD with URLs only for live routes.
- Use natural intent phrases:
  - same day courier UK;
  - European dedicated transport;
  - temperature controlled transport UK;
  - ADR hazardous freight transport;
  - HIAB and Moffett transport;
  - AOG courier UK;
  - FORS accredited transport.
- Do not use generic “Explore specifications” anchor text.

### How We Deliver

Add a 45–60 word introduction that answers the conversational query:

> How does a dedicated courier service work?

The five journey steps should naturally describe:

- booking requirements;
- dedicated vehicle selection;
- direct delivery with no co-loading;
- progress communication;
- proof of delivery.

Do not duplicate FAQ schema because the homepage already has a dedicated FAQ section.

## Accessibility

- Service index uses buttons, not clickable divs.
- Selected service state is programmatically exposed.
- Shared media updates do not steal focus.
- Meaningful active image has descriptive alt text; inactive images are hidden from assistive technology.
- Journey landmarks follow logical DOM order.
- Text contrast meets WCAG AA.
- All controls have visible focus states and at least 44px targets.
- Motion respects `prefers-reduced-motion`.

## Component Architecture

- Replace `TransportServicesDispatchQueue` with `TransportServicesRouteBook`.
- Keep `transportServices` as the single content source.
- Refactor `ServicesGrid` into `DeliveryJourney`.
- Homepage order remains:
  - TrustBar
  - TransportServicesRouteBook
  - DeliveryJourney
  - WhyUs
- Retain the old Dispatch Queue and carousel components until the new pair passes review, then remove them in a separate cleanup decision.

## Acceptance Criteria

- “What We Move” and “How We Deliver” no longer share a component pattern.
- No repeated card grid or accordion appears in either section.
- All seven service headings and summaries are visible without opening content.
- Selected service updates the shared image on pointer, keyboard, and touch.
- Only the live Same Day UK route is linked.
- Delivery journey shows five sequential chapters and one final CTA.
- No unsupported compliance or timing claims appear.
- No horizontal overflow at 375px, 768px, 1024px, or 1440px.
- Keyboard, touch, reduced-motion, and responsive browser checks pass.
- Tests, TypeScript, lint, production build, and real-Chrome checks pass.

## Out of Scope

- Building the six missing transport landing pages.
- Redesigning the hero, TrustBar, WhyUs, or other homepage sections.
- Changing company-wide navigation.
- Adding new unverified certifications or guarantees.
