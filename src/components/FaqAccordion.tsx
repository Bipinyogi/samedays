"use client";

import { useId, useState } from "react";

export type FaqItem = { question: string; answer: string };

/**
 * Shared FAQ accordion. Extracted from the homepage FAQ section so the
 * homepage, /faq and per-page AEO FAQ blocks all use one implementation.
 *
 * `idPrefix` is derived from useId() so multiple accordions can sit on one
 * page without colliding aria-controls ids.
 */
export default function FaqAccordion({
  items,
  defaultOpen = 0,
}: {
  items: FaqItem[];
  defaultOpen?: number | null;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen);
  const idPrefix = useId();

  return (
    <div className="divide-y divide-warm-border border-y border-warm-border">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        const panelId = `${idPrefix}-panel-${i}`;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
              >
                <span className="font-display text-lg font-semibold uppercase text-navy">
                  {item.question}
                </span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className={`h-5 w-5 shrink-0 text-orange transition-transform duration-200 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </h3>
            {isOpen && (
              <div id={panelId} className="pb-5 text-navy/60">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
