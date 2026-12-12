"use client";

import { useEffect, useRef } from "react";
import type * as LeafletNS from "leaflet";
import "leaflet/dist/leaflet.css";
import { MAP_CENTER } from "@/data/navigation";

/** Footer Leaflet map of Islamabad (#ftmap), loaded when it comes within 600px of the viewport. */
export default function FooterMap({ place }: { place: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const m = ref.current;
    if (!m) return;
    let cancelled = false;
    let map: LeafletNS.Map | null = null;
    let ro: ResizeObserver | null = null;
    let label: HTMLSpanElement | null = null;

    const init = (L: typeof LeafletNS) => {
      if (cancelled) return;
      const touch = matchMedia("(pointer:coarse)").matches;
      map = L.map(m, {
        center: MAP_CENTER,
        zoom: 12,
        zoomControl: false,
        scrollWheelZoom: false,
        dragging: !touch,
        keyboard: false,
        ...({ tap: false } as object),
      });
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);
      map.attributionControl.setPrefix(false);
      L.marker(MAP_CENTER, {
        icon: L.divIcon({ className: "ftpin", html: "<i></i>", iconSize: [14, 14] }),
        keyboard: false,
        interactive: false,
      }).addTo(map);
      label = document.createElement("span");
      label.className = "ftml";
      label.textContent = place;
      m.append(label);
      const current = map;
      ro = new ResizeObserver(() => current.invalidateSize());
      ro.observe(m);
    };

    const io = new IntersectionObserver(
      (es, o) => {
        if (!es.some((e) => e.isIntersecting)) return;
        o.disconnect();
        import("leaflet").then((mod) => {
          const L = ((mod as { default?: typeof LeafletNS }).default ?? mod) as typeof LeafletNS;
          init(L);
        });
      },
      { rootMargin: "600px" },
    );
    io.observe(m);

    return () => {
      cancelled = true;
      io.disconnect();
      ro?.disconnect();
      map?.remove();
      label?.remove();
    };
  }, [place]);

  return <div ref={ref} className="ftmap" id="ftmap" role="img" aria-label="Map of Islamabad, Pakistan" data-lenis-prevent=""></div>;
}
