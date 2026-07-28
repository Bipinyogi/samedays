export type TransportService = {
  code: string;
  name: string;
  summary: string;
  description: string;
  proofPoints: readonly [string, string];
  status: string;
  image: string;
  imageAlt: string;
  href: string | null;
  anchor: string | null;
};

export const transportServices = [
  {
    code: "SD-01",
    name: "Same Day Courier UK",
    summary: "Dedicated UK delivery, one vehicle and one job.",
    description:
      "Urgent same day courier transport with no co-loading and direct door-to-door delivery across the UK mainland.",
    proofPoints: [
      "Van collection aimed within 60 minutes, subject to availability",
      "24/7 dedicated vehicle coverage",
    ],
    status: "UK nationwide",
    image: "/services/same-day-uk.jpg",
    imageAlt:
      "Courier handing a parcel at the rear of a dedicated same day delivery van",
    href: "/same-day-uk",
    anchor: "Same day courier UK — dedicated door-to-door service",
  },
  {
    code: "EU-02",
    name: "European Dedicated Transport",
    summary: "Door-to-door UK and European road freight.",
    description:
      "Dedicated European transport with no groupage and support for EORI, incoterms, commodity codes and commercial invoices.",
    proofPoints: [
      "In-house customs paperwork support",
      "Dedicated load with no groupage",
    ],
    status: "UK ↔ Europe",
    image: "/services/european-dedicated-transport.jpg",
    imageAlt: "Dedicated European road freight vehicle carrying a direct load",
    href: null,
    anchor: null,
  },
  {
    code: "TC-03",
    name: "Temperature Controlled Transport",
    summary: "Dedicated cold-chain transport from -25°C to +25°C.",
    description:
      "Temperature controlled courier services for pharmaceutical, food, chilled and frozen supply chains across the UK.",
    proofPoints: [
      "-25°C to +25°C capability",
      "Temperature logs available on request",
    ],
    status: "Cold chain",
    image: "/services/temperature-controlled.webp",
    imageAlt: "Refrigerated vehicle used for temperature controlled transport",
    href: null,
    anchor: null,
  },
  {
    code: "ADR-04",
    name: "Hazardous Freight Transport",
    summary: "Dedicated dangerous-goods movements across the UK and Europe.",
    description:
      "ADR hazardous freight transport using trained drivers, compliant vehicles and the required documentation for Classes 2–9.",
    proofPoints: [
      "ADR-trained drivers",
      "Dangerous goods Classes 2–9",
    ],
    status: "UK & Europe",
    image: "/services/hazardous-freight.jpg",
    imageAlt:
      "ADR tanker displaying dangerous-goods hazard placards on a motorway",
    href: null,
    anchor: null,
  },
  {
    code: "HCM-05",
    name: "HIAB Crane & Moffett Transport",
    summary: "Specialist delivery with lifting and unloading on site.",
    description:
      "HIAB crane lorries and Moffett-mounted forklifts for plant, machinery, building materials and construction-site deliveries.",
    proofPoints: [
      "On-site lifting and unloading",
      "Load and site assessment before dispatch",
    ],
    status: "Specialist lift",
    image: "/services/hiab-crane-moffett.jpg",
    imageAlt: "HIAB crane vehicle lifting a heavy load at a delivery site",
    href: null,
    anchor: null,
  },
  {
    code: "AOG-06",
    name: "Aircraft on Ground Courier",
    summary: "Priority aviation logistics for urgent aircraft parts.",
    description:
      "AOG courier transport for time-critical aircraft components delivered directly to airports, hangars and MRO teams.",
    proofPoints: [
      "24/7 priority aviation response",
      "Proof of delivery for critical parts",
    ],
    status: "Aviation priority",
    image: "/services/aircraft-on-ground.webp",
    imageAlt:
      "Air cargo being loaded onto an aircraft for time-critical AOG delivery",
    href: null,
    anchor: null,
  },
  {
    code: "FORS-07",
    name: "FORS Accredited Transport",
    summary: "Safety-led transport for construction and major projects.",
    description:
      "FORS transport supporting London construction, TfL supply chains and projects with strict operator-compliance requirements.",
    proofPoints: [
      "FORS operator accreditation",
      "Safety-led project transport",
    ],
    status: "Project compliant",
    image: "/services/fors-transport.jpg",
    imageAlt: "FORS transport vehicle serving a safety-led construction project",
    href: null,
    anchor: null,
  },
] as const satisfies readonly TransportService[];
