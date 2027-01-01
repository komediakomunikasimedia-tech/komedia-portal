"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, MapPin } from "lucide-react";
import type { Article } from "@/data/articles";
import { getCategoryMeta } from "@/lib/categories";
import { RevealOnScroll } from "./MotionPrimitives";
import { SafeImage } from "./SafeImage";

interface MapSpotConfig {
  id: string;
  label: string;
  shortLabel: string;
  area: string;
  coords: string;
  cx: number;
  cy: number;
  labelX: number;
  labelY: number;
  labelAnchor: "start" | "middle" | "end";
  keywords: string[];
  fallbackTitle: string;
  fallbackExcerpt: string;
  fallbackImage: string;
  fallbackHref: string;
  accentHex: string;
}

const BANDUNG_SPOTS: MapSpotConfig[] = [
  {
    id: "tahura-djuanda",
    label: "Tahura Ir. H. Djuanda",
    shortLabel: "Tahura Djuanda",
    area: "Bandung Utara · Dago Pakar",
    coords: "6°51'S · 107°37'E",
    cx: 432,
    cy: 102,
    labelX: 432,
    labelY: 76,
    labelAnchor: "middle",
    keywords: ["titan arum", "tahura", "djuanda", "bunga", "hutan"],
    fallbackTitle: "Mekarnya Titan Arum Warnai Penghujung 2026 di Tahura Djuanda",
    fallbackExcerpt:
      "Mekarnya Titan Arum di penghujung 2026 menarik perhatian pengunjung Tahura Djuanda di kawasan hutan lindung Bandung Utara.",
    fallbackImage: "/images/titan-arum-tahura.jpg",
    fallbackHref: "/berita/mekarnya-titan-arum-warnai-penghujung-2026-di-tahura-djuanda",
    accentHex: "#B45309",
  },
  {
    id: "sungai-cikapundung",
    label: "Sungai Cikapundung",
    shortLabel: "Cikapundung",
    area: "Koridor Dago – Braga",
    coords: "6°53'S · 107°36'E",
    cx: 336,
    cy: 196,
    labelX: 356,
    labelY: 201,
    labelAnchor: "start",
    keywords: ["river cleanup", "sungai", "cikapundung", "bersih", "world cleanup"],
    fallbackTitle:
      "Di Balik Aksi Bersih Sungai, River Cleanup Ajak Relawan Memahami Persoalan Lingkungan",
    fallbackExcerpt:
      "Ratusan relawan dan komunitas bertemu di Bandung untuk memungut sampah sekaligus menumbuhkan kesadaran menjaga aliran air bersama.",
    fallbackImage: "/images/komedia-cover-fallback.svg",
    fallbackHref:
      "/berita/di-balik-aksi-bersih-sungai-river-cleanup-ajak-relawan-memahami-persoalan-lingkungan",
    accentHex: "#0F766E",
  },
  {
    id: "pusat-kota-bandung",
    label: "Pusat Kota Bandung",
    shortLabel: "Pusat Kota",
    area: "Asia Afrika · Braga · Balai Kota",
    coords: "6°55'S · 107°36'E",
    cx: 292,
    cy: 288,
    labelX: 292,
    labelY: 322,
    labelAnchor: "middle",
    keywords: ["trotoar", "kafe", "kota", "bandung", "pasar", "taman", "kopi", "krl"],
    fallbackTitle: "Jelajahi Catatan Ruang Kota & Cerita Warga Bandung",
    fallbackExcerpt:
      "Kumpulan feature jurnalistik, sudut pandang warga, dan dokumentasi ruang publik dari jantung Kota Bandung.",
    fallbackImage: "/images/komedia-cover-fallback.svg",
    fallbackHref: "/#berita-terbaru",
    accentHex: "#1C193F",
  },
];

function matchArticleForSpot(
  spot: MapSpotConfig,
  articles: Article[],
  usedSlugs: Set<string>
): Article | null {
  if (articles.length === 0) return null;

  const scored = articles
    .map((article) => {
      const haystack = [
        article.slug,
        article.title,
        article.excerpt,
        ...article.tags,
      ]
        .join(" ")
        .toLowerCase();

      let score = 0;
      for (const kw of spot.keywords) {
        if (haystack.includes(kw)) score += 3;
      }
      if (!usedSlugs.has(article.slug) && score > 0) score += 2;
      return { article, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length > 0) {
    return scored[0].article;
  }

  // Fallback to first unused article so Pusat Kota always points to live editorial content
  const unused = articles.find((a) => !usedSlugs.has(a.slug));
  return unused ?? articles[0];
}

export function BandungCoverageMap({ articles }: { articles: Article[] }) {
  const [activeId, setActiveId] = useState<string>(BANDUNG_SPOTS[0].id);

  const spotsWithData = useMemo(() => {
    const used = new Set<string>();
    return BANDUNG_SPOTS.map((spot) => {
      const matched = matchArticleForSpot(spot, articles, used);
      if (matched) used.add(matched.slug);
      return { spot, article: matched };
    });
  }, [articles]);

  const activeEntry =
    spotsWithData.find((entry) => entry.spot.id === activeId) ??
    spotsWithData[0];

  const activeArticle = activeEntry.article;
  const activeMeta = activeArticle
    ? getCategoryMeta(activeArticle.category)
    : null;

  return (
    <section
      id="jejak-liputan"
      aria-labelledby="jejak-liputan-heading"
      className="border-y-[3px] border-[#1C193F] bg-[#FAF8F5] py-12 dark:border-[#F9B825]/60 dark:bg-[#14122E] sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <RevealOnScroll className="flex flex-col gap-3 border-b-2 border-[#1C193F] pb-4 dark:border-[#F9B825] md:flex-row md:items-end md:justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#9A6B00] dark:text-[#F9B825]">
              <Compass className="h-3.5 w-3.5" strokeWidth={2.5} />
              Peta Interaktif &middot; Bandung Raya
            </p>
            <h2
              id="jejak-liputan-heading"
              className="mt-1 font-serif text-[28px] font-bold leading-tight tracking-[-0.02em] text-[#1C193F] dark:text-white sm:text-[34px]"
            >
              Jejak Liputan Bandung
            </h2>
          </div>
          <p className="max-w-md text-xs font-medium leading-relaxed text-[#1C193F]/70 dark:text-white/70 sm:text-right sm:text-[13px]">
            Klik titik pin di peta atau tombol lokasi di bawah untuk mengintip
            liputan KOMEDIA dari kawasan utara hingga pusat kota.
          </p>
        </RevealOnScroll>

        {/* Quick Location Switcher Pills (Mobile-friendly tap targets) */}
        <div
          className="mt-5 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Pilih lokasi liputan Bandung"
        >
          {spotsWithData.map(({ spot }, idx) => {
            const isSelected = spot.id === activeId;
            return (
              <button
                key={spot.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(spot.id)}
                className={`tactile-btn inline-flex items-center gap-2 rounded-[2px] border-2 px-3.5 py-2 text-[11.5px] font-extrabold uppercase tracking-[0.06em] ${
                  isSelected
                    ? "border-[#1C193F] bg-[#F9B825] text-[#1C193F] shadow-[3px_3px_0px_#1C193F] dark:border-[#F9B825] dark:shadow-none"
                    : "border-[#1C193F]/25 bg-white text-[#1C193F] hover:border-[#1C193F] hover:bg-[#F9B825]/25 dark:border-white/20 dark:bg-[#1C193F] dark:text-white/85 dark:hover:border-[#F9B825] dark:hover:text-[#F9B825]"
                }`}
              >
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-[2px] bg-[#1C193F] font-serif text-[10px] italic text-[#F9B825]">
                  {idx + 1}
                </span>
                <span>{spot.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Map Canvas + Preview Card */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Interactive SVG Map (7 cols) */}
          <div className="relative overflow-hidden rounded-[2px] border-[3px] border-[#1C193F] bg-[#FFFDF5] shadow-[6px_6px_0px_#1C193F] dark:border-[#F9B825] dark:bg-[#0E0C22] dark:shadow-[6px_6px_0px_rgba(249,184,37,0.28)] lg:col-span-7">
            {/* Top corner badge */}
            <div className="flex items-center justify-between border-b-2 border-[#1C193F]/15 bg-[#F9B825]/35 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#1C193F] dark:border-white/10 dark:bg-[#1C193F] dark:text-[#F9B825]">
              <span>Cekungan Bandung Raya</span>
              <span className="font-serif text-[11px] font-semibold normal-case italic tracking-normal opacity-80">
                Peta Editorial Ilustratif
              </span>
            </div>

            <svg
              viewBox="0 0 640 400"
              className="block h-auto w-full select-none"
              role="img"
              aria-label="Peta interaktif Jejak Liputan KOMEDIA di Bandung Raya"
            >
              <defs>
                <pattern
                  id="bandungGrid"
                  width="32"
                  height="32"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 32 0 L 0 0 0 32"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.6"
                    opacity="0.09"
                  />
                </pattern>
              </defs>

              {/* Base tint & subtle cartographic grid */}
              <rect
                width="640"
                height="400"
                className="fill-[#F3EFE2] text-[#1C193F] dark:fill-[#12102B] dark:text-[#F9B825]"
              />
              <rect
                width="640"
                height="400"
                fill="url(#bandungGrid)"
                className="text-[#1C193F] dark:text-[#F9B825]"
              />

              {/* Bandung Raya outer basin silhouette */}
              <path
                d="M 78 242 C 62 178 118 92 224 62 C 328 34 484 42 548 118 C 602 182 590 276 520 330 C 446 384 268 386 164 352 C 108 332 90 288 78 242 Z"
                className="fill-[#FAF8F5] stroke-[#1C193F]/30 dark:fill-[#1A173B] dark:stroke-[#F9B825]/35"
                strokeWidth="2"
                strokeDasharray="6 5"
              />

              {/* Northern Highland Topographic Contours (Lembang - Dago Pakar) */}
              <path
                d="M 278 48 C 340 24 468 38 524 102 C 556 138 552 176 516 184 C 464 196 420 154 356 132 C 304 114 246 80 278 48 Z"
                className="fill-[#0F766E]/10 stroke-[#0F766E]/35 dark:fill-[#0F766E]/20 dark:stroke-[#5EEAD4]/30"
                strokeWidth="1.5"
              />
              <path
                d="M 332 62 C 378 44 456 58 494 100 C 514 122 504 146 476 150 C 436 154 402 126 364 108 C 330 92 308 72 332 62 Z"
                className="fill-[#0F766E]/12 stroke-[#0F766E]/40 dark:fill-[#0F766E]/25 dark:stroke-[#5EEAD4]/35"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />

              {/* Kota Bandung core polygon */}
              <path
                d="M 164 252 C 166 206 218 164 294 156 C 358 148 432 168 456 218 C 476 262 456 322 396 338 C 328 356 228 350 186 312 C 168 296 162 274 164 252 Z"
                className="fill-[#FFFDF5] stroke-[#1C193F] dark:fill-[#221E4A] dark:stroke-[#F9B825]/65"
                strokeWidth="2"
              />

              {/* Major subtle arterial roads */}
              <path
                d="M 118 228 Q 212 246 292 288 T 498 296"
                fill="none"
                className="stroke-[#1C193F]/18 dark:stroke-white/20"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M 292 288 Q 302 222 350 162 T 432 102"
                fill="none"
                className="stroke-[#1C193F]/18 dark:stroke-white/20"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M 190 318 Q 290 338 416 328"
                fill="none"
                className="stroke-[#1C193F]/14 dark:stroke-white/15"
                strokeWidth="2"
                strokeDasharray="5 4"
              />

              {/* Sungai Cikapundung (flowing north -> south) */}
              <path
                d="M 412 42 C 402 82 372 110 356 142 C 338 178 326 202 328 232 C 330 264 316 286 314 316 C 312 342 324 364 332 384"
                fill="none"
                className="stroke-[#0F766E] dark:stroke-[#2DD4BF]"
                strokeWidth="5"
                strokeLinecap="round"
                opacity="0.88"
              />
              <path
                d="M 412 42 C 402 82 372 110 356 142 C 338 178 326 202 328 232 C 330 264 316 286 314 316 C 312 342 324 364 332 384"
                fill="none"
                stroke="#FFFDF5"
                strokeWidth="1.2"
                strokeDasharray="6 7"
                strokeLinecap="round"
                opacity="0.65"
              />

              {/* Subtle district reference labels */}
              <text
                x="236"
                y="84"
                className="fill-[#1C193F]/45 font-sans text-[10px] font-bold uppercase tracking-[0.14em] dark:fill-white/40"
              >
                Lembang
              </text>
              <text
                x="114"
                y="214"
                className="fill-[#1C193F]/45 font-sans text-[10px] font-bold uppercase tracking-[0.12em] dark:fill-white/40"
              >
                Cimahi
              </text>
              <text
                x="484"
                y="272"
                className="fill-[#1C193F]/45 font-sans text-[10px] font-bold uppercase tracking-[0.12em] dark:fill-white/40"
              >
                Bandung Timur
              </text>
              <text
                x="398"
                y="366"
                className="fill-[#1C193F]/40 font-sans text-[9.5px] font-bold uppercase tracking-[0.14em] dark:fill-white/35"
              >
                Bandung Selatan
              </text>

              {/* River small caption */}
              <text
                x="338"
                y="372"
                className="fill-[#0F766E] font-serif text-[9.5px] font-bold italic dark:fill-[#5EEAD4]"
              >
                Aliran Cikapundung
              </text>

              {/* Compass Rose (top-left) */}
              <g transform="translate(56, 62)" aria-hidden="true">
                <circle
                  r="22"
                  className="fill-[#FFFDF5] stroke-[#1C193F] dark:fill-[#1C193F] dark:stroke-[#F9B825]"
                  strokeWidth="1.8"
                />
                <polygon
                  points="0,-16 5,0 0,3 -5,0"
                  className="fill-[#F9B825] stroke-[#1C193F] dark:stroke-[#1C193F]"
                  strokeWidth="1"
                />
                <polygon
                  points="0,16 5,0 0,-3 -5,0"
                  className="fill-[#1C193F] dark:fill-white/45"
                />
                <text
                  y="-26"
                  textAnchor="middle"
                  className="fill-[#1C193F] font-sans text-[9px] font-extrabold dark:fill-[#F9B825]"
                >
                  U
                </text>
              </g>

              {/* Interactive Location Pins */}
              {spotsWithData.map(({ spot }, idx) => {
                const isSelected = spot.id === activeId;
                return (
                  <g
                    key={spot.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`Lihat liputan di ${spot.label}`}
                    aria-pressed={isSelected}
                    onClick={() => setActiveId(spot.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveId(spot.id);
                      }
                    }}
                    className="cursor-pointer outline-none"
                  >
                    {/* Pulse halo when active */}
                    {isSelected && (
                      <>
                        <circle
                          cx={spot.cx}
                          cy={spot.cy}
                          r="26"
                          className="fill-[#F9B825]/35"
                        />
                        <circle
                          cx={spot.cx}
                          cy={spot.cy}
                          r="20"
                          fill="none"
                          className="stroke-[#1C193F] dark:stroke-[#F9B825]"
                          strokeWidth="1.5"
                          strokeDasharray="4 3"
                        />
                      </>
                    )}

                    {/* Larger invisible touch target */}
                    <circle cx={spot.cx} cy={spot.cy} r="28" fill="transparent" />

                    {/* Pin drop shadow */}
                    <circle
                      cx={spot.cx + 2}
                      cy={spot.cy + 3}
                      r={isSelected ? 14 : 11}
                      fill="#1C193F"
                      opacity={isSelected ? 0.85 : 0.35}
                    />

                    {/* Pin body */}
                    <circle
                      cx={spot.cx}
                      cy={spot.cy}
                      r={isSelected ? 14 : 11}
                      fill={isSelected ? "#F9B825" : "#1C193F"}
                      className={
                        isSelected
                          ? "stroke-[#1C193F]"
                          : "stroke-[#FFFDF5] dark:stroke-[#F9B825]"
                      }
                      strokeWidth="2.5"
                    />

                    {/* Pin number */}
                    <text
                      x={spot.cx}
                      y={spot.cy + 4}
                      textAnchor="middle"
                      fill={isSelected ? "#1C193F" : "#F9B825"}
                      className="font-display text-[11px] font-extrabold"
                    >
                      {idx + 1}
                    </text>

                    {/* Pin label chip */}
                    <text
                      x={spot.labelX}
                      y={spot.labelY}
                      textAnchor={spot.labelAnchor}
                      className={`font-display text-[11.5px] font-extrabold ${
                        isSelected
                          ? "fill-[#1C193F] dark:fill-[#F9B825]"
                          : "fill-[#1C193F]/80 dark:fill-white/80"
                      }`}
                      paintOrder="stroke"
                      strokeWidth="4"
                      strokeLinejoin="round"
                      style={{ stroke: "var(--map-label-halo, #FFFDF5)" }}
                    >
                      {spot.shortLabel}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Map Legend Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#1C193F]/15 bg-[#FFFDF5] px-4 py-2.5 text-[10.5px] font-semibold text-[#1C193F]/75 dark:border-white/10 dark:bg-[#14122E] dark:text-white/70">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full border border-[#1C193F] bg-[#F9B825]" />
                  Lokasi Aktif
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#1C193F] dark:bg-[#1C193F] dark:ring-1 dark:ring-[#F9B825]" />
                  Titik Liputan
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1 w-4 rounded-full bg-[#0F766E] dark:bg-[#2DD4BF]" />
                  Sungai Cikapundung
                </span>
              </div>
              <span className="font-mono text-[10px] font-bold">
                {activeEntry.spot.coords}
              </span>
            </div>
          </div>

          {/* Active Location Preview Card (5 cols) */}
          <div className="lg:col-span-5">
            <article
              key={activeEntry.spot.id}
              className="animate-stagger-up flex h-full flex-col overflow-hidden rounded-[2px] border-[3px] border-[#1C193F] bg-[#FFFDF5] shadow-[6px_6px_0px_#1C193F] dark:border-[#F9B825] dark:bg-[#1C193F] dark:shadow-[6px_6px_0px_rgba(249,184,37,0.28)]"
            >
              {/* Location Header Bar */}
              <div className="flex items-center justify-between gap-2 border-b-2 border-[#1C193F] bg-[#1C193F] px-4 py-2.5 text-[#F9B825] dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F]">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em]">
                  <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} />
                  {activeEntry.spot.label}
                </span>
                <span className="font-mono text-[10px] font-bold opacity-85">
                  {activeEntry.spot.area.split("·")[0].trim()}
                </span>
              </div>

              {/* Preview Photo */}
              <Link
                href={
                  activeArticle
                    ? `/berita/${activeArticle.slug}`
                    : activeEntry.spot.fallbackHref
                }
                className="group relative block aspect-[16/10] w-full overflow-hidden border-b-2 border-[#1C193F] bg-[#1C193F]"
              >
                <SafeImage
                  src={activeArticle?.imageUrl ?? activeEntry.spot.fallbackImage}
                  alt={activeArticle?.imageAlt ?? activeEntry.spot.label}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                {activeMeta && (
                  <span
                    className={`absolute left-3 top-3 inline-block rounded-[2px] border border-[#1C193F]/40 px-2.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.12em] ${activeMeta.badgeClass}`}
                  >
                    {activeMeta.name}
                  </span>
                )}
              </Link>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#9A6B00] dark:text-[#F9B825]">
                    {activeEntry.spot.area}
                    {activeArticle ? ` · ${activeArticle.date}` : ""}
                  </p>

                  <Link
                    href={
                      activeArticle
                        ? `/berita/${activeArticle.slug}`
                        : activeEntry.spot.fallbackHref
                    }
                    className="group mt-2 block focus-visible:outline-none"
                  >
                    <h3 className="font-serif text-[20px] font-bold leading-[1.28] text-[#1C193F] transition-colors group-hover:text-[#B45309] dark:text-white dark:group-hover:text-[#F9B825] sm:text-[22px]">
                      <span className="editorial-headline-link">
                        {activeArticle?.title ?? activeEntry.spot.fallbackTitle}
                      </span>
                    </h3>
                  </Link>

                  <p className="mt-3 line-clamp-3 text-[13.5px] leading-[1.65] text-[#1C193F]/75 dark:text-white/75">
                    {(
                      activeArticle?.excerpt ?? activeEntry.spot.fallbackExcerpt
                    ).replace(/\s+[—–-]\s*Visual:.*$/i, "")}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t-2 border-[#1C193F]/15 pt-4 dark:border-white/15">
                  <span className="text-[11.5px] font-semibold text-[#1C193F]/65 dark:text-white/65">
                    {activeArticle
                      ? `Oleh ${activeArticle.credits.reporter}`
                      : "Arsip Redaksi KOMEDIA"}
                  </span>

                  <Link
                    href={
                      activeArticle
                        ? `/berita/${activeArticle.slug}`
                        : activeEntry.spot.fallbackHref
                    }
                    className="tactile-btn inline-flex items-center gap-1.5 rounded-[2px] border-2 border-[#1C193F] bg-[#F9B825] px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#1C193F] shadow-[3px_3px_0px_#1C193F] hover:bg-[#1C193F] hover:text-[#F9B825] dark:border-[#F9B825] dark:shadow-none"
                  >
                    Baca Liputan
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
