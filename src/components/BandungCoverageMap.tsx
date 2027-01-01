"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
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
}

const BANDUNG_SPOTS: MapSpotConfig[] = [
  {
    id: "tahura-djuanda",
    label: "Tahura Ir. H. Djuanda",
    shortLabel: "Tahura Djuanda",
    area: "Bandung Utara · Dago Pakar",
    coords: "6°51'S  107°37'E",
    cx: 416,
    cy: 108,
    labelX: 438,
    labelY: 112,
    labelAnchor: "start",
    keywords: ["titan arum", "tahura", "djuanda", "bunga", "hutan"],
    fallbackTitle: "Mekarnya Titan Arum Warnai Penghujung 2026 di Tahura Djuanda",
    fallbackExcerpt:
      "Mekarnya Titan Arum di penghujung 2026 menarik perhatian pengunjung Tahura Djuanda di kawasan hutan lindung Bandung Utara.",
    fallbackImage: "/images/titan-arum-tahura.jpg",
    fallbackHref:
      "/berita/mekarnya-titan-arum-warnai-penghujung-2026-di-tahura-djuanda",
  },
  {
    id: "sungai-cikapundung",
    label: "Sungai Cikapundung",
    shortLabel: "Cikapundung",
    area: "Koridor Dago – Braga",
    coords: "6°53'S  107°36'E",
    cx: 332,
    cy: 196,
    labelX: 310,
    labelY: 200,
    labelAnchor: "end",
    keywords: ["river cleanup", "sungai", "cikapundung", "bersih", "world cleanup"],
    fallbackTitle:
      "Di Balik Aksi Bersih Sungai, River Cleanup Ajak Relawan Memahami Persoalan Lingkungan",
    fallbackExcerpt:
      "Ratusan relawan dan komunitas bertemu di Bandung untuk memungut sampah sekaligus menumbuhkan kesadaran menjaga aliran air bersama.",
    fallbackImage: "/images/komedia-cover-fallback.svg",
    fallbackHref:
      "/berita/di-balik-aksi-bersih-sungai-river-cleanup-ajak-relawan-memahami-persoalan-lingkungan",
  },
  {
    id: "pusat-kota-bandung",
    label: "Pusat Kota Bandung",
    shortLabel: "Pusat Kota",
    area: "Asia Afrika · Braga · Balai Kota",
    coords: "6°55'S  107°36'E",
    cx: 298,
    cy: 278,
    labelX: 320,
    labelY: 282,
    labelAnchor: "start",
    keywords: ["trotoar", "kafe", "kota", "bandung", "pasar", "taman", "kopi", "krl"],
    fallbackTitle: "Jelajahi Catatan Ruang Kota & Cerita Warga Bandung",
    fallbackExcerpt:
      "Kumpulan feature jurnalistik, sudut pandang warga, dan dokumentasi ruang publik dari jantung Kota Bandung.",
    fallbackImage: "/images/komedia-cover-fallback.svg",
    fallbackHref: "/#berita-terbaru",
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

  return (
    <section
      id="jejak-liputan"
      aria-labelledby="jejak-liputan-heading"
      className="border-y-[3px] border-[#1C193F] bg-[#1C193F] py-12 text-white dark:border-[#F9B825]/45 dark:bg-[#14122E] sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Minimalist Editorial Section Header */}
        <RevealOnScroll className="flex flex-col gap-4 border-b border-[#F9B825]/35 pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-sans text-[10.5px] font-extrabold uppercase tracking-[0.22em] text-[#F9B825]">
              Cartographic Index &middot; Bandung Raya
            </p>
            <h2
              id="jejak-liputan-heading"
              className="mt-1.5 font-serif text-[28px] font-bold leading-tight tracking-[-0.02em] text-white sm:text-[36px]"
            >
              Jejak Liputan Bandung
            </h2>
          </div>

          {/* Minimalist Location Tabs */}
          <div
            className="flex flex-wrap items-center gap-2"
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
                  className={`tactile-btn inline-flex items-center gap-2 rounded-[2px] border px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] ${
                    isSelected
                      ? "border-[#F9B825] bg-[#F9B825] text-[#1C193F]"
                      : "border-white/20 bg-transparent text-white/75 hover:border-[#F9B825]/70 hover:text-[#F9B825]"
                  }`}
                >
                  <span
                    className={`font-serif text-[11px] italic ${
                      isSelected ? "text-[#1C193F]/80" : "text-[#F9B825]"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span>{spot.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </RevealOnScroll>

        {/* Map Canvas + Stacked Zero-CLS Editorial Preview Card */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Minimalist Dark-Navy Topographic SVG Map (7 cols) */}
          <div className="relative flex flex-col overflow-hidden rounded-[2px] border border-[#F9B825]/40 bg-[#1C193F] lg:col-span-7">
            {/* Subtle Map Header Rule */}
            <div className="flex items-center justify-between border-b border-[#F9B825]/20 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#F9B825]/85 sm:px-5">
              <span>Cekungan Bandung &middot; 768 MDPL</span>
              <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-white/55">
                {activeEntry.spot.coords}
              </span>
            </div>

            <div className="relative flex flex-1 items-center justify-center bg-[#1C193F]">
              <svg
                viewBox="0 0 640 390"
                className="block h-auto w-full select-none"
                role="img"
                aria-label="Peta editorial minimalis Jejak Liputan KOMEDIA di Bandung Raya"
              >
                <defs>
                  <radialGradient id="bandungGlow" cx="52%" cy="50%" r="48%">
                    <stop offset="0%" stopColor="#F9B825" stopOpacity="0.11" />
                    <stop offset="65%" stopColor="#F9B825" stopOpacity="0.025" />
                    <stop offset="100%" stopColor="#1C193F" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Deep Navy Canvas with whisper-soft focal glow */}
                <rect width="640" height="390" fill="#1C193F" />
                <rect width="640" height="390" fill="url(#bandungGlow)" />

                {/* Minimalist hair-thin editorial crosshair graticule */}
                <g stroke="#F9B825" strokeOpacity="0.08" strokeWidth="0.75">
                  <line x1="0" y1="98" x2="640" y2="98" />
                  <line x1="0" y1="195" x2="640" y2="195" />
                  <line x1="0" y1="292" x2="640" y2="292" />
                  <line x1="160" y1="0" x2="160" y2="390" />
                  <line x1="320" y1="0" x2="320" y2="390" />
                  <line x1="480" y1="0" x2="480" y2="390" />
                </g>

                {/* Tiny coordinate tick marks on frame edges */}
                <g stroke="#F9B825" strokeOpacity="0.28" strokeWidth="1">
                  <line x1="160" y1="0" x2="160" y2="7" />
                  <line x1="320" y1="0" x2="320" y2="7" />
                  <line x1="480" y1="0" x2="480" y2="7" />
                  <line x1="160" y1="383" x2="160" y2="390" />
                  <line x1="320" y1="383" x2="320" y2="390" />
                  <line x1="480" y1="383" x2="480" y2="390" />
                </g>

                {/* Outer Topographic Basin Contours (Minimalist Gold Lines) */}
                <path
                  d="M 52 246 C 36 168 106 78 232 46 C 350 16 508 32 574 114 C 626 178 604 282 528 336 C 446 392 248 394 140 356 C 82 336 64 294 52 246 Z"
                  fill="none"
                  stroke="#F9B825"
                  strokeOpacity="0.14"
                  strokeWidth="0.9"
                />
                <path
                  d="M 96 240 C 86 178 144 102 248 76 C 344 52 474 62 528 128 C 572 182 558 266 496 312 C 424 362 262 364 170 330 C 122 312 104 278 96 240 Z"
                  fill="none"
                  stroke="#F9B825"
                  strokeOpacity="0.22"
                  strokeWidth="1"
                />
                <path
                  d="M 142 238 C 138 188 186 132 266 112 C 344 92 444 104 488 156 C 522 198 510 260 458 296 C 398 336 276 340 202 310 C 162 294 146 266 142 238 Z"
                  fill="#F9B825"
                  fillOpacity="0.03"
                  stroke="#F9B825"
                  strokeOpacity="0.34"
                  strokeWidth="1.15"
                />

                {/* Kota Bandung Inner Contour Ring */}
                <path
                  d="M 190 242 C 192 204 234 168 298 162 C 354 156 418 176 438 220 C 454 256 434 300 384 314 C 324 330 244 326 208 294 C 194 282 188 262 190 242 Z"
                  fill="#F9B825"
                  fillOpacity="0.055"
                  stroke="#F9B825"
                  strokeOpacity="0.58"
                  strokeWidth="1.3"
                />

                {/* Northern Highland Subtle Contours (Tahura / Dago Pakar) */}
                <path
                  d="M 314 58 C 362 42 454 52 496 96 C 518 120 510 148 476 154 C 434 160 398 134 358 118 C 320 102 290 74 314 58 Z"
                  fill="none"
                  stroke="#F9B825"
                  strokeOpacity="0.28"
                  strokeWidth="0.95"
                />
                <path
                  d="M 358 76 C 392 64 446 72 470 100 C 482 114 476 132 454 136 C 426 140 400 122 374 110 C 352 100 340 84 358 76 Z"
                  fill="none"
                  stroke="#F9B825"
                  strokeOpacity="0.4"
                  strokeWidth="0.9"
                />

                {/* Delicate River Cikapundung Line */}
                <path
                  d="M 402 52 C 392 86 368 114 352 146 C 336 178 326 206 322 238 C 318 272 308 302 312 346"
                  fill="none"
                  stroke="#F9B825"
                  strokeOpacity="0.5"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeDasharray="3 4"
                />

                {/* Hair-thin connecting editorial route between the 3 active coverage pins */}
                <path
                  d="M 416 108 Q 370 152 332 196 T 298 278"
                  fill="none"
                  stroke="#F9B825"
                  strokeOpacity="0.62"
                  strokeWidth="1"
                />

                {/* Quiet Regional Labels */}
                <text
                  x="198"
                  y="92"
                  className="fill-white/30 font-sans text-[9px] font-semibold uppercase tracking-[0.2em]"
                >
                  Lembang
                </text>
                <text
                  x="104"
                  y="224"
                  className="fill-white/30 font-sans text-[9px] font-semibold uppercase tracking-[0.2em]"
                >
                  Cimahi
                </text>
                <text
                  x="488"
                  y="244"
                  className="fill-white/30 font-sans text-[9px] font-semibold uppercase tracking-[0.2em]"
                >
                  Bandung Timur
                </text>
                <text
                  x="332"
                  y="358"
                  className="fill-white/25 font-sans text-[8.5px] font-semibold uppercase tracking-[0.22em]"
                >
                  Bandung Selatan
                </text>

                {/* Minimalist North Indicator (top-left) */}
                <g transform="translate(46, 48)" aria-hidden="true">
                  <line
                    x1="0"
                    y1="14"
                    x2="0"
                    y2="-14"
                    stroke="#F9B825"
                    strokeOpacity="0.7"
                    strokeWidth="1"
                  />
                  <polygon points="0,-17 3.5,-9 -3.5,-9" fill="#F9B825" />
                  <text
                    y="-22"
                    textAnchor="middle"
                    className="fill-[#F9B825] font-sans text-[9px] font-extrabold tracking-[0.12em]"
                  >
                    U
                  </text>
                </g>

                {/* Minimalist Pulsing Location Pins */}
                {spotsWithData.map(({ spot }) => {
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
                      className="group cursor-pointer outline-none"
                    >
                      {/* Generous invisible hit area for mobile tap */}
                      <circle cx={spot.cx} cy={spot.cy} r="30" fill="transparent" />

                      {/* Soft pulsing halo ring */}
                      <circle
                        cx={spot.cx}
                        cy={spot.cy}
                        r={isSelected ? 15 : 11}
                        fill="none"
                        stroke="#F9B825"
                        strokeWidth={isSelected ? 1.5 : 1}
                        className={
                          isSelected ? "map-pin-pulse-active" : "map-pin-pulse"
                        }
                      />

                      {/* Outer subtle static ring for selected pin */}
                      {isSelected && (
                        <circle
                          cx={spot.cx}
                          cy={spot.cy}
                          r="13"
                          fill="#F9B825"
                          fillOpacity="0.16"
                          stroke="#F9B825"
                          strokeWidth="1"
                        />
                      )}

                      {/* Core minimalist dot */}
                      <circle
                        cx={spot.cx}
                        cy={spot.cy}
                        r={isSelected ? 5.5 : 4.2}
                        fill={isSelected ? "#F9B825" : "#FFFDF5"}
                        stroke="#1C193F"
                        strokeWidth="1.5"
                      />

                      {/* Thin leader hairline + clean editorial label */}
                      <text
                        x={spot.labelX}
                        y={spot.labelY}
                        textAnchor={spot.labelAnchor}
                        className={`font-display text-[11px] font-bold tracking-[0.04em] transition-opacity duration-200 ${
                          isSelected
                            ? "fill-[#F9B825]"
                            : "fill-white/75 group-hover:fill-[#F9B825]"
                        }`}
                      >
                        {spot.shortLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Subtle Legend Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F9B825]/20 px-4 py-2.5 text-[10.5px] font-medium text-white/60 sm:px-5">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#F9B825]" />
                  Aktif
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#FFFDF5]/85" />
                  Titik Liputan
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-px w-4 border-t border-dashed border-[#F9B825]/70" />
                  Sungai Cikapundung
                </span>
              </div>
              <span className="font-serif text-[11px] italic text-white/50">
                Klik titik untuk pratinjau
              </span>
            </div>
          </div>

          {/* Stacked Zero-CLS Preview Card Column (5 cols) */}
          <div className="grid lg:col-span-5">
            {spotsWithData.map(({ spot, article }) => {
              const isSelected = spot.id === activeId;
              const meta = article ? getCategoryMeta(article.category) : null;
              const targetHref = article
                ? `/berita/${article.slug}`
                : spot.fallbackHref;

              return (
                <article
                  key={spot.id}
                  aria-hidden={!isSelected}
                  className={`col-start-1 row-start-1 flex h-full flex-col overflow-hidden rounded-[2px] border border-[#F9B825]/45 bg-[#FFFDF5] text-[#1C193F] shadow-[6px_6px_0px_rgba(249,184,37,0.9)] transition-[opacity,transform] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-[#19163A] dark:text-white dark:shadow-[6px_6px_0px_rgba(249,184,37,0.32)] ${
                    isSelected
                      ? "z-10 translate-y-0 opacity-100"
                      : "pointer-events-none select-none translate-y-1.5 opacity-0"
                  }`}
                >
                  {/* Location Bar */}
                  <div className="flex items-center justify-between gap-2 border-b border-[#1C193F]/10 bg-[#F9B825] px-4 py-2.5 text-[#1C193F]">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em]">
                      <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={2.4} />
                      <span className="truncate">{spot.label}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[10px] font-bold opacity-80">
                      {spot.area.split("·")[0].trim()}
                    </span>
                  </div>

                  {/* Preview Photo */}
                  <Link
                    href={targetHref}
                    tabIndex={isSelected ? 0 : -1}
                    className="group relative block aspect-[16/10] w-full overflow-hidden border-b border-[#1C193F]/15 bg-[#14122E]"
                  >
                    <SafeImage
                      src={article?.imageUrl ?? spot.fallbackImage}
                      alt={article?.imageAlt ?? spot.label}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    {meta && (
                      <span
                        className={`absolute left-3 top-3 inline-block rounded-[2px] px-2.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.12em] ${meta.badgeClass}`}
                      >
                        {meta.name}
                      </span>
                    )}
                  </Link>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#9A6B00] dark:text-[#F9B825]">
                        {spot.area}
                        {article ? ` · ${article.date}` : ""}
                      </p>

                      <Link
                        href={targetHref}
                        tabIndex={isSelected ? 0 : -1}
                        className="group mt-2 block focus-visible:outline-none"
                      >
                        <h3 className="line-clamp-2 font-serif text-[20px] font-bold leading-[1.3] text-[#1C193F] transition-colors group-hover:text-[#B45309] dark:text-white dark:group-hover:text-[#F9B825] sm:text-[21px]">
                          <span className="editorial-headline-link">
                            {article?.title ?? spot.fallbackTitle}
                          </span>
                        </h3>
                      </Link>

                      <p className="mt-2.5 line-clamp-3 text-[13.5px] leading-[1.65] text-[#1C193F]/75 dark:text-white/75">
                        {(article?.excerpt ?? spot.fallbackExcerpt).replace(
                          /\s+[—–-]\s*Visual:.*$/i,
                          ""
                        )}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#1C193F]/12 pt-4 dark:border-white/15">
                      <span className="truncate text-[11.5px] font-semibold text-[#1C193F]/65 dark:text-white/65">
                        {article
                          ? `Oleh ${article.credits.reporter}`
                          : "Arsip Redaksi KOMEDIA"}
                      </span>

                      <Link
                        href={targetHref}
                        tabIndex={isSelected ? 0 : -1}
                        className="tactile-btn inline-flex shrink-0 items-center gap-1.5 rounded-[2px] border-2 border-[#1C193F] bg-[#1C193F] px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#F9B825] hover:bg-[#F9B825] hover:text-[#1C193F] dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F] dark:hover:bg-white"
                      >
                        Baca Artikel
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
