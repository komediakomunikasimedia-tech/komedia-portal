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
  Quote,
  UserCheck,
} from "lucide-react";
import { ARTICLES } from "@/data/articles";
import {
  fetchArticleBySlug,
  fetchPublishedArticles,
} from "@/lib/articles-service";
import { SITE_TAGLINES, getCategoryMeta } from "@/lib/categories";
import { RuangTafsir } from "@/components/RuangTafsir";
import { ShareBar } from "@/components/ShareBar";
import { ReadingProgress } from "@/components/ReadingProgress";
import {
  AnimatedWords,
  QuoteReveal,
  RevealOnScroll,
} from "@/components/MotionPrimitives";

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

  const firstParagraphIndex = article.blocks.findIndex(
    (b) => b.type === "paragraph"
  );

  return (
    <div className="bg-[#FFFDF5] transition-colors dark:bg-[#0E0C22]">
      <ReadingProgress />

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Top Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#1C193F]/10 pb-3 dark:border-white/10">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#1C193F] transition hover:text-[#B45309] dark:text-white dark:hover:text-[#F9B825]"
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
              className={`font-bold hover:underline ${cat.textClass}`}
            >
              {cat.name}
            </Link>
          </div>
        </div>

        {/* Long-form Feature Article */}
        <article>
          {/* Centered Feature Header */}
          <header className="mx-auto max-w-3xl text-center">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <Link
                href={`/?kategori=${cat.slug}#berita-terbaru`}
                className={`inline-block rounded-sm px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] transition hover:opacity-90 ${cat.badgeClass}`}
              >
                {cat.name}
              </Link>
              <span className="text-slate-300 dark:text-white/25">&middot;</span>
              <span className="font-serif text-xs italic text-slate-600 dark:text-white/65">
                {SITE_TAGLINES.primary}
              </span>
            </div>

            <h1 className="mt-5 font-serif text-3xl font-bold leading-[1.16] tracking-[-0.02em] text-[#1C193F] dark:text-white sm:text-4xl lg:text-[46px]">
              <AnimatedWords text={article.title} baseDelay={60} step={26} />
            </h1>

            <p className="mx-auto mt-5 max-w-2xl font-serif text-lg italic leading-relaxed text-slate-600 dark:text-white/75 sm:text-xl">
              {article.excerpt}
            </p>

            {/* Date & Read Time Meta */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-semibold text-slate-500 dark:text-white/60">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#1C193F] dark:text-[#F9B825]" />
                {article.date}
              </span>
              <span className="text-slate-300 dark:text-white/25">|</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#F9B825]" />
                {article.readTime}
              </span>
            </div>
          </header>

          {/* Credits Strip */}
          <div className="mx-auto mt-8 max-w-3xl">
            <div className="grid gap-4 rounded-sm border border-[#1C193F]/10 bg-white/90 p-4 shadow-xs dark:border-white/10 dark:bg-[#161333] sm:grid-cols-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#1C193F]/10 text-[#1C193F] dark:bg-[#F9B825]/15 dark:text-[#F9B825]">
                  <PenTool className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-white/55">
                    Penulis / Reporter
                  </p>
                  <p className="text-[13px] font-extrabold leading-snug text-[#1C193F] dark:text-white">
                    {article.credits.reporter}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:border-l sm:border-[#1C193F]/10 sm:pl-4 dark:sm:border-white/10">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#F9B825]/25 text-[#1C193F] dark:bg-[#F9B825]/20 dark:text-[#F9B825]">
                  <UserCheck className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-white/55">
                    Penyunting / Editor
                  </p>
                  <p className="text-[13px] font-extrabold leading-snug text-[#1C193F] dark:text-white">
                    {article.credits.editor}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:border-l sm:border-[#1C193F]/10 sm:pl-4 dark:sm:border-white/10">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#0F766E]/12 text-[#0F766E] dark:text-[#5EEAD4]">
                  <Camera className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-white/55">
                    Foto / Visual
                  </p>
                  <p className="text-[13px] font-extrabold leading-snug text-[#1C193F] dark:text-white">
                    {article.credits.visual}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <ShareBar title={article.title} />
              <a
                href="#ruang-tafsir"
                className="tactile-btn inline-flex items-center gap-1.5 rounded-[2px] border border-[#1C193F] bg-[#1C193F] px-3.5 py-1.5 text-xs font-bold text-[#F9B825] hover:border-[#F9B825] hover:bg-[#F9B825] hover:text-[#1C193F]"
              >
                <MessageSquareText className="h-3.5 w-3.5" />
                Ke Ruang Tafsir
              </a>
            </div>
          </div>

          {/* Wide Editorial Hero Image */}
          <figure className="mx-auto mt-8 max-w-4xl">
            <div className="editorial-photo-frame">
              <img
                src={article.imageUrl}
                alt={article.imageAlt}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 border-b border-[#1C193F]/10 pb-3 text-center font-serif text-[13px] italic leading-relaxed text-slate-600 dark:border-white/10 dark:text-white/60">
              {article.imageCaption}{" "}
              <span className="font-sans text-[11px] font-bold not-italic text-slate-500 dark:text-white/50">
                — Visual: {article.credits.visual} / KOMEDIA
              </span>
            </figcaption>
          </figure>

          {/* Comfortable Long-Form Reading Column */}
          <div className="py-10 sm:py-12">
            <div className="article-prose mx-auto max-w-[680px] text-[#221A3A] dark:text-[#ECE9F6]">
              {article.blocks.map((block, index) => {
                if (block.type === "paragraph") {
                  return (
                    <p
                      key={index}
                      className={
                        index === firstParagraphIndex
                          ? "article-dropcap"
                          : undefined
                      }
                    >
                      {block.content}
                    </p>
                  );
                }

                if (block.type === "heading") {
                  return (
                    <h2
                      key={index}
                      className="text-[#1C193F] dark:text-[#F9B825]"
                    >
                      {block.content}
                    </h2>
                  );
                }

                if (block.type === "quote") {
                  return (
                    <QuoteReveal
                      key={index}
                      ariaLabel="Kutipan Sorotan"
                      className="article-pullquote"
                    >
                      <span
                        className="quote-mark-badge mx-auto mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#1C193F] bg-[#FFFDF5] text-[#1C193F] dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F]"
                        aria-hidden="true"
                      >
                        <Quote className="h-5 w-5 fill-current" />
                      </span>
                      <p className="text-[#1C193F] dark:text-white">
                        &ldquo;{block.content}&rdquo;
                      </p>
                      {block.attribution && (
                        <footer className="font-sans text-[11px] font-extrabold uppercase not-italic tracking-[0.12em] text-[#1C193F]/80 dark:text-[#F9B825]">
                          — {block.attribution}
                        </footer>
                      )}
                    </QuoteReveal>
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
                    <RevealOnScroll key={index}>
                      <div className="my-10 rounded-sm border-2 border-[#1C193F] border-l-[6px] border-l-[#F9B825] bg-[#FAFAFA] p-6 shadow-[4px_4px_0px_#1C193F] dark:border-[#F9B825]/60 dark:border-l-[#F9B825] dark:bg-[#161333] dark:shadow-none">
                        <p className="!mb-1.5 font-sans text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#9A6B00] dark:text-[#F9B825]">
                          Catatan Penutup Redaksi
                        </p>
                        <p className="!mb-0 font-serif text-[16px] font-medium italic leading-relaxed text-[#1C193F] dark:text-white">
                          {block.content}
                        </p>
                      </div>
                    </RevealOnScroll>
                  );
                }

                return null;
              })}

              {/* End-of-Story Flourish */}
              <div
                className="my-10 flex items-center justify-center gap-3 text-[#1C193F]/40 dark:text-[#F9B825]/50"
                aria-hidden="true"
              >
                <span className="h-px w-12 bg-current" />
                <span className="font-sans text-[11px] font-extrabold uppercase tracking-[0.2em]">
                  KOMEDIA
                </span>
                <span className="h-px w-12 bg-current" />
              </div>

              {/* Optional YouTube Embed */}
              {article.youtubeUrl && (
                <div className="my-10 rounded-sm border border-[#1C193F]/10 bg-white p-4 font-sans dark:border-white/10 dark:bg-[#161333]">
                  <div className="mb-3 flex items-center gap-2.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm bg-[#F9B825] text-[#1C193F]">
                      <Play className="ml-0.5 h-3.5 w-3.5 fill-[#1C193F]" />
                    </span>
                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#9A6B00] dark:text-[#F9B825]">
                        Liputan Video Pendukung
                      </p>
                      <p className="text-sm font-bold text-[#1C193F] dark:text-white">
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
              <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-[#1C193F]/10 pt-5 font-sans dark:border-white/10">
                <span className="mr-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-white/55">
                  Topik:
                </span>
                {article.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/?q=${encodeURIComponent(tag)}#berita-terbaru`}
                    className="rounded-sm border border-[#1C193F]/15 bg-white px-2.5 py-1 text-xs font-semibold text-[#1C193F] transition hover:border-[#F9B825] hover:bg-[#1C193F] hover:text-[#F9B825] dark:border-white/15 dark:bg-white/5 dark:text-white/80 dark:hover:border-[#F9B825] dark:hover:text-[#F9B825]"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </article>

        {/* Fitur Khas: Ruang Tafsir (Pertahankan di bagian bawah artikel) */}
        <div className="mx-auto max-w-3xl">
          <RuangTafsir
            articleId={article.id}
            slug={article.slug}
            question={article.ruangTafsir.question}
            context={article.ruangTafsir.context}
            starterComments={article.ruangTafsir.starterComments}
          />
        </div>

        {/* Related Articles */}
        <section className="mt-16">
          <RevealOnScroll className="editorial-double-rule mb-6 flex items-center justify-between py-2.5">
            <h2 className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#1C193F] dark:text-[#F9B825]">
              <span className="h-3 w-[3px] bg-[#F9B825]" />
              Cerita Lainnya
            </h2>
            <Link
              href="/#berita-terbaru"
              className="tactile-btn text-xs font-bold text-[#1C193F] hover:underline dark:text-[#F9B825]"
            >
              Semua Tulisan →
            </Link>
          </RevealOnScroll>

          <div className="grid gap-7 sm:grid-cols-3">
            {related.map((item, idx) => {
              const relCat = getCategoryMeta(item.category);
              return (
                <RevealOnScroll key={item.slug} delay={idx * 70}>
                  <Link
                    href={`/berita/${item.slug}`}
                    className="group flex flex-col border-b-2 border-[#1C193F]/15 pb-4 transition dark:border-white/10"
                  >
                    <div className="editorial-photo-frame aspect-[16/10] w-full">
                      <img
                        src={item.imageUrl}
                        alt={item.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="mt-3.5">
                      <span
                        className={`text-[10px] font-extrabold uppercase tracking-[0.12em] ${relCat.textClass}`}
                      >
                        {relCat.name}
                      </span>
                      <h3 className="mt-1.5 line-clamp-2 font-serif text-[16.5px] font-bold leading-snug text-[#1C193F] transition-colors group-hover:text-[#B45309] dark:text-white dark:group-hover:text-[#F9B825]">
                        <span className="editorial-headline-link editorial-headline-link-sm">
                          {item.title}
                        </span>
                      </h3>
                      <p className="mt-2 text-[11px] font-medium text-[#1C193F]/55 dark:text-white/55">
                        {item.date} &middot; {item.credits.reporter}
                      </p>
                    </div>
                  </Link>
                </RevealOnScroll>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
