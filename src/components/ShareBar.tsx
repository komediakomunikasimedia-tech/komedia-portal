"use client";

import React, { useState } from "react";
import { Check, Link2, MessageCircle, Share2 } from "lucide-react";

export function ShareBar({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const [copyTapKey, setCopyTapKey] = useState(0);
  const [waTapKey, setWaTapKey] = useState(0);

  const handleCopy = async () => {
    setCopyTapKey((k) => k + 1);
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback ignored
    }
  };

  const handleShareWA = () => {
    setWaTapKey((k) => k + 1);
    const text = `${title} — ${window.location.href}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 inline-flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#1C193F]/55 dark:text-white/55">
        <Share2 className="h-3.5 w-3.5" />
        Bagikan:
      </span>

      <button
        type="button"
        onClick={handleCopy}
        className={`tactile-btn group inline-flex items-center gap-1.5 rounded-[2px] border px-3 py-1.5 text-xs font-bold ${
          copied
            ? "border-[#0F766E] bg-[#0F766E] text-white"
            : "border-[#1C193F]/25 bg-white text-[#1C193F] hover:border-[#1C193F] hover:bg-[#1C193F] hover:text-[#F9B825] dark:border-white/25 dark:bg-transparent dark:text-white dark:hover:border-[#F9B825] dark:hover:bg-[#F9B825] dark:hover:text-[#1C193F]"
        }`}
      >
        <span key={`${copied}-${copyTapKey}`} className="inline-flex animate-pop-in">
          {copied ? (
            <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
          ) : (
            <Link2 className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-rotate-12" />
          )}
        </span>
        <span>{copied ? "Tautan Disalin" : "Salin Tautan"}</span>
      </button>

      <button
        type="button"
        onClick={handleShareWA}
        className="tactile-btn group inline-flex items-center gap-1.5 rounded-[2px] border border-[#0F766E] bg-[#0F766E] px-3 py-1.5 text-xs font-bold text-white hover:border-[#0d625b] hover:bg-[#0d625b]"
      >
        <span key={waTapKey} className="inline-flex animate-pop-in">
          <MessageCircle className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110" />
        </span>
        <span>WhatsApp</span>
      </button>
    </div>
  );
}
