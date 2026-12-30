"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Clock,
  MessageSquareText,
  Play,
  Quote,
  RotateCcw,
} from "lucide-react";
import type { Article } from "@/data/articles";
import {
  CATEGORIES,
  SITE_TAGLINES,
  getCategoryMeta,
  type CategorySlug,
} from "@/lib/categories";
import { RevealOnScroll } from "./MotionPrimitives";

export function LatestNewsFeed({ articles }: { articles: Article[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeCategory = searchParams.get("kategori") as CategorySlug | null;
  const searchQuery = searchParams.get("q") ?? "";

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const matchCat = !activeCategory || a.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q)) ||
        a.credits.reporter.toLowerCase().includes(q) ||
        getCategoryMeta(a.category).name.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [articles, activeCategory, searchQuery]);

  const setCategoryFilter = (slug: CategorySlug | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (slug) {
      params.set("kategori", slug);
    } else {
      params.delete("kategori");
    }
    const qs = params.toString();
    router.push(qs ? `/?${qs}#berita-terbaru` : "/#berita-terbaru", {
      scroll: false,
    });
  };

  const resetFilters = () => {
    router.push("/#berita-terbaru", { scroll: false });
  };

  const ruangTafsirPicks = useMemo(() => articles.slice(0, 3), [articles]);
  const videoArticles = useMemo(
    () => articles.filter((a) => Boolean(a.youtubeUrl)),
    [articles]
  );

  // Split articles for Mojok-style asymmetric editorial layout
  const leadArticle = filtered[0];
  const pairLeft = filtered[1];
  const pairRight = filtered[2];
  const streamArticles = filtered.slice(3);
  const filterAnimKey = `${activeCategory ?? "all"}::${searchQuery.trim().toLowerCase()}`;

  return (
    <section
      id="berita-terbaru"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-12 pb-12 sm:px-6 lg:px-8"
    >
      {/* Broadsheet Section Masthead */}
      <RevealOnScroll className="editorial-double-rule flex flex-col gap-4 py-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-[12px] font-bold italic tracking-[0.06em] text-[#9A6B00] dark:text-[#F9B825]">
            {SITE_TAGLINES.primary}
          </p>
          <h2 className="mt-1 font-serif text-[28px] font-bold leading-tight tracking-[-0.02em] text-[#1C193F] dark:text-white sm:text-[34px]">
            Cerita &amp; Liputan Terbaru
          </h2>
        </div>

        {/* Crisp Playful Editorial Filter Tabs */}
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
          <button
            type="button"
            onClick={() => setCategoryFilter(null)}
            className={`tactile-btn shrink-0 rounded-[2px] border-2 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.08em] ${
              !activeCategory
                ? "border-[#1C193F] bg-[#1C193F] text-[#F9B825] dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F]"
                : "border-[#1C193F]/30 bg-transparent text-[#1C193F] hover:border-[#1C193F] hover:bg-[#F9B825] dark:border-white/25 dark:text-white/80 dark:hover:border-[#F9B825] dark:hover:text-[#F9B825]"
            }`}
          >
            Semua
          </button>
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setCategoryFilter(cat.slug)}
                className={`tactile-btn inline-flex shrink-0 items-center gap-1.5 rounded-[2px] border-2 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.06em] whitespace-nowrap ${
                  isSelected
                    ? "border-[#1C193F] bg-[#F9B825] text-[#1C193F] shadow-[2px_2px_0px_#1C193F] dark:border-[#F9B825] dark:shadow-none"
                    : "border-[#1C193F]/30 bg-transparent text-[#1C193F] hover:border-[#1C193F] hover:bg-[#F9B825]/35 dark:border-white/25 dark:text-white/80 dark:hover:border-[#F9B825] dark:hover:text-[#F9B825]"
                }`}
              >
                {!isSelected && (
                  <span className={`h-2 w-2 shrink-0 ${cat.dotClass}`} />
                )}
                {cat.name}
              </button>
            );
          })}
        </div>
      </RevealOnScroll>

      {/* Active Search / Filter Notice */}
      {(activeCategory || searchQuery) && (
        <div className="my-5 flex flex-wrap items-center justify-between gap-3 border-2 border-[#1C193F] bg-[#F9B825]/25 px-4 py-2.5 text-xs dark:border-[#F9B825] dark:bg-[#1C193F]">
          <p className="font-semibold text-[#1C193F] dark:text-white/90">
            Menampilkan <strong>{filtered.length}</strong> artikel
            {activeCategory && (
              <>
                {" "}
                pada rubrik{" "}
                <strong className="underline decoration-[#1C193F] decoration-2 underline-offset-2 dark:text-[#F9B825] dark:decoration-[#F9B825]">
                  {getCategoryMeta(activeCategory).name}
                </strong>
              </>
            )}
            {searchQuery && (
              <>
                {" "}
                untuk pencarian{" "}
                <strong className="text-[#B45309] dark:text-[#F9B825]">
                  &ldquo;{searchQuery}&rdquo;
                </strong>
              </>
            )}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="tactile-btn inline-flex items-center gap-1.5 font-extrabold uppercase tracking-[0.06em] text-[#1C193F] hover:underline dark:text-[#F9B825]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset filter
          </button>
        </div>
      )}

      {/* Main Asymmetric Editorial Layout + Sidebar */}
      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left: Varied Alternative-Media Magazine Stream (8 cols) */}
        <div className="lg:col-span-8">
          {filtered.length === 0 ? (
            <RevealOnScroll className="border-2 border-dashed border-[#1C193F]/40 bg-[#FFFDF5] px-6 py-16 text-center dark:border-[#F9B825]/40 dark:bg-[#161333]">
              <p className="font-serif text-xl font-bold text-[#1C193F] dark:text-white">
                Belum ada tulisan di pilihan ini.
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#1C193F]/65 dark:text-white/65">
                Coba ganti kata kunci pencarian atau jelajahi seluruh rubrik
                KOMEDIA lainnya.
              </p>
              {(activeCategory || searchQuery) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="tactile-btn mt-6 inline-flex items-center gap-2 rounded-[2px] border-2 border-[#1C193F] bg-[#F9B825] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.08em] text-[#1C193F] shadow-[3px_3px_0px_#1C193F] hover:bg-[#1C193F] hover:text-[#F9B825]"
                >
                  Tampilkan Semua Cerita
                </button>
              )}
            </RevealOnScroll>
          ) : (
            <div key={filterAnimKey} className="space-y-8">
              {/* 1. Asymmetric Lead Editorial Card */}
              {leadArticle && (
                <div
                  className="filter-stagger-item"
                  style={{ "--filter-delay": "0ms" } as React.CSSProperties}
                >
                  {(() => {
                    const cat = getCategoryMeta(leadArticle.category);
                    return (
                      <article className="editorial-card-offset overflow-hidden border-2 border-[#1C193F] bg-[#FFFDF5] dark:border-[#F9B825]/60 dark:bg-[#161333]">
                        <Link
                          href={`/berita/${leadArticle.slug}`}
                          className="group grid md:grid-cols-12 focus-visible:outline-none"
                        >
                          <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-[#1C193F] md:col-span-7 md:aspect-auto md:min-h-[260px] md:border-b-0 md:border-r-2 dark:border-[#F9B825]/40">
                            <img
                              src={leadArticle.imageUrl}
                              alt={leadArticle.imageAlt}
                              className="h-full w-full object-cover transition-transform duration-600 ease-out group-hover:scale-[1.04]"
                            />
                            <span className="absolute left-3 top-3 border-2 border-[#1C193F] bg-[#F9B825] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#1C193F]">
                              Sorotan
                            </span>
                            {leadArticle.youtubeUrl && (
                              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 border-2 border-[#1C193F] bg-[#FFFDF5] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#1C193F]">
                                <Play className="h-2.5 w-2.5 fill-[#1C193F]" />
                                Video
                              </span>
                            )}
                          </div>

                          <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-5">
                            <div>
                              <span
                                className={`inline-block rounded-[2px] px-2 py-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.12em] ${cat.badgeClass}`}
                              >
                                {cat.name}
                              </span>
                              <h3 className="mt-3 font-serif text-[21px] font-bold leading-[1.24] tracking-[-0.015em] text-[#1C193F] dark:text-white sm:text-[23px]">
                                <span className="editorial-headline-link">
                                  {leadArticle.title}
                                </span>
                              </h3>
                              <p className="mt-2.5 line-clamp-3 text-[13.5px] leading-[1.65] text-[#1C193F]/75 dark:text-white/75">
                                {leadArticle.excerpt}
                              </p>
                            </div>

                            <div className="mt-5 flex items-center justify-between border-t border-[#1C193F]/15 pt-3 text-[11.5px] text-[#1C193F]/65 dark:border-white/15 dark:text-white/60">
                              <span className="font-bold text-[#1C193F] dark:text-white/90">
                                {leadArticle.credits.reporter}
                              </span>
                              <span className="inline-flex items-center gap-1 font-extrabold uppercase tracking-[0.08em] text-[#1C193F] dark:text-[#F9B825]">
                                Baca
                                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                              </span>
                            </div>
                          </div>
                        </Link>
                      </article>
                    );
                  })()}
                </div>
              )}

              {/* 2. Asymmetric 7/5 Split Pair (Zine Contrast Block) */}
              {(pairLeft || pairRight) && (
                <div className="grid gap-6 md:grid-cols-12">
                  {pairLeft && (
                    <div
                      style={{ "--filter-delay": "70ms" } as React.CSSProperties}
                      className={`filter-stagger-item ${pairRight ? "md:col-span-7" : "md:col-span-12"}`}
                    >
                      {(() => {
                        const cat = getCategoryMeta(pairLeft.category);
                        return (
                          <article className="editorial-card-offset flex h-full flex-col overflow-hidden border-2 border-[#1C193F] bg-[#FFFDF5] dark:border-[#F9B825]/50 dark:bg-[#161333]">
                            <Link
                              href={`/berita/${pairLeft.slug}`}
                              className="group flex h-full flex-col focus-visible:outline-none"
                            >
                              <div className="relative aspect-[16/9] overflow-hidden border-b-2 border-[#1C193F] dark:border-[#F9B825]/35">
                                <img
                                  src={pairLeft.imageUrl}
                                  alt={pairLeft.imageAlt}
                                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                                />
                              </div>
                              <div className="flex flex-1 flex-col justify-between p-5">
                                <div>
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span
                                      className={`inline-block rounded-[2px] px-2 py-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.12em] ${cat.badgeClass}`}
                                    >
                                      {cat.name}
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1C193F]/55 dark:text-white/55">
                                      <Clock className="h-3 w-3" />
                                      {pairLeft.readTime}
                                    </span>
                                  </div>
                                  <h3 className="mt-2.5 font-serif text-[20px] font-bold leading-[1.28] text-[#1C193F] dark:text-white">
                                    <span className="editorial-headline-link">
                                      {pairLeft.title}
                                    </span>
                                  </h3>
                                  <p className="mt-2 line-clamp-2 text-[13.5px] leading-[1.6] text-[#1C193F]/75 dark:text-white/75">
                                    {pairLeft.excerpt}
                                  </p>
                                </div>
                                <div className="mt-4 flex items-center justify-between border-t border-[#1C193F]/15 pt-2.5 text-[11.5px] text-[#1C193F]/60 dark:border-white/15 dark:text-white/60">
                                  <span>{pairLeft.date}</span>
                                  <span className="font-bold text-[#1C193F] dark:text-white/90">
                                    {pairLeft.credits.reporter}
                                  </span>
                                </div>
                              </div>
                            </Link>
                          </article>
                        );
                      })()}
                    </div>
                  )}

                  {pairRight && (
                    <div
                      style={{ "--filter-delay": "135ms" } as React.CSSProperties}
                      className="filter-stagger-item md:col-span-5"
                    >
                      {(() => {
                        const cat = getCategoryMeta(pairRight.category);
                        return (
                          <article className="editorial-card-offset flex h-full flex-col overflow-hidden border-2 border-[#1C193F] bg-[#1C193F] text-white dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F]">
                            <Link
                              href={`/berita/${pairRight.slug}`}
                              className="group flex h-full flex-col justify-between p-5 sm:p-6 focus-visible:outline-none"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2">
                                  <span className="inline-block rounded-[2px] bg-[#F9B825] px-2 py-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.12em] text-[#1C193F] dark:bg-[#1C193F] dark:text-[#F9B825]">
                                    {cat.shortName}
                                  </span>
                                  <span className="font-serif text-xs font-bold italic text-[#F9B825] dark:text-[#1C193F]">
                                    Edisi Pilihan
                                  </span>
                                </div>

                                <div className="mt-4 overflow-hidden border-2 border-[#F9B825]/60 dark:border-[#1C193F]">
                                  <img
                                    src={pairRight.imageUrl}
                                    alt={pairRight.imageAlt}
                                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                                  />
                                </div>

                                <h3 className="mt-4 font-serif text-[19px] font-bold leading-[1.3] text-white dark:text-[#1C193F]">
                                  <span className="editorial-headline-link">
                                    {pairRight.title}
                                  </span>
                                </h3>
                              </div>

                              <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-3 text-[11.5px] text-white/75 dark:border-[#1C193F]/25 dark:text-[#1C193F]/80">
                                <span className="font-bold">
                                  {pairRight.credits.reporter}
                                </span>
                                <span className="inline-flex items-center gap-1 font-extrabold uppercase tracking-[0.08em] text-[#F9B825] dark:text-[#1C193F]">
                                  Baca
                                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                                </span>
                              </div>
                            </Link>
                          </article>
                        );
                      })()}
                    </div>
                  )}
                </div>
              )}

              {/* 3. Hairline-Separated Broadsheet Stream with Editorial Numbers */}
              {streamArticles.length > 0 && (
                <div className="divide-y divide-[#1C193F]/15 border-t-2 border-[#1C193F] dark:divide-white/12 dark:border-[#F9B825]">
                  {streamArticles.map((article, idx) => {
                    const cat = getCategoryMeta(article.category);
                    const isCompact = idx % 3 === 2;
                    return (
                      <div
                        key={article.slug}
                        style={
                          {
                            "--filter-delay": `${Math.min(180 + idx * 55, 420)}ms`,
                          } as React.CSSProperties
                        }
                        className="filter-stagger-item py-6"
                      >
                        <article>
                          <Link
                            href={`/berita/${article.slug}`}
                            className={`group flex flex-col gap-5 focus-visible:outline-none ${
                              isCompact
                                ? "sm:flex-row-reverse sm:items-center"
                                : "sm:flex-row sm:items-start"
                            }`}
                          >
                            {/* Journalistic Photo Frame */}
                            <div
                              className={`editorial-photo-frame shrink-0 ${
                                isCompact
                                  ? "aspect-[16/10] w-full sm:h-[132px] sm:w-[196px] sm:aspect-auto"
                                  : "aspect-[16/10] w-full sm:h-[164px] sm:w-[248px] sm:aspect-auto"
                              }`}
                            >
                              <img
                                src={article.imageUrl}
                                alt={article.imageAlt}
                                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                              />
                              {article.youtubeUrl && (
                                <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 border border-[#1C193F] bg-[#F9B825] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#1C193F]">
                                  <Play className="h-2.5 w-2.5 fill-[#1C193F]" />
                                  Video
                                </span>
                              )}
                            </div>

                            {/* Editorial Copy */}
                            <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch">
                              <div>
                                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                                  <span className="font-serif text-xs font-extrabold italic tabular-nums text-[#9A6B00] dark:text-[#F9B825]">
                                    0{idx + 4}
                                  </span>
                                  <span
                                    className={`inline-block rounded-[2px] px-2 py-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.12em] ${cat.badgeClass}`}
                                  >
                                    {cat.name}
                                  </span>
                                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1C193F]/55 dark:text-white/55">
                                    <Clock className="h-3 w-3" />
                                    {article.readTime}
                                  </span>
                                </div>

                                <h3
                                  className={`mt-2 font-serif font-bold leading-[1.28] tracking-[-0.015em] text-[#1C193F] transition-colors group-hover:text-[#B45309] dark:text-white dark:group-hover:text-[#F9B825] ${
                                    isCompact
                                      ? "text-[18.5px] sm:text-[20px]"
                                      : "text-[20px] sm:text-[22px]"
                                  }`}
                                >
                                  <span className="editorial-headline-link">
                                    {article.title}
                                  </span>
                                </h3>

                                <p className="mt-2 line-clamp-2 text-[14px] leading-[1.62] text-[#1C193F]/72 dark:text-white/72">
                                  {article.excerpt}
                                </p>
                              </div>

                              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#1C193F]/10 pt-2.5 text-[11.5px] text-[#1C193F]/60 dark:border-white/10 dark:text-white/55">
                                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                                  <span>
                                    Oleh{" "}
                                    <strong className="font-bold text-[#1C193F] dark:text-white/90">
                                      {article.credits.reporter}
                                    </strong>
                                  </span>
                                  <span className="text-[#1C193F]/25 dark:text-white/25">
                                    /
                                  </span>
                                  <span>{article.date}</span>
                                </div>

                                <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#1C193F] transition-colors group-hover:text-[#B45309] dark:text-[#F9B825]">
                                  Baca
                                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                                </span>
                              </div>
                            </div>
                          </Link>
                        </article>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Hairline-Separated Editorial Sidebar (4 cols) */}
        <aside className="space-y-9 lg:col-span-4 lg:border-l-2 lg:border-[#1C193F]/15 lg:pl-8 dark:lg:border-white/15">
          {/* Ruang Tafsir Signature Module (Playful Yellow Card) */}
          <RevealOnScroll className="ruang-tafsir-card border-[3px] border-[#1C193F] bg-[#F9B825] p-5 text-[#1C193F] shadow-[6px_6px_0px_#1C193F] dark:border-[#F9B825] dark:bg-[#1C193F] dark:text-white dark:shadow-[6px_6px_0px_rgba(249,184,37,0.3)] sm:p-6">
            <div className="flex items-center justify-between gap-2.5 border-b-2 border-[#1C193F] pb-3.5 dark:border-[#F9B825]">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] bg-[#1C193F] text-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F]">
                  <MessageSquareText className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#1C193F]/80 dark:text-[#F9B825]">
                    Rubrik Diskusi
                  </p>
                  <h3 className="font-serif text-lg font-bold leading-none text-[#1C193F] dark:text-white">
                    Ruang Tafsir
                  </h3>
                </div>
              </div>
              <span
                className="quote-spring-mark h-7 w-7 shrink-0 items-center justify-center rounded-md border-[1.5px] border-[#1C193F] bg-[#FFFDF5] text-[#1C193F] dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F]"
                aria-hidden="true"
              >
                <Quote className="h-3.5 w-3.5 fill-current" />
              </span>
            </div>

            {ruangTafsirPicks.length === 0 ? (
              <p className="py-5 font-serif text-sm italic text-[#1C193F]/80 dark:text-white/75">
                Pertanyaan diskusi pembaca akan muncul di sini bersama artikel
                terbaru.
              </p>
            ) : (
              <div className="mt-2 divide-y divide-[#1C193F]/20 dark:divide-white/15">
                {ruangTafsirPicks.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/berita/${item.slug}#ruang-tafsir`}
                    className="group block py-3.5 last:pb-0 focus-visible:outline-none active:opacity-80"
                  >
                    <p className="line-clamp-3 font-serif text-[14.5px] font-semibold italic leading-[1.45] text-[#1C193F] dark:text-white/95 dark:group-hover:text-[#F9B825]">
                      <span className="editorial-headline-link editorial-headline-link-sm">
                        &ldquo;{item.ruangTafsir.question}&rdquo;
                      </span>
                    </p>
                    <span className="mt-1.5 inline-flex items-center gap-1 text-[10.5px] font-extrabold uppercase tracking-[0.1em] text-[#1C193F] dark:text-[#F9B825]">
                      Ikut berdiskusi
                      <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </RevealOnScroll>

          {/* Empat Rubrik Directory */}
          <RevealOnScroll delay={80}>
            <div className="editorial-double-rule py-2">
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#1C193F] dark:text-[#F9B825]">
                Indeks Empat Rubrik
              </h3>
            </div>
            <div className="divide-y divide-[#1C193F]/15 border-b-2 border-[#1C193F] dark:divide-white/12 dark:border-[#F9B825]/50">
              {CATEGORIES.map((cat) => {
                const count = articles.filter(
                  (a) => a.category === cat.slug
                ).length;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => setCategoryFilter(cat.slug)}
                    className="tactile-btn group flex w-full items-center justify-between py-3 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`h-3.5 w-1.5 transition-transform duration-200 group-hover:scale-y-125 ${cat.dotClass}`}
                      />
                      <span className="font-serif text-[15px] font-bold text-[#1C193F] transition-colors group-hover:text-[#B45309] dark:text-white/90 dark:group-hover:text-[#F9B825]">
                        <span className="editorial-headline-link editorial-headline-link-sm">
                          {cat.name}
                        </span>
                      </span>
                    </div>
                    <span className="rounded-[2px] bg-[#F9B825]/30 px-1.5 py-0.5 font-serif text-[11px] font-bold italic tabular-nums text-[#1C193F] dark:bg-[#F9B825]/15 dark:text-[#F9B825]">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </RevealOnScroll>

          {/* Sajian Video */}
          {videoArticles.length > 0 && (
            <RevealOnScroll delay={140}>
              <div className="border-b-2 border-[#1C193F]/20 border-t-[3px] border-t-[#1C193F] py-2 dark:border-b-white/15 dark:border-t-[#F9B825]">
                <h3 className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#1C193F] dark:text-[#F9B825]">
                  <Play className="h-3 w-3 fill-[#F9B825] text-[#1C193F] dark:text-[#F9B825]" />
                  Sajian Video
                </h3>
              </div>
              <div className="divide-y divide-[#1C193F]/15 dark:divide-white/10">
                {videoArticles.map((v) => (
                  <Link
                    key={v.slug}
                    href={`/berita/${v.slug}`}
                    className="group flex items-start gap-3.5 py-3.5 focus-visible:outline-none"
                  >
                    <div className="editorial-photo-frame h-16 w-24 shrink-0 bg-black">
                      <img
                        src={v.imageUrl}
                        alt={v.imageAlt}
                        className="h-full w-full object-cover opacity-90 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/10">
                        <span className="inline-flex h-6 w-6 items-center justify-center border border-[#1C193F] bg-[#F9B825] text-[#1C193F] transition-transform duration-200 group-hover:scale-110">
                          <Play className="ml-0.5 h-3 w-3 fill-[#1C193F]" />
                        </span>
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="line-clamp-2 font-serif text-[13.5px] font-bold leading-snug text-[#1C193F] transition-colors group-hover:text-[#B45309] dark:text-white dark:group-hover:text-[#F9B825]">
                        <span className="editorial-headline-link editorial-headline-link-sm">
                          {v.youtubeTitle ?? v.title}
                        </span>
                      </p>
                      <p className="mt-1 text-[11px] font-medium text-[#1C193F]/55 dark:text-white/55">
                        {v.date}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </RevealOnScroll>
          )}
        </aside>
      </div>
    </section>
  );
}
