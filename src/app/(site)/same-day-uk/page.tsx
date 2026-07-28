import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import QuoteCta from "@/components/sections/QuoteCta";
import { serviceSchema, jsonLd, SITE_URL } from "@/lib/schema";

// Copy is verbatim from contentplan.md lines 86-158. It is the client's own
// approved wording and carries commercial claims (£30k GIT, collection within
// the hour, 30,000+ vehicles) — do not paraphrase or "improve" it.

export const metadata: Metadata = {
  title:
    "Same Day Courier UK — Dedicated Collection Within the Hour | Same Day Courier",
  description:
    "Fully dedicated same day courier service across the UK. Collection within the hour (vans), direct delivery with no co-loading, 24/7. GIT insurance up to £30,000. Get a quote now.",
  alternates: { canonical: `${SITE_URL}/same-day-uk` },
};

const carries = [
  "Urgent business documents and legal contracts",
  "Retail stock transfers and e-commerce fulfilment",
  "Manufacturing components and production-line parts",
  "Medical supplies and pharmaceutical samples",
  "Exhibition equipment and event materials",
  "Hazardous freight (ADR-certified vehicles and drivers available)",
  "Temperature-sensitive goods (-25°C to +25°C fleet available)",
  "Abnormal and heavy loads (HIAB, crane, Moffett, flatbed available)",
];

const standards = [
  "Collection within the hour (vans, subject to vehicle availability)",
  "Fully dedicated vehicle — your load only, no co-loading",
  "GIT insurance cover up to £30,000 per consignment",
  "Higher-value cover available on request",
  "Real-time tracking and proof of delivery by email",
  "Available 24 hours, 7 days a week, 365 days a year",
  "UK mainland coverage including Scotland, Wales, and Northern Ireland",
];

const steps = [
  "A vehicle is dispatched to your collection address",
  "Your consignment is loaded and secured — exclusively on that vehicle",
  "The driver travels direct to the delivery destination via the most efficient route",
  "You receive updates after collection and a proof of delivery by email on completion",
];

const related = [
  { name: "European Dedicated Transport", href: "/european-dedicated-transport" },
  { name: "Hazardous Freight", href: "/hazardous-freight" },
  { name: "Temperature Controlled", href: "/temperature-controlled-transport" },
  { name: "Vans & Lorries", href: "/vans-and-lorries" },
  { name: "Trading Account", href: "/trading-account-application" },
  { name: "FAQs", href: "/faq" },
];

export default function SameDayUkPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          serviceSchema({
            name: "Same Day Courier UK",
            description:
              "Fully dedicated same day courier service across the UK. Collection within the hour for vans, direct delivery with no co-loading, available 24/7.",
            path: "/same-day-uk",
          }),
        )}
      />

      <PageHero
        title="Same Day Courier UK — Dedicated, Direct, and Always On Time"
        trail={[{ name: "Same Day UK", path: "/same-day-uk" }]}
      />

      <section className="bg-white py-20">
        <div className="container">
          <div className="max-w-3xl space-y-5 text-lg text-navy/70">
          <p>
            Same Day Courier operates a fully dedicated transport network across
            the UK, providing rapid, direct collection and delivery for
            businesses that cannot afford to wait. Unlike parcel networks that
            consolidate your load through sorting depots, every consignment we
            handle travels on a single, dedicated vehicle from the moment it is
            collected to the moment it arrives — no co-loading, no unscheduled
            stops, no depot delays.
          </p>
          <p>
            With access to over 30,000 vehicles operating daily across the UK,
            including vans, lorries, flatbeds, HIABs, and temperature-controlled
            units, we can respond to your requirement at any hour of the day or
            night, including weekends and bank holidays. For van bookings, we aim
            to have a vehicle at your collection point within one hour of booking
            confirmation.
          </p>
        </div>
        </div>
      </section>

      <section className="bg-warm-bg py-20">
        <div className="container">
          <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold uppercase text-navy lg:text-4xl">
            How It Works
          </h2>
          <p className="mt-4 text-navy/70">
            Booking a same day courier with us takes minutes. Call us directly,
            request a quote online, or set up a trading account for streamlined
            repeat bookings. Once confirmed, here is what happens:
          </p>

          <ol className="mt-8 space-y-4">
            {steps.map((step, i) => (
              <li key={step} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="shrink-0 font-display text-2xl font-bold leading-none text-orange"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-navy/70">{step}</span>
              </li>
            ))}
          </ol>

          <p className="mt-8 font-display text-xl font-semibold uppercase text-navy">
            No sorting hubs. No overnight depots. No third-party handoffs.
          </p>
        </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container">
          <div className="grid max-w-5xl gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold uppercase text-navy">
              What We Carry
            </h2>
            <p className="mt-4 text-navy/70">
              Our same day UK service covers a broad range of cargo, including:
            </p>
            <ul className="mt-6 space-y-3">
              {carries.map((item) => (
                <li key={item} className="flex gap-3 text-navy/70">
                  <span aria-hidden="true" className="mt-2 h-px w-4 shrink-0 bg-orange" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-3xl font-bold uppercase text-navy">
              Service Standards
            </h2>
            <ul className="mt-6 space-y-3 lg:mt-[4.25rem]">
              {standards.map((item) => (
                <li key={item} className="flex gap-3 text-navy/70">
                  <span aria-hidden="true" className="mt-2 h-px w-4 shrink-0 bg-orange" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        </div>
      </section>

      <QuoteCta />

      <section className="bg-white py-16">
        <div className="container">
          <h2 className="font-display text-xl font-semibold uppercase text-navy">
            Related
          </h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {related.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block border border-warm-border px-4 py-2 text-sm text-navy/70 transition-colors hover:border-orange hover:text-orange"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
