import Link from "next/link";
import { coverageCities } from "@/lib/coverageCities";
import CoverageMapBoard from "./CoverageMapBoard";

type CoverageSectionProps = {
  eyebrow?: string;
};

export default function CoverageSection({ eyebrow }: CoverageSectionProps) {
  return (
    <section
      aria-labelledby="coverage-heading"
      className="relative z-0 overflow-hidden bg-warm-bg py-16 md:py-24"
    >
      <div className="container">
        <header data-coverage-intro className="max-w-2xl">
          {eyebrow ? <p className="section-eyebrow">{eyebrow}</p> : null}
          <h2
            id="coverage-heading"
            className={`font-display text-4xl font-bold uppercase text-navy md:text-5xl ${
              eyebrow ? "mt-4" : ""
            }`}
          >
            Same day, right across the UK
          </h2>
          <p className="mt-4 text-navy/65">
            Dedicated vehicles based across major UK cities. Van collection is
            aimed within the hour, subject to availability, wherever your
            consignment starts.
          </p>
        </header>

        {/*
          Progressive enhancement: this list is the crawlable / no-JS source
          of truth for all twelve coverage cities. Once CoverageMapBoard
          mounts, it marks the section `js-coverage-ready`, and the matching
          rule in globals.css visually hides this list (sr-only) in favor of
          the interactive board, mirroring TimelineAnimator's js-ready pattern.
        */}
        <ol
          data-testid="coverage-city-ssr"
          className="coverage-ssr-list mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {coverageCities.map((city) => (
            <li
              key={city.id}
              className="border border-warm-border bg-white p-4"
            >
              <h3 className="font-display text-lg font-semibold uppercase text-navy">
                {city.name}
              </h3>
              <p className="mt-2 text-sm text-navy/65">{city.description}</p>
              <Link
                href={city.href}
                className="mt-3 inline-block text-sm font-semibold text-orange hover:underline"
              >
                Same day {city.name} →
              </Link>
            </li>
          ))}
        </ol>

        <div className="mt-10">
          <CoverageMapBoard />
        </div>
      </div>
    </section>
  );
}
