"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  MessageSquareText,
  Play,
  User,
} from "lucide-react";
import type { Article } from "@/data/articles";
import { getCategoryMeta } from "@/lib/categories";

export function HeroSection({
  heroArticles,
  featuredArticles,
}: {
  heroArticles: Article[];
  featuredArticles: Article[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const count = heroArticles.length;

  useEffect(() => {
    if (isPaused || count <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, count]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % count);
  };

  const active = heroArticles[activeIndex];
  const activeCat = getCategoryMeta(active.category);

  return (
    <section
      className="mx-auto max-w-7xl px-4 pt-6 pb-2 sm:px-6 lg:px-8 lg:pt-7"
      aria-label="Berita Utama dan Artikel Pilihan"
    >
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Sharp Editorial Hero Headline Slider (8 cols) */}
        <div
          className="group relative overflow-hidden rounded-sm bg-black lg:col-span-8"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative aspect-[16/11] w-full sm:aspect-[16/10] lg:aspect-auto lg:h-[465px]">
            {/* Background Slides */}
            {heroArticles.map((slide, idx) => (
              <div
                key={slide.slug}
                className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                  idx === activeIndex
                    ? "opacity-100"
                    : "pointer-events-none opacity-0"
                }`}
              >
                <img
                  src={slide.imageUrl}
                  alt={slide.imageAlt}
                  className="h-full w-full object-cover"
                />
                {/* Deep Black Editorial Gradient Scrim for Maximum Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/15" />
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/95 via-black/55 to-transparent" />
              </div>
            ))}

            {/* Top Subtle Bar */}
            <div className="absolute left-4 right-4 top-4 z-10 flex items-center justify-between sm:left-6 sm:right-6">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-black/70 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-white backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F7C325]" />
                  Cerita Utama
                </span>
                {active.youtubeUrl && (
                  <span className="inline-flex items-center gap-1 rounded-sm bg-[#E53E3E] px-2 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
                    <Play className="h-3 w-3 fill-white" />
                    Video
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Berita utama sebelumnya"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-white/25 bg-black/65 text-white backdrop-blur-sm transition hover:border-[#F7C325] hover:bg-[#F7C325] hover:text-[#19113B]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="rounded-sm bg-black/70 px-2.5 py-1 text-[11px] font-bold tabular-nums text-white/95">
                  0{activeIndex + 1} / 0{count}
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Berita utama berikutnya"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-white/25 bg-black/65 text-white backdrop-blur-sm transition hover:border-[#F7C325] hover:bg-[#F7C325] hover:text-[#19113B]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Active Slide Content */}
            <div className="absolute bottom-0 left-0 right-0 z-10 p-5 sm:p-7 lg:p-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`inline-block rounded-sm px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-widest ${activeCat.badgeClass}`}
                >
                  {activeCat.name}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-white/85">
                  <Clock className="h-3.5 w-3.5 text-[#F7C325]" />
                  {active.date} · {active.readTime}
                </span>
              </div>

              <Link href={`/berita/${active.slug}`} className="mt-3 block">
                <h1 className="max-w-2xl text-xl font-extrabold leading-[1.18] tracking-tight text-white drop-shadow-sm transition hover:text-[#F7C325] sm:text-3xl lg:text-[34px]">
                  {active.title}
                </h1>
              </Link>

              <p className="mt-2.5 hidden max-w-2xl font-serif text-[14.5px] italic leading-relaxed text-white/85 sm:line-clamp-2">
                {active.excerpt}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/20 pt-3.5">
                <div className="flex items-center gap-4 text-xs text-white/85">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <User className="h-3.5 w-3.5 text-[#F7C325]" />
                    Oleh{" "}
                    <strong className="font-bold text-white">
                      {active.credits.reporter}
                    </strong>
                  </span>
                  <Link
                    href={`/berita/${active.slug}#ruang-tafsir`}
                    className="hidden items-center gap-1.5 text-[11px] font-bold text-[#F7C325] transition hover:underline underline-offset-4 sm:inline-flex"
                  >
                    <MessageSquareText className="h-3.5 w-3.5" />
                    Ruang Tafsir
                  </Link>
                </div>

                {/* Sharp Bar Indicators */}
                <div className="flex items-center gap-1.5">
                  {heroArticles.map((slide, idx) => (
                    <button
                      key={slide.slug}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Tampilkan berita utama ${idx + 1}`}
                      className={`h-1 rounded-none transition-all ${
                        idx === activeIndex
                          ? "w-8 bg-[#F7C325]"
                          : "w-3 bg-white/45 hover:bg-white/80"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Progress Line */}
            {!isPaused && (
              <div className="absolute bottom-0 left-0 right-0 z-20 h-[3px] bg-white/20">
                <div
                  key={activeIndex}
                  className="hero-progress-bar h-full bg-[#F7C325]"
                />
              </div>
            )}
          </div>
        </div>

        {/* Right: Digital Newspaper Style "Artikel Pilihan" List (4 cols) */}
        <aside className="flex flex-col lg:col-span-4">
          <div className="flex items-center justify-between border-b-2 border-[#19113B] pb-2 dark:border-[#F7C325]">
            <h2 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#19113B] dark:text-white">
              <span className="h-3.5 w-1 bg-[#E53E3E]" />
              Tulisan Pilihan
            </h2>
            <span className="font-serif text-[11px] italic text-slate-500 dark:text-white/55">
              Fresh Perspectives
            </span>
          </div>

          <div className="flex flex-1 flex-col divide-y divide-slate-200 dark:divide-white/10">
            {featuredArticles.map((item, idx) => {
              const cat = getCategoryMeta(item.category);
              return (
                <Link
                  key={item.slug}
                  href={`/berita/${item.slug}`}
                  className="group flex flex-1 items-start gap-3.5 py-4 transition"
                >
                  <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-sm bg-slate-100 dark:bg-[#19113B]">
                    <img
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-0 top-0 inline-flex h-6 w-6 items-center justify-center bg-[#19113B] text-[11px] font-extrabold text-[#F7C325]">
                      {idx + 1}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <span
                      className="text-[10px] font-extrabold uppercase tracking-wider"
                      style={{ color: cat.hex }}
                    >
                      {cat.name}
                    </span>
                    <h3 className="mt-1 line-clamp-3 text-[14px] font-extrabold leading-snug text-[#19113B] transition group-hover:text-[#5338F5] dark:text-white dark:group-hover:text-[#F7C325]">
                      {item.title}
                    </h3>
                    <div className="mt-2 flex items-center gap-2 text-[11px] font-medium text-slate-500 dark:text-white/55">
                      <span>{item.date}</span>
                      <span>·</span>
                      <span className="truncate font-semibold text-slate-700 dark:text-white/75">
                        {item.credits.reporter}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </aside>
      </div>
    </section>
  );
}
