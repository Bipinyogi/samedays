# Same Day Courier — Full Site Content Strategy & Copy

> **URGENT BEFORE LAUNCH**: Two phone numbers found across the old site.
> - 0330 043 0093 (used on 277 pages — likely correct)
> - 0330 043 8103 (used on contact/FAQ pages — likely old/wrong)
> Confirm the correct number with Dil. Every page, Google Business Profile,
> and any directory listing must use the same number. This is NAP consistency
> and it directly affects local SEO rankings.

---

## Definitions

- **SEO** — Traditional search ranking. Keyword targeting, on-page signals,
  content depth, internal linking.
- **GEO** — Geographic/Local SEO. City-specific signals, NAP consistency,
  Google Business Profile, location schema, local keywords.
- **AEO** — Answer Engine Optimization. Structuring content to win featured
  snippets, Google AI Overviews, and surface in tools like Perplexity and
  ChatGPT. Clear definitions, FAQ schema, direct answers to questions.

---

## Page Priority Matrix

| # | Page | URL | Primary Focus | Build Order |
|---|------|-----|---------------|-------------|
| 1 | Homepage | / | SEO + AEO | First |
| 2 | Same Day UK | /same-day-uk | SEO | Second |
| 3 | Same Day Delivery | /same-day-delivery | SEO | Second |
| 4 | London City Page | /locations/same-day-courier-london | GEO | Third |
| 5 | European Transport | /european-dedicated-transport | SEO | Third |
| 6 | FAQ | /faq | AEO | Third |
| 7 | Hazardous Freight | /hazardous-freight | SEO (niche) | Fourth |
| 8 | AOG | /aircraft-on-ground-aog | SEO (niche) | Fourth |
| 9 | HIAB Crane & Moffett | /hiab-crane-and-moffett | SEO (niche) | Fourth |
| 10 | FORS Transport | /fors-transport | SEO (niche) | Fourth |
| 11 | Temperature Controlled | /temperature-controlled-transport | SEO | Fourth |
| 12 | About | /about | AEO + Trust | Fourth |
| 13 | All 11 remaining city pages | /locations/same-day-courier-[city] | GEO | Fifth |
| 14 | All 9 industry pages | /industries/[slug] | SEO | Fifth |
| 15 | Timed Delivery | /timed-delivery | SEO | Fifth |
| 16 | Multi-Drop Delivery | /multi-drops-delivery | SEO | Fifth |
| 17 | Vehicle & Driver Hire | /vehicle-driver-day-hire | SEO | Fifth |
| 18 | 2 Man Team Delivery | /2-man-team-delivery | SEO | Fifth |
| 19 | Vans & Lorries | /vans-and-lorries | SEO | Fifth |
| 20 | Specialist Vehicles | /specialist-vehicles | SEO | Fifth |
| 21 | Industries Index | /industries | SEO | Fifth |
| 22 | Our Team | /our-team | Trust | Sixth |
| 23 | Our Vehicles | /our-vehicles | SEO | Sixth |
| 24 | Contact | /contact | GEO | Sixth |
| 25 | Blog Index | /blog | AEO | Sixth |
| 26 | Trading Account | /trading-account-application | Conversion | Sixth |
| 27 | Opening Hours | /opening-hours | GEO | Sixth |
| 28 | Terms of Carriage | /terms-of-carriage | Legal | Last |
| 29 | Privacy Policy | /privacy-policy | Legal | Last |

**Why city pages are Priority 4 not Priority 2:**
London through Sheffield are high-impact but need unique, substantial content per
page. Rushing them with thin content is worse than not having them. Build the
core service pages first so there is internal linking structure to city pages
when they go live.

---

## SCHEMA MARKUP REQUIREMENTS (by page type)

Add these to every page in addition to the global Organization schema in layout.tsx:

- **All pages**: Breadcrumb schema
- **Service pages**: Service schema with provider, areaServed, description
- **City pages**: LocalBusiness schema with specific city geo coordinates + FAQPage
- **Blog posts**: Article schema with author, datePublished, dateModified
- **FAQ page**: FAQPage schema (full question/answer set)
- **Vehicles page**: ItemList schema
- **About page**: Organization schema extended with foundingDate, employees

---

---

# SECTION 1: CORE SERVICE PAGES

---

## PAGE: Same Day UK
**URL**: /same-day-uk
**Title tag**: Same Day Courier UK — Dedicated Collection Within the Hour | Same Day Courier
**Meta description**: Fully dedicated same day courier service across the UK. Collection within the hour (vans), direct delivery with no co-loading, 24/7. GIT insurance up to £30,000. Get a quote now.
**H1**: Same Day Courier UK — Dedicated, Direct, and Always On Time
**Focus keyword**: same day courier UK
**Secondary keywords**: same day delivery UK, urgent courier UK, dedicated courier service UK
**SEO priority**: HIGH | GEO: Medium | AEO: Medium

### WHAT IS WRONG WITH THE EXISTING PAGE:
One short paragraph, five bullet points repeated identically across every service
page, no internal links, no specific details about what makes this different from
overnight delivery. Under 200 words. Google has nothing to rank.

### CONTENT TO BUILD:

**Intro (H1 + 2 paragraphs)**
Same Day Courier operates a fully dedicated transport network across the UK,
providing rapid, direct collection and delivery for businesses that cannot afford
to wait. Unlike parcel networks that consolidate your load through sorting depots,
every consignment we handle travels on a single, dedicated vehicle from the moment
it is collected to the moment it arrives — no co-loading, no unscheduled stops, no
depot delays.

With access to over 30,000 vehicles operating daily across the UK, including vans,
lorries, flatbeds, HIABs, and temperature-controlled units, we can respond to your
requirement at any hour of the day or night, including weekends and bank holidays.
For van bookings, we aim to have a vehicle at your collection point within one hour
of booking confirmation.

**Section: How It Works (H2)**
Booking a same day courier with us takes minutes. Call us directly, request a quote
online, or set up a trading account for streamlined repeat bookings. Once confirmed,
here is what happens:

1. A vehicle is dispatched to your collection address
2. Your consignment is loaded and secured — exclusively on that vehicle
3. The driver travels direct to the delivery destination via the most efficient route
4. You receive updates after collection and a proof of delivery by email on completion

No sorting hubs. No overnight depots. No third-party handoffs.

**Section: What We Carry (H2)**
Our same day UK service covers a broad range of cargo, including:
- Urgent business documents and legal contracts
- Retail stock transfers and e-commerce fulfilment
- Manufacturing components and production-line parts
- Medical supplies and pharmaceutical samples
- Exhibition equipment and event materials
- Hazardous freight (ADR-certified vehicles and drivers available)
- Temperature-sensitive goods (-25°C to +25°C fleet available)
- Abnormal and heavy loads (HIAB, crane, Moffett, flatbed available)

**Section: Service Standards (H2)**
- Collection within the hour (vans, subject to vehicle availability)
- Fully dedicated vehicle — your load only, no co-loading
- GIT insurance cover up to £30,000 per consignment
- Higher-value cover available on request
- Real-time tracking and proof of delivery by email
- Available 24 hours, 7 days a week, 365 days a year
- UK mainland coverage including Scotland, Wales, and Northern Ireland

**Section: Get a Quote (H2 — CTA section)**
For an immediate quote, call us on 0330 043 0093. Alternatively, complete the
online quote request form and one of our transport team will respond promptly.
For regular users, a trading account removes the need to request quotes per job
and provides access to 30-day payment terms.

**Internal links to add**: /european-dedicated-transport, /hazardous-freight,
/temperature-controlled-transport, /vans-and-lorries, /trading-account-application,
/request-a-quote, /faq

---

## PAGE: European Dedicated Transport
**URL**: /european-dedicated-transport
**Title tag**: European Dedicated Transport UK to EU — Same Day Courier
**Meta description**: Dedicated import and export transport between the UK and EU. Full customs clearance support — EORI, commodity codes, commercial invoices. 24/7 cross-border logistics. Get a quote.
**H1**: European Dedicated Transport — UK to EU, Door to Door
**Focus keyword**: European dedicated transport UK
**Secondary keywords**: UK EU courier, dedicated transport Europe, customs clearance courier UK
**SEO priority**: HIGH (low competition, SDC differentiator) | GEO: Low | AEO: Medium

### WHAT IS WRONG WITH THE EXISTING PAGE:
This is actually the best-written service page. It has specific content (EORI,
incoterms, commodity codes, commercial invoices). But it reads like a reference
page, not a sales page. It needs a stronger intro, what the service actually
delivers operationally, and a clear path to quote/contact.

### CONTENT TO BUILD:

**Intro**
Moving goods between the UK and the European Union is no longer a straightforward
process. Post-Brexit customs requirements introduce additional documentation,
declarations, and potential border delays that can affect even well-planned supply
chains. Same Day Courier provides a fully dedicated import and export transport
service between the UK and EU — backed by an in-house team that handles the customs
process from start to finish.

You do not need to become an expert in commodity codes, incoterms, or EORI
registration. That is our job. Your job is to tell us what you need moved and when.

**Section: The Customs Process — What We Handle (H2)**
Our team can assist or manage the following steps of the customs process:

EORI Number: A valid Economic Operators Registration and Identification number is
required by any UK business importing or exporting goods to/from the EU. If you do
not have one, we can guide you through the registration process.

Incoterms: These define who is responsible for customs, insurance, transport costs,
and risk at each stage of the journey. We will ensure both you and your EU
counterpart are clear on responsibilities before the shipment moves.

Commodity Codes: Every product requires a specific commodity code on customs
declarations. Incorrect codes can cause delays at the border. We verify these for
your consignments.

Commercial Invoice: Required with every international shipment. Must include the
value of goods, EORI numbers, incoterms, dimensions, weight, country of origin,
and more. We can prepare this on your behalf.

Customs Guarantee: Some goods entering customs special procedures require an
individual or comprehensive customs guarantee. We advise on this where applicable.

**Section: Our Transport Network (H2)**
We operate a reliable network of vehicles that travel between the UK and EU on a
daily basis — covering major European destinations including France, Germany,
Belgium, Netherlands, Spain, Italy, Poland, and beyond. All consignments are
dedicated to your load only. Your goods do not enter shared European groupage
services.

- Collection anywhere in the UK
- Direct transport to EU destination (or vice versa)
- Full border crossing support
- Real-time tracking and updates throughout
- Available 24/7

**Section: Government Resources (H2)**
For reference, the following UK government guidance is relevant to imports and exports:
- Importing goods into the UK: gov.uk/import-goods-into-uk
- Exporting goods from the UK: gov.uk/export-goods
- Check a commodity code: gov.uk/trade-tariff
- Verify a UK VAT number: gov.uk/check-uk-vat-number
- Verify an EU VAT number: ec.europa.eu/vies/

**AEO note**: This page should include an FAQ block answering: "Do I need an EORI
number to export to EU?", "What is an incoterm?", "How long does customs clearance
take?", "Can I send dangerous goods to Europe?" — these are common AI/search queries.

**Internal links**: /hazardous-freight, /temperature-controlled-transport,
/same-day-uk, /request-a-quote

---

## PAGE: Hazardous Freight
**URL**: /hazardous-freight
**Title tag**: Hazardous Freight Transport UK & EU — ADR Certified | Same Day Courier
**Meta description**: ADR-certified hazardous freight transport across the UK and Europe. Chemicals, flammable liquids, gases, corrosives. Fully compliant, dedicated vehicles. Get a quote.
**H1**: Hazardous Freight Transport — ADR-Certified, Compliant, Dedicated
**Focus keyword**: hazardous freight transport UK
**Secondary keywords**: ADR courier UK, dangerous goods transport UK, hazardous materials courier
**SEO priority**: HIGH (niche, low competition, high commercial intent) | GEO: Low | AEO: High

### CONTENT TO BUILD:

**Intro**
Transporting hazardous materials requires more than a reliable vehicle — it demands
certified drivers, compliant vehicles, correct documentation, and a logistics team
that understands the regulations in full. Same Day Courier provides a dedicated ADR
transport service for dangerous goods across the UK and Europe, operating in
accordance with the European Agreement Concerning the International Carriage of
Dangerous Goods by Road (ADR).

Every consignment of hazardous freight we handle travels on a dedicated vehicle —
your load only, no co-loading with other cargo. This is not only best practice for
safety; it is often a regulatory requirement depending on the class of goods.

**Section: What Hazardous Materials Do We Transport? (H2)**
We carry a wide range of dangerous goods classified under ADR regulations,
including but not limited to:
- Class 2: Compressed gases (aerosols, oxygen, acetylene)
- Class 3: Flammable liquids (paints, adhesives, fuels, solvents)
- Class 4: Flammable solids and self-reactive substances
- Class 5: Oxidising agents and organic peroxides
- Class 6: Toxic and infectious substances (including medical/laboratory samples)
- Class 8: Corrosives (acids, batteries, cleaning chemicals)
- Class 9: Miscellaneous dangerous goods

If you are unsure whether your goods require ADR transport, contact our team and we
will advise.

**Section: ADR Compliance — What We Provide (H2)**
- ADR-certified drivers trained to handle and transport dangerous goods
- Vehicles equipped with required ADR safety equipment (fire extinguishers,
  warning signs, protective clothing, emergency documentation)
- Correct dangerous goods documentation (transport document, emergency information)
- Assistance with UN packaging group classification where required
- Full compliance with UK and EU ADR regulations
- GIT insurance cover up to £30,000 (higher cover available on request)

**Section: Why Dedicated Matters for Hazardous Cargo (H2)**
Standard parcel networks do not accept most categories of dangerous goods — and
when they do, your consignment passes through multiple depots and handling points,
each introducing risk. Our dedicated service means one vehicle, one driver, one
journey. Your hazardous cargo is secured at the point of collection and does not
leave that vehicle until it reaches the delivery destination.

**AEO FAQ block** (also generates FAQPage schema):
Q: What is ADR certification for drivers?
A: ADR (Agreement Concerning the International Carriage of Dangerous Goods by
Road) certification is a qualification required by law for drivers transporting
certain categories of dangerous goods. ADR-certified drivers have completed
specific training in the safe handling, loading, documentation, and emergency
response procedures for hazardous materials.

Q: Can you transport hazardous goods to Europe?
A: Yes. Our ADR-certified service covers cross-border transport between the UK and
EU. All required documentation, including the transport document and emergency
information sheet, is provided for international shipments.

Q: What documentation is required for hazardous freight?
A: A dangerous goods transport document (including UN number, proper shipping name,
hazard class, packing group, and quantity), emergency information sheets, and any
applicable customs documentation for cross-border shipments.

**Internal links**: /european-dedicated-transport, /same-day-uk, /request-a-quote,
/industries/pharmaceutical, /industries/manufacturing

---

## PAGE: Aircraft on Ground (AOG)
**URL**: /aircraft-on-ground-aog
**Title tag**: Aircraft on Ground AOG Courier — Priority Aviation Logistics UK | Same Day Courier
**Meta description**: Dedicated AOG courier for aircraft on ground situations across the UK. Priority collection within the hour, 24/7, for avionics, spare parts and maintenance equipment. Get a quote.
**H1**: Aircraft on Ground (AOG) — Priority Courier for Aviation Emergencies
**Focus keyword**: AOG courier UK
**Secondary keywords**: aircraft on ground delivery UK, AOG logistics, aviation spare parts courier
**SEO priority**: VERY HIGH (extremely niche, very high commercial value, almost no competitors) | GEO: Low | AEO: High

### WHY THIS PAGE IS CRITICAL:
An AOG event costs airlines between £10,000 and £150,000 per hour in lost revenue.
Any business searching "AOG courier UK" has enormous urgency and budget. The
existing page is 150 words of generic text. This is one of SDC's biggest missed
commercial opportunities.

### CONTENT TO BUILD:

**Intro**
An Aircraft on Ground (AOG) event is one of the most time-critical situations in
commercial aviation. Every hour a grounded aircraft remains out of service
represents significant revenue loss for the operator — typically £10,000 to
£150,000 per hour depending on the aircraft and route. When the required component,
part, or equipment can be sourced, the only variable that matters is how fast it
can be delivered.

Same Day Courier provides a priority AOG courier service across the UK and Europe,
available 24 hours a day, 365 days a year. We dispatch a dedicated vehicle within
the hour of confirmation (vans) and deliver direct to the maintenance facility,
hangar, or airfield — without stops, without depots, without delay.

**Section: What We Deliver for AOG Situations (H2)**
- Avionics components and replacement parts
- Aircraft engines and engine components (full range of vehicles available)
- Hydraulic parts, actuators and landing gear components
- Electrical systems and flight control equipment
- Ground support equipment (GSE)
- Maintenance tools and specialist ground equipment
- Emergency airworthiness documentation and technical manuals
- MRO (Maintenance, Repair and Overhaul) parts and supplies

**Section: Why Choose Same Day Courier for AOG (H2)**
Speed: We aim to have a van at your collection point within one hour of confirmation.
Larger vehicles have longer lead times — call us and we will give you an accurate ETA.

Dedication: Your AOG consignment is the only load on the vehicle. It does not share
space with other cargo, does not pass through a depot, and is not rescheduled for
a more convenient routing.

Coverage: Our network covers all major UK airports — Heathrow, Gatwick, Manchester,
Edinburgh, Birmingham, Stansted, Luton, Bristol, Glasgow — as well as regional
airfields and MRO facilities.

Documentation: We provide proof of delivery by email on completion and can supply
chain of custody documentation for sensitive components.

Insurance: GIT insurance up to £30,000 per consignment. For high-value avionics or
engine components, we can arrange higher coverage on request.

24/7: AOG events do not respect office hours. Neither do we.

**AEO FAQ block**:
Q: What does Aircraft on Ground (AOG) mean?
A: AOG is an aviation industry term for a situation where an aircraft cannot fly
due to a technical fault, missing component, or required maintenance. AOG events
are treated as highest priority because every grounded hour generates significant
cost for the airline or operator.

Q: How quickly can you collect for an AOG situation?
A: For van-sized consignments, we aim to collect within one hour of booking
confirmation. For larger vehicles carrying heavier components, we will confirm the
earliest available vehicle and provide an ETA on the call.

Q: Do you deliver to airport secure areas?
A: Our drivers can deliver to airside reception, maintenance hangars, or any
designated airfield delivery point. Security access varies by airport — we advise
confirming the required documentation with your maintenance team before booking.

**Internal links**: /same-day-uk, /vans-and-lorries, /specialist-vehicles,
/industries/aerospace-aviation, /request-a-quote

---

## PAGE: HIAB, Crane & Moffett
**URL**: /hiab-crane-and-moffett
**Title tag**: HIAB, Crane & Moffett Transport UK — Specialist Heavy Lift Courier | Same Day Courier
**Meta description**: Specialist HIAB, crane and Moffett transport across the UK. Same day heavy lift, abnormal loads, and on-site unloading. Dedicated vehicles, trained operators. Get a quote.
**H1**: HIAB, Crane & Moffett Transport — Heavy Loads Handled Right
**Focus keyword**: HIAB transport UK
**Secondary keywords**: Moffett delivery UK, crane lorry courier, heavy lift courier UK, abnormal load transport
**SEO priority**: HIGH (niche, low competition) | GEO: Low | AEO: Medium

### CONTENT TO BUILD:

**Intro**
Not every delivery can be handled by a standard van or curtainsider. When your
consignment is too heavy, too wide, requires on-site lifting, or needs to be
delivered to a location without loading dock facilities, specialist vehicles and
operators are required.

Same Day Courier provides HIAB, crane, and Moffett transport services across the
UK — dispatching the right specialist vehicle for the job, operated by trained and
certified professionals who understand the load requirements, site restrictions, and
safety protocols involved.

**Section: HIAB Transport (H2)**
HIAB (Hydraulic loader crane) vehicles combine a lorry with a mounted crane,
allowing freight to be loaded and unloaded without the need for external lifting
equipment. This makes HIAB transport the right choice for:
- Steel beams, structural sections, and construction materials
- Heavy machinery and industrial equipment
- Deliveries to sites with no loading dock or forklift access
- Loads too heavy for manual handling
- Deliveries requiring precise placement (e.g., into restricted spaces)

Our HIAB fleet covers a range of lifting capacities. Contact our team with your
load specifications and we will match the appropriate vehicle.

**Section: Moffett Transport (H2)**
A Moffett (also known as a piggyback forklift or truck-mounted forklift) is a
forklift attached to the rear of a lorry, allowing the driver to self-load and
unload without requiring on-site lifting equipment. Moffett transport is
particularly suited to:
- Deliveries to construction sites without forklift access
- Agricultural and rural locations
- Retail distribution where stores lack unloading facilities
- Multi-drop routes where each stop may have different access requirements

**Section: Crane Vehicles (H2)**
For loads requiring overhead lifting capacity greater than a HIAB provides, or for
specific placement requirements at height, our crane vehicles offer the additional
reach and lift capacity needed. Commonly used for:
- Rooftop placements and elevated deliveries
- Heavy industrial plant and equipment
- Pre-fabricated modular structures
- Glass, cladding panels, and construction materials requiring crane placement

**Section: Trained Operators (H2)**
All specialist vehicle operators are trained and certified to operate their
respective equipment safely. Before dispatching, our team will discuss your load
weight, dimensions, delivery location, site access restrictions, and any surface
or overhead considerations that may affect the lift.

**AEO FAQ block**:
Q: What is a HIAB vehicle?
A: A HIAB vehicle is a lorry fitted with a hydraulic loader crane (Hydra-lift
Industrial AB — the brand name became the generic term). The crane mounts to the
truck and allows the operator to load and unload heavy or awkward cargo without
needing a separate crane or forklift at the delivery location.

Q: What is the difference between HIAB and Moffett?
A: A HIAB uses a crane arm mounted on the vehicle to lift loads from above. A
Moffett is a forklift attached to the back of the truck that detaches and
manoeuvres independently on site to pick up and place loads using forks. HIABs
are better for overhead lifting; Moffetts are better for placing loads at ground
level in constrained spaces.

**Internal links**: /specialist-vehicles, /vans-and-lorries, /hazardous-freight,
/industries/construction, /same-day-uk, /request-a-quote

---

## PAGE: FORS Transport
**URL**: /fors-transport
**Title tag**: FORS Accredited Transport Service UK — Bronze Silver Gold | Same Day Courier
**Meta description**: FORS-accredited transport service covering Bronze, Silver and Gold membership requirements. Compliant, tracked fleet for London and UK operations. Get a quote.
**H1**: FORS Transport — Accredited Service Across All Three Tiers
**Focus keyword**: FORS transport service
**Secondary keywords**: FORS accredited courier, FORS Silver transport, FORS Gold haulier UK
**SEO priority**: HIGH (niche audience with specific compliance requirement) | GEO: Medium (London heavy) | AEO: High

### WHY THIS PAGE MATTERS:
FORS compliance is a contractual requirement for many London-based construction
projects and public sector contracts. Anyone searching "FORS transport" or "FORS
accredited courier" has a specific operational need that only FORS-accredited
providers can fill. The existing page is almost entirely generic text about what
FORS is rather than what SDC provides.

### CONTENT TO BUILD:

**Intro**
The Fleet Operator Recognition Scheme (FORS) is a voluntary accreditation programme
for fleet operators, setting standards for safety, efficiency, and environmental
performance. For businesses operating in London's construction sector, or fulfilling
public sector and Transport for London contracts, FORS accreditation in a transport
provider is often a contractual requirement rather than a preference.

Same Day Courier holds FORS accreditation at Bronze, Silver, and Gold levels,
covering all tiers of the scheme's requirements. Our fleet meets the safety,
environmental, and operational standards set by FORS, and our drivers are trained
and assessed accordingly.

**Section: What FORS Means in Practice (H2)**
FORS sets measurable standards across four areas:

Safety: Driver medical checks, licence checks, CCTV and camera systems, collision
investigation, cyclist and pedestrian awareness training (FORS Practitioner and
SUD modules for Silver and Gold).

Efficiency: Fuel and emissions monitoring, route optimisation, vehicle maintenance
records, tyre management policies.

Environment: CO2 and emissions reduction targets, modal shift reporting for Silver
and Gold tiers.

Management: Documented policies, operator licence compliance, annual audit
requirements.

**Section: Why Choose a FORS-Accredited Provider (H2)**
If your contract, client, or project specifies FORS-accredited transport, using a
non-accredited provider puts you in breach of those requirements. This is
particularly common in:
- London construction projects (Crossrail contractors, TfL supply chain, major
  residential and commercial developments requiring safe systems of work)
- Public sector and government supply chains
- Utilities and infrastructure projects
- Major retail and commercial distribution operations in the London area

Beyond contractual compliance, FORS accreditation means our vehicles are equipped
with the required safety technology — including side-scan sensors, camera systems,
and close-proximity warnings — reducing risk to cyclists and pedestrians in urban
environments.

**AEO FAQ block**:
Q: What is FORS accreditation?
A: FORS (Fleet Operator Recognition Scheme) is a voluntary accreditation programme
that certifies fleet operators against standards covering safety, fuel efficiency,
and environmental impact. It operates at three levels: Bronze (minimum standard),
Silver (enhanced), and Gold (best practice).

Q: Do I need a FORS-accredited courier for my construction project?
A: Many London construction projects and public sector contracts specify FORS
accreditation as a requirement in their transport procurement policies. If your
contract or client requires it, you should confirm the required FORS tier (Bronze,
Silver, or Gold) and request evidence of accreditation from your provider.

Q: Is FORS the same as ISO certification?
A: No. FORS is specific to fleet operations and focuses on road safety, emissions,
and operational efficiency. ISO 9001 covers quality management systems more broadly.
Some organisations require both. We can provide documentation for either on request.

**Internal links**: /same-day-uk, /vans-and-lorries, /industries/construction,
/request-a-quote

---

## PAGE: Temperature Controlled Transport
**URL**: /temperature-controlled-transport
**Title tag**: Temperature Controlled Transport UK — Cold Chain Courier | Same Day Courier
**Meta description**: Same day temperature controlled transport across the UK. Multi-temp vans and lorries from -25°C to +25°C for pharmaceutical, food, and chemical cargo. Get a quote.
**H1**: Temperature Controlled Transport — Cold Chain Integrity from Start to Finish
**Focus keyword**: temperature controlled transport UK
**Secondary keywords**: cold chain courier UK, pharmaceutical transport, chilled delivery UK, frozen goods courier
**SEO priority**: HIGH | GEO: Low | AEO: Medium

### CONTENT TO BUILD:

**Intro**
Some consignments cannot tolerate temperature variation. Pharmaceutical samples,
clinical trial materials, fresh food, frozen goods, chemical compounds, and
cosmetics all have specific temperature requirements that, if breached, can
compromise the product, create regulatory risk, or render the entire consignment
worthless.

Same Day Courier operates a fleet of multi-temperature vans and lorries capable of
maintaining cargo at any temperature between -25°C and +25°C. Every temperature-
controlled consignment travels on a dedicated vehicle — your load only — with
continuous monitoring and proof of delivery on completion.

**Section: Vehicle Fleet (H2)**
Our temperature-controlled fleet includes:
- Refrigerated vans (chilled: 0°C to +8°C)
- Frozen vans (-18°C to -25°C)
- Multi-temperature lorries (separate compartments for different temperature zones)
- Ambient temperature vehicles (where specific temperature ranges above +15°C are
  required, such as some chemical compounds)

All vehicles are regularly maintained and calibrated. Temperature logs are available
on request for consignments where chain of custody or regulatory documentation is
required.

**Section: What We Transport (H2)**
Our temperature-controlled service is used across a range of industries:

Pharmaceutical: Medicines, vaccines, biological samples, clinical trial materials,
laboratory specimens. We understand the regulatory importance of cold chain
integrity in this sector and can provide temperature logs as standard.

Food and Catering: Fresh produce, dairy, meat, seafood, prepared meals, frozen
goods, and beverages. Suitable for restaurants, catering companies, food
distributors, and retail suppliers.

Chemicals: Temperature-sensitive reagents, compounds, and industrial chemicals
requiring controlled ambient conditions.

Cosmetics and Skincare: Temperature-sensitive formulations including emulsions,
active ingredient products, and luxury skincare requiring stable conditions.

**Section: 24/7 Cold Chain Collection (H2)**
Pharmaceutical and food supply chains do not pause at weekends or bank holidays.
Our temperature-controlled service operates around the clock, every day of the year.
For van-sized consignments we aim to collect within one hour of booking. Contact us
for availability on larger refrigerated lorries.

**Internal links**: /hazardous-freight, /industries/pharmaceutical,
/same-day-uk, /european-dedicated-transport, /request-a-quote

---

---

# SECTION 2: DELIVERY SERVICE PAGES

---

## PAGE: Same Day Delivery
**URL**: /same-day-delivery
**Title tag**: Same Day Delivery Service UK — Dedicated, Direct, 24/7 | Same Day Courier
**Meta description**: Same day delivery anywhere in the UK. Dedicated vehicle and driver, collection within the hour, delivered direct with no co-loading. GIT insurance to £30,000. Get a quote today.
**H1**: Same Day Delivery — Your Load, One Vehicle, Delivered Direct
**Focus keyword**: same day delivery UK
**SEO priority**: HIGHEST (highest search volume service keyword) | GEO: Medium | AEO: Medium

### CONTENT TO BUILD:

**Intro (differentiation from /same-day-uk)**
The difference between our same day delivery service and a standard courier is
simple: your consignment is the only thing on the vehicle. From the moment it is
collected, it travels directly to the delivery destination without entering a
depot, being transferred to another driver, or sharing space with another load.

This is what "dedicated" means. It is faster, more secure, and gives you and your
recipient a direct point of contact throughout — rather than a tracking number and
a scan update from a regional warehouse.

**Section: The Delivery Process (H2)**
Step 1 — Book: Call us directly or request a quote online. Provide the collection
and delivery addresses, a description of the goods, and the required vehicle size.
We will confirm availability and price, typically within minutes.

Step 2 — Collect: A vehicle is dispatched to your collection point. For vans, we
aim to arrive within one hour of booking confirmation. Our driver will contact you
on approach.

Step 3 — Transit: Your consignment is secured on the vehicle and the driver
proceeds directly to the delivery destination. No depot stops. No co-loading.

Step 4 — Deliver and Confirm: The consignment is delivered and signed for. You
receive a proof of delivery by email on completion.

**Section: What Counts as Same Day? (H2 — AEO opportunity)**
A same day delivery with us means your consignment is collected and delivered on
the same calendar day — in most cases within a few hours of booking. We do not
operate a next-day service or a scheduled overnight network. Every booking is
dispatched as quickly as possible from the point of confirmation.

Same day does not mean a cut-off window. If you need to book at 11pm for a
midnight collection, we will do it. If you need a Sunday delivery for a Monday
production deadline, we will do it.

**Section: Vehicle Options (H2)**
The right vehicle depends on the size and weight of your consignment. We operate:
- Small vans (suitable for documents, parcels, small electronics)
- Medium vans and Transits
- Luton vans with tail lift
- 3.5 tonne vans
- 7.5 tonne lorries
- 18-tonne and artic vehicles
- Specialist vehicles (HIAB, Moffett, flatbed, temperature-controlled)

**AEO FAQ block**:
Q: How is same day delivery different from next day delivery?
A: Same day delivery means your consignment is collected and delivered on the same
day. Next day delivery (typically via a parcel network) means your item enters a
shared delivery system, passes through sorting depots, and is scheduled for
delivery the following day. Same day dedicated delivery is faster, more secure, and
does not involve shared handling.

Q: What is the cut-off time for same day delivery?
A: There is no cut-off time. We operate 24 hours a day, 7 days a week, 365 days a
year. You can book a collection at any time of day or night.

**Internal links**: /same-day-uk, /timed-delivery, /vans-and-lorries,
/request-a-quote, /trading-account-application

---

## PAGE: Timed Delivery
**URL**: /timed-delivery
**Title tag**: Timed Delivery Service UK — Pre-Booked Collection & Delivery Slots | Same Day Courier
**Meta description**: Pre-booked timed delivery service for time-critical consignments. Specify exact collection and delivery windows — same day or in advance. 24/7. Get a quote.
**H1**: Timed Delivery — Exact Collection and Delivery Windows, Guaranteed
**Focus keyword**: timed delivery service UK
**SEO priority**: MEDIUM | GEO: Low | AEO: Medium

### CONTENT TO BUILD:
**Intro**
Not every delivery needs to be as fast as possible — sometimes it needs to be at
exactly the right time. Court document submissions have filing deadlines. Event
venues have setup windows. Manufacturing lines have JIT (just-in-time) delivery
slots. If your consignment needs to arrive between specific times rather than
simply "as soon as possible", our timed delivery service is built for that.

**What it covers**:
- Pre-booked same-day collection and delivery within specified time windows
- Advance bookings (next-day or future-dated with confirmed time slots)
- Driver and vehicle details confirmed in advance for security purposes
- Suitable for: court submissions, legal completions, event logistics, JIT
  manufacturing, retail restocking within store opening windows, medical samples
  with lab reception deadlines

**Key differentiator from same-day-delivery page**:
Same day delivery = collected and delivered as fast as possible.
Timed delivery = collected and delivered within a window you define.

---

## PAGE: Multi-Drop Delivery
**URL**: /multi-drops-delivery
**Title tag**: Multi-Drop Delivery Service UK — Dedicated Vehicle, Multiple Addresses | Same Day Courier
**Meta description**: Multi-drop delivery with a dedicated vehicle and driver. Plan deliveries to multiple locations in a single route. Cost-effective. 24/7. Get a quote.
**H1**: Multi-Drop Delivery — Multiple Deliveries, One Dedicated Vehicle
**Focus keyword**: multi drop delivery UK
**SEO priority**: MEDIUM | GEO: Low | AEO: Low

### CONTENT TO BUILD:
**Intro**
If you have multiple delivery addresses that need to be served in a single run, a
dedicated multi-drop service gives you a vehicle and driver for the entire route —
rather than booking individual deliveries for each stop. This reduces cost, reduces
emissions, and gives you a single point of contact for the whole run.

**Who uses multi-drop**:
- Retail chains with multiple store locations requiring same-day restocking
- Manufacturers distributing to multiple production facilities
- Businesses collecting from multiple suppliers in one trip
- Event organisers supplying multiple venues on a single day
- Document services requiring delivery to multiple legal offices or courts

**How it works**: You provide the collection point(s) and all delivery addresses.
Our transport team plans the most efficient route and confirms timing. The dedicated
vehicle completes all drops and returns proof of delivery for each stop.

---

## PAGE: Vehicle & Driver Day Hire
**URL**: /vehicle-driver-day-hire
**Title tag**: Vehicle and Driver Day Hire UK — Half Day & Full Day | Same Day Courier
**Meta description**: Hire a dedicated vehicle and professional driver by the half or full day. Use for your own routes, depot runs, multi-drops, or event logistics. Available 24/7. Get a quote.
**H1**: Vehicle and Driver Day Hire — Your Driver, Your Schedule, All Day
**Focus keyword**: van and driver hire UK
**Secondary keywords**: vehicle driver hire, courier van hire with driver
**SEO priority**: MEDIUM | GEO: Medium | AEO: Low

### CONTENT TO BUILD:
**Intro**
Sometimes you need more than a single delivery — you need a driver and vehicle
available for the whole day on your schedule. Our vehicle and driver day hire
service provides exactly that: a professional driver with a suitable vehicle
available for your entire day, whether that is a half-day hire or a full day from
early morning to late evening.

**Common uses**:
- Depot-to-site runs throughout the day (construction, manufacturing)
- Event logistics with multiple collection and delivery points
- Stock transfers between retail locations
- Office relocations and equipment moves
- Product launches and campaign material distribution
- Airport runs and document courier work throughout the day

**What is included**:
- A vetted, experienced driver
- Appropriate vehicle (van through to lorry depending on requirement)
- Fuel
- Real-time contact with the driver throughout the day
- Proof of delivery for each drop if required

---

## PAGE: 2 Man Team Delivery
**URL**: /2-man-team-delivery
**Title tag**: 2 Man Team Delivery Service UK — Heavy & Bulky Items | Same Day Courier
**Meta description**: Two-person team delivery for heavy, large, or bulky items requiring assisted handling. Same day, dedicated service across the UK. Get a quote.
**H1**: 2 Man Team Delivery — Assisted Handling for Large and Heavy Consignments
**Focus keyword**: 2 man delivery service UK
**Secondary keywords**: two man courier UK, assisted delivery service
**SEO priority**: MEDIUM | GEO: Low | AEO: Low

### CONTENT TO BUILD:
**Intro**
Some deliveries need more than a driver. Furniture, heavy machinery, large retail
displays, industrial equipment, and other bulky or high-value items require two
people to load, move, and unload safely and without damage. Our 2 man team delivery
service provides a vehicle, a driver, and a second team member — handling everything
from loading at origin to placement at destination.

**What it covers**:
- Furniture and large appliances
- Heavy industrial equipment and machinery
- Retail display units and exhibition stands
- Office equipment (servers, large monitors, specialist hardware)
- Medical equipment requiring careful handling and placement
- Any consignment where one person cannot safely or practicably manage loading

**What you get**: Two trained team members, appropriate vehicle, loading from
origin, transit, delivery and placement at destination, proof of delivery.

---

---

# SECTION 3: INDUSTRY PAGES

**Critical issue with existing industry pages**: Every page is structurally
identical — same intro sentence pattern ("Introducing our specialized dedicated
transport service designed exclusively for the [X] industry"), same feature bullets,
same call to action. Google treats this as near-duplicate content. Every industry
page below must be genuinely unique, written from that industry's perspective.

---

## PAGE: Pharmaceutical
**URL**: /industries/pharmaceutical
**Title tag**: Pharmaceutical Courier & Transport UK — Temperature Controlled, Compliant | Same Day Courier
**Meta description**: Dedicated pharmaceutical transport across the UK. Temperature-controlled vehicles, ADR capability for hazardous materials, chain-of-custody documentation, 24/7. Get a quote.
**H1**: Pharmaceutical Courier — Temperature-Controlled, Compliant, and Chain-of-Custody Documented
**Focus keyword**: pharmaceutical courier UK
**Secondary keywords**: pharmaceutical transport UK, cold chain pharmaceutical courier, medicine delivery UK
**SEO priority**: HIGH | AEO: High

### CONTENT TO BUILD:
**Intro**
Pharmaceutical logistics operates under conditions most industries never encounter.
Temperature excursions that last minutes can invalidate batches worth thousands.
Regulatory frameworks (MHRA, GDP guidelines) require documented chain of custody
at every stage. And the consequences of a failed delivery — a patient without
medication, a clinical trial delayed, a laboratory sample compromised — extend well
beyond a financial cost.

Same Day Courier provides a dedicated transport service for the pharmaceutical
sector, combining temperature-controlled vehicles, ADR-certified drivers (for
classified pharmaceutical materials), and chain-of-custody documentation from
collection to delivery.

**What we carry**:
- Finished medicines and prescription products
- Vaccines and biologics (requires specific temperature range — confirm at booking)
- Clinical trial materials and investigational medicinal products (IMPs)
- Laboratory samples and biological specimens
- Active pharmaceutical ingredients (APIs)
- Medical devices
- Controlled drugs (contact us for specific requirements)

**Compliance and documentation**:
- Temperature logs available for every temperature-controlled consignment
- Chain of custody documentation from collection to delivery
- Proof of delivery by email on completion
- GIT insurance up to £30,000 (higher cover available on request)
- ADR-certified drivers for classified pharmaceutical substances

**Temperature ranges available**: +2°C to +8°C (chilled), -18°C to -25°C (frozen),
ambient (+15°C to +25°C), multi-temperature vehicles for combined requirements.

**AEO FAQ block**:
Q: Can you transport temperature-controlled pharmaceutical goods 24/7?
A: Yes. Our temperature-controlled fleet operates around the clock, every day of
the year. For urgent pharmaceutical collections, we aim to dispatch within one hour
of booking.

Q: Do you provide temperature logs for pharmaceutical deliveries?
A: Yes. Temperature monitoring data is available for every temperature-controlled
consignment. Logs are provided on request and can be formatted to support GDP
(Good Distribution Practice) documentation requirements.

---

## PAGE: Aerospace & Aviation
**URL**: /industries/aerospace-aviation
**Title tag**: Aerospace & Aviation Courier UK — AOG, Components & MRO Logistics | Same Day Courier
**Meta description**: Dedicated courier for the aerospace and aviation sector. AOG priority response, components, MRO parts, and avionics — 24/7, direct to airfield or hangar. Get a quote.
**H1**: Aerospace & Aviation Logistics — From AOG Response to Scheduled MRO Supply
**Focus keyword**: aerospace courier UK
**Secondary keywords**: aviation logistics UK, AOG courier, MRO parts delivery UK
**SEO priority**: HIGH (niche) | AEO: High

### CONTENT TO BUILD:
**Intro**
The aerospace and aviation sector runs on precision and schedule. An aircraft on
the ground costs more per hour than a full vehicle fleet. An MRO facility waiting
on a part delays multiple maintenance tasks. A test programme without its component
shipment loses a valuable slot. Speed and reliability in logistics are not
desirable — they are operationally critical.

Same Day Courier provides a dedicated courier service for the aerospace and aviation
industry — covering AOG priority response, scheduled MRO supply, component
transport, and ground support equipment logistics across the UK and Europe.

**Service split**:
- AOG situations: Maximum priority, dispatch within the hour (vans), 24/7.
  [Link to /aircraft-on-ground-aog for full AOG page]
- Scheduled MRO supply: Regular, trackable component deliveries to maintenance
  facilities on a planned schedule.
- Component and sub-assembly transport: High-value, dimension-specific requirements
  handled by our specialist vehicle fleet.
- Ground support equipment: GSE transport requiring flatbeds, open vehicles, or
  HIAB capability.

**What we carry**: Avionics, engines and engine components, hydraulic and pneumatic
systems, flight control surfaces, landing gear components, tooling and test
equipment, GSE, documentation and airworthiness records.

---

## PAGE: Construction
**URL**: /industries/construction
**Title tag**: Same Day Courier for Construction — Site Deliveries, HIAB & Materials | Same Day Courier
**Meta description**: Dedicated same day courier for the construction sector. Site material deliveries, HIAB vehicles, urgent plant hire, FORS-compliant transport. UK-wide. Get a quote.
**H1**: Construction Site Logistics — Materials Delivered When Your Schedule Demands
**Focus keyword**: courier for construction UK
**Secondary keywords**: construction site delivery, materials courier UK, HIAB construction delivery
**SEO priority**: HIGH | GEO: Medium | AEO: Medium

### CONTENT TO BUILD:
**Intro**
Construction projects run on tight programmes. A delay in receiving a critical
component, a structural section, or specialist tooling can cascade through the
schedule — pushing sub-contractors, adding cost, and stretching deadlines. Having
a courier partner who understands construction logistics means you have someone to
call when the standard supply chain is not fast enough.

Same Day Courier provides dedicated transport for the UK construction sector,
including urgent material deliveries, HIAB and crane vehicles for sites without
unloading facilities, and FORS-accredited transport for contracts requiring
accredited providers.

**What we deliver to construction sites**:
- Structural steel, beams, and sections
- Concrete products and pre-cast elements
- Power tools, equipment, and specialist plant
- Safety equipment and PPE
- Architectural drawings and technical documentation
- Specialist fixings, fastenings, and materials
- Prefabricated elements and modular components
- Glass, cladding, and facade materials (with specialist vehicles)

**Site-specific capabilities**:
Not all sites have loading dock access. Our HIAB and Moffett vehicles allow on-site
unloading without the need for a site crane or forklift — reducing your dependency
on site plant and enabling deliveries to locations with restricted access.

FORS-accredited transport is available for London projects and public sector
contracts that require it. [Link to /fors-transport]

---

## PAGE: Retail & E-Commerce
**URL**: /industries/retail-ecommerce
**Title tag**: Same Day Courier for Retail & E-Commerce UK — Urgent Stock & Transfers | Same Day Courier
**Meta description**: Dedicated same day courier for retail and e-commerce. Urgent stock transfers, store replenishment, click and collect returns, and B2B distribution. UK-wide. Get a quote.
**H1**: Retail & E-Commerce Logistics — When Your Stock Can't Wait
**Focus keyword**: retail courier UK
**SEO priority**: HIGH (high search volume) | GEO: Medium | AEO: Medium

### CONTENT TO BUILD:
**Intro**
Retail stock problems rarely happen at convenient times. A best-selling product
sells out in one store when another branch has surplus. A promotional display
needs to reach a flagship store before tomorrow's campaign launch. A high-value
item ordered online needs same-day dispatch to meet a next-day promise to a customer.

Standard delivery networks are built for volume. Same Day Courier is built for the
situations where volume logistics is not fast enough.

**Use cases**:
- Emergency inter-store stock transfers
- Click and collect item transfers between branches
- Last-mile B2C urgent deliveries for high-value products
- Campaign and promotional display delivery before launch dates
- Seasonal stock redistribution ahead of peaks
- E-commerce returns collection and redistribution
- Point of sale (POS) material urgent delivery to store

**Why dedicated matters in retail**: Your consignment travels direct. A stock
transfer from your Birmingham warehouse to your London store is collected, placed
on a dedicated vehicle, and driven directly to the destination. Your stock does not
wait in a shared van for other stops, does not enter a depot, and arrives on the
same day it was collected.

---

## PAGE: Events & Exhibitions
**URL**: /industries/events-exhibitions
**Title tag**: Event Courier Service UK — Exhibitions, Live Events & Festival Logistics | Same Day Courier
**Meta description**: Dedicated event and exhibition courier across the UK. Stands, staging, AV, display materials — delivered on time to meet setup deadlines. 24/7. Get a quote.
**H1**: Event & Exhibition Courier — Your Deadline Is Our Priority
**Focus keyword**: event courier UK
**Secondary keywords**: exhibition logistics UK, event transport service, same day delivery exhibitions
**SEO priority**: MEDIUM | GEO: Medium | AEO: Low

### CONTENT TO BUILD:
**Intro**
In events and exhibitions, logistics is binary: everything arrives on time and the
show opens, or something doesn't arrive and it doesn't. There is no such thing as
a partial success. The tight setup windows, venue access restrictions, and the
impossibility of rescheduling a live event mean that delivery timing is not a
variable — it is a hard constraint.

Same Day Courier provides dedicated event logistics across the UK — collecting
from warehouses, workshops, suppliers, and storage facilities and delivering to
exhibition halls, event venues, arenas, festival sites, and outdoor locations.

**What we deliver**:
- Exhibition stands and display systems
- AV equipment (screens, speakers, lighting rigs)
- Staging, flooring, and temporary structure components
- Brand activation materials and branded merchandise
- Catering equipment for event venues
- Furniture and interior dressing
- Safety equipment and event infrastructure
- Last-minute replacements and urgent re-supplies during live events

**Key consideration**: Tell us your setup window, not just your date. If venue
access for load-in begins at 6am and closes at 10am, we build the route around
that window — not around our convenience.

---

## PAGE: Film & Productions
**URL**: /industries/film-productions
**Title tag**: Film & TV Production Courier UK — Props, Equipment & Set Logistics | Same Day Courier
**Meta description**: Dedicated courier for film and TV productions across the UK. Props, cameras, wardrobe, set equipment — delivered to set locations on production schedules. Get a quote.
**H1**: Film & Production Courier — On Schedule, On Set, Every Time
**Focus keyword**: film production courier UK
**Secondary keywords**: TV production logistics, film set delivery UK, props courier UK
**SEO priority**: MEDIUM (niche, but good conversion rate) | AEO: Low

### CONTENT TO BUILD:
**Intro**
Film and TV production runs on the thinnest of margins. A missing lens, a late
wardrobe delivery, a prop that did not arrive from the hire company — each costs
the production money in crew time, location fees, and potentially schedule overrun.
Productions work with a range of suppliers across multiple locations, and the
logistics of coordinating those deliveries on a live shoot schedule is something
that does not work with standard courier services and their depot cut-off times.

Same Day Courier has worked with film crews, studios, production companies, and
equipment hire providers across the UK to provide the fast, discreet, and reliable
deliveries that productions depend on.

**What we collect and deliver for productions**:
- Camera equipment, lenses, and accessories
- Lighting and grip equipment
- Props from prop houses, hire companies, and set builds
- Wardrobe from costume houses and designers
- Set dressing materials and construction elements
- Production paperwork, contracts, and continuity materials
- Catering supplies for on-location shoots
- Emergency re-supplies and last-minute hire collections

**Specific capability**: We can collect from any supplier and deliver to any
location address, including rural, remote, and access-restricted set locations.
No advance notice required — if you need it on set in two hours, call us.

---

## PAGE: Printing & Advertising
**URL**: /industries/printing-advertising
**Title tag**: Print & Advertising Courier UK — Urgent Print Delivery & Campaign Materials | Same Day Courier
**Meta description**: Same day courier for the print and advertising industry. Urgent print runs, campaign materials, POS delivery, direct to agency or client. UK-wide. Get a quote.
**H1**: Printing & Advertising Courier — Delivered Before the Deadline
**Focus keyword**: print courier UK
**SEO priority**: MEDIUM | AEO: Low

### CONTENT TO BUILD:
**Intro**
Print jobs have deadlines that do not move: the morning the brochures need to be
in delegates' hands, the day the POS material needs to be in store before the
campaign launches, the afternoon the client needs proofs for sign-off. When a
print run comes off the press, the question is always whether it can reach the
destination before the window closes.

Same Day Courier collects directly from print facilities and delivers to
agencies, clients, venues, and stores — on the same day, regardless of size.

**Use cases**:
- Urgent print run delivery (brochures, catalogues, signage)
- Campaign launch material delivery to retail stores or events
- Point of sale (POS) material national distribution
- Proofs and samples to design agencies or clients
- Exhibition print and signage to venues
- Direct mail collections and deliveries

---

## PAGE: Manufacturing
**URL**: /industries/manufacturing
**Title tag**: Manufacturing Courier UK — Urgent Parts & Production Logistics | Same Day Courier
**Meta description**: Same day courier for UK manufacturing. Urgent components, tooling, and parts to keep production lines running. JIT delivery, 24/7, dedicated vehicles. Get a quote.
**H1**: Manufacturing Logistics — Keep the Line Running
**Focus keyword**: manufacturing courier UK
**Secondary keywords**: production parts courier, JIT delivery UK, urgent components delivery
**SEO priority**: HIGH | AEO: Medium

### CONTENT TO BUILD:
**Intro**
A production line that stops costs money by the minute. Whether it is a missing
component, a tool that failed, a delayed sub-assembly from a supplier, or a
sample that needs to reach a customer for approval — the logistics challenge in
manufacturing is always the same: things need to move faster than standard
networks allow.

Same Day Courier provides dedicated transport for UK manufacturers — urgent
component collection from suppliers, inter-site transfers, customer sample
deliveries, and JIT (just-in-time) supply support.

**What we move for manufacturers**:
- Urgent components from suppliers to production facilities
- Tooling and specialist equipment between sites
- Prototypes and samples to customers or test facilities
- Sub-assemblies between stages of a manufacturing process
- Returns and rejects for supplier quality review
- Technical documentation and specifications

**Key consideration**: We can collect from any supplier location in the UK and
deliver to your production facility — or vice versa. If your line is stopped and
the component is 200 miles away, call us and we will have it moving within the hour.

---

## PAGE: Transport & Haulage
**URL**: /industries/transport-haulage
**Title tag**: Subcontract Courier for Transport & Haulage Operators UK | Same Day Courier
**Meta description**: Overflow and subcontract transport capacity for haulage operators. Dedicated vehicles at short notice for urgent loads you cannot cover internally. Get a quote.
**H1**: Transport & Haulage — Subcontract Capacity When You Need It
**Focus keyword**: subcontract courier UK
**Secondary keywords**: overflow haulage capacity, haulage subcontractor UK
**SEO priority**: MEDIUM (niche B2B) | AEO: Low

### CONTENT TO BUILD:
**Intro**
Every haulage operator faces situations where internal capacity falls short:
a vehicle breaks down, a driver calls in sick, a customer requests a booking that
exceeds available fleet, or an urgent load comes in at a time when all vehicles
are committed. Same Day Courier provides rapid subcontract capacity for transport
and logistics operators across the UK.

**How it works for operators**:
You provide the load details, collection, and delivery addresses. We dispatch the
appropriate vehicle from our network and handle the job as a fully dedicated
consignment. You get proof of delivery. Your customer gets their load on time.
No fuss, no co-loading, no excuses.

**What operators use us for**:
- Same-day overflow when internal fleet is committed
- Emergency cover for vehicle breakdowns or driver absence
- Urgent loads at short notice when standard networks cannot respond in time
- Specialist vehicle requirements (HIAB, temperature-controlled, ADR) beyond
  your own fleet capability
- European legs that require a dedicated cross-border vehicle

---

---

# SECTION 4: CITY / LOCATION PAGES

**Template — each page must have unique content for that city. Do NOT swap
the city name into a template. These examples show the pattern, but every
paragraph should reference something specific to that city.**

---

## PAGE: Same Day Courier London (example — build this first, then adapt)
**URL**: /locations/same-day-courier-london
**Title tag**: Same Day Courier London — Collection Within the Hour | Same Day Courier
**Meta description**: Dedicated same day courier service across London. Collection within the hour from any London zone, ULEZ-compliant fleet, 24/7. Call 0330 043 0093 or get a quote online.
**H1**: Same Day Courier London — Dedicated Collection Across All Zones
**Focus keyword**: same day courier London
**Secondary keywords**: same day delivery London, dedicated courier London, urgent courier London
**SEO priority**: HIGHEST of all city pages | GEO: PRIMARY | AEO: High

**GEO signals to include on this page**:
- Reference to specific London zones (City, West End, East London, South London etc.)
- Mention of Congestion Charge and ULEZ compliance
- Mention of restricted loading bays and access restrictions
- Reference to London's specific industries (finance, legal, media, events, film)
- Reference to specific airport connections (Heathrow, Gatwick, London City, Stansted, Luton)
- NAP in footer and in body copy

### CONTENT:

**Intro**
London is one of the most complex urban environments for commercial transport in
Europe. Congestion Charge zones, ULEZ boundaries, restricted loading bays, one-way
systems, pedestrian zones, and height restrictions on certain bridges and tunnels
all add layers of logistical complexity that do not exist in other UK cities.
Same Day Courier operates across every London zone, every postcode district, with
a fleet that is fully ULEZ-compliant and driven by operators who know the city.

We provide dedicated, point-to-point same day courier services throughout London
— collecting from your address within the hour (vans) and delivering direct to the
recipient without passing through a depot or co-loading with other cargo.

**Section: London Coverage — Where We Collect and Deliver (H2)**
Our London service covers all major areas including:

Central London: City of London (EC postcodes), Westminster (SW1, WC), Holborn,
Soho, Mayfair — heavily used by financial institutions, law firms, media companies,
and corporate offices.

West London: Heathrow, Park Royal, Ealing, Hammersmith — manufacturing, warehousing,
and airport-adjacent logistics.

East London: Canary Wharf, Stratford, Docklands, Hackney — financial, tech,
creative industries, and the growing eastern distribution corridor.

North London: Euston, Islington, Camden, Enfield — mixed commercial and warehouse.

South London: Vauxhall, Bermondsey, Croydon, Greenwich — retail and distribution.

Outer London: Uxbridge, Wembley, Romford, Kingston — suburban commercial and
light industrial.

**Section: London-Specific Challenges We Handle (H2)**
Congestion Charge and ULEZ: Our fleet meets ULEZ emission standards. For deliveries
within the Congestion Charge zone, charges are included or advised at the time of
booking — no surprise additions.

Restricted Loading: Many central London addresses have loading restrictions during
business hours. Our drivers are experienced in identifying legal loading windows
and alternative access points.

Airport Logistics: We provide airside-adjacent delivery to all five London airports
— Heathrow (LHR), Gatwick (LGW), London City (LCY), Stansted (STN), and
Luton (LTN). AOG and aviation urgent freight is a specific speciality. [Link to AOG page]

**Section: Industries We Serve in London (H2)**
London's economy is concentrated in sectors where logistics speed matters most:

Legal: Law firms, barristers' chambers, and courts in the City and Strand require
urgent document delivery, filing, and contract transfer with chain of custody
documentation. Our service provides dedicated, trackable delivery for legal
consignments with proof of delivery on completion.

Financial: Urgent document transfer, hardware, and secure materials for banks,
insurance, and fintech operations across the City and Canary Wharf.

Film and Television: Productions across London, including studio facilities in
West London (Pinewood, Shepperton, Leavesden), require same-day deliveries of
equipment, props, and wardrobe. [Link to film page]

Events and Exhibitions: ExCeL, Olympia, Alexandra Palace, and the O2 require
event material deliveries within tight setup windows. [Link to events page]

Construction: Major development sites across London require FORS-accredited
transport for materials and specialist HIAB/Moffett deliveries. [Link to FORS page]

**Section: Book a London Collection (H2)**
To book a same day courier in London, call us on 0330 043 0093 or request a quote
online. Provide your collection postcode, delivery address, and a brief description
of the goods. We will confirm the appropriate vehicle and price and dispatch within
the hour for van bookings.

Trading account holders can place London bookings directly with our operations team.
[Link to trading account]

**LocalBusiness Schema for this page**: Include geo coordinates for London
(51.5074, -0.1278), areaServed: London, serviceArea radius.

**FAQ block for AEO**:
Q: Do you charge extra for deliveries within the London Congestion Charge zone?
A: The Congestion Charge is factored into the quote at the time of booking for
deliveries into or within the charging zone. There are no surprise additions to
your invoice.

Q: How quickly can you collect from a central London address?
A: For van bookings in central London, we aim to have a vehicle at the collection
point within one hour of booking confirmation. Collection times for larger vehicles
vary — contact us for an ETA based on your requirement.

Q: Do you provide same day courier services on London weekends and bank holidays?
A: Yes. We operate 24 hours a day, 7 days a week, 365 days a year, including all
London bank holidays.

---

## REMAINING CITY PAGES (build after London — shorter but must be unique)

For each city, write a 400-600 word page with:
- City-specific H1 and intro
- Local areas/zones covered (specific neighbourhood/district names for that city)
- Industries concentrated in that city
- Any specific logistics challenges unique to that city
- Contact CTA with phone number
- Local FAQ (2-3 questions)

**Cities and their unique content angles**:

Manchester: Logistics corridor, MediaCityUK (film/TV), Manchester Airport proximity
(AOG potential), large pharmaceutical cluster (AstraZeneca nearby), strong
construction growth, Clean Air Zone requirements.

Birmingham: UK's second largest logistics hub, National Exhibition Centre (NEC —
events), Birmingham Airport, automotive supply chain (JLR, manufacturers nearby),
HS2 construction activity, FORS requirement on major sites.

Leeds: Financial and legal sector concentration, large retail (Trinity Leeds,
Victoria Gate), Yorkshire's manufacturing base, Leeds Bradford Airport.

Bristol: Aerospace cluster (Airbus, Rolls-Royce nearby — AOG opportunity),
strong tech sector, Bristol Airport, increasing construction activity.

Edinburgh: Scottish Government contracts, financial sector (Charlotte Square),
Edinburgh Airport, large festival logistics window (August — Fringe, International
Festival), construction in city centre.

Glasgow: Manufacturing (Clyde shipbuilding, engineering), Glasgow Airport, large
events venue (SEC, Hydro), pharmaceutical companies in the West of Scotland.

Liverpool: Port of Liverpool (import/export proximity), manufacturing corridor,
large events (M&S Bank Arena), construction activity in waterfront redevelopment.

Nottingham: Pharmaceutical manufacturing (Boots HQ and supply chain), large
retail, East Midlands Airport proximity, construction in city centre regeneration.

Sheffield: Steel and engineering manufacturing (AMRC — Advanced Manufacturing
Research Centre nearby — high-value component logistics), strong construction.

Cardiff: Welsh Government contracts, BBC Wales / S4C (film/TV production),
Cardiff Airport, large events (Principality Stadium, ICC Wales nearby).

Newcastle: Port of Tyne (import/export), pharmaceutical manufacturing, Newcastle
Airport, large construction pipeline, strong legal and professional services.

---

---

# SECTION 5: TRUST AND UTILITY PAGES

---

## PAGE: About
**URL**: /about
**Title tag**: About Same Day Courier — Dedicated UK & EU Transport Since [Year] | Same Day Courier
**Meta description**: Same Day Courier provides fully dedicated transport and delivery solutions across the UK and Europe. Learn about our mission, values, fleet, and the team behind every consignment.
**H1**: About Same Day Courier — Built Around One Principle: Your Load Comes First
**Focus keyword**: about same day courier
**AEO priority**: HIGH (AI systems pull from About pages for entity knowledge)

**Note**: Find the founding year from Dil and add it. "Since [Year]" is an
important trust and authority signal. The existing About page says "trusted by
700+ clients" but the homepage says 951+. Pick one accurate figure and use it
consistently everywhere.

### CONTENT:

**Mission and vision (keep from existing site — these are well-written)**:
Mission: To deliver fast, reliable, and tailored transport solutions across the UK
and Europe, offering clients peace of mind through a dedicated network, experienced
drivers, and a commitment to excellence in every mile.

Vision: To become the UK and Europe's most trusted name in logistics — delivering
same-day and specialist transport services with speed, precision, and customer
focus that sets a new standard in modern transportation.

**What makes SDC different (write new, specific)**:
Many courier companies say they offer a dedicated service. Same Day Courier is built
around it. Every booking, regardless of size, gets a vehicle and driver assigned
exclusively to that consignment. No co-loading. No depot transit. No shared routing.
This is not a feature we offer — it is the only way we operate.

Our network gives us access to over 30,000 vehicles on any given day — from small
vans for document and parcel collections to specialist HIABs, temperature-controlled
lorries, flatbeds, and crane vehicles for complex requirements. The right vehicle
for every job, dispatched quickly, operated by experienced drivers.

**Stats (keep these prominent)**:
- 951+ businesses served in 2025
- 50,000+ successful deliveries
- 60+ industries covered
- Access to 30,000+ vehicles daily
- 4.8 Trustpilot rating
- UK and European coverage
- 24/7, 365 days a year

**Address**: 20 Wenlock Road, London, N1 7GU
**Phone**: 0330 043 0093 [CONFIRM WITH DIL]
**Email**: transport@samedayscourier.com

---

## PAGE: FAQ
**URL**: /faq
**Title tag**: Same Day Courier FAQ — Common Questions Answered | Same Day Courier
**Meta description**: Answers to the most common questions about same day courier services — booking, insurance, customs, vehicles, FORS, hazardous goods, and more.
**H1**: Frequently Asked Questions — Everything You Need to Know Before You Book
**AEO priority**: HIGHEST of all pages — expand significantly

**The existing FAQ has 6 questions. This page needs at minimum 20, organised by
category, to compete for featured snippets and AI search answers.**

### FULL FAQ CONTENT (write all questions and answers):

**CATEGORY: The Service**

Q: What is a dedicated courier service?
A: A dedicated courier service means that a vehicle and driver are assigned
exclusively to your consignment. Your goods are collected and delivered direct —
without entering a sorting depot, without being co-loaded with other cargo, and
without any unscheduled stops between collection and delivery. You have a single
point of contact throughout.

Q: What is the difference between a dedicated courier and a parcel network?
A: A parcel network (such as DHL, DPD, or UPS) moves high volumes of shipments
through a shared system — your parcel passes through multiple depots and is handled
several times before delivery. A dedicated courier assigns one vehicle to your
consignment only, traveling directly from collection to delivery. Dedicated couriers
are faster, more secure, and better suited for urgent, high-value, or sensitive loads.

Q: Do you offer overnight, next day, or 2-3 day delivery?
A: No. Ours is a dedicated transport service only. We do not operate a parcel network
or groupage service. However, we can collect on a specified day and time and deliver
the following day if required, as a fully dedicated consignment.

Q: What hours do you operate?
A: 24 hours a day, 7 days a week, 365 days a year — including bank holidays.

Q: What areas do you cover?
A: We provide collections and deliveries throughout the UK, including Scotland, Wales,
and Northern Ireland. We also provide dedicated import and export transport between
the UK and Europe.

**CATEGORY: Booking and Pricing**

Q: How do I get a quote?
A: Call us on 0330 043 0093 for an immediate quote, or submit a quote request
online. For regular users, a trading account provides faster booking and access
to 30-day payment terms.

Q: How quickly can you collect?
A: For van bookings, we aim to have a vehicle at the collection point within one
hour of booking confirmation. Larger vehicles (lorries, specialist equipment) have
variable lead times — contact us for an accurate ETA based on your requirement
and location.

Q: How is pricing calculated?
A: Pricing is based on the vehicle size required, collection and delivery addresses,
distance, and any applicable road charges (such as the London Congestion Charge or
ULEZ). There are no hidden charges — all costs are confirmed before the booking is
placed.

Q: Do you have a minimum booking size?
A: No minimum load size. We carry everything from a single envelope to full artic
loads. The vehicle matched to your booking will be appropriate for the consignment.

Q: How do I set up a trading account?
A: Complete the trading account application on our website. Once approved, you have
access to streamlined booking, 30-day payment terms, and priority support. Most
applications are processed within one business day.

**CATEGORY: Vehicles**

Q: What vehicles do you have?
A: Our fleet includes small vans, medium vans and Transits, large vans, Luton vans
with tail lift, 3.5-tonne vans, 7.5-tonne lorries, 18-tonne lorries, artics, and
specialist vehicles including HIABs, Moffetts, crane vehicles, flatbeds, and
temperature-controlled vans and lorries. Full specifications are on our vehicles page.

Q: Can you handle abnormal or oversized loads?
A: Yes. Our HIAB, crane, and specialist flatbed vehicles can handle abnormal loads,
oversized items, and consignments requiring on-site lifting. Contact us with the
dimensions and weight and we will advise the appropriate vehicle.

**CATEGORY: Insurance**

Q: Do you have goods in transit insurance?
A: Yes. All consignments are covered by our Goods in Transit (GIT) insurance up to
£30,000 in value. For higher-value consignments, we can arrange additional coverage
on an ad hoc basis through our insurance provider. Please mention high-value goods
at the time of booking.

Q: What happens if my goods are damaged in transit?
A: Any damage must be noted on the proof of delivery at the time of receipt. Claims
should be submitted in writing within seven days of delivery. Full details are
available in our Terms of Carriage.

**CATEGORY: Specialist Services**

Q: Do you carry hazardous materials?
A: Yes. We provide an ADR-certified hazardous freight service for a wide range of
dangerous goods, including flammable liquids, gases, corrosives, and toxic
substances. All hazardous freight travels on a dedicated vehicle with an
ADR-certified driver. [Link to /hazardous-freight]

Q: Can you provide temperature-controlled transport?
A: Yes. Our multi-temperature fleet operates from -25°C to +25°C and is available
24/7. We provide temperature logs on request, suitable for pharmaceutical and food
chain-of-custody documentation. [Link to /temperature-controlled-transport]

Q: Do you do pallet deliveries?
A: We do not operate a pallet network (groupage service). However, we can collect
and deliver any number of pallets using dedicated vehicles. Your pallets travel on
a single vehicle without entering a shared pallet depot.

Q: Can you carry passengers as well as goods?
A: In certain circumstances, yes. This is specifically offered as part of our
vehicle and driver day hire service and some same-day services. Mention this
requirement at the time of booking.

**CATEGORY: Europe and Customs**

Q: Do you deliver to Europe?
A: Yes. We provide dedicated import and export transport between the UK and Europe,
covering all EU member states and several non-EU European countries. [Link to /european-dedicated-transport]

Q: Do you handle customs clearance?
A: Yes. Our team can assist with or manage the full customs process for UK-EU
shipments, including EORI registration guidance, commodity code verification,
commercial invoice preparation, and incoterm advice.

Q: Do I need an EORI number to export from the UK to the EU?
A: Yes. A valid EORI (Economic Operators Registration and Identification) number is
required for any UK business importing or exporting goods to and from the EU.
If you do not have one, contact us and we will advise on the registration process.

**CATEGORY: FORS**

Q: Are you FORS accredited?
A: Yes. Same Day Courier holds FORS accreditation at Bronze, Silver, and Gold levels.
If your project or contract requires a specific FORS tier, we can provide
documentation on request. [Link to /fors-transport]

---

## PAGE: Contact
**URL**: /contact
**Title tag**: Contact Same Day Courier — Get a Quote or Talk to Our Transport Team
**Meta description**: Contact Same Day Courier by phone (0330 043 0093) or email. 24/7 support. 20 Wenlock Road, London, N1 7GU. Get a quote or set up a trading account today.
**H1**: Contact Same Day Courier — We Are Available 24/7
**GEO priority**: HIGH (this page carries NAP signals)

### CONTENT:
Keep this page clean and direct. Do not pad it with paragraph text.

**Contact details block** (must be identical on every page and Google Business Profile):
Phone: 0330 043 0093 [CONFIRM WITH DIL]
Email: transport@samedayscourier.com
Address: 20 Wenlock Road, London, N1 7GU

**Opening hours**: 24 hours a day, 7 days a week, 365 days a year
(Note: Add specific hours for trading account support vs general enquiries if there
is a difference. If the service itself is 24/7 but the office is staffed 9-5, say so.)

**Three contact paths** (make these distinct):
1. Urgent booking — call 0330 043 0093
2. Quote request — use the online form at /request-a-quote
3. Trading account enquiry — use form at /trading-account-application

**Map embed**: Google Maps for 20 Wenlock Road, London, N1 7GU

---

## PAGE: Our Team
**URL**: /our-team
**Title tag**: Meet the Team at Same Day Courier | Same Day Courier
**H1**: The Team Behind Same Day Courier

**What needs to change from the existing page**:
The existing team page shows names and job titles but no bios. For AEO, having
named individuals with real bios helps Google establish the company as a real,
staffed entity (E-E-A-T — Experience, Expertise, Authoritativeness, Trustworthiness).

**Content to add for each team member**:
- Name and role
- 2-3 sentence bio (confirm these with the team members themselves)
- Photo (professional, real — no stock photos)

**Team structure from existing site**:
Management Team: Dil (MD), Yogen (Operations Manager), Prena (Accounts Manager)
Operations Team: Abishekh Lama Pakhrin (Senior Operations Executive),
Pratul Jung Rana (Senior Operations Executive), [others]
Sales Team: [names/roles]

Note: Confirm correct spellings and current roles with Dil before publishing.
Some of the people listed on the old team page may have changed roles or departed.

---

## PAGE: Opening Hours
**URL**: /opening-hours
**Title tag**: Same Day Courier Opening Hours — 24/7 Service, 365 Days a Year
**H1**: Opening Hours — We Are Available Around the Clock
**GEO priority**: MEDIUM (Google uses this for business hours in local results)

**Content**:
Our transport service operates 24 hours a day, 7 days a week, 365 days a year —
including weekends and bank holidays.

There is no cut-off time for bookings. If you need a collection at 3am on Christmas
Day, call us and we will dispatch the appropriate vehicle.

[If there is a difference between when the transport line is answered and when the
office admin team is available, list those separately]

Transport line (bookings): 0330 043 0093 — 24/7
Email: transport@samedayscourier.com — monitored during business hours, 24/7 for
urgent requirements

**OpeningHoursSpecification schema**: Monday-Sunday, 00:00-23:59

---

---

# SECTION 6: BLOG CONTENT PLAN

The existing blog posts are actually well-written, especially the 2026 ones.
The strategy should be:

**Keep and redirect (301) these** — they are worth ranking:
- Same-Day Courier London Guide (2026) → /blog/same-day-courier-london-guide
- What Can a Same Day Courier Deliver (2026) → /blog/what-can-same-day-courier-deliver
- Same Day Courier Cost London (2026) → /blog/same-day-courier-cost-london
- Dedicated Courier vs Parcel Delivery (2026) → /blog/dedicated-courier-vs-parcel-delivery
- Hazardous Freight Transport UK & EU (2025) → /blog/hazardous-freight-transport-uk-europe
- Temperature Controlled for Food (2025) → /blog/temperature-controlled-transport-food
- Same Day Courier for Construction (2025) → /blog/same-day-courier-construction
- The Right Van for UK Delivery (2025) → /blog/right-van-for-uk-delivery

**Review and rewrite before redirecting**:
- Best Same Day Courier London (2025) — references "SameDaysCourier.com" (different domain). Rewrite to reference samedayscourier.com only.
- Tech-Driven Same Day Courier (2025) — mentions blockchain tracking that SDC may not actually offer. Confirm with Dil before keeping.

**New blog posts to write (target: 2 per month)**:

High AEO potential (these answer questions AI searches surface):
1. "How Much Does a Same Day Courier Cost in the UK?" (national version of the London pricing guide)
2. "What Is ADR and Why Does It Matter for Dangerous Goods Transport?"
3. "How to Set Up a Trading Account with a Courier Company"
4. "HIAB vs Moffett vs Standard Lorry — Which Vehicle Do You Need?"
5. "What Is FORS and Do I Need a FORS-Accredited Courier?"
6. "AOG Explained: What Happens When an Aircraft Goes Technical"
7. "European Dedicated Transport After Brexit — What UK Businesses Need to Know"
8. "Same Day Courier for Pharmaceutical Companies — What to Look For"

High GEO potential (city-specific content driving local signals):
9. "Same Day Courier in Manchester — What to Expect"
10. "Same Day Courier Costs in Birmingham — A Business Guide"
11. "Construction Logistics in London — FORS, ULEZ, and Site Delivery Challenges"
12. "Same Day Courier for Edinburgh Businesses — Scottish Coverage Explained"

---

---

# SECTION 7: SEO, GEO & AEO STRATEGY BY PAGE TYPE

## SEO Strategy (apply to all service and industry pages)

**Title tag formula**:
[Primary keyword] — [Differentiator] | Same Day Courier
Example: "Hazardous Freight Transport UK — ADR Certified | Same Day Courier"

**Meta description formula**:
[Primary keyword] [specific capability]. [Unique selling point]. [CTA with phone or action].
Keep under 155 characters. British English. No keyword stuffing.

**H1 formula**:
[Primary keyword] — [Descriptive subtitle that adds information]
Example: "HIAB, Crane & Moffett Transport — Heavy Loads Handled Right"

**Content minimum**: 600 words per service page, 800+ for high-priority pages.
Industry pages: 500+ words with unique content per page (no shared boilerplate).
City pages: 700+ words with genuinely local content.

**Internal linking rules**:
- Every service page links to /request-a-quote and /trading-account-application
- Every industry page links to the relevant service pages
- City pages link to all service pages and the contact page
- Related services link to each other (e.g., hazardous freight → European transport)

## GEO Strategy (city pages and contact)

**For each city page**:
1. Unique H1 with city name as primary keyword
2. City-specific content (no swapped-in template paragraphs)
3. Local area names mentioned in body copy
4. Local industries referenced
5. Any local logistics challenges (Clean Air Zone, specific airport, etc.)
6. FAQ block with city-specific questions
7. LocalBusiness schema with city coordinates and areaServed
8. Internal links from city page to relevant service pages

**Google Business Profile** (do this independently of the website):
- Ensure listing is claimed and verified at 20 Wenlock Road, London
- Phone number matches site exactly
- Business categories: Courier Service, Transport Service
- Add all service areas (UK cities)
- Collect and respond to reviews
- Add photos (vehicles, team, office)

## AEO Strategy (FAQ, service pages, blog)

**What AEO means in practice**:
Google AI Overviews, Perplexity, ChatGPT, and similar tools pull answers from
pages with clear, direct answers to questions. The pages that win these placements
are pages that:
1. Ask a question in an H2 or H3 heading
2. Answer that question in the first 1-2 sentences below the heading
3. Then provide supporting detail

**AEO content pattern** — apply this to every FAQ block:
```
## What is an EORI number?
An EORI (Economic Operators Registration and Identification) number is a unique
identifier required by UK businesses to import or export goods to and from the
European Union. [Supporting detail follows...]
```

**FAQPage schema**: Add to /faq and to individual FAQ sections on service pages.
This directly increases the chance of Google rich result (accordion FAQ in search).

**High-priority AEO pages** (most likely to surface in AI answers):
1. /faq — expand to 20+ questions as drafted above
2. /aircraft-on-ground-aog — "what is AOG" is a frequent AI search query
3. /hazardous-freight — "what is ADR" and "how to transport dangerous goods"
4. /fors-transport — "what is FORS accreditation"
5. /european-dedicated-transport — "do I need EORI to export to EU"
6. /blog/dedicated-courier-vs-parcel-delivery — comparison content performs well
7. /blog/same-day-courier-cost-london — pricing questions perform well in AI search

---

*Document version: 1.0 — July 2026*
*Review with Dil before publishing: correct phone number, founding year, current team bios, Trustpilot review count.*