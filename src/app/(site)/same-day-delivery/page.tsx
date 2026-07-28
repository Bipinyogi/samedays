import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import QuoteCta from "@/components/sections/QuoteCta";
import FaqAccordion, { type FaqItem } from "@/components/FaqAccordion";
import { serviceSchema, faqSchema, jsonLd, SITE_URL } from "@/lib/schema";

// Copy is verbatim from contentplan.md lines 630-699. Client's own approved
// wording — carries commercial claims (no cut-off, 24/7/365). Do not paraphrase.

export const metadata: Metadata = {
  title:
    "Same Day Delivery Service UK — Dedicated, Direct, 24/7 | Same Day Courier",
  description:
    "Same day delivery anywhere in the UK. Dedicated vehicle and driver, collection within the hour, delivered direct with no co-loading. GIT insurance to £30,000. Get a quote today.",
  alternates: { canonical: `${SITE_URL}/same-day-delivery` },
};

const process = [
  {
    step: "Book",
    body: "Call us directly or request a quote online. Provide the collection and delivery addresses, a description of the goods, and the required vehicle size. We will confirm availability and price, typically within minutes.",
  },
  {
    step: "Collect",
    body: "A vehicle is dispatched to your collection point. For vans, we aim to arrive within one hour of booking confirmation. Our driver will contact you on approach.",
  },
  {
    step: "Transit",
    body: "Your consignment is secured on the vehicle and the driver proceeds directly to the delivery destination. No depot stops. No co-loading.",
  },
  {
    step: "Deliver and Confirm",
    body: "The consignment is delivered and signed for. You receive a proof of delivery by email on completion.",
  },
];

const vehicles = [
  "Small vans (suitable for documents, parcels, small electronics)",
  "Medium vans and Transits",
  "Luton vans with tail lift",
  "3.5 tonne vans",
  "7.5 tonne lorries",
  "18-tonne and artic vehicles",
  "Specialist vehicles (HIAB, Moffett, flatbed, temperature-controlled)",
];

const faqs: FaqItem[] = [
  {
    question: "How is same day delivery different from next day delivery?",
    answer:
      "Same day delivery means your consignment is collected and delivered on the same day. Next day delivery (typically via a parcel network) means your item enters a shared delivery system, passes through sorting depots, and is scheduled for delivery the following day. Same day dedicated delivery is faster, more secure, and does not involve shared handling.",
  },
  {
    question: "What is the cut-off time for same day delivery?",
    answer:
      "There is no cut-off time. We operate 24 hours a day, 7 days a week, 365 days a year. You can book a collection at any time of day or night.",
  },
];

const related = [
  { name: "Same Day UK", href: "/same-day-uk" },
  { name: "Timed Delivery", href: "/timed-delivery" },
  { name: "Vans & Lorries", href: "/vans-and-lorries" },
  { name: "Trading Account", href: "/trading-account-application" },
];

export default function SameDayDeliveryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          serviceSchema({
            name: "Same Day Delivery",
            description:
              "Same day delivery anywhere in the UK on a dedicated vehicle. Collection within the hour, delivered direct with no co-loading or depot transit.",
            path: "/same-day-delivery",
          }),
        )}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(faqSchema(faqs))}
      />

      <PageHero
        title="Same Day Delivery — Your Load, One Vehicle, Delivered Direct"
        trail={[{ name: "Same Day Delivery", path: "/same-day-delivery" }]}
      />

      <section className="bg-white py-20">
        <div className="container">
          <div className="max-w-3xl space-y-5 text-lg text-navy/70">
          <p>
            The difference between our same day delivery service and a standard
            courier is simple: your consignment is the only thing on the vehicle.
            From the moment it is collected, it travels directly to the delivery
            destination without entering a depot, being transferred to another
            driver, or sharing space with another load.
          </p>
          <p>
            This is what &ldquo;dedicated&rdquo; means. It is faster, more
            secure, and gives you and your recipient a direct point of contact
            throughout — rather than a tracking number and a scan update from a
            regional warehouse.
          </p>
        </div>
        </div>
      </section>

      <section className="bg-warm-bg py-20">
        <div className="container">
          <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold uppercase text-navy lg:text-4xl">
            The Delivery Process
          </h2>

          <ol className="mt-8 border-t border-warm-border">
            {process.map((item, i) => (
              <li
                key={item.step}
                className="flex gap-5 border-b border-warm-border py-6"
              >
                <span
                  aria-hidden="true"
                  className="shrink-0 font-display text-2xl font-bold leading-none text-orange"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold uppercase text-navy">
                    {item.step}
                  </h3>
                  <p className="mt-1 text-navy/70">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container">
          <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold uppercase text-navy lg:text-4xl">
            What Counts as Same Day?
          </h2>
          <div className="mt-5 space-y-5 text-navy/70">
            <p>
              A same day delivery with us means your consignment is collected and
              delivered on the same calendar day — in most cases within a few
              hours of booking. We do not operate a next-day service or a
              scheduled overnight network. Every booking is dispatched as quickly
              as possible from the point of confirmation.
            </p>
            <p>
              Same day does not mean a cut-off window. If you need to book at 11pm
              for a midnight collection, we will do it. If you need a Sunday
              delivery for a Monday production deadline, we will do it.
            </p>
          </div>
        </div>
        </div>
      </section>

      <section className="bg-warm-bg py-20">
        <div className="container">
          <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold uppercase text-navy lg:text-4xl">
            Vehicle Options
          </h2>
          <p className="mt-4 text-navy/70">
            The right vehicle depends on the size and weight of your consignment.
            We operate:
          </p>
          <ul className="mt-6 space-y-3">
            {vehicles.map((item) => (
              <li key={item} className="flex gap-3 text-navy/70">
                <span aria-hidden="true" className="mt-2 h-px w-4 shrink-0 bg-orange" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container">
          <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold uppercase text-navy lg:text-4xl">
            Common Questions
          </h2>
          <div className="mt-8">
            <FaqAccordion items={faqs} defaultOpen={null} />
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
