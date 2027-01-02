"use client";

import React, { useMemo } from "react";
import dynamic from "next/dynamic";
import {
  Crosshair,
  ExternalLink,
  MapPin,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import {
  BANDUNG_LOCATIONS,
  detectBandungLocationFromText,
  formatDecimalCoords,
  getBandungLocationById,
  isValidLatLng,
} from "@/lib/bandung-locations";

const AdminMiniMap = dynamic(() => import("./AdminMiniMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[270px] w-full items-center justify-center rounded-sm border-2 border-[#1C193F]/20 bg-slate-100 dark:border-[#F9B825]/35 dark:bg-[#12102B]">
      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#F9B825]/80">
        Memuat Peta Mini Bandung...
      </span>
    </div>
  ),
});

export interface BandungLocationPickerProps {
  locationId: string;
  placeLabel: string;
  latInput: string;
  lngInput: string;
  articleTitle: string;
  articleSlug: string;
  articleSummary: string;
  articleContent: string;
  onChange: (next: {
    locationId: string;
    placeLabel: string;
    latInput: string;
    lngInput: string;
  }) => void;
}

function parseCoordInput(raw: string): number | null {
  const cleaned = raw.trim().replace(",", ".");
  if (!cleaned) return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

export function BandungLocationPicker({
  locationId,
  placeLabel,
  latInput,
  lngInput,
  articleTitle,
  articleSlug,
  articleSummary,
  articleContent,
  onChange,
}: BandungLocationPickerProps) {
  const parsedLat = parseCoordInput(latInput);
  const parsedLng = parseCoordInput(lngInput);
  const hasAnyCoordInput =
    latInput.trim().length > 0 || lngInput.trim().length > 0;
  const hasValidCoords =
    parsedLat !== null &&
    parsedLng !== null &&
    isValidLatLng(parsedLat, parsedLng);

  const selectedPreset = getBandungLocationById(locationId);

  const autoDetected = useMemo(
    () =>
      detectBandungLocationFromText({
        title: articleTitle,
        slug: articleSlug,
        excerpt: articleSummary,
        contentSample: articleContent.slice(0, 1200),
      }),
    [articleTitle, articleSlug, articleSummary, articleContent]
  );

  const activeMapLat = hasValidCoords
    ? parsedLat
    : selectedPreset
      ? selectedPreset.lat
      : autoDetected?.lat ?? null;
  const activeMapLng = hasValidCoords
    ? parsedLng
    : selectedPreset
      ? selectedPreset.lng
      : autoDetected?.lng ?? null;

  const isExplicitlySet = Boolean(
    locationId.trim() || placeLabel.trim() || hasAnyCoordInput
  );

  const handlePresetChange = (nextId: string) => {
    const preset = getBandungLocationById(nextId);
    if (!preset) {
      onChange({
        locationId: "",
        placeLabel: "",
        latInput: "",
        lngInput: "",
      });
      return;
    }

    onChange({
      locationId: preset.id,
      placeLabel: preset.label,
      latInput: preset.lat.toFixed(4),
      lngInput: preset.lng.toFixed(4),
    });
  };

  const handleLatChange = (raw: string) => {
    // Mendukung paste langsung format Google Maps: "-6.8565, 107.6328"
    const pairMatch = raw.match(
      /^\s*(-?\d+(?:\.\d+)?)\s*[,;\s]\s*(-?\d+(?:\.\d+)?)\s*$/
    );
    if (pairMatch) {
      const pLat = Number(pairMatch[1]);
      const pLng = Number(pairMatch[2]);
      if (isValidLatLng(pLat, pLng)) {
        onChange({
          locationId,
          placeLabel,
          latInput: pairMatch[1],
          lngInput: pairMatch[2],
        });
        return;
      }
    }

    onChange({
      locationId,
      placeLabel,
      latInput: raw,
      lngInput,
    });
  };

  const handleMapPick = (lat: number, lng: number) => {
    // Cek jika titik tepat di salah satu preset kawasan
    const snappedPreset = BANDUNG_LOCATIONS.find(
      (loc) =>
        Math.abs(loc.lat - lat) < 0.0001 && Math.abs(loc.lng - lng) < 0.0001
    );

    onChange({
      locationId: snappedPreset ? snappedPreset.id : locationId,
      placeLabel:
        snappedPreset && (!placeLabel.trim() || placeLabel === selectedPreset?.label)
          ? snappedPreset.label
          : placeLabel,
      latInput: lat.toFixed(5),
      lngInput: lng.toFixed(5),
    });
  };

  const handleApplyAutoDetected = () => {
    if (!autoDetected) return;
    onChange({
      locationId: autoDetected.id,
      placeLabel: autoDetected.label,
      latInput: autoDetected.lat.toFixed(4),
      lngInput: autoDetected.lng.toFixed(4),
    });
  };

  const handleReset = () => {
    onChange({
      locationId: "",
      placeLabel: "",
      latInput: "",
      lngInput: "",
    });
  };

  return (
    <div className="space-y-4 rounded-sm border border-slate-200 border-l-4 border-l-[#1C193F] bg-white p-5 dark:border-white/10 dark:border-l-[#F9B825] dark:bg-[#161333] sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-200 pb-3 dark:border-white/10">
        <div>
          <h2 className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#1C193F] dark:text-[#F9B825]">
            <MapPin className="h-3.5 w-3.5" />
            Lokasi &amp; Titik Koordinat Peta Bandung
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-white/60">
            Atur kawasan, nama tempat spesifik, dan klik titik presisi di peta
            mini agar pin di <strong>Jejak Liputan Bandung</strong> akurat 100%.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {activeMapLat !== null && activeMapLng !== null && (
            <a
              href={`https://www.google.com/maps?q=${activeMapLat},${activeMapLng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-sm border border-slate-300 bg-slate-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1C193F] transition hover:border-[#1C193F] hover:bg-[#F9B825] dark:border-[#F9B825]/40 dark:bg-[#12102B] dark:text-[#F9B825] dark:hover:bg-[#F9B825] dark:hover:text-[#1C193F]"
            >
              Cek Google Maps
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
          {isExplicitlySet && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-sm border border-slate-300 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-600 transition hover:border-[#E53E3E] hover:text-[#E53E3E] dark:border-white/20 dark:text-white/65 dark:hover:border-[#ff8a8a] dark:hover:text-[#ff8a8a]"
            >
              <RotateCcw className="h-3 w-3" />
              Reset Otomatis
            </button>
          )}
        </div>
      </div>

      {/* Info Deteksi Otomatis bila koordinat belum dikunci manual */}
      {!isExplicitlySet && autoDetected && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-sm border border-[#F9B825]/55 bg-[#FFFDF5] px-3.5 py-2.5 dark:bg-[#1E1B4B]">
          <div className="flex items-center gap-2 text-xs text-[#1C193F] dark:text-white/90">
            <Sparkles className="h-4 w-4 shrink-0 text-[#B45309] dark:text-[#F9B825]" />
            <span>
              Deteksi otomatis:{" "}
              <strong className="font-extrabold">{autoDetected.label}</strong>{" "}
              <code className="rounded-sm bg-[#F9B825]/25 px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#1C193F] dark:text-[#F9B825]">
                {formatDecimalCoords(autoDetected.lat, autoDetected.lng)}
              </code>
            </span>
          </div>
          <button
            type="button"
            onClick={handleApplyAutoDetected}
            className="inline-flex items-center gap-1 rounded-sm bg-[#1C193F] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#F9B825] transition hover:bg-[#F9B825] hover:text-[#1C193F] dark:bg-[#F9B825] dark:text-[#1C193F]"
          >
            <Crosshair className="h-3 w-3" />
            Gunakan &amp; Kunci Titik
          </button>
        </div>
      )}

      <div className="grid gap-3.5 sm:grid-cols-2">
        {/* Dropdown Kawasan Bandung */}
        <div>
          <label
            htmlFor="field-coverage-location"
            className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-white/75"
          >
            Kawasan Bandung (Preset)
          </label>
          <select
            id="field-coverage-location"
            value={locationId}
            onChange={(e) => handlePresetChange(e.target.value)}
            className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-[#1C193F] focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
          >
            <option value="">
              — Deteksi otomatis dari judul/isi artikel —
            </option>
            {BANDUNG_LOCATIONS.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.label} ({loc.lat.toFixed(4)}, {loc.lng.toFixed(4)})
              </option>
            ))}
          </select>
        </div>

        {/* Nama Tempat Spesifik */}
        <div>
          <label
            htmlFor="field-place-label"
            className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-white/75"
          >
            Nama Tempat Spesifik{" "}
            <span className="font-normal normal-case text-slate-400">
              (label pin)
            </span>
          </label>
          <input
            id="field-place-label"
            type="text"
            value={placeLabel}
            onChange={(e) =>
              onChange({
                locationId,
                placeLabel: e.target.value,
                latInput,
                lngInput,
              })
            }
            placeholder="Contoh: Kopi Tahura, Dago Pakar"
            className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-[#1C193F] placeholder:font-normal placeholder:text-slate-400 focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
          />
        </div>
      </div>

      {/* Input Latitude & Longitude */}
      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="field-coverage-lat"
            className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-white/75"
          >
            Latitude{" "}
            <span className="font-normal normal-case text-slate-400">
              (bisa paste &quot;lat, lng&quot;)
            </span>
          </label>
          <input
            id="field-coverage-lat"
            type="text"
            inputMode="decimal"
            value={latInput}
            onChange={(e) => handleLatChange(e.target.value)}
            placeholder="Contoh: -6.8565"
            className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs text-[#1C193F] placeholder:font-sans placeholder:text-slate-400 focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
          />
        </div>

        <div>
          <label
            htmlFor="field-coverage-lng"
            className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-white/75"
          >
            Longitude
          </label>
          <input
            id="field-coverage-lng"
            type="text"
            inputMode="decimal"
            value={lngInput}
            onChange={(e) =>
              onChange({
                locationId,
                placeLabel,
                latInput,
                lngInput: e.target.value,
              })
            }
            placeholder="Contoh: 107.6328"
            className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs text-[#1C193F] placeholder:font-sans placeholder:text-slate-400 focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
          />
        </div>
      </div>

      {hasAnyCoordInput && !hasValidCoords && (
        <p className="rounded-sm border-l-2 border-[#E53E3E] bg-[#E53E3E]/10 px-3 py-1.5 text-[11px] font-semibold text-[#c53030] dark:text-[#ff9c9c]">
          Koordinat belum lengkap atau di luar rentang valid (Latitude -90 s/d
          90, Longitude -180 s/d 180).
        </p>
      )}

      {/* Peta Mini Interaktif */}
      <AdminMiniMap
        lat={activeMapLat}
        lng={activeMapLng}
        label={placeLabel.trim() || selectedPreset?.label || autoDetected?.label}
        onPickCoords={handleMapPick}
      />

      <p className="text-[11px] text-slate-500 dark:text-white/55">
        Tersimpan langsung ke kolom{" "}
        <code className="rounded-sm bg-slate-200 px-1 dark:bg-white/10">
          coverage_location
        </code>{" "}
        tanpa perlu migrasi database tambahan.{" "}
        {hasValidCoords && (
          <span className="font-mono font-bold text-[#0F766E] dark:text-[#5EEAD4]">
            Pin aktif: {formatDecimalCoords(parsedLat as number, parsedLng as number)}
          </span>
        )}
      </p>
    </div>
  );
}
