"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type NavItem = { label: string; links: { name: string; href: string }[] };

const navItems: NavItem[] = [
  {
    label: "Company",
    links: [
      { name: "Who We Are", href: "/about" },
      { name: "Our Team", href: "/our-team" },
      { name: "Opening Hours", href: "/opening-hours" },
      { name: "Contact Us", href: "/contact" },
    ],
  },
  {
    label: "Transport",
    links: [
      { name: "Same Day UK", href: "/same-day-uk" },
      {
        name: "European Dedicated Transport",
        href: "/european-dedicated-transport",
      },
      {
        name: "Temperature Controlled",
        href: "/temperature-controlled-transport",
      },
      { name: "Hazardous Freight", href: "/hazardous-freight" },
      { name: "HIAB Crane & Moffett", href: "/hiab-crane-and-moffett" },
      { name: "Aircraft on Ground AOG", href: "/aircraft-on-ground-aog" },
      { name: "FORS Transport", href: "/fors-transport" },
    ],
  },
  {
    label: "Delivery",
    links: [
      { name: "Same Day Delivery", href: "/same-day-delivery" },
      { name: "Timed Delivery", href: "/timed-delivery" },
      { name: "Multi-Drop Delivery", href: "/multi-drops-delivery" },
      { name: "Vehicle & Driver Day Hire", href: "/vehicle-driver-day-hire" },
      { name: "2 Man Team Delivery", href: "/2-man-team-delivery" },
    ],
  },
  {
    label: "Vehicles",
    links: [
      { name: "Vans and Lorries", href: "/vans-and-lorries" },
      { name: "Specialist Vehicles", href: "/specialist-vehicles" },
    ],
  },
  {
    label: "Industry",
    links: [
      { name: "Retail & E-Commerce", href: "/industries/retail-ecommerce" },
      { name: "Pharmaceutical", href: "/industries/pharmaceutical" },
      {
        name: "Aerospace & Aviation",
        href: "/industries/aerospace-aviation",
      },
      { name: "Construction", href: "/industries/construction" },
      {
        name: "Events & Exhibitions",
        href: "/industries/events-exhibitions",
      },
      { name: "Film & Productions", href: "/industries/film-productions" },
      {
        name: "Printing & Advertising",
        href: "/industries/printing-advertising",
      },
      { name: "Manufacturing", href: "/industries/manufacturing" },
      { name: "Transport & Haulage", href: "/industries/transport-haulage" },
    ],
  },
  {
    label: "Resources",
    links: [
      { name: "Blog", href: "/blog" },
      { name: "FAQs", href: "/faq" },
      { name: "Trading Account", href: "/trading-account-application" },
      { name: "Make a Payment", href: "/make-a-payment" },
    ],
  },
];

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-3.5 w-3.5 transition-transform duration-200 ${
        open ? "rotate-180" : ""
      }`}
      aria-hidden="true"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
      <path d="M22 6l-10 7L2 6" />
    </svg>
  );
}

export default function Header() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openDropdown) return;

    function onPointerDown(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [openDropdown]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeAll = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setOpenAccordion(null);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-warm-border bg-white">
      <div className="hidden h-10 bg-navy-mid lg:block">
        <div className="container flex h-full items-center justify-between">
          <p className="text-xs text-white/70">24/7 Service Available</p>
          <div className="flex items-center gap-6">
            <a
              href="tel:03300430093"
              className="flex items-center gap-2 text-xs text-white transition-colors hover:text-orange"
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              0330 043 0093
            </a>
            <a
              href="mailto:transport@samedayscourier.com"
              className="flex items-center gap-2 text-xs text-white/70 transition-colors hover:text-orange"
            >
              <MailIcon className="h-3.5 w-3.5" />
              transport@samedayscourier.com
            </a>
          </div>
        </div>
      </div>

      <div ref={navRef} className="container">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            onClick={closeAll}
            className="shrink-0 font-display text-xl font-bold uppercase"
          >
            <span className="text-navy">Same Day</span>{" "}
            <span className="text-orange">Courier</span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center">
              {navItems.map((item) => {
                const isOpen = openDropdown === item.label;
                return (
                  <li key={item.label} className="relative">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      onClick={() =>
                        setOpenDropdown(isOpen ? null : item.label)
                      }
                      className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-navy/70 transition-colors hover:text-navy"
                    >
                      {item.label}
                      <Chevron open={isOpen} />
                    </button>

                    {isOpen && (
                      <ul className="absolute left-0 top-full z-50 min-w-52 border border-warm-border bg-white py-2 shadow-xl">
                        {item.links.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              onClick={closeAll}
                              className="block whitespace-nowrap px-4 py-2.5 text-sm text-gray-700 transition-colors hover:bg-warm-bg hover:text-orange"
                            >
                              {link.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/request-a-quote"
              onClick={closeAll}
              className="hidden rounded-full bg-orange px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-dark lg:inline-block"
            >
              Get a Quote
            </Link>

            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((open) => !open)}
              className="p-2 text-navy lg:hidden"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6"
                aria-hidden="true"
              >
                {mobileOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <path d="M3 6h18M3 12h18M3 18h18" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="max-h-[80vh] w-full overflow-y-auto border-t border-warm-border bg-white lg:hidden"
        >
          <nav aria-label="Mobile" className="container py-4">
            <ul className="divide-y divide-warm-border">
              {navItems.map((item) => {
                const isOpen = openAccordion === item.label;
                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenAccordion(isOpen ? null : item.label)
                      }
                      className="flex w-full items-center justify-between py-3 text-left text-sm font-medium text-navy"
                    >
                      {item.label}
                      <Chevron open={isOpen} />
                    </button>

                    {isOpen && (
                      <ul className="pb-2">
                        {item.links.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              onClick={closeAll}
                              className="block py-2 pl-4 text-sm text-navy/60 transition-colors hover:text-orange"
                            >
                              {link.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 space-y-3">
              <a
                href="tel:03300430093"
                className="block rounded-full border border-navy/20 py-3 text-center text-sm text-navy"
              >
                0330 043 0093
              </a>
              <Link
                href="/request-a-quote"
                onClick={closeAll}
                className="block rounded-full bg-orange py-3 text-center text-sm font-semibold text-white"
              >
                Get a Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
