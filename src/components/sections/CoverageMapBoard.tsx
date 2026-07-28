"use client";

import type * as Leaflet from "leaflet";
import type { Map as LeafletMap, Marker as LeafletMarker } from "leaflet";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { coverageCities, type CoverageCity } from "@/lib/coverageCities";

const TILE_URL = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
const TILE_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

function prefersReducedMotion() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function buildMarkerHtml(city: CoverageCity, selected: boolean, pulse: boolean) {
  const size = selected ? 18 : 10;
  const pulseClass = selected && pulse ? " coverage-marker--pulse" : "";
  const label = selected
    ? `<span class="coverage-marker__label">${city.name}</span>`
    : "";
  return `<span class="coverage-marker${
    selected ? " coverage-marker--selected" : ""
  }${pulseClass}" style="width:${size}px;height:${size}px;">${label}</span>`;
}

function markerIcon(leaflet: typeof Leaflet, city: CoverageCity, selected: boolean) {
  return leaflet.divIcon({
    className: "",
    html: buildMarkerHtml(city, selected, !prefersReducedMotion()),
    iconSize: selected ? [18, 18] : [10, 10],
  });
}

export default function CoverageMapBoard() {
  const [selectedId, setSelectedId] = useState<string>(coverageCities[0].id);
  const selectedIdRef = useRef(selectedId);
  selectedIdRef.current = selectedId;

  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const mapPaneRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const leafletRef = useRef<typeof Leaflet | null>(null);
  const markersRef = useRef<Map<string, LeafletMarker>>(new Map());
  const panelFirstPaint = useRef(true);

  const selectedCity =
    coverageCities.find((city) => city.id === selectedId) ?? coverageCities[0];

  // Progressive enhancement: once the board mounts, hide the SSR city list
  // (see CoverageSection) in favour of this interactive board.
  useEffect(() => {
    const section = rootRef.current?.closest("section");
    section?.classList.add("js-coverage-ready");
    return () => section?.classList.remove("js-coverage-ready");
  }, []);

  // Scroll-triggered entrance (header + board). Skipped for reduced motion.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);
    const section = root.closest("section") ?? root;

    const ctx = gsap.context(() => {
      gsap.from("[data-coverage-intro] > *", {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 78%" },
      });
      gsap.from("[data-coverage-map], [data-coverage-panel]", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 70%" },
      });
      gsap.from("[data-coverage-selector] button", {
        y: 12,
        opacity: 0,
        duration: 0.4,
        stagger: 0.03,
        ease: "power2.out",
        scrollTrigger: { trigger: section, start: "top 62%" },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const pane = mapPaneRef.current;
    if (!pane) return;

    let cancelled = false;
    let observer: IntersectionObserver | null = null;

    const initMap = async () => {
      try {
        const { default: leaflet } = await import("@/lib/loadLeaflet");
        if (cancelled || !pane) return;

        leafletRef.current = leaflet;

        const map = leaflet.map(pane, {
          zoomControl: false,
          attributionControl: true,
          scrollWheelZoom: false,
        });
        mapRef.current = map;

        leaflet
          .tileLayer(TILE_URL, {
            attribution: TILE_ATTRIBUTION,
            maxZoom: 19,
          })
          .addTo(map);

        const bounds = leaflet.latLngBounds(
          coverageCities.map((city) => [city.lat, city.lng]),
        );
        map.fitBounds(bounds, { padding: [24, 24] });

        coverageCities.forEach((city) => {
          const isSelected = city.id === selectedIdRef.current;
          const marker = leaflet
            .marker([city.lat, city.lng], {
              icon: markerIcon(leaflet, city, isSelected),
            })
            .addTo(map);

          marker.on("click", () => setSelectedId(city.id));
          markersRef.current.set(city.id, marker);
        });
      } catch (error) {
        if (!cancelled) {
          console.error("Failed to load coverage map:", error);
        }
      }
    };

    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer?.disconnect();
          observer = null;
          void initMap();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(pane);

    const markers = markersRef.current;
    return () => {
      cancelled = true;
      observer?.disconnect();
      markers.clear();
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const leaflet = leafletRef.current;
    if (!leaflet) return;

    markersRef.current.forEach((marker, id) => {
      const city = coverageCities.find((c) => c.id === id);
      if (!city) return;
      marker.setIcon(markerIcon(leaflet, city, id === selectedId));
      if (id === selectedId) {
        marker.setZIndexOffset(1000);
      } else {
        marker.setZIndexOffset(0);
      }
    });

    const city =
      coverageCities.find((c) => c.id === selectedId) ?? coverageCities[0];
    const map = mapRef.current;
    if (map && typeof map.flyTo === "function") {
      if (prefersReducedMotion()) {
        map.setView([city.lat, city.lng], Math.max(map.getZoom(), 7), {
          animate: false,
        });
      } else {
        map.flyTo([city.lat, city.lng], Math.max(map.getZoom(), 7), {
          duration: 0.85,
        });
      }
    }
  }, [selectedId]);

  // Panel content crossfade on city change.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    if (panelFirstPaint.current) {
      panelFirstPaint.current = false;
      return;
    }

    if (prefersReducedMotion()) return;

    gsap.fromTo(
      panel,
      { opacity: 0.35, y: 10 },
      { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" },
    );
  }, [selectedId]);

  return (
    <div ref={rootRef} className="grid gap-6 lg:grid-cols-[3fr_2fr] lg:gap-8">
      <div
        ref={mapPaneRef}
        data-testid="coverage-map"
        data-coverage-map
        className="coverage-map relative z-0 min-h-[18rem] w-full overflow-hidden border border-warm-border bg-[#e8eef5] lg:min-h-[32rem]"
      />

      <div
        ref={panelRef}
        data-coverage-panel
        className="flex flex-col border border-warm-border bg-white p-6 shadow-sm"
      >
        <span className="font-display text-xs font-semibold uppercase tracking-widest text-orange">
          {selectedCity.index} &middot; Coverage
        </span>
        <h3 className="mt-2 font-display text-2xl font-bold uppercase text-navy">
          {selectedCity.name}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-navy/65">
          {selectedCity.description}
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <Link
            href="/#quote"
            className="inline-flex cursor-pointer items-center justify-center bg-orange px-4 py-3 font-display text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-orange-dark"
          >
            Quote from {selectedCity.name}
          </Link>
          <Link
            href={selectedCity.href}
            className="inline-flex cursor-pointer items-center gap-1 text-sm font-semibold text-orange hover:underline"
          >
            Same day {selectedCity.name} →
          </Link>
        </div>
      </div>

      <div
        data-coverage-selector
        className="flex flex-wrap gap-2 lg:col-span-2"
      >
        {coverageCities.map((city) => {
          const isSelected = city.id === selectedId;
          return (
            <button
              key={city.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(city.id)}
              className={`flex min-h-11 cursor-pointer items-center gap-2 border px-4 py-2 font-display text-xs font-semibold uppercase tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange ${
                isSelected
                  ? "border-orange bg-orange text-navy"
                  : "border-warm-border bg-white text-navy/70 hover:border-orange/50"
              }`}
            >
              {city.index} {city.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
