export type CoverageCity = {
  id: string;
  name: string;
  description: string;
  lat: number;
  lng: number;
  href: string;
  index: string;
};

export const coverageCities = [
  {
    id: "london",
    name: "London",
    description:
      "Congestion-savvy drivers across all 32 boroughs and the City.",
    lat: 51.5074,
    lng: -0.1278,
    href: "/locations/same-day-courier-london",
    index: "01",
  },
  {
    id: "manchester",
    name: "Manchester",
    description: "Rapid cover for the North West and the whole M60 corridor.",
    lat: 53.4808,
    lng: -2.2426,
    href: "/locations/same-day-courier-manchester",
    index: "02",
  },
  {
    id: "birmingham",
    name: "Birmingham",
    description: "Central hub reaching most of the UK within a few hours.",
    lat: 52.4862,
    lng: -1.8904,
    href: "/locations/same-day-courier-birmingham",
    index: "03",
  },
  {
    id: "leeds",
    name: "Leeds",
    description: "Yorkshire-wide collection with fast links to the M1 and A1.",
    lat: 53.8008,
    lng: -1.5491,
    href: "/locations/same-day-courier-leeds",
    index: "04",
  },
  {
    id: "bristol",
    name: "Bristol",
    description: "South West and South Wales runs via the M4 and M5.",
    lat: 51.4545,
    lng: -2.5879,
    href: "/locations/same-day-courier-bristol",
    index: "05",
  },
  {
    id: "edinburgh",
    name: "Edinburgh",
    description: "Central belt coverage with same day runs south.",
    lat: 55.9533,
    lng: -3.1883,
    href: "/locations/same-day-courier-edinburgh",
    index: "06",
  },
  {
    id: "glasgow",
    name: "Glasgow",
    description: "Scotland's largest freight base, serving the west coast.",
    lat: 55.8642,
    lng: -4.2518,
    href: "/locations/same-day-courier-glasgow",
    index: "07",
  },
  {
    id: "liverpool",
    name: "Liverpool",
    description: "Port and dock collections handled around the clock.",
    lat: 53.4084,
    lng: -2.9916,
    href: "/locations/same-day-courier-liverpool",
    index: "08",
  },
  {
    id: "nottingham",
    name: "Nottingham",
    description: "East Midlands cover, minutes from the M1 and A46.",
    lat: 52.9548,
    lng: -1.1581,
    href: "/locations/same-day-courier-nottingham",
    index: "09",
  },
  {
    id: "sheffield",
    name: "Sheffield",
    description: "South Yorkshire and Peak District deliveries made direct.",
    lat: 53.3811,
    lng: -1.4701,
    href: "/locations/same-day-courier-sheffield",
    index: "10",
  },
  {
    id: "cardiff",
    name: "Cardiff",
    description: "Welsh capital and the valleys, plus cross-border runs.",
    lat: 51.4816,
    lng: -3.1791,
    href: "/locations/same-day-courier-cardiff",
    index: "11",
  },
  {
    id: "newcastle",
    name: "Newcastle",
    description: "North East and Tyneside, including port and border freight.",
    lat: 54.9783,
    lng: -1.6178,
    href: "/locations/same-day-courier-newcastle",
    index: "12",
  },
] as const satisfies readonly CoverageCity[];

export function getCoverageCity(id: string): CoverageCity | undefined {
  return coverageCities.find((city) => city.id === id);
}
