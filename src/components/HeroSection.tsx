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
import { SITE_TAGLINES, getCategoryMeta } from "@/lib/categories";
import { AnimatedWords } from "./MotionPrimitives";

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

  if (count === 0) {
    return null;
  }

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
      className="bg-komedia-dots-navy border-b-[3px] border-[#1C193F] bg-[#F9B825] text-[#1C193F] dark:border-[#F9B825]/60 dark:bg-[#1C193F] dark:text-white"
      aria-label="Cerita Utama dan Tulisan Pilihan"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-11">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left: Bold Asymmetric Broadsheet Cover Story (8 cols) */}
          <article
            className="flex flex-col lg:col-span-8"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Playful Framed Journalistic Image with Offset Shadow */}
            <Link
              href={`/berita/${active.slug}`}
              className="group relative block aspect-[16/10] w-full overflow-hidden border-[3px] border-[#1C193F] bg-[#FFFDF5] shadow-[7px_7px_0px_#1C193F] transition-transform duration-300 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 dark:border-[#F9B825] dark:bg-[#14122E] dark:shadow-[7px_7px_0px_rgba(249,184,37,0.3)]"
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
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              ))}

              <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 border-2 border-[#1C193F] bg-[#F9B825] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#1C193F] shadow-[3px_3px_0px_#1C193F]">
                Cerita Utama
              </span>

              {active.youtubeUrl && (
                <span className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 border-2 border-[#1C193F] bg-[#FFFDF5] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#1C193F]">
                  <Play className="h-3 w-3 fill-[#1C193F]" />
                  Video
                </span>
              )}
            </Link>

            {/* Journalistic Photo Caption Bar */}
            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-[#1C193F]/25 pb-2 text-[11.5px] dark:border-white/15">
              <p className="font-serif italic text-[#1C193F]/80 dark:text-white/70">
                {active.imageCaption}
              </p>
              <span className="shrink-0 text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-[#1C193F]/70 dark:text-[#F9B825]/85">
                Foto: {active.credits.visual}
              </span>
            </div>

            {/* Lead Story Typography with Word-by-Word Reveal + Staggered Entrance */}
            <div key={active.slug} className="mt-5 flex flex-1 flex-col">
              <div
                className="animate-stagger-up flex flex-wrap items-center gap-x-3 gap-y-2"
                style={{ animationDelay: "40ms" }}
              >
                <Link
                  href={`/?kategori=${activeCat.slug}#berita-terbaru`}
                  className="tactile-btn inline-block rounded-[2px] border-2 border-[#1C193F] bg-[#1C193F] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#F9B825] hover:bg-[#FFFDF5] hover:text-[#1C193F] dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F]"
                >
                  {activeCat.name}
                </Link>
                <span className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#1C193F]/80 dark:text-white/75">
                  <Clock className="h-3.5 w-3.5" />
                  {active.date} &middot; {active.readTime}
                </span>
              </div>

              <Link
                href={`/berita/${active.slug}`}
                className="group mt-3.5 block focus-visible:outline-none"
              >
                <h1 className="font-serif text-[27px] font-bold leading-[1.16] tracking-[-0.02em] text-[#1C193F] dark:text-white sm:text-[36px] lg:text-[42px]">
                  <span className="editorial-headline-link">
                    <AnimatedWords
                      text={active.title}
                      animKey={active.slug}
                      baseDelay={70}
                      step={28}
                    />
                  </span>
                </h1>
              </Link>

              <p
                className="animate-stagger-up mt-3.5 max-w-[66ch] font-serif text-[16px] font-medium leading-[1.68] text-[#1C193F]/85 dark:text-white/80 sm:text-[17.5px]"
                style={{ animationDelay: "260ms" }}
              >
                {active.excerpt}
              </p>
            </div>

            {/* Byline + Tactile Broadsheet Slide Controls */}
            <div
              className="animate-stagger-up mt-5 flex flex-wrap items-center justify-between gap-4 border-t-2 border-[#1C193F]/25 pt-3.5 dark:border-white/15"
              style={{ animationDelay: "340ms" }}
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#1C193F]/85 dark:text-white/75">
                <span>
                  Oleh{" "}
                  <strong className="font-extrabold text-[#1C193F] dark:text-white">
                    {active.credits.reporter}
                  </strong>
                </span>
                <span className="text-[#1C193F]/35 dark:text-white/30" aria-hidden="true">
                  /
                </span>
                <Link
                  href={`/berita/${active.slug}#ruang-tafsir`}
                  className="group inline-flex items-center gap-1.5 font-extrabold text-[#1C193F] transition-colors hover:opacity-80 dark:text-[#F9B825]"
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
                  <div className="mr-1 hidden items-center gap-1.5 sm:flex">
                    {heroArticles.map((slide, idx) => (
                      <button
                        key={slide.slug}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Tampilkan cerita utama ${idx + 1}`}
                        className={`tactile-btn h-[4px] transition-all duration-300 ${
                          idx === activeIndex
                            ? "w-8 bg-[#1C193F] dark:bg-[#F9B825]"
                            : "w-3 bg-[#1C193F]/30 hover:bg-[#1C193F]/60 dark:bg-white/30 dark:hover:bg-white/60"
                        }`}
                      />
                    ))}
                  </div>

                  <span className="min-w-[44px] text-center font-serif text-xs font-bold tabular-nums text-[#1C193F] dark:text-white/80">
                    0{activeIndex + 1} / 0{count}
                  </span>

                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Cerita utama sebelumnya"
                    className="tactile-icon inline-flex h-8 w-8 items-center justify-center rounded-[2px] border-2 border-[#1C193F] bg-[#FFFDF5] text-[#1C193F] hover:bg-[#1C193F] hover:text-[#F9B825] dark:border-[#F9B825] dark:bg-transparent dark:text-[#F9B825] dark:hover:bg-[#F9B825] dark:hover:text-[#1C193F]"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={2.5} />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Cerita utama berikutnya"
                    className="tactile-icon inline-flex h-8 w-8 items-center justify-center rounded-[2px] border-2 border-[#1C193F] bg-[#FFFDF5] text-[#1C193F] hover:bg-[#1C193F] hover:text-[#F9B825] dark:border-[#F9B825] dark:bg-transparent dark:text-[#F9B825] dark:hover:bg-[#F9B825] dark:hover:text-[#1C193F]"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
                  </button>
                </div>
              )}
            </div>

            {/* Subtle Reading Progress Line for Carousel */}
            {count > 1 && !isPaused && (
              <div className="mt-2.5 h-[3px] w-full bg-[#1C193F]/15 dark:bg-white/15">
                <div
                  key={activeIndex}
                  className="hero-progress-bar h-full bg-[#1C193F] dark:bg-[#F9B825]"
                />
              </div>
            )}
          </article>

          {/* Right: Playful Stacked "Tulisan Pilihan" Panel (4 cols) */}
          <aside className="flex flex-col lg:col-span-4">
            <div className="flex h-full flex-col border-[3px] border-[#1C193F] bg-[#FFFDF5] p-5 shadow-[7px_7px_0px_#1C193F] dark:border-[#F9B825] dark:bg-[#14122E] dark:shadow-[7px_7px_0px_rgba(249,184,37,0.3)] sm:p-6">
              <div className="flex items-baseline justify-between border-b-2 border-[#1C193F] pb-3 dark:border-[#F9B825]">
                <h2 className="flex items-center gap-2 text-[11.5px] font-extrabold uppercase tracking-[0.16em] text-[#1C193F] dark:text-[#F9B825]">
                  <span className="h-3.5 w-1.5 bg-[#F9B825] ring-1 ring-[#1C193F]" />
                  Tulisan Pilihan
                </h2>
                <span className="font-serif text-[11.5px] font-semibold italic text-[#1C193F]/65 dark:text-white/65">
                  {SITE_TAGLINES.primary}
                </span>
              </div>

              <div className="flex flex-1 flex-col divide-y divide-[#1C193F]/15 dark:divide-white/12">
                {featuredArticles.length === 0 ? (
                  <div className="flex flex-1 flex-col justify-center py-8">
                    <p className="font-serif text-[15.5px] italic leading-relaxed text-[#1C193F]/75 dark:text-white/70">
                      Kurasi tulisan pilihan redaksi akan tampil di sini. Mulai
                      baca cerita utama atau kirim perspektifmu di{" "}
                      <Link
                        href={`/berita/${active.slug}#ruang-tafsir`}
                        className="font-bold not-italic text-[#1C193F] underline decoration-[#F9B825] decoration-2 underline-offset-4 hover:bg-[#F9B825]/30 dark:text-[#F9B825]"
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
                      <article
                        key={item.slug}
                        className="animate-stagger-up flex flex-1 flex-col justify-center py-5 first:pt-4 last:pb-1"
                        style={{ animationDelay: `${160 + idx * 90}ms` }}
                      >
                        <Link
                          href={`/berita/${item.slug}`}
                          className="group flex items-start justify-between gap-4 focus-visible:outline-none"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="inline-flex h-5 w-5 items-center justify-center rounded-[2px] bg-[#F9B825] font-serif text-[11px] font-extrabold italic tabular-nums text-[#1C193F] ring-1 ring-[#1C193F]/30">
                                0{idx + 1}
                              </span>
                              <span
                                className={`text-[10px] font-extrabold uppercase tracking-[0.11em] ${cat.textClass}`}
                              >
                                {cat.shortName}
                              </span>
                            </div>

                            <h3 className="mt-2 font-serif text-[16.5px] font-bold leading-[1.32] tracking-[-0.01em] text-[#1C193F] transition-colors group-hover:text-[#B45309] dark:text-white dark:group-hover:text-[#F9B825]">
                              <span className="editorial-headline-link editorial-headline-link-sm">
                                {item.title}
                              </span>
                            </h3>

                            <p className="mt-2 text-[11.5px] font-medium text-[#1C193F]/60 dark:text-white/60">
                              {item.date} &middot;{" "}
                              <span className="font-bold text-[#1C193F]/85 dark:text-white/85">
                                {item.credits.reporter}
                              </span>
                            </p>
                          </div>

                          <div className="editorial-photo-frame mt-0.5 h-[84px] w-[100px] shrink-0">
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
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
