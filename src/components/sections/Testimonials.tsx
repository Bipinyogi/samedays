"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { reviews, RATING, REVIEW_COUNT } from "@/lib/reviews";

// Trustpilot's official star mark, used unmodified. Do not recolour it —
// the green is part of their brand and the whole point is that it's theirs.
function TrustpilotStar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <path
        fill="#13B57A"
        d="M175,83.2h-57.3L100,28.7L82.3,83.2L25,83.1l46.4,33.7l-17.7,54.5l46.4-33.7l46.3,33.7l-17.7-54.5L175,83.2z"
      />
      <path fill="#055229" d="M132.6,129.2l-4-12.3L100,137.6L132.6,129.2z" />
    </svg>
  );
}

function Stars() {
  return (
    <span className="flex justify-center gap-1 text-orange" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
          <path d="M10 1.5l2.47 5.28 5.53.72-4.07 3.9 1.04 5.6L10 14.3l-4.97 2.7 1.04-5.6L2 7.5l5.53-.72L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

function Arrow({ dir }: { dir: "prev" | "next" }) {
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

const AUTOPLAY_MS = 5000;

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);

  const cards = useCallback(
    () => Array.from(trackRef.current?.children ?? []) as HTMLElement[],
    [],
  );

  // How far we can page before the last card is flush with the right edge.
  // Measured rather than hardcoded per breakpoint, so gaps and card widths
  // can change in the markup without this needing to know.
  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;

      const items = Array.from(track.children) as HTMLElement[];
      const maxScroll = track.scrollWidth - viewport.clientWidth;
      let last = items.length - 1;
      while (last > 0 && items[last].offsetLeft > maxScroll) last -= 1;

      setMaxIndex(last);
      setIndex((i) => Math.min(i, last));
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Slide. overwrite:true so a fast second click retargets mid-flight
  // instead of queueing behind the first.
  useEffect(() => {
    const track = trackRef.current;
    const target = cards()[index];
    if (!track || !target) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(track, {
      x: -target.offsetLeft,
      duration: reduced ? 0 : 0.6,
      ease: "power3.out",
      overwrite: true,
    });
  }, [index, maxIndex, cards]);

  // Autoplay: advance right-to-left every 5s, wrapping at the end.
  // `index` is a dep on purpose — the timer restarts after any change, so a
  // manual click gives you a fresh 5s rather than an abrupt part-second jump.
  useEffect(() => {
    if (paused || maxIndex === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(
      () => setIndex((i) => (i >= maxIndex ? 0 : i + 1)),
      AUTOPLAY_MS,
    );
    return () => clearInterval(id);
  }, [paused, maxIndex, index]);

  // Entrance. matchMedia keeps the whole thing off for reduced-motion users —
  // content is present and readable, it just doesn't move.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".t-head > *", {
          y: 24,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        });
        gsap.from(".t-card", {
          y: 32,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: viewportRef.current, start: "top 85%" },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const goPrev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1));
  const goNext = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1));

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-white py-32">
      <Image
        src="/testimonial-map.png"
        alt=""
        aria-hidden="true"
        width={1300}
        height={550}
        className="pointer-events-none absolute left-1/2 top-1/2 w-[120%] max-w-none -translate-x-1/2 -translate-y-1/2 select-none opacity-70"
      />

      <div className="container relative">
        <div className="t-head flex flex-col items-center text-center">
          <p className="section-eyebrow">Testimonials</p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold uppercase text-navy lg:text-5xl">
            Words of appreciation from{" "}
            <span className="text-orange">our customers</span>
          </h2>
          <p className="mt-4 flex items-center gap-2 text-sm text-navy/60">
            <TrustpilotStar className="h-4 w-4" />
            Rated {RATING} / 5 from {REVIEW_COUNT} reviews on Trustpilot
          </p>
        </div>

        {/* Autoplay pauses while a pointer is over the carousel or anything
            inside it has keyboard focus, so it can't yank a card away mid-read
            or while tabbing. */}
        <div
          className="relative mt-14"
          role="group"
          aria-roledescription="carousel"
          aria-label="Customer testimonials"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          {/* `relative` is load-bearing: card offsetLeft is measured from the
              nearest positioned ancestor, so without it the lg:mx-20 margin
              gets baked into every slide offset.
              pt-12/pb-4 give the overflow-hidden box room for the avatar that
              overhangs the card top (-top-8) and the card's shadow — vertical
              padding only, so clientWidth (and the maxScroll maths) is unchanged. */}
          <div
            ref={viewportRef}
            className="relative overflow-hidden pb-4 pt-12 lg:mx-20"
          >
            <ul ref={trackRef} className="flex items-stretch gap-6">
              {reviews.map((review, i) => (
                <li
                  key={review.name}
                  className="t-card w-full shrink-0 lg:w-[calc(50%-0.75rem)]"
                  aria-hidden={i < index || i > index + 1 ? "true" : undefined}
                >
                  <figure className="relative flex h-full flex-col rounded-3xl border border-warm-border bg-white px-8 pb-8 pt-14 text-center shadow-sm transition-shadow duration-200 hover:shadow-lg">
                    <span className="absolute -top-8 left-1/2 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-[#13B57A]/10 p-3.5">
                      <TrustpilotStar className="h-full w-full" />
                    </span>

                    <figcaption className="font-display text-lg font-semibold uppercase tracking-wide text-navy">
                      {review.name}
                      <span className="block text-xs font-medium normal-case tracking-normal text-navy/40">
                        via Trustpilot
                      </span>
                    </figcaption>

                    <div className="mt-4">
                      <Stars />
                    </div>

                    <blockquote className="mt-5 text-navy/70">
                      {review.quote}
                    </blockquote>
                  </figure>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex items-center justify-center gap-5 lg:mt-10">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous testimonials"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange text-white transition-all hover:bg-orange-dark lg:absolute lg:left-0 lg:top-1/2 lg:-mt-10 lg:-translate-y-1/2"
            >
              <Arrow dir="prev" />
            </button>

            <ol className="flex items-center gap-2">
              {Array.from({ length: maxIndex + 1 }, (_, i) => (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Go to testimonial ${i + 1} of ${maxIndex + 1}`}
                    aria-current={i === index ? "true" : undefined}
                    className={`block h-2.5 rounded-full transition-all duration-200 ${
                      i === index
                        ? "w-6 bg-orange"
                        : "w-2.5 bg-navy/20 hover:bg-navy/40"
                    }`}
                  />
                </li>
              ))}
            </ol>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next testimonials"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange text-white transition-all hover:bg-orange-dark lg:absolute lg:right-0 lg:top-1/2 lg:-mt-10 lg:-translate-y-1/2"
            >
              <Arrow dir="next" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
