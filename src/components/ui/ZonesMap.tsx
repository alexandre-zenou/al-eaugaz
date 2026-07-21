"use client";

import { useEffect, useRef } from "react";

const ZONES = [
  { name: "Villiers-sur-Marne", lat: 48.8286, lng: 2.5459, primary: true },
  { name: "Le Plessis-Trévise", lat: 48.8106, lng: 2.5720, primary: false },
  { name: "Champigny-sur-Marne", lat: 48.8170, lng: 2.5150, primary: false },
  { name: "Chennevières-sur-Marne", lat: 48.7975, lng: 2.5340, primary: false },
  { name: "Bry-sur-Marne", lat: 48.8397, lng: 2.5250, primary: false },
  { name: "Noisy-le-Grand", lat: 48.8480, lng: 2.5530, primary: false },
  { name: "Créteil", lat: 48.7900, lng: 2.4550, primary: false },
  { name: "Saint-Maur-des-Fossés", lat: 48.7990, lng: 2.4930, primary: false },
  { name: "Nogent-sur-Marne", lat: 48.8360, lng: 2.4820, primary: false },
  { name: "Vincennes", lat: 48.8478, lng: 2.4370, primary: false },
  { name: "Fontenay-sous-Bois", lat: 48.8510, lng: 2.4770, primary: false },
  { name: "Paris", lat: 48.8566, lng: 2.3522, primary: false },
];

export function ZonesMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    let L: any;
    let map: any;

    (async () => {
      L = (await import("leaflet")).default;
      await import("leaflet/dist/leaflet.css");

      // Évite la double-init en StrictMode
      if ((containerRef.current as any)._leaflet_id) return;

      map = L.map(containerRef.current!, {
        center: [48.825, 2.475],
        zoom: 11,
        zoomControl: false,
        scrollWheelZoom: false,
        attributionControl: false,
      });
      mapRef.current = map;

      // CartoDB Light — épuré, s'intègre parfaitement avec la charte teal
      L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
        {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
          subdomains: "abcd",
          maxZoom: 19,
        }
      ).addTo(map);

      // Attribution discrète en bas à droite
      L.control.attribution({ position: "bottomright", prefix: false }).addTo(map);

      // Zoom control repositionné
      L.control.zoom({ position: "bottomright" }).addTo(map);

      ZONES.forEach(({ name, lat, lng, primary }) => {
        const size = primary ? 14 : 10;
        const color = primary ? "#1a6a70" : "#74c0c3";
        const border = primary ? "#0a2426" : "#1a6a70";

        const icon = L.divIcon({
          className: "",
          html: `
            <div style="
              width:${size}px;
              height:${size}px;
              background:${color};
              border:2px solid ${border};
              border-radius:50%;
              box-shadow:0 0 0 4px ${primary ? "rgba(26,106,112,0.18)" : "rgba(116,192,195,0.2)"};
              position:relative;
            "></div>
            <div style="
              position:absolute;
              top:-1px;
              left:${size + 6}px;
              white-space:nowrap;
              font-family:'Manrope',system-ui,sans-serif;
              font-size:${primary ? "12px" : "11px"};
              font-weight:${primary ? "700" : "600"};
              color:${primary ? "#0a2426" : "#153b3e"};
              background:${primary ? "rgba(236,247,247,0.92)" : "rgba(250,253,252,0.85)"};
              padding:2px 7px;
              border-radius:20px;
              border:1px solid ${primary ? "#a9dadb" : "#e4f0ef"};
              backdrop-filter:blur(4px);
              pointer-events:none;
            ">${name}</div>
          `,
          iconSize: [120, size],
          iconAnchor: [size / 2, size / 2],
        });

        L.marker([lat, lng], { icon }).addTo(map);
      });
    })();

    return () => {
      map?.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-[400px] w-full overflow-hidden rounded-2xl border border-line shadow-sm lg:h-[460px]"
      aria-label="Carte des zones d'intervention À l'eau gaz"
    />
  );
}
