// Real Trustpilot reviewers from the existing site data. Shared by the
// testimonials carousel and the floating review pill so the two can't drift.
//
// ponytail: three quotes are still the truncated fragments originally supplied
// (marked `truncated: true`). Buteline UK and ALEXIS FLOORING were recovered
// verbatim from the old site's testimonial carousel. Do NOT hand-write the
// remaining three — they are attributed to real named customers, so the text
// must come from Trustpilot itself.
export type Review = { name: string; quote: string; truncated?: boolean };

export const reviews: Review[] = [
  {
    name: "XL Flooring Ltd",
    quote: "The teams Same Day have always gone above and beyond...",
    truncated: true,
  },
  {
    name: "Carmen Homewood",
    quote: "I needed an urgent delivery to Carlisle...",
    truncated: true,
  },
  {
    name: "Buteline UK",
    quote:
      "Quotes generated in real quick time. Never had a job cancelled or unfulfilled. Great communication from office and all drivers helpful, very good rates. Highly recommended.",
  },
  {
    name: "ALEXIS FLOORING",
    quote:
      "Great service, prompt communication back and even when my clients moved times and dates Same Day Courier adjusted with no fuss. Brilliant service.",
  },
  {
    name: "L M Frost",
    quote: "Provided the transport service exactly as requested...",
    truncated: true,
  },
];

export const RATING = "4.8";
export const REVIEW_COUNT = 951;
