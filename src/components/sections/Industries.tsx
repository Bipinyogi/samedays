import Link from "next/link";

const industries = [
  {
    title: "Retail & E-Commerce",
    description: "Stock rebalancing, store replenishment and urgent customer orders.",
    slug: "retail-ecommerce",
  },
  {
    title: "Pharmaceutical",
    description: "Temperature-controlled, fully traceable medical and clinical freight.",
    slug: "pharmaceutical",
  },
  {
    title: "Aerospace & Aviation",
    description: "AOG parts moved immediately to get grounded aircraft back in service.",
    slug: "aerospace-aviation",
  },
  {
    title: "Construction",
    description: "Plant, materials and HIAB offloads delivered to site on your slot.",
    slug: "construction",
  },
  {
    title: "Events & Exhibitions",
    description: "Timed delivery to venues and stands, with tight build-up windows met.",
    slug: "events-exhibitions",
  },
  {
    title: "Film & Productions",
    description: "Kit, props and set pieces moved between locations at short notice.",
    slug: "film-productions",
  },
  {
    title: "Printing & Advertising",
    description: "Print runs, POS and campaign material delivered ahead of deadline.",
    slug: "printing-advertising",
  },
  {
    title: "Manufacturing",
    description: "Line-down parts and JIT components kept moving around the clock.",
    slug: "manufacturing",
  },
  {
    title: "Transport & Haulage",
    description: "Overflow capacity and rescue work for hauliers and freight forwarders.",
    slug: "transport-haulage",
  },
];

export default function Industries() {
  return (
    <section className="bg-warm-bg py-16">
      <div className="container grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="section-eyebrow">Who We Move For</p>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase text-navy">
            Industries We Serve
          </h2>

          <ul className="mt-10 border-t border-warm-border">
            {industries.map((industry) => (
              <li key={industry.slug} className="border-b border-warm-border">
                <Link
                  href={`/industries/${industry.slug}`}
                  className="group flex items-baseline justify-between gap-6 py-5"
                >
                  <div>
                    <h3 className="font-display text-2xl font-semibold uppercase text-navy transition-colors group-hover:text-orange">
                      {industry.title}
                    </h3>
                    <p className="mt-1 text-sm text-navy/50">
                      {industry.description}
                    </p>
                  </div>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5 shrink-0 -translate-x-2 text-orange opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <div className="border border-warm-border bg-white p-8">
              <p className="font-display text-6xl font-bold text-orange">60+</p>
              <p className="mt-2 font-display text-xl font-semibold uppercase text-navy">
                Industries Served
              </p>
              <p className="mt-4 text-sm text-navy/60">
                Six decades of moving freight means we have almost certainly
                handled your sector, your paperwork and your deadlines before.
              </p>
              <Link
                href="/contact"
                className="btn-primary mt-6 w-full justify-center"
              >
                Talk to Us About Your Sector
              </Link>
              <Link
                href="/industries"
                className="mt-4 inline-block text-sm font-semibold text-orange hover:text-orange-dark"
              >
                All Industries →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
