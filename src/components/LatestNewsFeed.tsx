"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Clock,
  MessageSquareText,
  Play,
  RotateCcw,
} from "lucide-react";
import type { Article } from "@/data/articles";
import {
  CATEGORIES,
  getCategoryMeta,
  type CategorySlug,
} from "@/lib/categories";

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

  return (
    <section
      id="berita-terbaru"
      className="mx-auto max-w-7xl scroll-mt-28 px-4 pt-10 pb-10 sm:px-6 lg:px-8"
    >
      {/* Broadsheet Section Masthead */}
      <div className="editorial-double-rule flex flex-col gap-4 py-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-[#E53E3E] dark:text-[#F7C325]">
            Stories Behind Headline
          </p>
          <h2 className="mt-1 font-serif text-[26px] font-bold leading-tight tracking-[-0.02em] text-[#19113B] dark:text-white sm:text-[32px]">
            Cerita &amp; Liputan Terbaru
          </h2>
        </div>

        {/* Crisp Editorial Filter Tabs */}
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
          <button
            type="button"
            onClick={() => setCategoryFilter(null)}
            className={`tactile-btn shrink-0 rounded-[2px] border px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.08em] ${
              !activeCategory
                ? "border-[#19113B] bg-[#19113B] text-[#F7C325] dark:border-[#F7C325] dark:bg-[#F7C325] dark:text-[#19113B]"
                : "border-[#19113B]/20 bg-transparent text-[#19113B]/75 hover:border-[#19113B] hover:text-[#19113B] dark:border-white/20 dark:text-white/75 dark:hover:border-white/60 dark:hover:text-white"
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
                className={`tactile-btn inline-flex shrink-0 items-center gap-1.5 rounded-[2px] border px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.06em] whitespace-nowrap ${
                  isSelected
                    ? `${cat.badgeClass} border-transparent`
                    : "border-[#19113B]/20 bg-transparent text-[#19113B]/75 hover:border-[#19113B] hover:text-[#19113B] dark:border-white/20 dark:text-white/75 dark:hover:border-white/60 dark:hover:text-white"
                }`}
              >
                {!isSelected && (
                  <span
                    className="h-2 w-2 shrink-0"
                    style={{ backgroundColor: cat.hex }}
                  />
                )}
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Search / Filter Notice */}
      {(activeCategory || searchQuery) && (
        <div className="my-5 flex flex-wrap items-center justify-between gap-3 border-l-[3px] border-[#5338F5] bg-[#19113B]/[0.04] px-4 py-2.5 text-xs dark:border-[#F7C325] dark:bg-[#19113B]">
          <p className="font-medium text-[#19113B] dark:text-white/85">
            Menampilkan <strong>{filtered.length}</strong> artikel
            {activeCategory && (
              <>
                {" "}
                pada rubrik{" "}
                <strong className="text-[#5338F5] dark:text-[#F7C325]">
                  {getCategoryMeta(activeCategory).name}
                </strong>
              </>
            )}
            {searchQuery && (
              <>
                {" "}
                untuk pencarian{" "}
                <strong className="text-[#E53E3E] dark:text-[#F7C325]">
                  &ldquo;{searchQuery}&rdquo;
                </strong>
              </>
            )}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="tactile-btn inline-flex items-center gap-1.5 font-extrabold uppercase tracking-[0.06em] text-[#5338F5] hover:underline dark:text-[#F7C325]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset filter
          </button>
        </div>
      )}

      {/* Main Article Stream + Editorial Sidebar */}
      <div className="mt-2 grid gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Digital Magazine Feed (8 cols) */}
        <div className="divide-y divide-[#19113B]/12 dark:divide-white/10 lg:col-span-8">
          {filtered.length === 0 ? (
            <div className="my-8 border border-dashed border-[#19113B]/25 bg-white/60 px-6 py-14 text-center dark:border-white/20 dark:bg-[#150E32]">
              <p className="font-serif text-lg font-bold text-[#19113B] dark:text-white">
                Belum ada artikel yang cocok.
              </p>
              <p className="mt-1.5 text-sm text-[#19113B]/60 dark:text-white/60">
                Coba kata kunci lain atau kembali ke semua rubrik berita.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="tactile-btn mt-5 inline-flex items-center gap-2 bg-[#19113B] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.08em] text-[#F7C325] hover:bg-[#5338F5] hover:text-white dark:bg-[#F7C325] dark:text-[#19113B]"
              >
                Tampilkan Semua Cerita
              </button>
            </div>
          ) : (
            filtered.map((article) => {
              const cat = getCategoryMeta(article.category);
              return (
                <article key={article.slug} className="py-6 first:pt-5">
                  <Link
                    href={`/berita/${article.slug}`}
                    className="group flex flex-col gap-5 sm:flex-row sm:items-start focus-visible:outline-none"
                  >
                    {/* Authentic Journalistic Photo Frame */}
                    <div className="editorial-photo-frame aspect-[16/10] w-full shrink-0 sm:h-[168px] sm:w-[252px] sm:aspect-auto">
                      <img
                        src={article.imageUrl}
                        alt={article.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      {article.youtubeUrl && (
                        <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 bg-[#E53E3E] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-white">
                          <Play className="h-2.5 w-2.5 fill-white" />
                          Video
                        </span>
                      )}
                    </div>

                    {/* Editorial Content */}
                    <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                          <span
                            className={`inline-block rounded-[2px] px-2 py-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.12em] ${cat.badgeClass}`}
                          >
                            {cat.name}
                          </span>
                          <span className="text-[#19113B]/25 dark:text-white/25" aria-hidden="true">
                            &middot;
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#19113B]/55 dark:text-white/55">
                            <Clock className="h-3 w-3" />
                            {article.readTime}
                          </span>
                        </div>

                        <h3 className="mt-2.5 font-serif text-[20px] font-bold leading-[1.28] tracking-[-0.015em] text-[#19113B] transition-colors group-hover:text-[#5338F5] dark:text-white dark:group-hover:text-[#F7C325] sm:text-[22px]">
                          <span className="editorial-headline-link">
                            {article.title}
                          </span>
                        </h3>

                        <p className="mt-2 line-clamp-2 text-[14px] leading-[1.65] text-[#19113B]/70 dark:text-white/70">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#19113B]/10 pt-2.5 text-[11.5px] text-[#19113B]/60 dark:border-white/10 dark:text-white/55">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <span>
                            Oleh{" "}
                            <strong className="font-bold text-[#19113B] dark:text-white/90">
                              {article.credits.reporter}
                            </strong>
                          </span>
                          <span className="text-[#19113B]/25 dark:text-white/25">
                            /
                          </span>
                          <span>{article.date}</span>
                        </div>

                        <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#19113B] transition-colors group-hover:text-[#5338F5] dark:text-[#F7C325]">
                          Baca
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              );
            })
          )}
        </div>

        {/* Hairline-Separated Editorial Sidebar (4 cols) */}
        <aside className="space-y-9 pt-5 lg:col-span-4 lg:border-l lg:border-[#19113B]/15 lg:pl-8 dark:lg:border-white/12">
          {/* Ruang Tafsir Signature Module */}
          <div className="border-t-4 border-[#F7C325] bg-[#19113B] p-5 text-white sm:p-6">
            <div className="flex items-center gap-2.5 border-b border-white/15 pb-3.5">
              <MessageSquareText className="h-4 w-4 text-[#F7C325]" />
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#F7C325]">
                  Rubrik Diskusi
                </p>
                <h3 className="font-serif text-lg font-bold leading-none text-white">
                  Ruang Tafsir
                </h3>
              </div>
            </div>

            <div className="mt-2 divide-y divide-white/12">
              {ruangTafsirPicks.map((item) => (
                <Link
                  key={item.slug}
                  href={`/berita/${item.slug}#ruang-tafsir`}
                  className="group block py-3.5 last:pb-0 focus-visible:outline-none active:opacity-80"
                >
                  <p className="line-clamp-3 font-serif text-[14.5px] italic leading-[1.45] text-white/95 transition-colors group-hover:text-[#F7C325]">
                    <span className="editorial-headline-link editorial-headline-link-gold editorial-headline-link-sm">
                      &ldquo;{item.ruangTafsir.question}&rdquo;
                    </span>
                  </p>
                  <span className="mt-1.5 inline-flex items-center gap-1 text-[10.5px] font-extrabold uppercase tracking-[0.1em] text-[#F7C325]">
                    Ikut berdiskusi
                    <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Empat Rubrik Directory */}
          <div>
            <div className="editorial-double-rule py-2">
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#19113B] dark:text-[#F7C325]">
                Indeks Empat Rubrik
              </h3>
            </div>
            <div className="divide-y divide-[#19113B]/12 border-b border-[#19113B]/12 dark:divide-white/10 dark:border-white/10">
              {CATEGORIES.map((cat) => {
                const count = articles.filter(
                  (a) => a.category === cat.slug
                ).length;
                const isSelected = activeCategory === cat.slug;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => setCategoryFilter(cat.slug)}
                    className={`tactile-btn group flex w-full items-center justify-between py-3 text-left ${
                      isSelected ? "opacity-100" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="h-3.5 w-1 transition-transform duration-200 group-hover:scale-y-125"
                        style={{ backgroundColor: cat.hex }}
                      />
                      <span className="font-serif text-[15px] font-bold text-[#19113B] transition-colors group-hover:text-[#5338F5] dark:text-white/90 dark:group-hover:text-[#F7C325]">
                        <span className="editorial-headline-link editorial-headline-link-sm">
                          {cat.name}
                        </span>
                      </span>
                    </div>
                    <span className="font-serif text-xs font-bold italic tabular-nums text-[#19113B]/45 dark:text-white/50">
                      {count} tulisan
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sajian Video */}
          {videoArticles.length > 0 && (
            <div>
              <div className="border-b border-[#19113B]/20 border-t-2 border-t-[#E53E3E] py-2 dark:border-b-white/15">
                <h3 className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#19113B] dark:text-white">
                  <Play className="h-3 w-3 fill-[#E53E3E] text-[#E53E3E]" />
                  Sajian Video
                </h3>
              </div>
              <div className="divide-y divide-[#19113B]/12 dark:divide-white/10">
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
                        <span className="inline-flex h-6 w-6 items-center justify-center bg-[#E53E3E] text-white transition-transform duration-200 group-hover:scale-110">
                          <Play className="ml-0.5 h-3 w-3 fill-white" />
                        </span>
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="line-clamp-2 font-serif text-[13.5px] font-bold leading-snug text-[#19113B] transition-colors group-hover:text-[#E53E3E] dark:text-white dark:group-hover:text-[#F7C325]">
                        <span className="editorial-headline-link editorial-headline-link-sm">
                          {v.youtubeTitle ?? v.title}
                        </span>
                      </p>
                      <p className="mt-1 text-[11px] font-medium text-[#19113B]/55 dark:text-white/55">
                        {v.date}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
