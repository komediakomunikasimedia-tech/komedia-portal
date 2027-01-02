"use client";

import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  BANDUNG_DEFAULT_CENTER,
  BANDUNG_LOCATIONS,
  isValidLatLng,
} from "@/lib/bandung-locations";

interface AdminMiniMapProps {
  lat: number | null;
  lng: number | null;
  label?: string;
  onPickCoords: (lat: number, lng: number) => void;
}

export default function AdminMiniMap({
  lat,
  lng,
  label,
  onPickCoords,
}: AdminMiniMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const onPickRef = useRef(onPickCoords);
  const lastPickedByMapRef = useRef<string>("");

  useEffect(() => {
    onPickRef.current = onPickCoords;
  }, [onPickCoords]);

  const createPinIcon = (pinLabel?: string) => {
    const safeTitle = (pinLabel || "Titik Liputan").replace(/[<>]/g, "");
    return L.divIcon({
      className: "komedia-leaflet-marker-wrap",
      html: `
        <div class="komedia-admin-pin" title="${safeTitle}">
          <span class="komedia-admin-pin-dot"></span>
          <span class="komedia-admin-pin-stem"></span>
        </div>
      `,
      iconSize: [24, 34],
      iconAnchor: [12, 32],
    });
  };

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const hasInitial =
      lat !== null && lng !== null && isValidLatLng(lat, lng);
    const initialCenter: L.LatLngExpression = hasInitial
      ? [lat, lng]
      : BANDUNG_DEFAULT_CENTER;
    const initialZoom = hasInitial ? 15 : 12;

    const map = L.map(containerRef.current, {
      center: initialCenter,
      zoom: initialZoom,
      minZoom: 10,
      maxZoom: 19,
      zoomControl: true,
      scrollWheelZoom: true,
      attributionControl: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OSM</a>',
      maxZoom: 19,
    }).addTo(map);

    // Titik referensi kawasan Bandung agar admin mudah berorientasi
    const refLayer = L.layerGroup().addTo(map);
    BANDUNG_LOCATIONS.forEach((loc) => {
      L.circleMarker([loc.lat, loc.lng], {
        radius: 5,
        color: "#1C193F",
        weight: 1.5,
        fillColor: "#F9B825",
        fillOpacity: 0.72,
      })
        .bindTooltip(loc.shortLabel, { direction: "top", offset: [0, -6] })
        .on("click", (e) => {
          L.DomEvent.stopPropagation(e);
          const nextLat = Number(loc.lat.toFixed(6));
          const nextLng = Number(loc.lng.toFixed(6));
          lastPickedByMapRef.current = `${nextLat},${nextLng}`;
          onPickRef.current(nextLat, nextLng);
        })
        .addTo(refLayer);
    });

    map.on("click", (e: L.LeafletMouseEvent) => {
      const nextLat = Number(e.latlng.lat.toFixed(6));
      const nextLng = Number(e.latlng.lng.toFixed(6));
      lastPickedByMapRef.current = `${nextLat},${nextLng}`;
      onPickRef.current(nextLat, nextLng);
    });

    mapRef.current = map;

    const resizeTimer = window.setTimeout(() => {
      map.invalidateSize();
    }, 150);

    return () => {
      window.clearTimeout(resizeTimer);
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const hasCoords = lat !== null && lng !== null && isValidLatLng(lat, lng);

    if (!hasCoords) {
      if (markerRef.current) {
        markerRef.current.remove();
        markerRef.current = null;
      }
      return;
    }

    const pos: L.LatLngExpression = [lat, lng];

    if (!markerRef.current) {
      const marker = L.marker(pos, {
        draggable: true,
        icon: createPinIcon(label),
        zIndexOffset: 1000,
      }).addTo(map);

      marker.on("dragend", () => {
        const ll = marker.getLatLng();
        const nextLat = Number(ll.lat.toFixed(6));
        const nextLng = Number(ll.lng.toFixed(6));
        lastPickedByMapRef.current = `${nextLat},${nextLng}`;
        onPickRef.current(nextLat, nextLng);
      });

      markerRef.current = marker;
    } else {
      markerRef.current.setLatLng(pos);
      markerRef.current.setIcon(createPinIcon(label));
    }

    const key = `${Number(lat.toFixed(6))},${Number(lng.toFixed(6))}`;
    if (lastPickedByMapRef.current === key) {
      lastPickedByMapRef.current = "";
      return;
    }

    map.flyTo(pos, Math.max(map.getZoom(), 15), {
      duration: 0.45,
      easeLinearity: 0.3,
    });
  }, [lat, lng, label]);

  return (
    <div className="relative overflow-hidden rounded-sm border-2 border-[#1C193F]/25 bg-slate-100 dark:border-[#F9B825]/45 dark:bg-[#12102B]">
      <div
        ref={containerRef}
        className="komedia-admin-minimap h-[270px] w-full"
        aria-label="Peta mini interaktif pemilih koordinat artikel"
      />
      <div className="pointer-events-none absolute bottom-2 left-2 z-[400] rounded-sm border border-[#1C193F]/20 bg-[#1C193F]/90 px-2.5 py-1 text-[10px] font-bold text-[#F9B825] shadow-sm">
        Klik peta, titik kuning, atau geser pin untuk akurasi 100%
      </div>
    </div>
  );
}
