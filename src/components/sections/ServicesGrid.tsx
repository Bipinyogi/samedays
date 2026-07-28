"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

type Service = {
  title: string;
  description: string;
  href: string;
  cta: string;
  image?: string;
  badge?: string;
};

/* Transport services now live in TransportServicesCarousel.tsx;
   this component renders only the "How We Deliver" block. */
const delivery: Service[] = [
  {
    title: "Same Day Delivery",
    description:
      "Urgent same-day delivery with collection often within the hour and your consignment driven direct, non-stop, to the delivery address.",
    href: "/same-day-delivery",
    cta: "Explore Same Day Delivery Specifications",
  },
  {
    title: "Timed Delivery",
    description:
      "Guaranteed timed delivery windows for construction sites, events and booking-in slots, planned to arrive exactly when required.",
    href: "/timed-delivery",
    cta: "Explore Timed Delivery Specifications",
  },
  {
    title: "Multi-Drop Delivery",
    description:
      "Multiple deliveries on one dedicated vehicle and route, sequenced in the exact drop order your schedule needs.",
    href: "/multi-drop-delivery",
    cta: "Explore Multi-Drop Delivery Specifications",
  },
  {
    title: "Vehicle & Driver Day Hire",
    description:
      "A dedicated vehicle and professional driver hired for the day, working entirely to your schedule, route and site requirements.",
    href: "/vehicle-and-driver-day-hire",
    cta: "Explore Vehicle & Driver Day Hire Specifications",
  },
  {
    title: "2 Man Team Delivery",
    description:
      "Two-person delivery crews for heavy, awkward or inside-delivery consignments that a single driver cannot safely handle alone.",
    href: "/2-man-team-delivery",
    cta: "Explore 2 Man Team Delivery Specifications",
  },
];

/* Gradient veil uses the navy token value (#0C1225) as rgba stops */
const VEIL_GRADIENT =
  "linear-gradient(to right, #0C1225 0%, rgba(12, 18, 37, 0.9) 45%, rgba(12, 18, 37, 0.4) 100%)";

function ServiceRow({
  service,
  active,
  onActivate,
  onDeactivate,
}: {
  service: Service;
  active: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
}) {
  return (
    <li className="border-b border-warm-border">
      <Link
        href={service.href}
        onMouseEnter={onActivate}
        onMouseLeave={onDeactivate}
        onFocus={onActivate}
        onBlur={onDeactivate}
        className={`group relative block cursor-pointer overflow-hidden transition-all duration-500 ease-in-out motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange ${
          active ? "md:h-[260px]" : "md:h-[110px]"
        }`}
      >
        {/* Layer 0: solid navy fill */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 hidden bg-navy transition-opacity duration-500 motion-reduce:transition-none md:block ${
            active ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Layer 1: service photo at light opacity */}
        {service.image && (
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
        )}

        {/* Layer 2: gradient veil guaranteeing text contrast */}
        <div
          aria-hidden="true"
          style={{ backgroundImage: VEIL_GRADIENT }}
          className={`absolute inset-0 hidden transition-opacity duration-500 motion-reduce:transition-none md:block ${
            active ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Layer 3: foreground — title left, details right.
            Details are always in the DOM; visibility is CSS-only. */}
        <div className="relative flex h-full flex-col justify-center gap-5 px-4 py-8 md:flex-row md:items-center md:justify-between md:gap-10 md:px-8 md:py-0">
          <h3
            className={`font-display text-2xl font-bold uppercase leading-tight text-navy transition-colors duration-500 motion-reduce:transition-none md:text-3xl lg:text-4xl ${
              active ? "md:text-white" : ""
            }`}
          >
            {service.title}
          </h3>

          <div
            className={`shrink-0 transition-all duration-500 ease-in-out motion-reduce:transition-none md:max-w-md ${
              active
                ? "md:translate-y-0 md:opacity-100"
                : "md:translate-y-4 md:opacity-0"
            }`}
          >
            {service.badge && (
              <span
                className={`mb-3 inline-block rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wide transition-colors duration-500 motion-reduce:transition-none ${
                  active
                    ? "border-navy/20 text-navy md:border-white/40 md:text-white"
                    : "border-navy/20 text-navy"
                }`}
              >
                {service.badge}
              </span>
            )}
            <p
              className={`text-sm ${
                active ? "text-slate-600 md:text-white/90" : "text-slate-600"
              }`}
            >
              {service.description}
            </p>
            <span className="mt-3 inline-block text-sm font-semibold text-orange underline-offset-4 group-hover:underline group-focus-visible:underline">
              {service.cta} →
            </span>
          </div>
        </div>
      </Link>
    </li>
  );
}

export default function ServicesGrid() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="bg-warm-bg pb-32 pt-12">
      <div className="container">
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="section-eyebrow">How We Deliver</p>
              <h2 className="mt-4 font-display text-4xl font-bold uppercase text-navy">
                Delivery Services
              </h2>
            </div>
            <Link
              href="/delivery-services"
              className="btn-outline-dark px-5 py-2.5 text-xs"
            >
              View All Services
            </Link>
          </div>

          <ul className="mt-12 border-t border-warm-border">
            {delivery.map((service) => (
              <ServiceRow
                key={service.href}
                service={service}
                active={hovered === service.href}
                onActivate={() => setHovered(service.href)}
                onDeactivate={() => setHovered(null)}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
