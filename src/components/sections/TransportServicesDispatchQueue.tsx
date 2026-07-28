"use client";

import { type FocusEvent, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  transportServices,
  type TransportService,
} from "@/lib/transportServices";

function DispatchRow({
  service,
  active,
  onActivate,
  onToggle,
}: {
  service: TransportService;
  active: boolean;
  onActivate: () => void;
  onToggle: () => void;
}) {
  const activatedByPointerEntry = useRef(false);
  const pointerStartedActive = useRef<boolean | null>(null);

  function handleMouseEnter() {
    activatedByPointerEntry.current = !active;
    onActivate();
  }

  function handleClick() {
    const startedActive = pointerStartedActive.current;
    pointerStartedActive.current = null;
    activatedByPointerEntry.current = false;

    if (startedActive === false) {
      onActivate();
      return;
    }

    onToggle();
  }

  function handleFocusCapture(event: FocusEvent<HTMLElement>) {
    if (
      event.target instanceof HTMLElement &&
      event.target.closest("[inert]")
    ) {
      return;
    }

    onActivate();
  }

  function clearPointerState() {
    pointerStartedActive.current = null;
    activatedByPointerEntry.current = false;
  }

  return (
    <li className="border-b border-navy/15">
      <article
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => {
          activatedByPointerEntry.current = false;
        }}
        onFocusCapture={handleFocusCapture}
        className={`group relative overflow-hidden transition-[min-height,background-color] duration-500 ease-out motion-reduce:transition-none ${
          active
            ? "min-h-[220px] bg-navy text-white"
            : "min-h-[88px] bg-transparent text-navy"
        }`}
      >
        <div
          aria-hidden={!active}
          data-service-media
          className={`absolute inset-y-0 right-0 w-full overflow-hidden transition-opacity duration-500 motion-reduce:transition-none md:w-[58%] lg:w-[55%] ${
            active ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            sizes="(min-width: 1024px) 55vw, (min-width: 768px) 58vw, 100vw"
            className={`object-cover object-center transition-transform duration-700 ease-out motion-reduce:transition-none ${
              active ? "scale-[1.03]" : "scale-100"
            }`}
          />
          <div
            aria-hidden="true"
            data-directional-mask
            className="absolute inset-0 bg-[linear-gradient(105deg,#0C1225_0%,rgba(12,18,37,.96)_28%,rgba(12,18,37,.78)_100%)]"
          />
        </div>
        <span
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-0.5 origin-left bg-orange transition-transform duration-500 ease-out motion-reduce:transition-none ${
            active ? "scale-x-100" : "scale-x-0"
          }`}
        />

        <h3 className="relative">
          <button
            type="button"
            aria-expanded={active}
            aria-controls={`service-${service.code}`}
            onPointerDown={() => {
              pointerStartedActive.current =
                active && !activatedByPointerEntry.current;
            }}
            onPointerCancel={clearPointerState}
            onClick={handleClick}
            className="grid min-h-[88px] w-full grid-cols-[4.5rem_1fr_auto] items-center gap-4 px-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange md:grid-cols-[6rem_minmax(0,1fr)_auto] md:px-8"
          >
            <span
              className={`font-medium tabular-nums ${
                active ? "text-orange" : "text-navy/65"
              }`}
            >
              {service.code}
            </span>
            <span className="min-w-0 py-3">
              <span className="block font-display text-2xl font-bold uppercase leading-none tracking-wide md:text-4xl">
                {service.name}
              </span>
              <span
                className={`mt-1 block text-sm ${
                  active ? "text-white/70" : "text-navy/60"
                }`}
              >
                {service.summary}
              </span>
              <span
                className={`mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-5 ${
                  active ? "text-white/80" : "text-navy/70"
                }`}
              >
                <span>{service.proofPoints[0]}</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold uppercase tracking-wider">
                  {service.status}
                </span>
              </span>
            </span>
            <span
              aria-hidden="true"
              className={`text-2xl transition-transform duration-300 motion-reduce:transition-none ${
                active ? "rotate-45 text-orange" : ""
              }`}
            >
              +
            </span>
          </button>
        </h3>

        <div
          id={`service-${service.code}`}
          aria-hidden={!active}
          inert={!active}
          className={`relative grid overflow-hidden px-4 pb-7 transition-[grid-template-rows,opacity] duration-500 motion-reduce:transition-none md:grid-cols-[6rem_minmax(0,1fr)_minmax(18rem,34rem)] md:gap-4 md:px-8 ${
            active
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="min-h-0 overflow-hidden md:col-start-3">
            <p className="text-sm leading-6 text-white/85">
              {service.description}
            </p>
            <ul className="mt-3 space-y-1 text-xs uppercase tracking-wider text-white/65">
              {service.proofPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {service.href && service.anchor ? (
              <Link
                href={service.href}
                className="mt-4 inline-flex min-h-11 items-center font-semibold text-orange underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange"
              >
                {service.anchor}
              </Link>
            ) : (
              <span className="mt-4 block text-xs font-semibold uppercase tracking-wider text-white/50">
                Specialist page coming soon
              </span>
            )}
          </div>
        </div>
      </article>
    </li>
  );
}

export default function TransportServicesDispatchQueue() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="transport-services-heading"
      className="bg-warm-bg py-24 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1418px] px-4 md:px-8">
        <header className="grid gap-6 border-t border-navy/20 pt-6 lg:grid-cols-[1fr_minmax(22rem,36rem)] lg:items-end">
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-widest text-orange-dark">
              What We Move
            </p>
            <h2
              id="transport-services-heading"
              className="mt-4 font-display text-5xl font-bold uppercase leading-none text-navy md:text-7xl"
            >
              Transport Services
            </h2>
          </div>
          <div>
            <p className="max-w-[68ch] text-base leading-7 text-navy/70">
              We provide fully dedicated UK and European transport with one
              vehicle assigned to one job and no co-loading. From urgent
              same-day deliveries to monitored cold-chain movements, our
              specialist capabilities include ADR hazardous freight, HIAB
              crane and Moffett transport, AOG aviation response and
              FORS-accredited operations. Every load travels directly with a
              service selected around its timing, handling and site
              requirements.
            </p>
            <p className="mt-4 font-display text-sm font-bold uppercase tracking-[0.18em] text-orange-dark">
              7 dedicated services · UK &amp; Europe · 24/7
            </p>
          </div>
        </header>

        <ul role="list" className="mt-12 border-t border-navy/15">
          {transportServices.map((service, index) => (
            <DispatchRow
              key={service.code}
              service={service}
              active={activeIndex === index}
              onActivate={() => setActiveIndex(index)}
              onToggle={() =>
                setActiveIndex((current) => (current === index ? null : index))
              }
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
