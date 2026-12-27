"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Calendar,
  Clock,
  MessageSquareText,
  Play,
  RotateCcw,
  User,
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
      className="mx-auto max-w-7xl scroll-mt-28 px-4 pt-10 pb-8 sm:px-6 lg:px-8"
    >
      {/* Editorial Section Masthead */}
      <div className="mb-2 flex flex-col gap-4 border-b-2 border-[#19113B] pb-3 dark:border-white/25 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#E53E3E]">
            Stories Behind Headline
          </p>
          <h2 className="mt-0.5 text-2xl font-extrabold tracking-tight text-[#19113B] dark:text-white sm:text-[26px]">
            Cerita &amp; Liputan Terbaru
          </h2>
        </div>

        {/* Sharp Editorial Filter Tabs */}
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
          <button
            type="button"
            onClick={() => setCategoryFilter(null)}
            className={`shrink-0 rounded-sm border px-3 py-1.5 text-xs font-bold transition ${
              !activeCategory
                ? "border-[#19113B] bg-[#19113B] text-white dark:border-[#F7C325] dark:bg-[#F7C325] dark:text-[#19113B]"
                : "border-slate-300 bg-white text-slate-700 hover:border-[#19113B] hover:text-[#19113B] dark:border-white/15 dark:bg-transparent dark:text-white/75 dark:hover:border-white/50"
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
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-bold whitespace-nowrap transition ${
                  isSelected
                    ? `${cat.badgeClass} border-transparent`
                    : "border-slate-300 bg-white text-slate-700 hover:border-[#19113B] hover:text-[#19113B] dark:border-white/15 dark:bg-transparent dark:text-white/75 dark:hover:border-white/50"
                }`}
              >
                {!isSelected && (
                  <span
                    className="h-2 w-2 rounded-none"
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
        <div className="my-4 flex flex-wrap items-center justify-between gap-3 border-l-4 border-[#5338F5] bg-slate-50 px-4 py-2.5 text-xs dark:border-[#F7C325] dark:bg-[#19113B]">
          <p className="font-medium text-[#19113B] dark:text-white/85">
            Menampilkan <strong>{filtered.length}</strong> artikel
            {activeCategory && (
              <>
                {" "}
                pada kanal{" "}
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
            className="inline-flex items-center gap-1 font-bold text-[#5338F5] hover:underline dark:text-[#F7C325]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset filter
          </button>
        </div>
      )}

      {/* Main Column + Editorial Sidebar */}
      <div className="mt-2 grid gap-10 lg:grid-cols-12">
        {/* Digital Newspaper List with Hairline Dividers (8 cols) */}
        <div className="divide-y divide-slate-200 dark:divide-white/10 lg:col-span-8">
          {filtered.length === 0 ? (
            <div className="my-8 border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center dark:border-white/20 dark:bg-[#150E32]">
              <p className="text-base font-bold text-[#19113B] dark:text-white">
                Belum ada artikel yang cocok.
              </p>
              <p className="mt-1 text-sm text-slate-500 dark:text-white/60">
                Coba kata kunci lain atau kembali ke semua kanal berita.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 inline-flex items-center gap-2 rounded-sm bg-[#19113B] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#5338F5] dark:bg-[#F7C325] dark:text-[#19113B]"
              >
                Tampilkan Semua Berita
              </button>
            </div>
          ) : (
            filtered.map((article) => {
              const cat = getCategoryMeta(article.category);
              return (
                <article key={article.slug} className="group py-5 first:pt-4">
                  <Link
                    href={`/berita/${article.slug}`}
                    className="flex flex-col gap-4 sm:flex-row sm:items-start"
                  >
                    {/* Sharp Thumbnail */}
                    <div className="relative h-48 w-full shrink-0 overflow-hidden rounded-sm bg-slate-100 dark:bg-[#19113B] sm:h-40 sm:w-60">
                      <img
                        src={article.imageUrl}
                        alt={article.imageAlt}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      {article.youtubeUrl && (
                        <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-sm bg-[#E53E3E] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                          <Play className="h-2.5 w-2.5 fill-white" />
                          Video
                        </span>
                      )}
                    </div>

                    {/* Text Content */}
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            className={`inline-block rounded-sm px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${cat.badgeClass}`}
                          >
                            {cat.name}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-white/55">
                            <Clock className="h-3 w-3" />
                            {article.readTime}
                          </span>
                        </div>

                        <h3 className="mt-2 text-lg font-extrabold leading-snug tracking-tight text-[#19113B] transition group-hover:text-[#5338F5] dark:text-white dark:group-hover:text-[#F7C325] sm:text-[19px]">
                          {article.title}
                        </h3>

                        <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-slate-600 dark:text-white/70">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-white/55">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className="inline-flex items-center gap-1.5 font-bold text-[#19113B] dark:text-white/85">
                            <User className="h-3.5 w-3.5 text-[#5338F5] dark:text-[#F7C325]" />
                            {article.credits.reporter}
                          </span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {article.date}
                          </span>
                        </div>

                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#19113B] transition group-hover:translate-x-1 group-hover:text-[#5338F5] dark:text-[#F7C325]">
                          Selengkapnya
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              );
            })
          )}
        </div>

        {/* Sharp Editorial Sidebar (4 cols) */}
        <aside className="space-y-8 pt-4 lg:col-span-4">
          {/* Ruang Tafsir Highlight Box */}
          <div className="rounded-sm border-t-4 border-[#F7C325] bg-[#19113B] p-5 text-white">
            <div className="flex items-center gap-2.5 border-b border-white/15 pb-3">
              <MessageSquareText className="h-4 w-4 text-[#F7C325]" />
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#F7C325]">
                  Rubrik Interaktif
                </p>
                <h3 className="text-sm font-extrabold uppercase tracking-wide">
                  Ruang Tafsir
                </h3>
              </div>
            </div>

            <div className="mt-3 divide-y divide-white/10">
              {ruangTafsirPicks.map((item) => (
                <Link
                  key={item.slug}
                  href={`/berita/${item.slug}#ruang-tafsir`}
                  className="group block py-3 first:pt-1 last:pb-0"
                >
                  <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-white/95 transition group-hover:text-[#F7C325]">
                    &ldquo;{item.ruangTafsir.question}&rdquo;
                  </p>
                  <span className="mt-1 inline-block text-[11px] font-bold text-[#F7C325]">
                    Ikut berdiskusi →
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Kanal Berita Index */}
          <div className="border-t-2 border-[#19113B] pt-3 dark:border-[#0D9488]">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#19113B] dark:text-white">
              Empat Rubrik
            </h3>
            <div className="mt-3 divide-y divide-slate-200 dark:divide-white/10">
              {CATEGORIES.map((cat) => {
                const count = articles.filter(
                  (a) => a.category === cat.slug
                ).length;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => setCategoryFilter(cat.slug)}
                    className="group flex w-full items-center justify-between py-2.5 text-left transition"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-3 w-1"
                        style={{ backgroundColor: cat.hex }}
                      />
                      <span className="text-[13px] font-bold text-[#19113B] transition group-hover:text-[#5338F5] dark:text-white/90 dark:group-hover:text-[#F7C325]">
                        {cat.name}
                      </span>
                    </div>
                    <span className="text-xs font-extrabold tabular-nums text-slate-400 dark:text-white/50">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sajian Video YouTube */}
          {videoArticles.length > 0 && (
            <div className="border-t-2 border-[#E53E3E] pt-3">
              <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#19113B] dark:text-white">
                <Play className="h-3.5 w-3.5 fill-[#E53E3E] text-[#E53E3E]" />
                Sajian Video
              </h3>
              <div className="mt-3 divide-y divide-slate-200 dark:divide-white/10">
                {videoArticles.map((v) => (
                  <Link
                    key={v.slug}
                    href={`/berita/${v.slug}`}
                    className="group flex items-start gap-3 py-3 first:pt-1"
                  >
                    <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-sm bg-black">
                      <img
                        src={v.imageUrl}
                        alt={v.imageAlt}
                        className="h-full w-full object-cover opacity-90 transition group-hover:opacity-100"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-sm bg-[#E53E3E] text-white">
                          <Play className="h-3 w-3 fill-white ml-0.5" />
                        </span>
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="line-clamp-2 text-xs font-bold leading-snug text-[#19113B] group-hover:text-[#E53E3E] dark:text-white dark:group-hover:text-[#F7C325]">
                        {v.youtubeTitle ?? v.title}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-500 dark:text-white/55">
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
