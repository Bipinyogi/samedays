import Link from "next/link";
import FaqAccordion, { type FaqItem } from "@/components/FaqAccordion";
import { faqSchema, jsonLd } from "@/lib/schema";

// Answers are verbatim from contentplan.md (lines 1419-1546), which is the
// source of truth for what the business actually sells. Do not paraphrase:
// these carry commercial claims (£30k GIT, collection within the hour) and
// several are deliberate "no"s that distinguish dedicated transport from a
// parcel network. Earlier hand-written versions got the overnight answer
// exactly backwards.
const faqs: FaqItem[] = [
  {
    question: "What is a dedicated courier service?",
    answer:
      "A dedicated courier service means that a vehicle and driver are assigned exclusively to your consignment. Your goods are collected and delivered direct — without entering a sorting depot, without being co-loaded with other cargo, and without any unscheduled stops between collection and delivery. You have a single point of contact throughout.",
  },
  {
    question: "Do you offer overnight, next day, or 2-3 day delivery?",
    answer:
      "No. Ours is a dedicated transport service only. We do not operate a parcel network or groupage service. However, we can collect on a specified day and time and deliver the following day if required, as a fully dedicated consignment.",
  },
  {
    question: "Do you have goods in transit insurance?",
    answer:
      "Yes. All consignments are covered by our Goods in Transit (GIT) insurance up to £30,000 in value. For higher-value consignments, we can arrange additional coverage on an ad hoc basis through our insurance provider. Please mention high-value goods at the time of booking.",
  },
  {
    question: "Do you handle customs clearance?",
    answer:
      "Yes. Our team can assist with or manage the full customs process for UK-EU shipments, including EORI registration guidance, commodity code verification, commercial invoice preparation, and incoterm advice.",
  },
  {
    question: "How quickly can you collect?",
    answer:
      "For van bookings, we aim to have a vehicle at the collection point within one hour of booking confirmation. Larger vehicles (lorries, specialist equipment) have variable lead times — contact us for an accurate ETA based on your requirement and location.",
  },
  {
    question: "Do you do pallet deliveries?",
    answer:
      "We do not operate a pallet network (groupage service). However, we can collect and deliver any number of pallets using dedicated vehicles. Your pallets travel on a single vehicle without entering a shared pallet depot.",
  },
  {
    question: "How do I set up a trading account?",
    answer:
      "Complete the trading account application on our website. Once approved, you have access to streamlined booking, 30-day payment terms, and priority support. Most applications are processed within one business day.",
  },
];

export default function FAQ() {
  return (
    <section className="bg-white py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(faqSchema(faqs))}
      />

      <div className="container grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div>
          <p className="section-eyebrow">Common Questions</p>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase text-navy">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 max-w-md text-navy/60">
            Everything customers usually ask before their first booking. If your
            question is not here, our team is on the phone 24/7.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/request-a-quote" className="btn-primary">
              Request a Quote
            </Link>
            <a href="tel:03300430093" className="btn-outline-dark">
              0330 043 0093
            </a>
          </div>
        </div>

        <FaqAccordion items={faqs} />
      </div>
    </section>
  );
}
