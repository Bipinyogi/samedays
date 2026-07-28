import { type CSSProperties } from "react";
import TimelineAnimator from "./TimelineAnimator";

const journey = [
  {
    number: "01",
    title: "Brief the Job",
    copy: "Share the collection, destination, load, timing and handling requirements.",
  },
  {
    number: "02",
    title: "Confirm Collection",
    copy: "We select a suitable dedicated vehicle and confirm the collection plan.",
  },
  {
    number: "03",
    title: "Drive Direct",
    copy: "One vehicle is assigned to one job, with no depot handling or co-loading.",
  },
  {
    number: "04",
    title: "Stay Updated",
    copy: "Progress updates and exception communication keep your team informed.",
  },
  {
    number: "05",
    title: "Receive Proof",
    copy: "Delivery is confirmed with proof of delivery and job completion details.",
  },
] as const;

const desktopPositions = [
  {
    x: "4",
    placement: "above",
    align: "start",
    copyClass: "lg:bottom-12 lg:left-0",
  },
  {
    x: "22",
    placement: "below",
    align: "center",
    copyClass: "lg:left-1/2 lg:top-12 lg:-translate-x-1/2",
  },
  {
    x: "48",
    placement: "above",
    align: "center",
    copyClass: "lg:bottom-12 lg:left-1/2 lg:-translate-x-1/2",
  },
  {
    x: "74",
    placement: "below",
    align: "center",
    copyClass: "lg:left-1/2 lg:top-12 lg:-translate-x-1/2",
  },
  {
    x: "96",
    placement: "above",
    align: "end",
    copyClass: "lg:bottom-12 lg:right-0",
  },
] as const;

function VehicleMarker() {
  return (
    <span
      aria-hidden="true"
      className="flex h-11 w-14 items-center justify-center rounded-sm bg-orange text-navy shadow-[0_0_0_4px_rgba(12,18,37,0.9)]"
    >
      <svg
        viewBox="0 0 56 28"
        className="h-6 w-12"
        focusable="false"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M3 5h30v17H3V5Zm30 5h11l8 7v5H33V10Zm4 3v5h10.5L43 13h-6ZM11 20a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm32 0a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z"
        />
      </svg>
    </span>
  );
}

export default function DeliveryJourney() {
  return (
    <section
      aria-labelledby="delivery-journey-heading"
      className="overflow-hidden bg-navy py-24 text-white md:py-32"
    >
      <div className="mx-auto w-full max-w-[1418px] px-4 md:px-8">
        <header className="grid gap-8 border-t border-white/20 pt-6 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,36rem)] lg:items-end">
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-orange">
              From brief to proof
            </p>
            <h2
              id="delivery-journey-heading"
              className="mt-4 max-w-3xl font-display text-5xl font-bold uppercase leading-[0.92] tracking-tight md:text-7xl"
            >
              How We Deliver
            </h2>
          </div>
          <div>
            <p
              data-testid="journey-introduction"
              className="max-w-[60ch] text-base leading-7 text-white/75"
            >
              A dedicated courier service starts with the job brief, then one
              suitable vehicle is assigned to one job. We confirm collection,
              drive directly without co-loading, keep your team updated and
              close the movement with proof of <span>delivery.</span> The
              result is a clear chain from booking to destination, available
              for urgent UK and European transport.
            </p>
            <a
              href="tel:03300430093"
              className="mt-7 inline-flex min-h-11 items-center border-b-2 border-orange font-display text-sm font-bold uppercase tracking-[0.16em] text-white transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-4 focus-visible:ring-offset-navy motion-reduce:transition-none"
            >
              Call 0330 043 0093
            </a>
          </div>
        </header>

        <TimelineAnimator className="relative mt-20 md:mt-28">
          <div
            data-testid="journey-stage"
            data-mobile-route="vertical"
            data-desktop-route="horizontal"
            className="relative"
          >
            <div
              aria-hidden="true"
              data-testid="mobile-route"
              className="absolute bottom-7 left-7 top-7 w-px bg-white/20 lg:hidden"
            >
              <span
                data-testid="mobile-route-progress"
                className="block h-full w-full origin-top bg-orange will-change-transform motion-reduce:transition-none"
                style={{ transform: "scaleY(1)" }}
              />
            </div>
            <div
              aria-hidden="true"
              data-testid="desktop-route"
              className="absolute left-0 right-0 top-1/2 hidden h-px -translate-y-1/2 bg-white/20 lg:block"
            >
              <span
                data-testid="desktop-route-progress"
                className="block h-full w-full origin-left bg-orange will-change-transform motion-reduce:transition-none"
                style={{ transform: "scaleX(1)" }}
              />
            </div>

            <div
              data-testid="mobile-vehicle-marker"
              style={{ transform: "translate3d(0px, 100%, 0px)" }}
              className="absolute bottom-[4.5rem] left-0 top-2 z-20 motion-reduce:transition-none lg:hidden"
            >
              <VehicleMarker />
            </div>
            <div
              data-testid="desktop-vehicle-marker"
              style={{ transform: "translate3d(100%, -50%, 0px)" }}
              className="absolute left-0 right-14 top-1/2 z-20 hidden motion-reduce:transition-none lg:block"
            >
              <VehicleMarker />
            </div>

            <ol className="relative grid gap-16 lg:block lg:min-h-[34rem]">
              {journey.map((chapter, index) => (
                <li
                  key={chapter.number}
                  data-testid="journey-chapter"
                  data-route-x={desktopPositions[index].x}
                  data-route-placement={desktopPositions[index].placement}
                  data-panel-align={desktopPositions[index].align}
                  className="relative grid grid-cols-[3.5rem_minmax(0,1fr)] gap-5 lg:absolute lg:left-[var(--journey-x)] lg:top-1/2 lg:block lg:h-0 lg:w-0"
                  style={
                    {
                      "--journey-x": `${desktopPositions[index].x}%`,
                    } as CSSProperties
                  }
                >
                  <span
                    aria-hidden="true"
                    data-route-node
                    className="relative z-30 flex h-14 w-14 items-center justify-center rounded-full border-2 border-orange bg-navy font-display text-lg font-bold tabular-nums text-orange lg:absolute lg:left-0 lg:top-0 lg:-translate-x-1/2 lg:-translate-y-1/2"
                  >
                    {chapter.number}
                  </span>
                  <div
                    className={`pt-1 lg:absolute lg:w-60 lg:pt-0 ${desktopPositions[index].copyClass}`}
                  >
                    <h3 className="font-display text-2xl font-bold uppercase leading-tight md:text-[1.65rem]">
                      {chapter.title}
                    </h3>
                    <p className="mt-3 max-w-[30rem] text-sm leading-6 text-white/65 md:max-w-[15rem]">
                      {chapter.copy}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </TimelineAnimator>
      </div>
    </section>
  );
}
