const items = [
  // ponytail: contentplan.md line 1393 says "951+ businesses served in 2025";
  // the old About page said 700+ and this said 1,200+. Using the doc's figure.
  // Unconfirmed: 951 is also the Trustpilot review count (see lib/reviews.ts) —
  // two unrelated metrics being identical needs a human to confirm.
  { value: "951+", label: "Businesses Served" },
  { value: "50,000+", label: "Successful Deliveries" },
  { value: "60+", label: "Industries Served" },
  { value: "30,000+", label: "Vehicles Daily" },
];

export default function TrustBar() {
  return (
    <section className="border-b border-warm-border bg-white">
      <div className="container">
        <dl className="grid grid-cols-2 divide-x divide-warm-border lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.label} className="px-4 py-8 text-center">
              <dt className="sr-only">{item.label}</dt>
              <dd>
                <span className="block font-display text-3xl font-bold text-navy lg:text-4xl">
                  {item.value}
                </span>
                <span className="mt-1 block font-display text-xs font-semibold uppercase tracking-widest text-navy/50">
                  {item.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
