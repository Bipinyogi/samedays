"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

type Service = {
  title: string;
  description: string;
  cta: string;
  href: string;
  image: string;
};

/* Data mirrors the authoritative transport list from ServicesGrid.tsx,
   using the real site slugs so every link resolves. */
const services: Service[] = [
  {
    title: "Same Day UK",
    description:
      "Dedicated same-day courier services with collection often within the hour and direct, door-to-door delivery anywhere in the UK.",
    cta: "Explore Same Day Transit Specifications",
    href: "/same-day-uk",
    image: "/services/same-day-uk.jpg",
  },
  {
    title: "European Dedicated Transport",
    description:
      "Dedicated door-to-door European road freight from the UK to any address in Europe, with full customs clearance and export paperwork handled.",
    cta: "Explore European Transport Specifications",
    href: "/european-dedicated-transport",
    image: "/services/european-dedicated-transport.jpg",
  },
  {
    title: "Temperature Controlled",
    description:
      "Fully dedicated refrigerated transport services managing temperature-critical pharmaceutical and food supply chains across the UK.",
    cta: "Explore Temperature Controlled Specifications",
    href: "/temperature-controlled-transport",
    image: "/services/temperature-controlled.webp",
  },
  {
    title: "Hazardous Freight (ADR)",
    description:
      "ADR-trained drivers and compliant vehicles moving hazardous and dangerous goods safely and legally across the UK and Europe.",
    cta: "Explore Hazardous Freight Specifications",
    href: "/hazardous-freight",
    image: "/services/hazardous-freight.jpg",
  },
  {
    title: "HIAB Crane & Moffett",
    description:
      "HIAB crane trucks and Moffett forklift-mounted vehicles lifting and positioning heavy plant, machinery and building materials on site.",
    cta: "Explore HIAB & Moffett Specifications",
    href: "/hiab-crane-and-moffett",
    image: "/services/hiab-crane-moffett.jpg",
  },
  {
    title: "Aircraft on Ground AOG",
    description:
      "Time-critical aircraft-on-ground logistics moving urgent aviation parts direct to airports and hangars to get grounded aircraft flying again.",
    cta: "Explore AOG Logistics Specifications",
    href: "/aircraft-on-ground-aog",
    image: "/services/aircraft-on-ground.webp",
  },
  {
    title: "FORS Transport",
    description:
      "FORS accredited vehicles and trained drivers meeting the strict compliance and safety requirements of construction sites and major contractors.",
    cta: "Explore FORS Transport Specifications",
    href: "/fors-transport",
    image: "/services/fors-transport.jpg",
  },
];

/* Lightened veil: protects only the lower text zone; the upper
   two-thirds of the photo reads in near-full colour. */
const VEIL_GRADIENT =
  "linear-gradient(to top, rgba(0, 23, 86, 0.92) 0%, rgba(0, 23, 86, 0.55) 40%, transparent 78%)";

/* 3 x 460.55px cards + 2 x 18px gaps = 1417.67px canvas */
const TRACK_GAP = 18;

function ArrowSvg({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      {direction === "left" ? (
        <path d="M19 12H5M12 19l-7-7 7-7" />
      ) : (
        <path d="M5 12h14M12 5l7 7-7 7" />
      )}
    </svg>
  );
}

export default function TransportServicesCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateEnds = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setAtStart(track.scrollLeft <= 1);
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 1);
  }, []);

  useEffect(() => {
    updateEnds();
    window.addEventListener("resize", updateEnds);
    return () => window.removeEventListener("resize", updateEnds);
  }, [updateEnds]);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("li");
    const amount = card
      ? card.clientWidth + TRACK_GAP
      : track.clientWidth / 3;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    track.scrollBy({
      left: direction * amount,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <section className="bg-warm-bg pb-12 pt-32 font-[family-name:var(--font-jakarta)]">
      <div className="mx-auto min-h-[541.02px] w-full max-w-[1417.67px] px-4 min-[1450px]:px-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-eyebrow">What We Move</p>
            <h2 className="mt-4 font-display text-4xl font-bold uppercase text-navy">
              Transport Services
            </h2>
          </div>
          <Link
            href="/transport-services"
            className="btn-outline-dark px-5 py-2.5 text-xs"
          >
            View All Services
          </Link>
        </div>

        <ul
          ref={trackRef}
          onScroll={updateEnds}
          className="scrollbar-none mt-12 flex snap-x snap-mandatory gap-[18px] overflow-x-auto"
        >
          {services.map((service) => (
            <li
              key={service.href}
              className="w-[85vw] max-w-[460.55px] shrink-0 snap-start sm:w-[420px] lg:w-[calc((100%-36px)/3)]"
            >
              <article className="h-full">
                <Link
                  href={service.href}
                  className="group relative block cursor-pointer overflow-hidden rounded-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 focus-visible:ring-offset-warm-bg"
                >
                  <div className="relative aspect-square">
                    {/* Layer 1: full-bleed image with cinematic hover zoom */}
                    <Image
                      src={service.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 460px, (min-width: 640px) 420px, 85vw"
                      className="scale-100 object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                    />

                    {/* Layer 2: contrast veil */}
                    <div
                      aria-hidden="true"
                      style={{ backgroundImage: VEIL_GRADIENT }}
                      className="absolute inset-0"
                    />

                    {/* Layer 3: typography — title at rest; description and
                        action cue reveal on hover / focus (always in DOM) */}
                    <div className="absolute inset-0 flex flex-col justify-end p-[26.166px]">
                      <div>
                        <h3 className="font-display text-2xl font-bold uppercase leading-tight tracking-wide text-white">
                          {service.title}
                        </h3>
                        <span
                          aria-hidden="true"
                          className="mt-2 block h-[3px] w-12 origin-left scale-x-0 bg-orange transition-transform duration-300 group-hover:scale-x-100 group-focus-within:scale-x-100 motion-reduce:transition-none"
                        />
                        <div className="max-h-0 opacity-0 group-hover:max-h-[200px] group-hover:opacity-100 transition-all duration-500 ease-in-out overflow-hidden group-focus-within:max-h-[200px] group-focus-within:opacity-100 max-md:max-h-[200px] max-md:opacity-100 motion-reduce:transition-none">
                          <p className="mt-3 text-sm leading-relaxed text-white/90">
                            {service.description}
                          </p>
                          <span className="mt-3 inline-block text-sm font-semibold text-orange">
                            {service.cta} →
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex gap-3">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={atStart}
            aria-label="Previous services"
            className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-slate-400 text-[#001756] transition-colors duration-300 hover:border-[#001756] hover:bg-[#001756] hover:text-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 focus-visible:ring-offset-warm-bg disabled:cursor-default disabled:opacity-40 disabled:hover:border-slate-400 disabled:hover:bg-transparent disabled:hover:text-[#001756] motion-reduce:transition-none"
          >
            <ArrowSvg direction="left" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={atEnd}
            aria-label="Next services"
            className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-slate-400 text-[#001756] transition-colors duration-300 hover:border-[#001756] hover:bg-[#001756] hover:text-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 focus-visible:ring-offset-warm-bg disabled:cursor-default disabled:opacity-40 disabled:hover:border-slate-400 disabled:hover:bg-transparent disabled:hover:text-[#001756] motion-reduce:transition-none"
          >
            <ArrowSvg direction="right" />
          </button>
        </div>
      </div>
    </section>
  );
}
