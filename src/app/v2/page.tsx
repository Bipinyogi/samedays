"use client";

import { useState } from "react";
import { reviews, RATING, REVIEW_COUNT } from "@/lib/reviews";
import CoverageSection from "@/components/sections/CoverageSection";

// ---------------------------------------------------------------------------
// /v2 — faithful build of "Same Day Courier Homepage v2.dc.html" (Claude Design
// import). Standalone comp: its own nav + footer, no site chrome.
//
// Content reconciled against contentplan.md and lib/reviews.ts:
//  - FAQ "overnight/next-day" answer uses the verified "No" (dedicated only);
//    the design's "Yes … overnight/economy" copy contradicted the live site.
//  - Footer "Delivery" column drops overnight/next-day/economy for real services.
//  - Testimonials wire to lib/reviews.ts (real Trustpilot names) instead of the
//    design's invented quotes/companies.
//  - Industries: "Automotive" (not a real sector page) swapped for Manufacturing.
// ---------------------------------------------------------------------------

const O = "#F5471C";
const NAVY = "#0E1B2D";

const navItems = ["Company", "Transport", "Delivery", "Vehicles", "Industry", "Resources"];

const marquee = [
  "SAME DAY UK",
  "EUROPEAN TRANSPORT",
  "TEMPERATURE CONTROLLED",
  "HAZARDOUS FREIGHT",
  "HIAB & CRANE",
  "AOG / AVIATION",
  "FORS TRANSPORT",
];

const stats = [
  { tag: "CLIENTS", value: "951+", label: "Businesses served" },
  { tag: "MOVEMENTS", value: "50,000+", label: "Successful deliveries" },
  { tag: "SECTORS", value: "60+", label: "Industries served" },
  { tag: "FLEET", value: "30,000+", label: "Vehicles daily" },
];

const servicesRest = [
  { code: "SVC-02", title: "European Dedicated", desc: "Door-to-door UK and European road freight." },
  { code: "SVC-03", title: "Temperature Controlled", desc: "Cold-chain transport from -25°C to +25°C." },
  { code: "SVC-04", title: "Hazardous Freight", desc: "Fully compliant ADR dangerous goods." },
  { code: "SVC-05", title: "HIAB & Crane", desc: "Crane-equipped vehicles for heavy loads." },
  { code: "SVC-06", title: "AOG & Aviation", desc: "Aircraft-on-ground parts moved without delay." },
];

const steps = [
  { n: "01", title: "Brief the job", desc: "Share the collection, destination, load, timing and handling requirements." },
  { n: "02", title: "Confirm collection", desc: "We select a suitable dedicated vehicle and confirm the collection window." },
  { n: "03", title: "Drive direct", desc: "One vehicle is assigned to one job, with no depot handling or co-loading." },
  { n: "04", title: "Stay updated", desc: "Progress updates and exception communication keep your team informed." },
  { n: "05", title: "Receive proof", desc: "Delivery is confirmed with proof of delivery and job completion details." },
];

const industries = [
  { name: "Retail & E-Commerce", long: "Stock rebalancing, store replenishment and urgent customer orders moved direct so shelves and dispatch never stall." },
  { name: "Pharmaceutical", long: "Temperature-controlled, fully traceable medical and clinical freight, handled to strict cold-chain and compliance standards." },
  { name: "Aerospace & Aviation", long: "AOG parts moved immediately to get grounded aircraft back in service, with round-the-clock dispatch." },
  { name: "Construction", long: "Plant, materials and HIAB offloads delivered to site on your slot, with crane-equipped vehicles where needed." },
  { name: "Events & Exhibitions", long: "Stage, AV and stands moved to tight build-up windows, with dedicated vehicles that stay with the job." },
  { name: "Manufacturing", long: "Line-down parts and just-in-time components moved nationwide, around the clock, to keep production lines running and orders on time." },
];

const benefits = [
  { n: "01", text: "Streamlined invoicing with 30-day payment terms" },
  { n: "02", text: "Faster quote response, no repeated forms" },
  { n: "03", text: "Priority support and dedicated account access" },
  { n: "04", text: "Full transparency and account control" },
];

// Answers verbatim from contentplan.md — same source of truth as the homepage
// FAQ. Q2 is the verified "No" (dedicated transport only), not the design's "Yes".
const faqs = [
  { q: "What is a dedicated courier service?", a: "A dedicated courier service means that a vehicle and driver are assigned exclusively to your consignment. Your goods are collected and delivered direct — without entering a sorting depot, without being co-loaded with other cargo, and without any unscheduled stops between collection and delivery. You have a single point of contact throughout." },
  { q: "Do you offer overnight, next day, or 2-3 day delivery?", a: "No. Ours is a dedicated transport service only. We do not operate a parcel network or groupage service. However, we can collect on a specified day and time and deliver the following day if required, as a fully dedicated consignment." },
  { q: "Do you have goods in transit insurance?", a: "Yes. All consignments are covered by our Goods in Transit (GIT) insurance up to £30,000 in value. For higher-value consignments, we can arrange additional coverage on an ad hoc basis through our insurance provider. Please mention high-value goods at the time of booking." },
  { q: "Do you handle customs clearance?", a: "Yes. Our team can assist with or manage the full customs process for UK-EU shipments, including EORI registration guidance, commodity code verification, commercial invoice preparation, and incoterm advice." },
  { q: "How quickly can you collect?", a: "For van bookings, we aim to have a vehicle at the collection point within one hour of booking confirmation. Larger vehicles (lorries, specialist equipment) have variable lead times — contact us for an accurate ETA based on your requirement and location." },
  { q: "Do you do pallet deliveries?", a: "We do not operate a pallet network (groupage service). However, we can collect and deliver any number of pallets using dedicated vehicles. Your pallets travel on a single vehicle without entering a shared pallet depot." },
  { q: "How do I set up a trading account?", a: "Complete the trading account application on our website. Once approved, you have access to streamlined booking, 30-day payment terms, and priority support. Most applications are processed within one business day." },
];

const footerCols = [
  { title: "SERVICES", links: ["Same Day UK", "European Transport", "Temperature Controlled", "Hazardous Freight", "HIAB & Crane"] },
  // Overnight / Next Day / Economy removed — the business does not run those.
  { title: "DELIVERY", links: ["Same Day Delivery", "Timed Delivery", "Multi-Drop Delivery", "Vehicle & Driver Hire", "2 Man Team Delivery"] },
  { title: "INDUSTRIES", links: ["Pharmaceutical", "Aerospace & Aviation", "Retail & E-Commerce", "Construction", "Events & Exhibitions"] },
  { title: "COMPANY", links: ["About Us", "Our Team", "Careers", "Contact", "Resources"] },
];

const TrustStar = () => (
  <span style={{ display: "inline-flex", width: 15, height: 15, color: "#00b67a" }}>
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="m12 2 3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" />
    </svg>
  </span>
);

const ArrowUpRight = ({ color }: { color: string }) => (
  <span style={{ display: "inline-flex", width: 18, height: 18, color }}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  </span>
);

const ArrowRight = ({ color, opacity = "1" }: { color: string; opacity?: string }) => (
  <span style={{ display: "inline-flex", width: 18, height: 18, color, opacity }}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  </span>
);

const mono = { fontFamily: "var(--font-mono), monospace" } as const;
const display = { fontFamily: "var(--font-grotesk), sans-serif" } as const;
const wrap = { maxWidth: 1360, margin: "0 auto" } as const;

export default function V2Page() {
  const [activeIndustry, setActiveIndustry] = useState(1);
  const [tIndex, setTIndex] = useState(2); // default to a full quote (Buteline UK)
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [showPill, setShowPill] = useState(true);

  const activeSector = industries[activeIndustry];
  const activeReview = reviews[tIndex];

  return (
    <div className="v2-root" id="top" style={{ width: "100%", overflowX: "hidden" }}>
      <style>{`
        .v2-root a { color: ${O}; text-decoration: none; }
        .v2-root a:hover { color: #d13c11; }
        .v2-root ::selection { background: ${O}; color: #fff; }
        .v2-root .v2-svc:hover { background: #faf3ef; }
        .v2-root .v2-city:hover { background: #122135; }
        @keyframes v2-tape { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes v2-pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.25; } }
        @media (prefers-reduced-motion: reduce) {
          .v2-root [data-anim] { animation: none !important; }
        }
      `}</style>

      {/* UTILITY BAR */}
      <div style={{ background: NAVY, color: "#93a0b0" }}>
        <div style={{ ...wrap, padding: "9px 32px", display: "flex", flexWrap: "wrap", gap: "8px 24px", alignItems: "center", justifyContent: "space-between", ...mono, fontSize: 12, letterSpacing: "0.06em" }}>
          <span style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <span data-anim style={{ width: 7, height: 7, borderRadius: "50%", background: O, animation: "v2-pulse 1.8s ease-in-out infinite" }} />
            24/7 DISPATCH · ONLINE
          </span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px", alignItems: "center" }}>
            <a href="tel:03300430093" style={{ color: "#dfe5ec" }}>T · 0330 043 0093</a>
            <a href="mailto:transport@samedayscourier.com" style={{ color: "#dfe5ec" }}>E · transport@samedayscourier.com</a>
          </div>
        </div>
      </div>

      {/* NAV */}
      <header style={{ position: "sticky", top: 0, zIndex: 40, background: "rgba(250,248,243,0.92)", backdropFilter: "blur(10px)", borderBottom: "1px solid #e6e2d8" }}>
        <nav style={{ ...wrap, padding: "18px 32px", display: "flex", flexWrap: "wrap", gap: "16px 28px", alignItems: "center", justifyContent: "space-between" }}>
          <a href="#top" style={{ ...display, fontWeight: 700, fontSize: 22, letterSpacing: "-0.01em", color: NAVY, display: "flex", alignItems: "center", gap: 2 }}>
            SAMEDAY<span style={{ color: O }}>COURIER</span><span style={{ color: O }}>.</span>
          </a>
          <ul style={{ display: "flex", flexWrap: "wrap", gap: 28, listStyle: "none", alignItems: "center", fontWeight: 500, fontSize: 15.5 }}>
            {navItems.map((label) => (
              <li key={label}><a href="#" style={{ color: "#3a4453" }}>{label}</a></li>
            ))}
          </ul>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <a href="#" style={{ ...mono, fontSize: 13, letterSpacing: "0.04em", color: NAVY, borderBottom: "1px solid #cbd2da", paddingBottom: 2 }}>TRACK ↗</a>
            <a href="#trading" style={{ background: O, color: "#fff", fontWeight: 600, fontSize: 15, padding: "12px 24px" }}>Get a Quote</a>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section style={{ position: "relative", background: "#FAF8F3", borderBottom: "1px solid #e6e2d8", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(90deg,#e9e4d9 1px,transparent 1px)", backgroundSize: "calc(100%/6) 100%", opacity: 0.5 }} />
        <div style={{ ...wrap, position: "relative", padding: "72px 32px 80px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(360px,1fr))", gap: 56, alignItems: "center" }}>
          <div>
            <p style={{ ...mono, fontSize: 13, letterSpacing: "0.1em", color: O, marginBottom: 26 }}>[ UK &amp; EUROPE · DEDICATED TRANSPORT ]</p>
            <h1 style={{ ...display, fontWeight: 700, lineHeight: 0.98, letterSpacing: "-0.03em", fontSize: "clamp(48px,6.5vw,90px)", marginBottom: 26 }}>
              One vehicle.<br />One job.<br /><span style={{ color: O }}>Delivered same day.</span>
            </h1>
            <p style={{ color: "#4a5462", fontSize: 19, maxWidth: 500, marginBottom: 34 }}>
              Fully dedicated same-day and European transport for freight that cannot be late. No depots, no co-loading — collection usually within the hour.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", background: "#fff", border: "1px solid #ddd6c8", boxShadow: "0 12px 34px rgba(14,27,45,0.07)" }}>
              <div style={{ flex: 1, minWidth: 180, display: "flex", alignItems: "center", gap: 10, padding: "16px 18px", borderRight: "1px solid #eae4d7" }}>
                <span style={{ ...mono, fontSize: 11, color: O }}>A</span>
                <input placeholder="Collection postcode" aria-label="Collection postcode" style={{ border: 0, outline: 0, fontFamily: "inherit", fontSize: 15, width: "100%", background: "transparent", color: NAVY }} />
              </div>
              <div style={{ flex: 1, minWidth: 180, display: "flex", alignItems: "center", gap: 10, padding: "16px 18px", borderRight: "1px solid #eae4d7" }}>
                <span style={{ ...mono, fontSize: 11, color: O }}>B</span>
                <input placeholder="Delivery postcode" aria-label="Delivery postcode" style={{ border: 0, outline: 0, fontFamily: "inherit", fontSize: 15, width: "100%", background: "transparent", color: NAVY }} />
              </div>
              <a href="#trading" style={{ background: NAVY, color: "#fff", fontWeight: 600, fontSize: 15, padding: "16px 28px", whiteSpace: "nowrap", display: "flex", alignItems: "center" }}>Get a quote →</a>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 22, ...mono, fontSize: 13, color: "#5c6675" }}>
              <TrustStar /> {RATING} / 5 · {REVIEW_COUNT} REVIEWS · TRUSTPILOT
            </div>
          </div>

          {/* dispatch panel */}
          <div style={{ background: NAVY, color: "#fff", border: "1px solid #16273d", padding: 28, boxShadow: "0 30px 60px rgba(14,27,45,0.25)", maxWidth: 460, width: "100%", justifySelf: "end" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", ...mono, fontSize: 12, letterSpacing: "0.08em", color: "#8fa0b2", marginBottom: 24 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span data-anim style={{ width: 7, height: 7, borderRadius: "50%", background: O, animation: "v2-pulse 1.6s infinite" }} />LIVE DISPATCH
              </span>
              <span>JOB #SD-4471</span>
            </div>
            <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 5 }}>
                <span style={{ width: 13, height: 13, borderRadius: "50%", background: O }} />
                <span style={{ width: 2, flex: 1, background: "repeating-linear-gradient(#3a4b62,#3a4b62 4px,transparent 4px,transparent 9px)", margin: "5px 0" }} />
                <span style={{ width: 13, height: 13, borderRadius: "50%", border: `2px solid ${O}`, background: NAVY }} />
              </div>
              <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 22 }}>
                <div>
                  <div style={{ ...mono, fontSize: 11, color: "#8fa0b2", letterSpacing: "0.06em" }}>COLLECTION · 09:12</div>
                  <div style={{ ...display, fontWeight: 600, fontSize: 19 }}>London · EC1</div>
                </div>
                <div>
                  <div style={{ ...mono, fontSize: 11, color: "#8fa0b2", letterSpacing: "0.06em" }}>DELIVERY · ETA 12:40</div>
                  <div style={{ ...display, fontWeight: 600, fontSize: 19 }}>Manchester · M1</div>
                </div>
              </div>
            </div>
            <div style={{ borderTop: "1px solid #22344c", paddingTop: 18, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, ...mono, fontSize: 12, color: "#b7c1cd" }}>
              <div><span style={{ color: "#6f7f92" }}>DISTANCE</span><br /><span style={{ fontSize: 15, color: "#fff" }}>212 mi</span></div>
              <div><span style={{ color: "#6f7f92" }}>MODE</span><br /><span style={{ fontSize: 15, color: "#fff" }}>Direct · no co-load</span></div>
              <div><span style={{ color: "#6f7f92" }}>VEHICLE</span><br /><span style={{ fontSize: 15, color: "#fff" }}>LWB Sprinter</span></div>
              <div><span style={{ color: "#6f7f92" }}>STATUS</span><br /><span style={{ fontSize: 15, color: O }}>In transit</span></div>
            </div>
          </div>
        </div>

        {/* ticker */}
        <div style={{ borderTop: "1px solid #e6e2d8", background: NAVY, overflow: "hidden" }}>
          <div data-anim style={{ display: "flex", width: "max-content", animation: "v2-tape 32s linear infinite" }}>
            {[...marquee, ...marquee].map((m, i) => (
              <span key={i} style={{ display: "flex", alignItems: "center", gap: 26, padding: "0 26px", height: 50, ...mono, fontSize: 13, letterSpacing: "0.06em", color: "#b7c1cd", whiteSpace: "nowrap" }}>
                {m}<span style={{ color: O }}>/</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ background: "#FAF8F3", borderBottom: "1px solid #e6e2d8" }}>
        <div style={{ ...wrap, padding: "0 32px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))" }}>
          {stats.map((st) => (
            <div key={st.tag} style={{ padding: "48px 28px 44px", borderRight: "1px solid #e6e2d8" }}>
              <div style={{ ...mono, fontSize: 12, letterSpacing: "0.08em", color: O, marginBottom: 16 }}>{st.tag}</div>
              <div style={{ ...display, fontWeight: 700, fontSize: "clamp(40px,4.4vw,58px)", lineHeight: 0.9, fontVariantNumeric: "tabular-nums" }}>{st.value}</div>
              <div style={{ color: "#5c6675", fontSize: 15, marginTop: 12 }}>{st.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* WHAT WE MOVE */}
      <section id="what-we-move" style={{ background: "#FAF8F3", padding: "92px 0" }}>
        <div style={{ ...wrap, padding: "0 32px" }}>
          <SectionKicker text="01 / WHAT WE MOVE" line="#e0dbcd" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 24, alignItems: "end", marginBottom: 44 }}>
            <h2 style={{ ...display, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.02, fontSize: "clamp(38px,4.6vw,62px)" }}>Transport services</h2>
            <p style={{ color: "#5c6675", fontSize: 17, maxWidth: 480 }}>Dedicated capability for urgent and specialist loads across the UK and Europe — one vehicle to one job, no co-loading, tracked end to end.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 1, background: "#e6e2d8", border: "1px solid #e6e2d8" }}>
            <a href="#" style={{ gridColumn: "span 2", minWidth: 280, position: "relative", background: NAVY, color: "#fff", padding: 34, minHeight: 280, display: "flex", flexDirection: "column", justifyContent: "space-between", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(115deg,#132339,#132339 12px,#182b45 12px,#182b45 24px)", opacity: 0.6 }} />
              <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <span style={{ ...mono, fontSize: 13, color: O }}>SVC-01</span>
                <span style={{ ...mono, fontSize: 11, color: "#8fa0b2", letterSpacing: "0.08em" }}>FEATURED</span>
              </div>
              <div style={{ position: "relative" }}>
                <h3 style={{ ...display, fontWeight: 600, fontSize: 30, marginBottom: 10 }}>Same Day Courier UK</h3>
                <p style={{ color: "#b7c1cd", fontSize: 16, maxWidth: 420 }}>Dedicated UK delivery, one vehicle and one job — collected and driven direct to destination, usually within the hour.</p>
                <span style={{ display: "inline-flex", marginTop: 20, ...mono, fontSize: 13, color: O }}>Explore service →</span>
              </div>
            </a>
            {servicesRest.map((s) => (
              <a key={s.code} href="#" className="v2-svc" style={{ background: "#fff", padding: 30, minHeight: 230, display: "flex", flexDirection: "column", justifyContent: "space-between", border: 0, transition: "background 0.15s" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <span style={{ ...mono, fontSize: 13, color: O }}>{s.code}</span>
                  <ArrowUpRight color={NAVY} />
                </div>
                <div>
                  <h3 style={{ ...display, fontWeight: 600, fontSize: 22, marginBottom: 8, color: NAVY }}>{s.title}</h3>
                  <p style={{ color: "#6a7382", fontSize: 15 }}>{s.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE DELIVER */}
      <section style={{ background: NAVY, color: "#fff", padding: "92px 0" }}>
        <div style={{ ...wrap, padding: "0 32px" }}>
          <SectionKicker text="02 / FROM BRIEF TO PROOF" line="#22344c" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 56, alignItems: "start" }}>
            <div style={{ position: "sticky", top: 110 }}>
              <h2 style={{ ...display, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.02, fontSize: "clamp(38px,4.6vw,62px)", marginBottom: 22 }}>How we deliver</h2>
              <p style={{ color: "#b7c1cd", fontSize: 17, maxWidth: 420, marginBottom: 30 }}>A clear chain from booking to destination: one suitable vehicle, assigned to one job, driven direct without co-loading and closed with proof of delivery.</p>
              <a href="tel:03300430093" style={{ ...mono, fontSize: 14, letterSpacing: "0.04em", color: "#fff", borderBottom: `2px solid ${O}`, paddingBottom: 6 }}>CALL · 0330 043 0093</a>
            </div>
            <div>
              {steps.map((p, i) => (
                <div key={p.n} style={{ display: "flex", gap: 24, paddingBottom: 34 }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <span style={{ width: 46, height: 46, borderRadius: "50%", border: `1.5px solid ${O}`, color: O, display: "flex", alignItems: "center", justifyContent: "center", ...mono, fontSize: 14, flexShrink: 0 }}>{p.n}</span>
                    {i < steps.length - 1 && <span style={{ width: 1.5, flex: 1, background: "#22344c", marginTop: 8 }} />}
                  </div>
                  <div style={{ paddingTop: 6 }}>
                    <h3 style={{ ...display, fontWeight: 600, fontSize: 22, marginBottom: 8 }}>{p.title}</h3>
                    <p style={{ color: "#9fabb9", fontSize: 16, maxWidth: 520 }}>{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section style={{ background: "#FAF8F3", padding: "92px 0" }}>
        <div style={{ ...wrap, padding: "0 32px" }}>
          <SectionKicker text="03 / WHO WE MOVE FOR" line="#e0dbcd" />
          <h2 style={{ ...display, fontWeight: 600, letterSpacing: "-0.02em", fontSize: "clamp(38px,4.6vw,62px)", marginBottom: 44 }}>Industries we serve</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 48, alignItems: "start" }}>
            <div style={{ borderTop: "1px solid #e0dbcd" }}>
              {industries.map((ind, i) => {
                const active = i === activeIndustry;
                return (
                  <button key={ind.name} onClick={() => setActiveIndustry(i)} style={{ width: "100%", textAlign: "left", background: active ? "#fff" : "transparent", border: 0, borderBottom: "1px solid #e0dbcd", padding: "22px 18px", cursor: "pointer", display: "flex", alignItems: "center", gap: 20 }}>
                    <span style={{ ...mono, fontSize: 13, color: active ? O : "#a49b86", minWidth: 30 }}>{String(i + 1).padStart(2, "0")}</span>
                    <span style={{ flex: 1, ...display, fontWeight: 600, fontSize: 22, color: active ? O : NAVY }}>{ind.name}</span>
                    <ArrowRight color={O} opacity={active ? "1" : "0"} />
                  </button>
                );
              })}
            </div>
            <div style={{ background: NAVY, color: "#fff", padding: 40, position: "sticky", top: 110 }}>
              <div style={{ ...mono, fontSize: 12, letterSpacing: "0.08em", color: O, marginBottom: 18 }}>{String(activeIndustry + 1).padStart(2, "0")} · SECTOR BRIEF</div>
              <h3 style={{ ...display, fontWeight: 600, fontSize: 30, marginBottom: 16 }}>{activeSector.name}</h3>
              <p style={{ color: "#b7c1cd", fontSize: 17, marginBottom: 28 }}>{activeSector.long}</p>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 14, borderTop: "1px solid #22344c", paddingTop: 24, marginBottom: 26 }}>
                <span style={{ ...display, fontWeight: 700, fontSize: 52, lineHeight: 0.9, color: O }}>60+</span>
                <span style={{ color: "#9fabb9", fontSize: 15, paddingBottom: 6 }}>industries served over six decades</span>
              </div>
              <a href="#" style={{ display: "inline-block", background: O, color: "#fff", fontWeight: 600, fontSize: 15, padding: "14px 26px", marginRight: 10 }}>Talk about your sector</a>
              <a href="#" style={{ ...mono, fontSize: 13, color: "#fff", borderBottom: "1px solid #34465e", paddingBottom: 3 }}>ALL INDUSTRIES →</a>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ background: "#fff", borderTop: "1px solid #e6e2d8", borderBottom: "1px solid #e6e2d8", padding: "92px 0" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 32px", textAlign: "center" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, ...mono, fontSize: 12, letterSpacing: "0.08em", color: O, marginBottom: 34 }}>
            <TrustStar /> 04 / RATED {RATING} · {REVIEW_COUNT} REVIEWS
          </div>
          <blockquote style={{ ...display, fontWeight: 500, letterSpacing: "-0.02em", lineHeight: 1.18, fontSize: "clamp(26px,3.6vw,44px)", color: NAVY, marginBottom: 34 }}>
            &ldquo;{activeReview.quote}&rdquo;
          </blockquote>
          <div style={{ color: O, letterSpacing: 4, fontSize: 18, marginBottom: 10 }}>★★★★★</div>
          <div style={{ ...display, fontWeight: 600, fontSize: 18 }}>{activeReview.name}</div>
          <div style={{ ...mono, fontSize: 12, color: "#8a94a2", marginBottom: 38 }}>VIA TRUSTPILOT</div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
            {reviews.map((r, i) => {
              const active = i === tIndex;
              return (
                <button key={r.name} onClick={() => setTIndex(i)} style={{ ...mono, fontSize: 12, letterSpacing: "0.04em", border: `1px solid ${active ? O : "#ddd6c8"}`, background: active ? O : "transparent", color: active ? "#fff" : "#6a7382", padding: "9px 16px", cursor: "pointer" }}>
                  {r.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ACROSS THE UK */}
      <CoverageSection eyebrow="05 / COVERAGE" />

      {/* TRADING ACCOUNT */}
      <section id="trading" style={{ background: O, color: "#fff", padding: "88px 0" }}>
        <div style={{ ...wrap, padding: "0 32px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 32 }}>
            <span style={{ ...mono, fontSize: 13, letterSpacing: "0.08em", color: "#fff" }}>06 / TRADING ACCOUNT</span>
            <span style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.35)" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 48, alignItems: "center" }}>
            <div>
              <h2 style={{ ...display, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.02, fontSize: "clamp(38px,4.8vw,66px)", marginBottom: 22 }}>Set up a trading account today</h2>
              <p style={{ fontSize: 19, color: "#ffe4da", maxWidth: 480, marginBottom: 34 }}>Book in seconds, settle monthly. A trading account removes the paperwork from urgent transport so your team can just get the job moving.</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
                <a href="#" style={{ background: "#fff", color: O, fontWeight: 600, fontSize: 15, padding: "16px 28px" }}>Open a trading account</a>
                <a href="#" style={{ border: "1.5px solid rgba(255,255,255,0.7)", color: "#fff", fontWeight: 600, fontSize: 15, padding: "15px 28px" }}>Talk to us first</a>
              </div>
            </div>
            <div style={{ background: "rgba(14,27,45,0.14)", border: "1px solid rgba(255,255,255,0.3)", padding: 8 }}>
              {benefits.map((b) => (
                <div key={b.n} style={{ display: "flex", alignItems: "center", gap: 16, padding: "20px 22px", borderBottom: "1px solid rgba(255,255,255,0.18)" }}>
                  <span style={{ ...mono, fontSize: 12, color: "#fff", opacity: 0.7, minWidth: 28 }}>{b.n}</span>
                  <span style={{ flex: 1, fontSize: 17.5, color: "#fff" }}>{b.text}</span>
                  <span style={{ display: "inline-flex", width: 20, height: 20, color: "#fff" }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: "#FAF8F3", padding: "92px 0" }}>
        <div style={{ ...wrap, padding: "0 32px" }}>
          <SectionKicker text="07 / COMMON QUESTIONS" line="#e0dbcd" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 48, alignItems: "start" }}>
            <div style={{ position: "sticky", top: 110 }}>
              <h2 style={{ ...display, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.02, fontSize: "clamp(36px,4.4vw,56px)", marginBottom: 22 }}>Frequently asked questions</h2>
              <p style={{ color: "#5c6675", fontSize: 17, maxWidth: 380, marginBottom: 30 }}>Everything customers usually ask before their first booking. Still not sure? Our team is on the phone 24/7.</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
                <a href="#trading" style={{ background: O, color: "#fff", fontWeight: 600, fontSize: 15, padding: "14px 24px" }}>Request a quote</a>
                <a href="tel:03300430093" style={{ border: `1.5px solid ${NAVY}`, color: NAVY, fontWeight: 600, fontSize: 15, padding: "13px 24px" }}>0330 043 0093</a>
              </div>
            </div>
            <div style={{ borderTop: "1px solid #e0dbcd" }}>
              {faqs.map((f, i) => {
                const open = i === openFaq;
                return (
                  <div key={f.q} style={{ borderBottom: "1px solid #e0dbcd" }}>
                    <button onClick={() => setOpenFaq(open ? -1 : i)} aria-expanded={open} style={{ width: "100%", background: "transparent", border: 0, padding: "24px 4px", display: "flex", alignItems: "center", gap: 18, cursor: "pointer", textAlign: "left" }}>
                      <span style={{ ...mono, fontSize: 12, color: O, minWidth: 32 }}>Q{i + 1}</span>
                      <span style={{ flex: 1, ...display, fontWeight: 600, fontSize: 19, color: NAVY }}>{f.q}</span>
                      <span style={{ fontSize: 22, color: O, lineHeight: 1, flexShrink: 0 }}>{open ? "−" : "+"}</span>
                    </button>
                    {open && <p style={{ color: "#5a6472", fontSize: 16.5, lineHeight: 1.65, padding: "0 0 26px 50px" }}>{f.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: NAVY, color: "#b7c1cd", padding: "68px 0 36px" }}>
        <div style={{ ...wrap, padding: "0 32px" }}>
          <div style={{ ...display, fontWeight: 700, fontSize: "clamp(44px,8vw,120px)", letterSpacing: "-0.03em", color: "#16273d", lineHeight: 0.9, marginBottom: 48 }}>SAMEDAY<span style={{ color: O }}>.</span></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 44, paddingBottom: 48, borderBottom: "1px solid #22344c" }}>
            <div style={{ minWidth: 220 }}>
              <p style={{ color: "#8fa0b2", fontSize: 15.5, maxWidth: 280, marginBottom: 22 }}>Fully dedicated same-day and European transport across the UK. One vehicle, one job — collection usually within the hour, 24/7.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 9, ...mono, fontSize: 13 }}>
                <a href="tel:03300430093" style={{ color: "#e8edf3" }}>T · 0330 043 0093</a>
                <a href="mailto:transport@samedayscourier.com" style={{ color: "#e8edf3" }}>E · transport@samedayscourier.com</a>
              </div>
            </div>
            {footerCols.map((col) => (
              <div key={col.title}>
                <h4 style={{ ...mono, fontSize: 12, letterSpacing: "0.08em", color: O, marginBottom: 20 }}>{col.title}</h4>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                  {col.links.map((lk) => (
                    <li key={lk}><a href="#" style={{ color: "#9fabb9", fontSize: 15 }}>{lk}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div style={{ paddingTop: 26, display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "space-between", ...mono, fontSize: 12, color: "#6f7f92", letterSpacing: "0.04em" }}>
            <span>© 2026 SAME DAY COURIER LTD</span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
              <a href="#" style={{ color: "#9fabb9" }}>PRIVACY</a>
              <a href="#" style={{ color: "#9fabb9" }}>TERMS</a>
              <a href="#" style={{ color: "#9fabb9" }}>COOKIES</a>
            </div>
          </div>
        </div>
      </footer>

      {/* status pill */}
      {showPill && (
        <div style={{ position: "fixed", bottom: 22, right: 22, zIndex: 60, background: NAVY, color: "#fff", border: "1px solid #22344c", boxShadow: "0 14px 40px rgba(0,0,0,0.3)", padding: "12px 16px", display: "flex", alignItems: "center", gap: 12, ...mono, fontSize: 12, letterSpacing: "0.04em" }}>
          <span data-anim style={{ width: 8, height: 8, borderRadius: "50%", background: "#00b67a", animation: "v2-pulse 1.6s infinite" }} />
          <span>LIVE · {RATING} TRUSTPILOT</span>
          <button onClick={() => setShowPill(false)} aria-label="Dismiss" style={{ background: "transparent", border: 0, color: "#6f7f92", cursor: "pointer", fontSize: 14, lineHeight: 1 }}>✕</button>
        </div>
      )}
    </div>
  );
}

function SectionKicker({ text, line }: { text: string; line: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 14 }}>
      <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 13, letterSpacing: "0.08em", color: "#F5471C" }}>{text}</span>
      <span style={{ flex: 1, height: 1, background: line }} />
    </div>
  );
}
