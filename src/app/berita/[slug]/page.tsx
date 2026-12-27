import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  Calendar,
  Camera,
  Clock,
  MessageSquareText,
  PenTool,
  Play,
  UserCheck,
} from "lucide-react";
import { ARTICLES } from "@/data/articles";
import {
  fetchArticleBySlug,
  fetchPublishedArticles,
} from "@/lib/articles-service";
import { getCategoryMeta } from "@/lib/categories";
import { RuangTafsir } from "@/components/RuangTafsir";
import { ShareBar } from "@/components/ShareBar";

export const dynamic = "force-dynamic";
export const dynamicParams = true;

export async function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await fetchArticleBySlug(slug);
  if (!article) return { title: "Artikel Tidak Ditemukan" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, allArticles] = await Promise.all([
    fetchArticleBySlug(slug),
    fetchPublishedArticles(),
  ]);

  if (!article) {
    notFound();
  }

  const cat = getCategoryMeta(article.category);
  const related = allArticles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Breadcrumb */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3 dark:border-white/10">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#19113B] transition hover:text-[#5338F5] dark:text-white dark:hover:text-[#F7C325]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Beranda
        </Link>

        <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-white/60">
          <Link href="/" className="hover:underline">
            Beranda
          </Link>
          <span>/</span>
          <Link
            href={`/?kategori=${cat.slug}#berita-terbaru`}
            className="font-bold hover:underline"
            style={{ color: cat.hex }}
          >
            {cat.name}
          </Link>
        </div>
      </div>

      {/* Article Container */}
      <article className="bg-white dark:bg-[#110B2B]">
        <div className="pb-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href={`/?kategori=${cat.slug}#berita-terbaru`}
              className={`inline-block rounded-sm px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-widest transition hover:opacity-90 ${cat.badgeClass}`}
            >
              {cat.name}
            </Link>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-white/60">
              <Calendar className="h-3.5 w-3.5" />
              {article.date}
            </span>
            <span className="text-slate-300 dark:text-white/25">·</span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-white/60">
              <Clock className="h-3.5 w-3.5" />
              {article.readTime}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-extrabold leading-[1.18] tracking-tight text-[#19113B] dark:text-white sm:text-4xl lg:text-[42px]">
            {article.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-white/75 sm:text-lg">
            {article.excerpt}
          </p>

          {/* Complete Editorial Credits Strip */}
          <div className="mt-6 grid gap-4 border-y border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-[#150E32] sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#E53E3E]/12 text-[#E53E3E]">
                <PenTool className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-white/55">
                  Reporter
                </p>
                <p className="text-sm font-extrabold text-[#19113B] dark:text-white">
                  {article.credits.reporter}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:border-l sm:border-slate-200 sm:pl-4 dark:sm:border-white/10">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#5338F5]/12 text-[#5338F5] dark:text-[#9c8cff]">
                <UserCheck className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-white/55">
                  Editor
                </p>
                <p className="text-sm font-extrabold text-[#19113B] dark:text-white">
                  {article.credits.editor}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:border-l sm:border-slate-200 sm:pl-4 dark:sm:border-white/10">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#0D9488]/12 text-[#0D9488] dark:text-[#3ee0d0]">
                <Camera className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-white/55">
                  Fotografer / Videografer
                </p>
                <p className="text-sm font-extrabold text-[#19113B] dark:text-white">
                  {article.credits.visual}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <ShareBar title={article.title} />
            <a
              href="#ruang-tafsir"
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#19113B] bg-[#19113B] px-3.5 py-1.5 text-xs font-bold text-[#F7C325] transition hover:bg-[#5338F5] hover:border-[#5338F5] hover:text-white"
            >
              <MessageSquareText className="h-3.5 w-3.5" />
              Langsung ke Ruang Tafsir
            </a>
          </div>
        </div>

        {/* Sharp Hero Photo */}
        <figure>
          <div className="overflow-hidden rounded-sm bg-slate-100 dark:bg-[#19113B]">
            <img
              src={article.imageUrl}
              alt={article.imageAlt}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
          <figcaption className="mt-2.5 border-b border-slate-200 pb-3 text-xs leading-relaxed text-slate-500 dark:border-white/10 dark:text-white/60">
            {article.imageCaption} — Visual:{" "}
            <strong className="text-slate-700 dark:text-white/85">
              {article.credits.visual} / KOMEDIA
            </strong>
          </figcaption>
        </figure>

        {/* Article Body */}
        <div className="py-8">
          <div className="article-prose mx-auto max-w-3xl text-slate-800 dark:text-white/85">
            {article.blocks.map((block, index) => {
              if (block.type === "paragraph") {
                return <p key={index}>{block.content}</p>;
              }
              if (block.type === "heading") {
                return (
                  <h2
                    key={index}
                    className="text-[#19113B] dark:text-[#F7C325]"
                  >
                    {block.content}
                  </h2>
                );
              }
              if (block.type === "quote") {
                return (
                  <blockquote
                    key={index}
                    className="!rounded-none bg-slate-50 text-[#19113B] dark:bg-white/5 dark:text-white"
                  >
                    <p className="!mb-1.5">&ldquo;{block.content}&rdquo;</p>
                    {block.attribution && (
                      <footer className="text-xs font-bold not-italic text-[#5338F5] dark:text-[#F7C325]">
                        — {block.attribution}
                      </footer>
                    )}
                  </blockquote>
                );
              }
              if (block.type === "list" && block.items) {
                return (
                  <ul key={index}>
                    {block.items.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                );
              }
              if (block.type === "takeaway") {
                return (
                  <div
                    key={index}
                    className="my-8 border-l-4 border-[#F7C325] bg-[#F7C325]/12 p-5 dark:bg-[#F7C325]/10"
                  >
                    <p className="!mb-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#8a6700] dark:text-[#F7C325]">
                      Intisari Redaksi
                    </p>
                    <p className="!mb-0 text-sm font-semibold leading-relaxed text-[#19113B] dark:text-white">
                      {block.content}
                    </p>
                  </div>
                );
              }
              return null;
            })}

            {/* Optional YouTube Embed */}
            {article.youtubeUrl && (
              <div className="my-9 border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-[#150E32]">
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm bg-[#E53E3E] text-white">
                    <Play className="h-3.5 w-3.5 fill-white ml-0.5" />
                  </span>
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#E53E3E]">
                      Liputan Video YouTube
                    </p>
                    <p className="text-sm font-bold text-[#19113B] dark:text-white">
                      {article.youtubeTitle ?? "Tonton Video Terkait"}
                    </p>
                  </div>
                </div>
                <div className="aspect-video w-full overflow-hidden rounded-sm bg-black">
                  <iframe
                    src={article.youtubeUrl}
                    title={article.youtubeTitle ?? article.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            {/* Tags */}
            <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-5 dark:border-white/10">
              <span className="mr-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-white/55">
                Topik:
              </span>
              {article.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/?q=${encodeURIComponent(tag)}#berita-terbaru`}
                  className="rounded-sm border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:border-[#19113B] hover:bg-[#19113B] hover:text-white dark:border-white/15 dark:bg-white/5 dark:text-white/80 dark:hover:border-[#F7C325] dark:hover:text-[#F7C325]"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* Fitur Khas: Ruang Tafsir */}
      <RuangTafsir
        articleId={article.id}
        slug={article.slug}
        question={article.ruangTafsir.question}
        context={article.ruangTafsir.context}
        starterComments={article.ruangTafsir.starterComments}
      />

      {/* Related Articles */}
      <section className="mt-14">
        <div className="mb-5 flex items-center justify-between border-b-2 border-[#19113B] pb-2 dark:border-[#F7C325]">
          <h2 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#19113B] dark:text-white">
            <span className="h-3.5 w-1 bg-[#0D9488]" />
            Baca Juga
          </h2>
          <Link
            href="/#berita-terbaru"
            className="text-xs font-bold text-[#5338F5] hover:underline dark:text-[#F7C325]"
          >
            Semua Berita →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {related.map((item) => {
            const relCat = getCategoryMeta(item.category);
            return (
              <Link
                key={item.slug}
                href={`/berita/${item.slug}`}
                className="group flex flex-col border-b border-slate-200 pb-4 transition dark:border-white/10"
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-sm bg-slate-100 dark:bg-[#19113B]">
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3">
                  <span
                    className="text-[10px] font-extrabold uppercase tracking-wider"
                    style={{ color: relCat.hex }}
                  >
                    {relCat.name}
                  </span>
                  <h3 className="mt-1 line-clamp-2 text-[15px] font-extrabold leading-snug text-[#19113B] group-hover:text-[#5338F5] dark:text-white dark:group-hover:text-[#F7C325]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[11px] font-medium text-slate-500 dark:text-white/55">
                    {item.date} · {item.credits.reporter}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
