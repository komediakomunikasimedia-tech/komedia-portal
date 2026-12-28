"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  MessageSquareText,
  Play,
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
    }, 6500);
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
      className="mx-auto max-w-7xl px-4 pt-6 pb-4 sm:px-6 lg:px-8 lg:pt-8"
      aria-label="Cerita Utama dan Tulisan Pilihan"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left: Broadsheet Cover Story (8 cols) */}
        <article
          className="flex flex-col lg:col-span-8"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Authentic Unobstructed Journalistic Photo Frame */}
          <Link
            href={`/berita/${active.slug}`}
            className="editorial-photo-frame group block aspect-[16/10] w-full"
            aria-label={`Baca cerita utama: ${active.title}`}
          >
            {heroArticles.map((slide, idx) => (
              <div
                key={slide.slug}
                className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                  idx === activeIndex
                    ? "opacity-100"
                    : "pointer-events-none opacity-0"
                }`}
              >
                <img
                  src={slide.imageUrl}
                  alt={slide.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            ))}

            {active.youtubeUrl && (
              <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 bg-[#E53E3E] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white">
                <Play className="h-3 w-3 fill-white" />
                Video
              </span>
            )}
          </Link>

          {/* Journalistic Photo Caption Bar */}
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#19113B]/15 py-2 text-[11.5px] dark:border-white/12">
            <p className="font-serif italic text-[#19113B]/65 dark:text-white/60">
              {active.imageCaption}
            </p>
            <span className="shrink-0 text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#19113B]/50 dark:text-white/45">
              Foto: {active.credits.visual}
            </span>
          </div>

          {/* Lead Story Typography (Lora Serif Dominant) */}
          <div key={active.slug} className="mt-5 flex flex-1 flex-col animate-dropdown-in">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="inline-flex items-center gap-1.5 border-l-[3px] border-[#19113B] pl-2 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#19113B] dark:border-[#F7C325] dark:text-[#F7C325]">
                Cerita Utama
              </span>
              <Link
                href={`/?kategori=${activeCat.slug}#berita-terbaru`}
                className={`tactile-btn inline-block rounded-[2px] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.12em] hover:opacity-90 ${activeCat.badgeClass}`}
              >
                {activeCat.name}
              </Link>
              <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#19113B]/60 dark:text-white/60">
                <Clock className="h-3.5 w-3.5" />
                {active.date} &middot; {active.readTime}
              </span>
            </div>

            <Link
              href={`/berita/${active.slug}`}
              className="group mt-3.5 block focus-visible:outline-none"
            >
              <h1 className="font-serif text-[26px] font-bold leading-[1.18] tracking-[-0.02em] text-[#19113B] transition-colors group-hover:text-[#5338F5] dark:text-white dark:group-hover:text-[#F7C325] sm:text-[34px] lg:text-[40px]">
                <span className="editorial-headline-link">
                  {active.title}
                </span>
              </h1>
            </Link>

            <p className="mt-3.5 max-w-[66ch] font-serif text-[15.5px] leading-[1.68] text-[#19113B]/75 dark:text-white/75 sm:text-[17px]">
              {active.excerpt}
            </p>
          </div>

          {/* Byline + Minimalist Broadsheet Slide Controls */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#19113B]/15 pt-3.5 dark:border-white/12">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#19113B]/75 dark:text-white/70">
              <span>
                Oleh{" "}
                <strong className="font-bold text-[#19113B] dark:text-white">
                  {active.credits.reporter}
                </strong>
              </span>
              <span className="text-[#19113B]/25 dark:text-white/25" aria-hidden="true">
                /
              </span>
              <Link
                href={`/berita/${active.slug}#ruang-tafsir`}
                className="group inline-flex items-center gap-1.5 font-bold text-[#5338F5] transition-colors hover:text-[#19113B] active:scale-[0.97] dark:text-[#F7C325] dark:hover:text-white"
              >
                <MessageSquareText className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110" />
                <span className="editorial-headline-link editorial-headline-link-sm">
                  Ruang Tafsir
                </span>
              </Link>
            </div>

            {count > 1 && (
              <div className="flex items-center gap-2">
                {/* Bar indicators */}
                <div className="mr-1 hidden items-center gap-1 sm:flex">
                  {heroArticles.map((slide, idx) => (
                    <button
                      key={slide.slug}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Tampilkan cerita utama ${idx + 1}`}
                      className={`tactile-btn h-[3px] transition-all duration-300 ${
                        idx === activeIndex
                          ? "w-7 bg-[#19113B] dark:bg-[#F7C325]"
                          : "w-3 bg-[#19113B]/20 hover:bg-[#19113B]/50 dark:bg-white/25 dark:hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>

                <span className="min-w-[42px] text-center font-serif text-xs font-bold tabular-nums text-[#19113B]/70 dark:text-white/70">
                  0{activeIndex + 1} / 0{count}
                </span>

                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Cerita utama sebelumnya"
                  className="tactile-icon inline-flex h-8 w-8 items-center justify-center border border-[#19113B]/25 text-[#19113B] hover:border-[#19113B] hover:bg-[#19113B] hover:text-[#F7C325] dark:border-white/25 dark:text-white dark:hover:border-[#F7C325] dark:hover:bg-[#F7C325] dark:hover:text-[#19113B]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Cerita utama berikutnya"
                  className="tactile-icon inline-flex h-8 w-8 items-center justify-center border border-[#19113B]/25 text-[#19113B] hover:border-[#19113B] hover:bg-[#19113B] hover:text-[#F7C325] dark:border-white/25 dark:text-white dark:hover:border-[#F7C325] dark:hover:bg-[#F7C325] dark:hover:text-[#19113B]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* Subtle Reading Progress Line for Carousel */}
          {count > 1 && !isPaused && (
            <div className="mt-2 h-[2px] w-full bg-[#19113B]/10 dark:bg-white/10">
              <div
                key={activeIndex}
                className="hero-progress-bar h-full bg-[#F7C325]"
              />
            </div>
          )}
        </article>

        {/* Right: Mojok-style Hairline-Separated "Tulisan Pilihan" (4 cols) */}
        <aside className="flex flex-col lg:col-span-4 lg:border-l lg:border-[#19113B]/15 lg:pl-8 dark:lg:border-white/12">
          <div className="editorial-double-rule flex items-baseline justify-between py-2.5">
            <h2 className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#19113B] dark:text-[#F7C325]">
              <span className="h-3 w-[3px] bg-[#E53E3E]" />
              Tulisan Pilihan
            </h2>
            <span className="font-serif text-[12px] italic text-[#19113B]/55 dark:text-white/55">
              Fresh Perspectives
            </span>
          </div>

          <div className="flex flex-1 flex-col divide-y divide-[#19113B]/12 dark:divide-white/10">
            {featuredArticles.length === 0 ? (
              <div className="flex flex-1 flex-col justify-center py-8">
                <p className="font-serif text-[16px] italic leading-relaxed text-[#19113B]/65 dark:text-white/60">
                  Tulisan pilihan redaksi berikutnya sedang disiapkan. Simak cerita utama di samping dan kirimkan sudut pandangmu di{" "}
                  <Link
                    href={`/berita/${active.slug}#ruang-tafsir`}
                    className="font-bold not-italic text-[#5338F5] underline underline-offset-4 hover:text-[#19113B] dark:text-[#F7C325] dark:hover:text-white"
                  >
                    Ruang Tafsir
                  </Link>
                  .
                </p>
              </div>
            ) : (
              featuredArticles.map((item, idx) => {
                const cat = getCategoryMeta(item.category);
                return (
                  <article key={item.slug} className="flex flex-1 flex-col justify-center py-5 first:pt-4 last:pb-2">
                    <Link
                      href={`/berita/${item.slug}`}
                      className="group flex items-start justify-between gap-4 focus-visible:outline-none"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-serif text-sm font-bold italic tabular-nums text-[#E53E3E] dark:text-[#F7C325]">
                            0{idx + 1}
                          </span>
                          <span
                            className="h-2.5 w-px bg-[#19113B]/20 dark:bg-white/20"
                            aria-hidden="true"
                          />
                          <span
                            className="text-[10px] font-extrabold uppercase tracking-[0.12em]"
                            style={{ color: cat.hex }}
                          >
                            {cat.shortName}
                          </span>
                        </div>

                        <h3 className="mt-2 font-serif text-[17px] font-bold leading-[1.32] tracking-[-0.01em] text-[#19113B] transition-colors group-hover:text-[#5338F5] dark:text-white dark:group-hover:text-[#F7C325]">
                          <span className="editorial-headline-link editorial-headline-link-sm">
                            {item.title}
                          </span>
                        </h3>

                        <p className="mt-2 text-[11.5px] font-medium text-[#19113B]/55 dark:text-white/55">
                          {item.date} &middot;{" "}
                          <span className="font-semibold text-[#19113B]/80 dark:text-white/80">
                            {item.credits.reporter}
                          </span>
                        </p>
                      </div>

                      <div className="editorial-photo-frame mt-0.5 h-[84px] w-[104px] shrink-0">
                        <img
                          src={item.imageUrl}
                          alt={item.imageAlt}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      </div>
                    </Link>
                  </article>
                );
              })
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
