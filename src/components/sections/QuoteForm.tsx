"use client";

import { useState } from "react";

const steps = ["Locations", "Contact", "Vehicle", "Pickup Day"];

const vehicles = [
  "Small Van",
  "SWB Van",
  "LWB Van",
  "Luton / Box Van",
  "7.5 Tonne",
  "18 Tonne",
  "Artic / Trailer",
  "Not sure — advise me",
];

type Data = {
  collection: string;
  delivery: string;
  stops: string[];
  name: string;
  email: string;
  phone: string;
  vehicle: string;
  pickupDate: string;
};

const empty: Data = {
  collection: "",
  delivery: "",
  stops: [],
  name: "",
  email: "",
  phone: "",
  vehicle: "",
  pickupDate: "",
};

const inputClass =
  "w-full rounded-lg border border-warm-border bg-white px-4 py-3 text-sm text-navy placeholder:text-navy/40 focus:border-orange focus:outline-none focus:ring-1 focus:ring-orange";

function PinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-orange"
      aria-hidden="true"
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

// ponytail: no backend exists, so submit hands off via the customer's mail
// client rather than silently dropping an urgent transport booking. Replace
// with a POST to a real endpoint (route handler + email/CRM) when there is one.
function buildMailto(data: Data) {
  const lines = [
    `Collection: ${data.collection}`,
    ...data.stops
      .filter(Boolean)
      .map((stop, i) => `Extra stop ${i + 1}: ${stop}`),
    `Delivery: ${data.delivery}`,
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    "",
    `Vehicle: ${data.vehicle}`,
    `Pickup day: ${data.pickupDate}`,
  ];
  return `mailto:transport@samedayscourier.com?subject=${encodeURIComponent(
    "Quote request via website",
  )}&body=${encodeURIComponent(lines.join("\n"))}`;
}

export default function QuoteForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Data>(empty);
  const [sent, setSent] = useState(false);

  const set = (field: keyof Data, value: string) =>
    setData((d) => ({ ...d, [field]: value }));

  const setStopAt = (i: number, value: string) =>
    setData((d) => ({
      ...d,
      stops: d.stops.map((s, j) => (j === i ? value : s)),
    }));

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step < steps.length - 1) {
      setStep(step + 1);
      return;
    }
    window.location.href = buildMailto(data);
    setSent(true);
  };

  return (
    <div
      id="quote"
      className="w-full rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
    >
      <h2 className="text-center font-display text-3xl font-bold uppercase text-orange">
        Instant Quote
      </h2>

      <ol className="mt-6 grid grid-cols-4 gap-2 rounded-xl bg-warm-bg p-2">
        {steps.map((label, i) => {
          const done = i < step;
          const current = i === step;
          return (
            <li key={label}>
              <button
                type="button"
                onClick={() => done && setStep(i)}
                disabled={!done && !current}
                aria-current={current ? "step" : undefined}
                className={`flex w-full flex-col items-center gap-1 rounded-lg border px-1 py-3 transition-colors ${
                  current
                    ? "border-orange bg-white"
                    : "border-transparent bg-white/60"
                } ${done ? "cursor-pointer hover:border-orange/40" : ""}`}
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                    current || done
                      ? "bg-orange text-white"
                      : "bg-warm-border text-navy/50"
                  }`}
                >
                  {i + 1}
                </span>
                <span className="text-center text-[11px] leading-tight text-navy/70">
                  {label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {sent ? (
        <div className="mt-6 text-center">
          <p className="font-display text-xl font-semibold uppercase text-navy">
            Your email is ready to send
          </p>
          <p className="mt-2 text-sm text-navy/60">
            We&apos;ve opened your email app with the details. Send it and we
            will come straight back with a price. In a hurry?{" "}
            <a
              href="tel:03300430093"
              className="font-semibold text-orange hover:underline"
            >
              Call 0330 043 0093
            </a>
            .
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-6">
          <div className="space-y-3">
            {step === 0 && (
              <>
                <div className="relative">
                  <PinIcon />
                  <label htmlFor="collection" className="sr-only">
                    Collection location
                  </label>
                  <input
                    id="collection"
                    required
                    autoComplete="address-level2"
                    value={data.collection}
                    onChange={(e) => set("collection", e.target.value)}
                    placeholder="Collection postcode or address (e.g., SW1A 1AA)"
                    className={`${inputClass} pl-11`}
                  />
                </div>

                {data.stops.map((stop, i) => (
                  <div key={i} className="relative">
                    <PinIcon />
                    <label htmlFor={`stop-${i}`} className="sr-only">
                      Extra stop {i + 1}
                    </label>
                    <input
                      id={`stop-${i}`}
                      required
                      value={stop}
                      onChange={(e) => setStopAt(i, e.target.value)}
                      placeholder={`Extra stop ${i + 1} postcode or address (e.g., B1 1AA)`}
                      className={`${inputClass} pl-11 pr-10`}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setData((d) => ({
                          ...d,
                          stops: d.stops.filter((_, j) => j !== i),
                        }))
                      }
                      aria-label={`Remove extra stop ${i + 1}`}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-navy/40 hover:text-orange"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        className="h-4 w-4"
                        aria-hidden="true"
                      >
                        <path d="M18 6L6 18M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ))}

                <div className="relative">
                  <PinIcon />
                  <label htmlFor="delivery" className="sr-only">
                    Delivery location
                  </label>
                  <input
                    id="delivery"
                    required
                    autoComplete="address-level2"
                    value={data.delivery}
                    onChange={(e) => set("delivery", e.target.value)}
                    placeholder="Delivery postcode or address (e.g., M1 2AB)"
                    className={`${inputClass} pl-11`}
                  />
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setData((d) => ({ ...d, stops: [...d.stops, ""] }))
                  }
                  className="cursor-pointer text-sm font-medium text-orange transition-colors hover:text-orange-dark hover:underline"
                >
                  + Add another stop
                </button>
              </>
            )}

            {step === 1 && (
              <>
                <div>
                  <label htmlFor="name" className="sr-only">
                    Full name
                  </label>
                  <input
                    id="name"
                    required
                    autoComplete="name"
                    value={data.name}
                    onChange={(e) => set("name", e.target.value)}
                    placeholder="Full name (e.g., Jane Smith)"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={data.email}
                    onChange={(e) => set("email", e.target.value)}
                    placeholder="Email address (e.g., jane@company.co.uk)"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="sr-only">
                    Phone number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={data.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    placeholder="Phone number (e.g., 07700 900123)"
                    className={inputClass}
                  />
                </div>
              </>
            )}

            {step === 2 && (
              <div>
                <label htmlFor="vehicle" className="sr-only">
                  Vehicle type
                </label>
                <select
                  id="vehicle"
                  required
                  value={data.vehicle}
                  onChange={(e) => set("vehicle", e.target.value)}
                  className={`${inputClass} ${
                    data.vehicle ? "" : "text-navy/40"
                  }`}
                >
                  <option value="" disabled>
                    Select a vehicle
                  </option>
                  {vehicles.map((v) => (
                    <option key={v} value={v} className="text-navy">
                      {v}
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-xs text-navy/50">
                  Not sure what you need? Pick the last option and our team will
                  size it for you.
                </p>
              </div>
            )}

            {step === 3 && (
              <div>
                <label
                  htmlFor="pickupDate"
                  className="mb-1 block text-xs font-medium text-navy/60"
                >
                  Pickup day
                </label>
                <input
                  id="pickupDate"
                  type="date"
                  required
                  value={data.pickupDate}
                  onChange={(e) => set("pickupDate", e.target.value)}
                  className={inputClass}
                />
                <p className="mt-2 text-xs text-navy/50">
                  Need it moving today? We collect within the hour.
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-col gap-3">
            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="w-full rounded-lg border border-navy/20 px-4 py-3 font-display text-sm font-bold uppercase tracking-wide text-navy transition-colors hover:bg-warm-bg"
              >
                Back
              </button>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-orange px-4 py-3 font-display text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-orange-dark"
            >
              {step === steps.length - 1 ? "Get My Quote" : "Next"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
