import Image from "next/image";
import Link from "next/link";
import QuoteForm from "@/components/sections/QuoteForm";
import { RATING, REVIEW_COUNT } from "@/lib/reviews";

const services = [
  { name: "Same Day UK", href: "/same-day-uk" },
  { name: "European Transport", href: "/european-dedicated-transport" },
  { name: "Temperature Controlled", href: "/temperature-controlled-transport" },
  { name: "Hazardous Freight", href: "/hazardous-freight" },
  { name: "HIAB & Crane", href: "/hiab-crane-and-moffett" },
  { name: "AOG", href: "/aircraft-on-ground-aog" },
  { name: "FORS Transport", href: "/fors-transport" },
];

function Star() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
      <path d="M10 1.5l2.47 5.28 5.53.72-4.07 3.9 1.04 5.6L10 14.3l-4.97 2.7 1.04-5.6L2 7.5l5.53-.72L10 1.5z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col justify-center overflow-hidden bg-navy pt-28">
      {/* ponytail: not mirrored — this shot already reads vehicles-left,
          clear-road-right, which is what the flip was for, and its livery is
          the right way round. Mirroring would reverse the brand text on the van. */}
      <Image
        src="/samedaycourier-hero-bg.png"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[35%_center] lg:object-center"
      />

      {/* Diagonal base wash: darkest at bottom-left, fully clear by the
          top-right so the van branding in the photo stays visible. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-tr from-navy/70 via-navy/35 via-50% to-transparent to-80%"
      />

      {/* Localized scrim protecting the left text column; fades out before
          the quote-form side so the photo stays bright on the right. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-navy/80 via-navy/40 via-30% to-transparent to-60%"
      />

      <div className="container relative grid flex-1 grid-cols-1 items-center gap-10 py-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-display text-[18px] font-semibold uppercase leading-[22px] tracking-widest text-white">
            Trusted Name in <span className="text-orange">UK</span> &amp;{" "}
            <span className="text-orange">EU</span>
          </p>

          <p className="mt-4 flex items-center gap-2 text-base text-white">
            <span className="text-[#00B67A]">
              <Star />
            </span>
            <span className="font-semibold">{RATING}</span>
            on Trustpilot &middot; {REVIEW_COUNT} reviews
          </p>

          <h1
            className="mt-4 font-display font-bold uppercase leading-[0.95] text-white"
            style={{
              fontSize: "clamp(2.75rem, 6vw, 5rem)",
              textShadow: "0 2px 24px rgba(12, 18, 37, 0.55)",
            }}
          >
            Same Day <span className="text-orange">Courier</span>
          </h1>

          <p className="mt-5 font-display text-2xl font-semibold uppercase text-white/80">
            Fully Dedicated Transport &amp; Delivery Solutions
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/transport-services" className="btn-primary">
              Our Services
            </Link>
            <a href="tel:03300430093" className="btn-outline-white">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              0330 043 0093
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <QuoteForm />
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container">
          <ul className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7">
            {services.map((service) => (
              <li key={service.href}>
                <Link
                  href={service.href}
                  className="block px-3 py-4 text-center text-xs font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-orange"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
