"use client";

import { useEffect, useState } from "react";
import { reviews, RATING } from "@/lib/reviews";

export default function ReviewPill() {
  const [index, setIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Respect reduced-motion: hold on one review instead of auto-rotating.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(
      () => setIndex((i) => (i + 1) % reviews.length),
      5000,
    );
    return () => clearInterval(id);
  }, []);

  if (dismissed) return null;

  const review = reviews[index];

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 left-4 z-40 hidden max-w-xs items-center gap-3 rounded-xl border border-warm-border bg-white py-3 pl-3 pr-8 shadow-2xl sm:flex"
    >
      <span
        aria-hidden="true"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#00B67A]/10"
      >
        <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5 text-[#00B67A]">
          <path d="M10 1.5l2.47 5.28 5.53.72-4.07 3.9 1.04 5.6L10 14.3l-4.97 2.7 1.04-5.6L2 7.5l5.53-.72L10 1.5z" />
        </svg>
      </span>

      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-navy">
          {review.name}
        </p>
        <span className="flex gap-0.5 text-[#00B67A]" aria-hidden="true">
          {Array.from({ length: 5 }, (_, i) => (
            <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3">
              <path d="M10 1.5l2.47 5.28 5.53.72-4.07 3.9 1.04 5.6L10 14.3l-4.97 2.7 1.04-5.6L2 7.5l5.53-.72L10 1.5z" />
            </svg>
          ))}
        </span>
        <p className="text-xs text-navy/50">
          Rated {RATING} / 5 via Trustpilot
        </p>
      </div>

      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss reviews"
        className="absolute right-2 top-2 rounded-full p-1 text-navy/40 transition-colors hover:bg-warm-bg hover:text-navy"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="h-3.5 w-3.5"
          aria-hidden="true"
        >
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
