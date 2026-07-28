"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { transportServices } from "@/lib/transportServices";

// "01 / What We Move" — one service at a time in an auto-advancing slider
// (5s), with prev/next arrows and a dot + counter indicator. Rendered in the
// site's house style. Autoplay pauses on hover/focus and is disabled under
// prefers-reduced-motion. (File name kept as ...Bento to avoid churning the
// homepage test that keys off the component name.)

const AUTOPLAY_MS = 5000;

const tags: Record<string, readonly string[]> = {
  "SD-01": ["Direct · no co-load", "Within the hour", "UK nationwide"],
  "EU-02": ["UK & EU", "Customs handled", "Door to door"],
  "TC-03": ["−25°C to +25°C", "Temperature logs", "Cold chain"],
  "ADR-04": ["ADR trained", "Classes 2–9", "UK & EU"],
  "HCM-05": ["On-site lifting", "HIAB & Moffett", "Heavy & abnormal"],
  "AOG-06": ["24/7 priority", "Airside delivery", "Aviation"],
  "FORS-07": ["FORS accredited", "TfL & London", "Safety-led"],
};

function Chevron({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d={dir === "prev" ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"} />
    </svg>
  );
}

export default function TransportServicesBento() {
  const count = transportServices.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = (n: number) => setIndex(((n % count) + count) % count);

  // Autoplay: advance every 5s, wrapping. Restarts on any index change so a
  // manual click gives a fresh 5s. Off entirely for reduced-motion users.
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, index, count]);

  return (
    <section id="what-we-move" className="bg-warm-bg py-24">
      <div className="container">
        {/* kicker */}
        <div className="flex items-center gap-4">
          <span className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-orange">
            01 / What We Move
          </span>
          <span aria-hidden="true" className="h-px flex-1 bg-warm-border" />
        </div>

        {/* heading + intro */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 className="font-display text-4xl font-bold uppercase leading-none text-navy lg:text-6xl">
            Transport Services
          </h2>
          <p className="text-navy/60 lg:text-lg">
            Dedicated capability for urgent and specialist loads across the UK
            and Europe — one vehicle to one job, no co-loading, tracked end to
            end.
          </p>
        </div>

        {/* slider */}
        <div
          className="mt-10"
          role="group"
          aria-roledescription="carousel"
          aria-label="Transport services"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div className="overflow-hidden border border-warm-border">
            <div
              className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {transportServices.map((service, i) => {
                const chips = tags[service.code] ?? [];
                const current = i === index;
                return (
                  <article
                    key={service.code}
                    className="w-full shrink-0"
                    aria-hidden={!current}
                    aria-roledescription="slide"
                    aria-label={`${i + 1} of ${count}: ${service.name}`}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                      {/* image */}
                      <div className="relative order-1 min-h-[260px] overflow-hidden bg-navy lg:order-2 lg:min-h-[460px]">
                        <Image
                          src={service.image}
                          alt={service.imageAlt}
                          fill
                          loading="eager"
                          sizes="(min-width: 1024px) 50vw, 100vw"
                          className="object-cover"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy/70 to-transparent"
                        />
                        <span className="absolute bottom-5 left-6 font-display text-sm font-semibold tracking-[0.18em] text-white/90">
                          {service.code}
                        </span>
                      </div>

                      {/* text */}
                      <div className="order-2 flex flex-col justify-center gap-6 bg-white px-6 py-10 sm:px-10 lg:order-1 lg:px-14 lg:py-12">
                        <div className="flex items-center gap-4">
                          <span className="font-display text-sm font-semibold tracking-[0.18em] text-orange">
                            {service.code}
                          </span>
                          <span
                            aria-hidden="true"
                            className="h-px w-12 bg-orange/40"
                          />
                        </div>

                        <div>
                          <h3 className="font-display text-3xl font-bold uppercase leading-tight text-navy lg:text-4xl">
                            {service.name}
                          </h3>
                          <p className="mt-4 max-w-md text-navy/60">
                            {service.description}
                          </p>
                        </div>

                        <ul className="flex flex-wrap gap-2">
                          {chips.map((chip) => (
                            <li
                              key={chip}
                              className="border border-warm-border px-3 py-1.5 text-xs font-medium tracking-wide text-navy/70"
                            >
                              {chip}
                            </li>
                          ))}
                        </ul>

                        {service.href ? (
                          <Link
                            href={service.href}
                            tabIndex={current ? undefined : -1}
                            className="inline-flex w-fit items-center gap-2 border-b-2 border-orange pb-1 font-display text-sm font-semibold uppercase tracking-widest text-navy transition-colors hover:text-orange"
                          >
                            Explore service <span aria-hidden="true">→</span>
                          </Link>
                        ) : (
                          <a
                            href="tel:03300430093"
                            tabIndex={current ? undefined : -1}
                            className="inline-flex w-fit items-center gap-2 border-b-2 border-orange pb-1 font-display text-sm font-semibold uppercase tracking-widest text-navy transition-colors hover:text-orange"
                          >
                            Get a quote <span aria-hidden="true">→</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* controls */}
          <div className="mt-6 flex items-center justify-between gap-6">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous service"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy text-white transition-colors hover:bg-orange"
            >
              <Chevron dir="prev" />
            </button>

            <div className="flex items-center gap-4">
              <ol className="flex items-center gap-2">
                {transportServices.map((service, i) => (
                  <li key={service.code}>
                    <button
                      type="button"
                      onClick={() => go(i)}
                      aria-label={`Go to ${service.name}`}
                      aria-current={i === index ? "true" : undefined}
                      className={`block h-2.5 rounded-full transition-all duration-300 ${
                        i === index
                          ? "w-7 bg-orange"
                          : "w-2.5 bg-navy/20 hover:bg-navy/40"
                      }`}
                    />
                  </li>
                ))}
              </ol>
              <span className="font-display text-sm font-semibold tabular-nums tracking-widest text-navy/50">
                {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </span>
            </div>

            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next service"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy text-white transition-colors hover:bg-orange"
            >
              <Chevron dir="next" />
            </button>
          </div>
        </div>
      </div>

      {/* screen-reader status */}
      <div aria-live="polite" className="sr-only">
        Service {index + 1} of {count}: {transportServices[index].name}
      </div>
    </section>
  );
}
