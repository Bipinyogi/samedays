import Link from "next/link";

/**
 * The "Get a Quote" block contentplan.md repeats at the foot of every service
 * page (e.g. line 148). Copy is the doc's, lightly parameterised.
 */
export default function QuoteCta({
  heading = "Get a Quote",
  body = "For an immediate quote, call us on 0330 043 0093. Alternatively, complete the online quote request form and one of our transport team will respond promptly. For regular users, a trading account removes the need to request quotes per job and provides access to 30-day payment terms.",
}: {
  heading?: string;
  body?: string;
}) {
  return (
    <section className="bg-warm-bg py-20">
      <div className="container">
        <h2 className="font-display text-3xl font-bold uppercase text-navy lg:text-4xl">
          {heading}
        </h2>
        <p className="mt-4 max-w-2xl text-navy/70">{body}</p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/request-a-quote" className="btn-primary">
            Request a Quote
          </Link>
          <a href="tel:03300430093" className="btn-outline-dark">
            0330 043 0093
          </a>
          <Link href="/trading-account-application" className="btn-outline-dark">
            Open a Trading Account
          </Link>
        </div>
      </div>
    </section>
  );
}
