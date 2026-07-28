"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

type Service = {
  title: string;
  badge: string;
  description: string;
  anchor: string;
  href: string;
  image: string;
};

const services: Service[] = [
  {
    title: "Same Day UK Dedicated Delivery",
    badge: "Nationwide Network",
    description:
      "Dedicated door-to-door same day courier services across the UK — one vehicle, one job, collected within the hour and driven direct to the delivery address, 24/7.",
    anchor: "Explore Same Day Transit Specifications",
    href: "/services/same-day-delivery",
    image: "/services/same-day-uk.jpg",
  },
  {
    title: "Temperature Controlled Courier",
    badge: "GDP & MHRA Compliant",
    description:
      "GDP-compliant refrigerated courier services protecting pharmaceutical cold chain and temperature-critical food freight door-to-door across the UK and Europe.",
    anchor: "Explore Temperature Controlled Specifications",
    href: "/services/temperature-controlled",
    image: "/services/temperature-controlled.webp",
  },
  {
    title: "Hazardous Freight (ADR Transport)",
    badge: "ADR Certified Drivers",
    description:
      "Fully ADR-compliant dangerous goods transport with certified drivers and correctly equipped vehicles moving hazardous freight safely across the UK and Europe.",
    anchor: "Explore ADR Hazardous Freight Specifications",
    href: "/services/hazardous-goods-adr",
    image: "/services/hazardous-freight.jpg",
  },
];

export default function TransportServices() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="bg-[#F8FAFC] py-24 font-[family-name:var(--font-jakarta)]">
      <div className="container">
        <p className="section-eyebrow">What We Move</p>
        <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-wide text-[#001756]">
          Transport Services
        </h2>

        <div className="mt-12 space-y-3">
          {services.map((service, index) => {
            const active = hoveredIndex === index;

            return (
              <article
                key={service.href}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onFocus={() => setHoveredIndex(index)}
                onBlur={() => setHoveredIndex(null)}
                className={`relative overflow-hidden rounded-[6px] border border-[#1E293B]/10 transition-all duration-500 ease-in-out motion-reduce:transition-none ${
                  active ? "md:h-[260px]" : "md:h-[110px]"
                }`}
              >
                {/* Layer 1: base image background (desktop hover reveal) */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 hidden transition-all duration-700 ease-out will-change-transform motion-reduce:transition-none md:block ${
                    active ? "scale-[1.03] opacity-25" : "scale-100 opacity-0"
                  }`}
                >
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>

                {/* Layer 2: gradient veil */}
                <div
                  aria-hidden="true"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, #001756 0%, rgba(0, 23, 86, 0.9) 45%, rgba(0, 23, 86, 0.4) 100%)",
                  }}
                  className={`absolute inset-0 hidden transition-opacity duration-500 motion-reduce:transition-none md:block ${
                    active ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* Layer 3: foreground interface */}
                <div className="relative flex h-full flex-col justify-between gap-5 px-6 py-6 md:px-8">
                  <div className="flex min-h-[58px] flex-wrap items-center justify-between gap-4">
                    <h3
                      className={`font-display text-2xl font-bold uppercase tracking-wide text-[#001756] transition-colors duration-500 motion-reduce:transition-none md:text-3xl ${
                        active ? "md:text-white" : ""
                      }`}
                    >
                      {service.title}
                    </h3>
                    <div
                      className={`rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-wide transition-colors duration-500 motion-reduce:transition-none ${
                        active
                          ? "border-[#001756]/20 text-[#001756] md:border-white/40 md:text-white"
                          : "border-[#001756]/20 text-[#001756]"
                      }`}
                    >
                      {service.badge}
                    </div>
                  </div>

                  {/* Always in the DOM; revealed via opacity/transform only */}
                  <div
                    className={`max-w-2xl transition-all duration-500 ease-in-out motion-reduce:transition-none ${
                      active
                        ? "md:translate-y-0 md:opacity-100"
                        : "md:translate-y-4 md:opacity-0"
                    }`}
                  >
                    <p
                      className={`text-sm leading-relaxed md:text-base ${
                        active ? "text-[#1E293B] md:text-white/90" : "text-[#1E293B]"
                      }`}
                    >
                      {service.description}
                    </p>
                    <Link
                      href={service.href}
                      className={`mt-4 inline-flex cursor-pointer items-center gap-2 text-sm font-medium transition-colors duration-300 hover:text-orange motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC] ${
                        active ? "text-[#001756] md:text-orange" : "text-[#001756]"
                      }`}
                    >
                      {service.anchor}
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
