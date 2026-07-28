import Link from "next/link";

const services = [
  { name: "Same Day UK", href: "/same-day-uk" },
  { name: "European Transport", href: "/european-dedicated-transport" },
  { name: "Temperature Controlled", href: "/temperature-controlled-transport" },
  { name: "Hazardous Freight ADR", href: "/hazardous-freight" },
  { name: "HIAB Crane & Moffett", href: "/hiab-crane-and-moffett" },
  { name: "Aircraft on Ground AOG", href: "/aircraft-on-ground-aog" },
  { name: "FORS Transport", href: "/fors-transport" },
];

const delivery = [
  { name: "Same Day Delivery", href: "/same-day-delivery" },
  { name: "Timed Delivery", href: "/timed-delivery" },
  { name: "Multi-Drop Delivery", href: "/multi-drops-delivery" },
  { name: "Vehicle & Driver Hire", href: "/vehicle-driver-day-hire" },
  { name: "2 Man Team Delivery", href: "/2-man-team-delivery" },
];

const industries = [
  { name: "Pharmaceutical", href: "/industries/pharmaceutical" },
  { name: "Aerospace & Aviation", href: "/industries/aerospace-aviation" },
  { name: "Construction", href: "/industries/construction" },
  { name: "Retail & E-Commerce", href: "/industries/retail-ecommerce" },
  { name: "Film & Productions", href: "/industries/film-productions" },
  { name: "Events & Exhibitions", href: "/industries/events-exhibitions" },
  { name: "Manufacturing", href: "/industries/manufacturing" },
];

const company = [
  { name: "About Us", href: "/about" },
  { name: "Our Team", href: "/our-team" },
  { name: "Our Vehicles", href: "/vans-and-lorries" },
  { name: "Blog", href: "/blog" },
  { name: "FAQs", href: "/faq" },
  { name: "Trading Account", href: "/trading-account-application" },
  { name: "Contact Us", href: "/contact" },
];

const cities = [
  "London",
  "Manchester",
  "Birmingham",
  "Leeds",
  "Bristol",
  "Edinburgh",
  "Glasgow",
  "Liverpool",
  "Nottingham",
  "Sheffield",
  "Cardiff",
  "Newcastle",
];

const legal = [
  { name: "Terms of Carriage", href: "/terms-of-carriage" },
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Opening Hours", href: "/opening-hours" },
];

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  width: 14,
  height: 14,
  className: "mt-0.5 shrink-0",
  "aria-hidden": true,
};

function LinkColumn({
  heading,
  links,
}: {
  heading: string;
  links: { name: string; href: string }[];
}) {
  return (
    <div>
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
        {heading}
      </h2>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-white/50 transition-colors hover:text-orange"
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy pb-8 pt-16 text-white">
      <div className="container">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="font-display text-xl font-bold uppercase">
              <span className="text-white">Same Day</span>{" "}
              <span className="text-orange">Courier</span>
            </Link>

            <p className="mb-6 mt-3 max-w-xs text-sm text-white/50">
              Fully dedicated transport &amp; delivery across the UK &amp;
              Europe. Available 24/7.
            </p>

            <address className="space-y-3 not-italic">
              <a
                href="tel:03300430093"
                className="flex items-start gap-2 text-sm text-white/50 transition-colors hover:text-orange"
              >
                <svg {...iconProps}>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                0330 043 0093
              </a>

              <a
                href="mailto:transport@samedayscourier.com"
                className="flex items-start gap-2 text-sm text-white/50 transition-colors hover:text-orange"
              >
                <svg {...iconProps}>
                  <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
                  <path d="M22 6l-10 7L2 6" />
                </svg>
                transport@samedayscourier.com
              </a>

              <p className="flex items-start gap-2 text-sm text-white/50">
                <svg {...iconProps}>
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>
                  20 Wenlock Road
                  <br />
                  London
                  <br />
                  N1 7GU
                </span>
              </p>
            </address>
          </div>

          <LinkColumn heading="Services" links={services} />
          <LinkColumn heading="Delivery" links={delivery} />
          <LinkColumn heading="Industries" links={industries} />
          <LinkColumn heading="Company" links={company} />
        </div>

        <div className="mb-8 mt-12 border-t border-white/10 pt-8">
          <h2 className="mb-4 text-xs uppercase tracking-widest text-white/30">
            Service Locations
          </h2>
          <ul className="flex flex-wrap gap-2">
            {cities.map((city) => (
              <li key={city}>
                <Link
                  href={`/locations/same-day-courier-${city.toLowerCase()}`}
                  className="block border border-white/10 px-3 py-1 text-xs text-white/40 transition-colors hover:border-orange/30 hover:text-orange"
                >
                  {city}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-white/30">
            © {year} Same Day Courier. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legal.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-xs text-white/30 transition-colors hover:text-white/60"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
