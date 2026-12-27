"use client";

import React, { useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";

export function ShareBar({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  const handleShareWA = () => {
    const text = `${title} — ${window.location.href}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-white/60">
        <Share2 className="h-3.5 w-3.5" />
        Bagikan:
      </span>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-sm border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-[#19113B] transition hover:border-[#19113B] hover:bg-[#19113B] hover:text-white dark:border-white/20 dark:bg-transparent dark:text-white dark:hover:border-[#F7C325] dark:hover:text-[#F7C325]"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#0D9488]" />
            Tautan Disalin
          </>
        ) : (
          <>
            <Link2 className="h-3.5 w-3.5" />
            Salin Tautan
          </>
        )}
      </button>
      <button
        type="button"
        onClick={handleShareWA}
        className="inline-flex items-center gap-1.5 rounded-sm border border-[#0D9488] bg-[#0D9488] px-3 py-1.5 text-xs font-bold text-white transition hover:opacity-90"
      >
        WhatsApp
      </button>
    </div>
  );
}
