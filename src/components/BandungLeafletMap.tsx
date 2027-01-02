"use client";

import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { BandungLocation } from "@/lib/bandung-locations";

export interface LeafletSpotItem {
  location: BandungLocation;
  articleCount: number;
}

interface BandungLeafletMapProps {
  spots: LeafletSpotItem[];
  activeId: string;
  onSelectSpot: (id: string) => void;
}

const BANDUNG_CENTER: L.LatLngExpression = [-6.899, 107.619];
const DEFAULT_ZOOM = 11;

// Approximate subtle contour polygon highlighting Cekungan Bandung Raya
const BANDUNG_BASIN_RING: L.LatLngExpression[] = [
  [-6.805, 107.555],
  [-6.798, 107.638],
  [-6.832, 107.705],
  [-6.905, 107.738],
  [-6.982, 107.708],
  [-7.018, 107.625],
  [-6.995, 107.542],
  [-6.925, 107.508],
  [-6.858, 107.515],
];

export default function BandungLeafletMap({
  spots,
  activeId,
  onSelectSpot,
}: BandungLeafletMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const onSelectRef = useRef(onSelectSpot);

  useEffect(() => {
    onSelectRef.current = onSelectSpot;
  }, [onSelectSpot]);

  // Initialize Leaflet map once on mount
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: BANDUNG_CENTER,
      zoom: DEFAULT_ZOOM,
      minZoom: 10,
      maxZoom: 16,
      zoomControl: false,
      scrollWheelZoom: false,
      attributionControl: true,
    });

    L.control.zoom({ position: "bottomright" }).addTo(map);

    // Dark-themed OpenStreetMap tile (CartoDB Dark Matter — ringan & tanpa API key)
    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OSM</a> &copy; <a href="https://carto.com/attributions" target="_blank" rel="noopener noreferrer">CARTO</a>',
        subdomains: "abcd",
        maxZoom: 19,
      }
    ).addTo(map);

    // Subtle Bandung Raya basin contour ring
    L.polygon(BANDUNG_BASIN_RING, {
      color: "#F9B825",
      weight: 1.5,
      opacity: 0.32,
      dashArray: "5 6",
      fillColor: "#F9B825",
      fillOpacity: 0.04,
      interactive: false,
    }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    // Ensure proper layout after CSS mount
    const resizeTimer = window.setTimeout(() => {
      map.invalidateSize();
    }, 150);

    return () => {
      window.clearTimeout(resizeTimer);
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  // Sync markers whenever spots or activeId changes
  useEffect(() => {
    const map = mapRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();

    spots.forEach(({ location, articleCount }) => {
      const isActive = location.id === activeId;
      const safeLabel = location.shortLabel.replace(/[<>]/g, "");

      const icon = L.divIcon({
        className: "komedia-leaflet-marker-wrap",
        html: `
          <div class="komedia-leaflet-pin ${isActive ? "is-active" : ""}" role="button" aria-label="${safeLabel}">
            ${isActive ? '<span class="komedia-leaflet-pulse"></span>' : ""}
            <span class="komedia-leaflet-dot">
              ${articleCount > 1 ? `<span class="komedia-leaflet-count">${articleCount}</span>` : ""}
            </span>
            <span class="komedia-leaflet-label">${safeLabel}</span>
          </div>
        `,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });

      const marker = L.marker([location.lat, location.lng], {
        icon,
        zIndexOffset: isActive ? 500 : 100,
        title: `${location.label} (${articleCount} artikel)`,
      });

      marker.on("click", () => {
        onSelectRef.current(location.id);
      });

      marker.addTo(layer);
    });
  }, [spots, activeId]);

  // Smoothly pan to the active pin when user selects a tab or pin
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const target = spots.find((s) => s.location.id === activeId);
    if (!target) return;

    const currentZoom = map.getZoom();
    map.flyTo([target.location.lat, target.location.lng], Math.max(currentZoom, 12), {
      duration: 0.7,
      easeLinearity: 0.25,
    });
  }, [activeId, spots]);

  return (
    <div
      ref={containerRef}
      className="komedia-leaflet-map h-[380px] w-full bg-[#12102B] sm:h-[420px] lg:h-full lg:min-h-[430px]"
      aria-label="Peta geografis interaktif Jejak Liputan Bandung Raya"
    />
  );
}
