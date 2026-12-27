import React from "react";
import Link from "next/link";
import type { Article } from "@/data/articles";
import { getCategoryMeta } from "@/lib/categories";

export function BreakingTicker({ articles }: { articles: Article[] }) {
  // Duplicate array for seamless infinite horizontal scroll
  const trackItems = [...articles, ...articles];

  return (
    <div
      className="ticker-container border-y border-slate-200 bg-[#F1F5F9] text-[#19113B] dark:border-white/10 dark:bg-[#150E32] dark:text-white"
      role="region"
      aria-label="Berita Terkini"
    >
      <div className="mx-auto flex max-w-7xl items-center">
        {/* Elegant CNN Indonesia-style TERKINI Label with Live Pulse Dot */}
        <div className="relative z-10 flex shrink-0 items-center gap-2 border-r border-slate-300 bg-[#F1F5F9] px-4 py-2 dark:border-white/15 dark:bg-[#150E32] sm:px-6 lg:pl-8">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E53E3E] opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#E53E3E]" />
          </span>
          <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#E53E3E] sm:text-xs">
            Sorotan
          </span>
        </div>

        {/* Scrolling Headlines */}
        <div className="relative flex-1 overflow-hidden py-2">
          <div className="ticker-track items-center gap-7 pl-5">
            {trackItems.map((article, idx) => {
              const cat = getCategoryMeta(article.category);
              return (
                <Link
                  key={`${article.slug}-${idx}`}
                  href={`/berita/${article.slug}`}
                  className="group flex shrink-0 items-center gap-2 text-[13px] font-medium text-slate-800 transition hover:text-[#19113B] dark:text-white/85 dark:hover:text-[#F7C325]"
                >
                  <span
                    className="text-[10px] font-extrabold uppercase tracking-wider"
                    style={{ color: cat.hex }}
                  >
                    {cat.shortName}
                  </span>
                  <span className="whitespace-nowrap font-semibold group-hover:underline underline-offset-4">
                    {article.title}
                  </span>
                  <span
                    className="ml-5 h-3 w-px bg-slate-300 dark:bg-white/20"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
