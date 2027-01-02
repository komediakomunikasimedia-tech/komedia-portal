"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import type { Article } from "@/data/articles";
import {
  BANDUNG_LOCATIONS,
  resolveArticleLocation,
  type BandungLocation,
} from "@/lib/bandung-locations";
import { getCategoryMeta } from "@/lib/categories";
import { RevealOnScroll } from "./MotionPrimitives";
import { SafeImage } from "./SafeImage";

const BandungLeafletMap = dynamic(() => import("./BandungLeafletMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[380px] w-full items-center justify-center bg-[#12102B] sm:h-[420px] lg:min-h-[430px]">
      <div className="text-center">
        <div className="mx-auto h-7 w-7 animate-spin rounded-full border-2 border-[#F9B825]/30 border-t-[#F9B825]" />
        <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F9B825]/80">
          Memuat Peta Bandung Raya...
        </p>
      </div>
    </div>
  ),
});

interface SpotGroup {
  location: BandungLocation;
  articles: Article[];
}

export function BandungCoverageMap({ articles }: { articles: Article[] }) {
  const spotGroups = useMemo<SpotGroup[]>(() => {
    const grouped = new Map<string, SpotGroup>();

    for (const article of articles) {
      const loc = resolveArticleLocation(article);
      if (!loc) continue;
      const existing = grouped.get(loc.id);
      if (existing) {
        existing.articles.push(article);
      } else {
        grouped.set(loc.id, { location: loc, articles: [article] });
      }
    }

    // Jika belum ada artikel yang cocok dengan kata kunci lokasi, tampilkan 3 titik inti
    if (grouped.size === 0) {
      const defaults = BANDUNG_LOCATIONS.slice(0, 3);
      return defaults.map((loc, idx) => ({
        location: loc,
        articles: articles[idx] ? [articles[idx]] : [],
      }));
    }

    // Urutkan berdasarkan artikel terbaru pada tiap pin
    return Array.from(grouped.values()).sort((a, b) => {
      const timeA = a.articles[0]
        ? new Date(a.articles[0].publishedAt).getTime()
        : 0;
      const timeB = b.articles[0]
        ? new Date(b.articles[0].publishedAt).getTime()
        : 0;
      return timeB - timeA;
    });
  }, [articles]);

  const [activeId, setActiveId] = useState<string>(
    () => spotGroups[0]?.location.id ?? BANDUNG_LOCATIONS[0].id
  );
  const [articleIdxBySpot, setArticleIdxBySpot] = useState<
    Record<string, number>
  >({});

  const activeGroup =
    spotGroups.find((g) => g.location.id === activeId) ?? spotGroups[0];
  const currentIdx = activeGroup
    ? Math.min(
        articleIdxBySpot[activeGroup.location.id] ?? 0,
        Math.max(0, activeGroup.articles.length - 1)
      )
    : 0;
  const activeArticle = activeGroup?.articles[currentIdx] ?? null;
  const activeMeta = activeArticle
    ? getCategoryMeta(activeArticle.category)
    : null;

  const mapSpots = useMemo(
    () =>
      spotGroups.map((g) => ({
        location: g.location,
        articleCount: g.articles.length,
      })),
    [spotGroups]
  );

  const handleCycleArticle = (dir: -1 | 1) => {
    if (!activeGroup || activeGroup.articles.length <= 1) return;
    const total = activeGroup.articles.length;
    setArticleIdxBySpot((prev) => ({
      ...prev,
      [activeGroup.location.id]: ((prev[activeGroup.location.id] ?? 0) + dir + total) % total,
    }));
  };

  if (!activeGroup) return null;

  return (
    <section
      id="jejak-liputan"
      aria-labelledby="jejak-liputan-heading"
      className="border-y-[3px] border-[#1C193F] bg-[#1C193F] py-12 text-white dark:border-[#F9B825]/45 dark:bg-[#14122E] sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <RevealOnScroll className="flex flex-col gap-4 border-b border-[#F9B825]/35 pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-sans text-[10.5px] font-extrabold uppercase tracking-[0.22em] text-[#F9B825]">
              Peta Interaktif &middot; Bandung Raya ({spotGroups.length} Titik
              Aktif)
            </p>
            <h2
              id="jejak-liputan-heading"
              className="mt-1.5 font-serif text-[28px] font-bold leading-tight tracking-[-0.02em] text-white sm:text-[36px]"
            >
              Jejak Liputan Bandung
            </h2>
          </div>

          {/* Location Selector Tabs */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Pilih lokasi liputan Bandung"
          >
            {spotGroups.map((group, idx) => {
              const isSelected = group.location.id === activeGroup.location.id;
              return (
                <button
                  key={group.location.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(group.location.id)}
                  className={`tactile-btn inline-flex items-center gap-1.5 rounded-[2px] border px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.06em] ${
                    isSelected
                      ? "border-[#F9B825] bg-[#F9B825] text-[#1C193F]"
                      : "border-white/20 bg-transparent text-white/75 hover:border-[#F9B825]/70 hover:text-[#F9B825]"
                  }`}
                >
                  <span
                    className={`font-serif text-[10.5px] italic ${
                      isSelected ? "text-[#1C193F]/80" : "text-[#F9B825]"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{group.location.shortLabel}</span>
                  {group.articles.length > 1 && (
                    <span
                      className={`rounded-full px-1.5 text-[9.5px] font-extrabold tabular-nums ${
                        isSelected
                          ? "bg-[#1C193F] text-[#F9B825]"
                          : "bg-[#F9B825]/25 text-[#F9B825]"
                      }`}
                    >
                      {group.articles.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </RevealOnScroll>

        {/* Realistic Interactive Leaflet Map + Preview Card */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Map Container (7 cols) */}
          <div className="relative flex flex-col overflow-hidden rounded-[2px] border border-[#F9B825]/45 bg-[#12102B] shadow-[6px_6px_0px_rgba(249,184,37,0.25)] lg:col-span-7">
            <div className="flex items-center justify-between border-b border-[#F9B825]/25 bg-[#14122E] px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#F9B825]/90 sm:px-5">
              <span>Cekungan Bandung &middot; OpenStreetMap Dark</span>
              <span
                className="font-mono text-[10px] font-semibold tracking-[0.06em] text-white/75"
                title={`Koordinat presisi: ${activeGroup.location.lat.toFixed(4)}, ${activeGroup.location.lng.toFixed(4)}`}
              >
                {activeGroup.location.coordsText}
              </span>
            </div>

            <div className="relative flex-1">
              <BandungLeafletMap
                spots={mapSpots}
                activeId={activeGroup.location.id}
                onSelectSpot={(id) => setActiveId(id)}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F9B825]/20 bg-[#14122E] px-4 py-2.5 text-[10.5px] font-medium text-white/65 sm:px-5">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F9B825] ring-2 ring-[#F9B825]/35" />
                  Pin Lokasi Aktif
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#FFFDF5] ring-1 ring-[#F9B825]" />
                  Titik Liputan Lain
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-px w-4 border-t border-dashed border-[#F9B825]/70" />
                  Batas Bandung Raya
                </span>
              </div>
              <span className="font-serif text-[11px] italic text-white/50">
                Gunakan tombol + / − untuk zoom
              </span>
            </div>
          </div>

          {/* Preview Card (5 cols) */}
          <div className="flex lg:col-span-5">
            <article className="flex h-full w-full flex-col overflow-hidden rounded-[2px] border border-[#F9B825]/45 bg-[#FFFDF5] text-[#1C193F] shadow-[6px_6px_0px_rgba(249,184,37,0.9)] dark:bg-[#19163A] dark:text-white dark:shadow-[6px_6px_0px_rgba(249,184,37,0.32)]">
              {/* Location Bar */}
              <div className="flex items-center justify-between gap-2 border-b border-[#1C193F]/10 bg-[#F9B825] px-4 py-2.5 text-[#1C193F]">
                <span className="inline-flex min-w-0 items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.1em]">
                  <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={2.4} />
                  <span className="truncate">{activeGroup.location.label}</span>
                </span>
                {activeGroup.articles.length > 1 ? (
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleCycleArticle(-1)}
                      aria-label="Artikel sebelumnya di lokasi ini"
                      className="inline-flex h-6 w-6 items-center justify-center rounded-[2px] border border-[#1C193F]/40 bg-white/60 text-[#1C193F] transition hover:bg-[#1C193F] hover:text-[#F9B825]"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <span className="px-1 font-mono text-[10px] font-extrabold tabular-nums">
                      {currentIdx + 1}/{activeGroup.articles.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCycleArticle(1)}
                      aria-label="Artikel berikutnya di lokasi ini"
                      className="inline-flex h-6 w-6 items-center justify-center rounded-[2px] border border-[#1C193F]/40 bg-white/60 text-[#1C193F] transition hover:bg-[#1C193F] hover:text-[#F9B825]"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <span className="shrink-0 font-mono text-[10px] font-bold opacity-80">
                    {activeGroup.location.area.split("·")[0].trim()}
                  </span>
                )}
              </div>

              {/* Preview Photo */}
              <Link
                href={
                  activeArticle
                    ? `/berita/${activeArticle.slug}`
                    : "/#berita-terbaru"
                }
                className="group relative block aspect-[16/10] w-full overflow-hidden border-b border-[#1C193F]/15 bg-[#14122E]"
              >
                <SafeImage
                  src={
                    activeArticle?.imageUrl ??
                    "/images/komedia-cover-fallback.svg"
                  }
                  alt={activeArticle?.imageAlt ?? activeGroup.location.label}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                {activeMeta && (
                  <span
                    className={`absolute left-3 top-3 inline-block rounded-[2px] px-2.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.12em] ${activeMeta.badgeClass}`}
                  >
                    {activeMeta.name}
                  </span>
                )}
              </Link>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#9A6B00] dark:text-[#F9B825]">
                    {activeGroup.location.area}
                    {activeArticle ? ` · ${activeArticle.date}` : ""}
                  </p>

                  <Link
                    href={
                      activeArticle
                        ? `/berita/${activeArticle.slug}`
                        : "/#berita-terbaru"
                    }
                    className="group mt-2 block focus-visible:outline-none"
                  >
                    <h3 className="line-clamp-2 font-serif text-[20px] font-bold leading-[1.3] text-[#1C193F] transition-colors group-hover:text-[#B45309] dark:text-white dark:group-hover:text-[#F9B825] sm:text-[21px]">
                      <span className="editorial-headline-link">
                        {activeArticle?.title ??
                          `Jelajahi Cerita dari ${activeGroup.location.label}`}
                      </span>
                    </h3>
                  </Link>

                  <p className="mt-2.5 line-clamp-3 text-[13.5px] leading-[1.65] text-[#1C193F]/75 dark:text-white/75">
                    {(
                      activeArticle?.excerpt ??
                      "Liputan dan dokumentasi ruang publik pilihan redaksi KOMEDIA di wilayah Bandung Raya."
                    ).replace(/\s+[—–-]\s*Visual:.*$/i, "")}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#1C193F]/12 pt-4 dark:border-white/15">
                  <span className="truncate text-[11.5px] font-semibold text-[#1C193F]/65 dark:text-white/65">
                    {activeArticle
                      ? `Oleh ${activeArticle.credits.reporter}`
                      : "Arsip Redaksi KOMEDIA"}
                  </span>

                  <Link
                    href={
                      activeArticle
                        ? `/berita/${activeArticle.slug}`
                        : "/#berita-terbaru"
                    }
                    className="tactile-btn inline-flex shrink-0 items-center gap-1.5 rounded-[2px] border-2 border-[#1C193F] bg-[#1C193F] px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#F9B825] hover:bg-[#F9B825] hover:text-[#1C193F] dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F] dark:hover:bg-white"
                  >
                    Baca Artikel
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
