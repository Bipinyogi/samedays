import Link from "next/link";

const benefits = [
  "Streamlined invoicing with 30-day payment terms",
  "Faster quote response, no repeated forms",
  "Priority support and dedicated account access",
  "Full transparency and account control",
];

export default function TradingAccountCTA() {
  return (
    <section className="bg-orange py-20">
      <div className="container grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl font-bold uppercase text-white lg:text-5xl">
            Set Up a Trading Account Today
          </h2>
          <p className="mt-4 max-w-xl text-lg text-white/80">
            Book in seconds, settle monthly. A trading account removes the
            paperwork from urgent transport so your team can just get the job
            moving.
          </p>
        </div>

        <div>
          <ul className="space-y-4">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 h-5 w-5 shrink-0 text-white"
                  aria-hidden="true"
                >
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                <span className="text-white">{benefit}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/open-a-trading-account"
              className="inline-flex items-center justify-center gap-2 rounded bg-white px-6 py-3 font-display text-sm font-bold uppercase tracking-wide text-orange transition-colors hover:bg-white/90"
            >
              Open a Trading Account
            </Link>
            <Link href="/contact-us" className="btn-outline-white">
              Talk to Us First
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
