"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { BookOpen, Clock, Moon, Sun, ArrowRight } from "lucide-react";
import type { Article } from "@/data/articles";
import { PullQuoteCard } from "./PullQuoteCard";
import { RevealOnScroll } from "./MotionPrimitives";

interface SummaryPoint {
  label: string;
  text: string;
}

function cleanText(raw: string): string {
  return raw
    .replace(/\s+[—–-]\s*Visual:.*$/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

function splitSentences(text: string): string[] {
  const cleaned = cleanText(text);
  if (!cleaned) return [];
  const matches = cleaned.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g);
  if (!matches) return [cleaned];
  return matches.map((s) => s.trim()).filter((s) => s.length >= 28);
}

function normalizeForDedup(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 72);
}

function buildIntisariPoints(article: Article): SummaryPoint[] {
  const points: SummaryPoint[] = [];
  const seen = new Set<string>();

  const pushUnique = (label: string, raw?: string) => {
    if (!raw) return;
    const text = cleanText(raw);
    if (text.length < 24) return;
    const key = normalizeForDedup(text);
    if (seen.has(key)) return;
    // Avoid near-duplicate containment
    for (const prev of seen) {
      if (prev.length > 25 && (key.includes(prev) || prev.includes(key))) {
        return;
      }
    }
    seen.add(key);
    points.push({ label, text });
  };

  // 1. Inti Lead / Ringkasan
  const cleanExcerpt = cleanText(article.excerpt);
  if (cleanExcerpt) {
    pushUnique("Inti Cerita", cleanExcerpt);
  }

  const paragraphs = article.blocks
    .filter((b) => b.type === "paragraph" && b.content)
    .map((b) => b.content!.trim());

  // 2. Fakta / Konteks Pembuka
  if (paragraphs.length > 0) {
    const firstSentences = splitSentences(paragraphs[0]);
    const picked =
      firstSentences.find(
        (s) => s.length >= 50 && normalizeForDedup(s) !== normalizeForDedup(cleanExcerpt)
      ) ??
      firstSentences[0] ??
      paragraphs[0];
    pushUnique("Konteks Lapangan", picked);
  }

  // 3. Sudut Pandang Tengah (kutipan menonjol atau paragraf inti)
  const quoteBlock = article.blocks.find((b) => b.type === "quote" && b.content);
  if (quoteBlock?.content) {
    pushUnique(
      "Sorotan Utama",
      quoteBlock.attribution
        ? `“${quoteBlock.content.trim()}” — ${quoteBlock.attribution}`
        : `“${quoteBlock.content.trim()}”`
    );
  } else if (paragraphs.length >= 2) {
    const midIdx = Math.min(Math.floor(paragraphs.length / 2), paragraphs.length - 1);
    const midSentences = splitSentences(paragraphs[midIdx]);
    pushUnique("Dinamika Penting", midSentences[0] ?? paragraphs[midIdx]);
  }

  // 4. Tafsir / Kesimpulan Redaksi
  const takeawayBlock = article.blocks.find(
    (b) => b.type === "takeaway" && b.content
  );
  if (article.editorialQuote?.trim()) {
    pushUnique("Tafsir Redaksi", article.editorialQuote.trim());
  } else if (takeawayBlock?.content) {
    pushUnique("Catatan Penutup", takeawayBlock.content.trim());
  } else if (paragraphs.length >= 3) {
    const lastSentences = splitSentences(paragraphs[paragraphs.length - 1]);
    pushUnique(
      "Penutup",
      lastSentences[lastSentences.length - 1] ?? paragraphs[paragraphs.length - 1]
    );
  }

  // Guarantee 3-4 concise points when article has extra paragraphs
  if (points.length < 3 && paragraphs.length > 1) {
    for (const p of paragraphs) {
      if (points.length >= 4) break;
      const sents = splitSentences(p);
      for (const s of sents) {
        if (points.length >= 4) break;
        pushUnique("Poin Tambahan", s);
      }
    }
  }

  return points.slice(0, 4);
}

type ReadingMode = "full" | "summary";
type ReadingTheme = "editorial-dark" | "magazine-paper";

export function ArticleReader({
  article,
  firstParagraphIndex,
}: {
  article: Article;
  firstParagraphIndex: number;
}) {
  const [readingMode, setReadingMode] = useState<ReadingMode>("full");
  const [readingTheme, setReadingTheme] =
    useState<ReadingTheme>("editorial-dark");

  const summaryPoints = useMemo(() => buildIntisariPoints(article), [article]);
  const isPaper = readingTheme === "magazine-paper";

  return (
    <div className="mx-auto mt-8 max-w-4xl sm:mt-10">
      {/* Interactive Editorial Control Bar */}
      <div
        className="flex flex-col gap-3 rounded-[2px] border-2 border-[#1C193F] bg-[#FFFDF5] p-3.5 shadow-[4px_4px_0px_#1C193F] dark:border-[#F9B825]/60 dark:bg-[#161333] dark:shadow-[4px_4px_0px_rgba(249,184,37,0.25)] sm:flex-row sm:items-center sm:justify-between sm:px-4"
        role="region"
        aria-label="Pengaturan Mode Baca Artikel"
      >
        {/* Toggle 1: Intisari 60 Detik vs Cerita Utuh */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#1C193F]/65 dark:text-[#F9B825]/80">
            Format:
          </span>
          <div
            className="inline-flex rounded-[2px] border-2 border-[#1C193F] bg-white p-0.5 dark:border-[#F9B825]/50 dark:bg-[#0E0C22]"
            role="group"
            aria-label="Pilih mode panjang bacaan"
          >
            <button
              type="button"
              onClick={() => setReadingMode("full")}
              aria-pressed={readingMode === "full"}
              className={`tactile-btn inline-flex items-center gap-1.5 rounded-[1px] px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.06em] whitespace-nowrap ${
                readingMode === "full"
                  ? "bg-[#1C193F] text-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F]"
                  : "text-[#1C193F]/75 hover:text-[#1C193F] dark:text-white/70 dark:hover:text-[#F9B825]"
              }`}
            >
              <BookOpen className="h-3.5 w-3.5 shrink-0" strokeWidth={2.4} />
              Cerita Utuh
            </button>
            <button
              type="button"
              onClick={() => setReadingMode("summary")}
              aria-pressed={readingMode === "summary"}
              className={`tactile-btn inline-flex items-center gap-1.5 rounded-[1px] px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.06em] whitespace-nowrap ${
                readingMode === "summary"
                  ? "bg-[#F9B825] text-[#1C193F]"
                  : "text-[#1C193F]/75 hover:text-[#1C193F] dark:text-white/70 dark:hover:text-[#F9B825]"
              }`}
            >
              <Clock className="h-3.5 w-3.5 shrink-0" strokeWidth={2.4} />
              Intisari 60 Detik
            </button>
          </div>
        </div>

        {/* Toggle 2: Tema Editorial Gelap vs Mode Kertas Majalah Hangat */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#1C193F]/65 dark:text-[#F9B825]/80">
            Kertas:
          </span>
          <div
            className="inline-flex rounded-[2px] border-2 border-[#1C193F] bg-white p-0.5 dark:border-[#F9B825]/50 dark:bg-[#0E0C22]"
            role="group"
            aria-label="Pilih tema kotak bacaan artikel"
          >
            <button
              type="button"
              onClick={() => setReadingTheme("editorial-dark")}
              aria-pressed={readingTheme === "editorial-dark"}
              className={`tactile-btn inline-flex items-center gap-1.5 rounded-[1px] px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.06em] whitespace-nowrap ${
                readingTheme === "editorial-dark"
                  ? "bg-[#1C193F] text-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F]"
                  : "text-[#1C193F]/75 hover:text-[#1C193F] dark:text-white/70 dark:hover:text-[#F9B825]"
              }`}
            >
              <Moon className="h-3.5 w-3.5 shrink-0" strokeWidth={2.4} />
              Editorial Gelap
            </button>
            <button
              type="button"
              onClick={() => setReadingTheme("magazine-paper")}
              aria-pressed={readingTheme === "magazine-paper"}
              className={`tactile-btn inline-flex items-center gap-1.5 rounded-[1px] px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.06em] whitespace-nowrap ${
                readingTheme === "magazine-paper"
                  ? "bg-[#FAF8F5] text-[#1C193F] ring-1 ring-inset ring-[#1C193F]/30"
                  : "text-[#1C193F]/75 hover:text-[#1C193F] dark:text-white/70 dark:hover:text-[#F9B825]"
              }`}
            >
              <Sun className="h-3.5 w-3.5 shrink-0" strokeWidth={2.4} />
              Kertas Majalah
            </button>
          </div>
        </div>
      </div>

      {/* Scoped Article Reading Box */}
      <div
        data-reading-theme={readingTheme}
        className={`mt-5 rounded-[2px] border-[3px] px-5 py-8 transition-colors duration-300 sm:px-10 sm:py-12 lg:px-14 ${
          isPaper
            ? "border-[#1C193F] bg-[#FAF8F5] text-[#221C35] shadow-[6px_6px_0px_#1C193F]"
            : "border-[#F9B825] bg-[#1C193F] text-[#F6F3EC] shadow-[6px_6px_0px_rgba(249,184,37,0.45)]"
        }`}
      >
        {/* Subtle top indicator inside reading box */}
        <div
          className={`mx-auto mb-8 flex max-w-[680px] flex-wrap items-center justify-between gap-2 border-b pb-3 text-[11px] font-extrabold uppercase tracking-[0.14em] ${
            isPaper
              ? "border-[#1C193F]/15 text-[#1C193F]/70"
              : "border-[#F9B825]/30 text-[#F9B825]"
          }`}
        >
          <span>
            {readingMode === "summary"
              ? "Intisari 60 Detik · Pembaca Cepat"
              : `Cerita Utuh · ${article.readTime}`}
          </span>
          <span
            className={`font-serif text-[11.5px] font-medium normal-case italic tracking-normal ${
              isPaper ? "text-[#1C193F]/60" : "text-white/70"
            }`}
          >
            {isPaper ? "Mode Kertas Majalah (#FAF8F5)" : "Tema Editorial Gelap"}
          </span>
        </div>

        {/* Mode 1: Intisari 60 Detik */}
        {readingMode === "summary" ? (
          <div className="mx-auto max-w-[680px] animate-stagger-up">
            <div className="mb-6">
              <p
                className={`font-serif text-xl font-bold leading-snug sm:text-2xl ${
                  isPaper ? "text-[#1C193F]" : "text-white"
                }`}
              >
                {summaryPoints.length} Poin Kunci yang Perlu Kamu Tahu
              </p>
              <p
                className={`mt-1.5 text-sm leading-relaxed ${
                  isPaper ? "text-[#221C35]/75" : "text-[#F6F3EC]/75"
                }`}
              >
                Dirangkum otomatis dari paragraf pembuka, sorotan liputan, dan
                tafsir redaksi KOMEDIA agar kamu langsung menangkap benang
                merahnya.
              </p>
            </div>

            <ol className="space-y-4">
              {summaryPoints.map((point, idx) => (
                <li
                  key={`${point.label}-${idx}`}
                  className={`flex items-start gap-4 rounded-[2px] border-2 p-4 sm:p-5 ${
                    isPaper
                      ? "border-[#1C193F]/20 bg-white/90"
                      : "border-[#F9B825]/35 bg-[#14122E]/85"
                  }`}
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border-2 border-[#1C193F] bg-[#F9B825] font-display text-xs font-extrabold tabular-nums text-[#1C193F]">
                    0{idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <span
                      className={`inline-block text-[10px] font-extrabold uppercase tracking-[0.14em] ${
                        isPaper ? "text-[#9A6B00]" : "text-[#F9B825]"
                      }`}
                    >
                      {point.label}
                    </span>
                    <p
                      className={`mt-1.5 font-serif text-[15.5px] leading-[1.7] sm:text-[16.5px] ${
                        isPaper ? "text-[#221C35]" : "text-[#F6F3EC]/95"
                      }`}
                    >
                      {point.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div
              className={`mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-5 ${
                isPaper ? "border-[#1C193F]/15" : "border-white/15"
              }`}
            >
              <p
                className={`text-xs font-medium ${
                  isPaper ? "text-[#221C35]/70" : "text-white/70"
                }`}
              >
                Ingin menyelami detail, narasi lapangan, dan kutipan lengkapnya?
              </p>
              <button
                type="button"
                onClick={() => setReadingMode("full")}
                className="tactile-btn inline-flex items-center gap-2 rounded-[2px] border-2 border-[#1C193F] bg-[#F9B825] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.08em] text-[#1C193F] shadow-[3px_3px_0px_#1C193F] hover:bg-white"
              >
                Baca Cerita Utuh
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ) : (
          /* Mode 2: Cerita Utuh */
          <div
            className={`article-prose mx-auto max-w-[680px] ${
              isPaper
                ? "reader-paper text-[#221C35]"
                : "reader-dark text-[#F6F3EC]"
            }`}
          >
            {article.blocks.map((block, index) => {
              if (block.type === "paragraph") {
                return (
                  <p
                    key={index}
                    className={
                      index === firstParagraphIndex
                        ? isPaper
                          ? "article-dropcap reader-dropcap-paper"
                          : "article-dropcap reader-dropcap-dark"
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
                    className={isPaper ? "text-[#1C193F]" : "text-[#F9B825]"}
                  >
                    {block.content}
                  </h2>
                );
              }

              if (block.type === "quote" && block.content) {
                return (
                  <PullQuoteCard
                    key={index}
                    quote={block.content}
                    attribution={block.attribution}
                    articleTitle={article.title}
                    articleSlug={article.slug}
                  />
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
                    <div
                      className={`my-10 rounded-sm border-2 border-l-[6px] border-l-[#F9B825] p-6 ${
                        isPaper
                          ? "border-[#1C193F] bg-white shadow-[4px_4px_0px_#1C193F]"
                          : "border-[#F9B825]/60 bg-[#14122E] shadow-none"
                      }`}
                    >
                      <p
                        className={`!mb-1.5 font-sans text-[11px] font-extrabold uppercase tracking-[0.14em] ${
                          isPaper ? "text-[#9A6B00]" : "text-[#F9B825]"
                        }`}
                      >
                        Catatan Penutup Redaksi
                      </p>
                      <p
                        className={`!mb-0 font-serif text-[16px] font-medium italic leading-relaxed ${
                          isPaper ? "text-[#1C193F]" : "text-white"
                        }`}
                      >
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
              className={`my-10 flex items-center justify-center gap-3 ${
                isPaper ? "text-[#1C193F]/40" : "text-[#F9B825]/60"
              }`}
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
              <div
                className={`my-10 rounded-sm border p-4 font-sans ${
                  isPaper
                    ? "border-[#1C193F]/15 bg-white"
                    : "border-white/15 bg-[#14122E]"
                }`}
              >
                <div className="mb-3 border-l-[4px] border-[#F9B825] pl-3">
                  <p
                    className={`text-[10px] font-extrabold uppercase tracking-wider ${
                      isPaper ? "text-[#9A6B00]" : "text-[#F9B825]"
                    }`}
                  >
                    Liputan Video Pendukung
                  </p>
                  <p
                    className={`text-sm font-bold ${
                      isPaper ? "text-[#1C193F]" : "text-white"
                    }`}
                  >
                    {article.youtubeTitle ?? "Tonton Video Terkait"}
                  </p>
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
          </div>
        )}

        {/* Tags */}
        <div
          className={`mx-auto mt-8 flex max-w-[680px] flex-wrap items-center gap-2 border-t pt-5 font-sans ${
            isPaper ? "border-[#1C193F]/15" : "border-white/15"
          }`}
        >
          <span
            className={`mr-1 text-[11px] font-extrabold uppercase tracking-wider ${
              isPaper ? "text-[#1C193F]/60" : "text-white/60"
            }`}
          >
            Topik:
          </span>
          {article.tags.map((tag) => (
            <Link
              key={tag}
              href={`/?q=${encodeURIComponent(tag)}#berita-terbaru`}
              className={`rounded-sm border px-2.5 py-1 text-xs font-semibold transition ${
                isPaper
                  ? "border-[#1C193F]/20 bg-white text-[#1C193F] hover:border-[#1C193F] hover:bg-[#1C193F] hover:text-[#F9B825]"
                  : "border-[#F9B825]/35 bg-white/5 text-[#F6F3EC] hover:border-[#F9B825] hover:bg-[#F9B825] hover:text-[#1C193F]"
              }`}
            >
              #{tag}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
