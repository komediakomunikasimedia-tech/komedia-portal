"use client";

import React, { useEffect, useState } from "react";
import { Download, Loader2, Quote, Share2, X } from "lucide-react";
import { QuoteReveal } from "./MotionPrimitives";

interface PullQuoteCardProps {
  quote: string;
  attribution?: string;
  articleTitle: string;
  articleSlug: string;
  badgeLabel?: string;
  variant?: "pullquote" | "editorial";
}

function cleanQuoteText(raw: string): string {
  return raw
    .trim()
    .replace(/^[\s"'“”„«»]+/, "")
    .replace(/[\s"'“”„«»]+$/, "")
    .trim();
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Gagal memuat logo"));
    img.src = src;
  });
}

export function PullQuoteCard({
  quote,
  attribution,
  articleTitle,
  articleSlug,
  badgeLabel,
  variant = "pullquote",
}: PullQuoteCardProps) {
  const [open, setOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState("");

  const isEditorial = variant === "editorial";
  const cleanedQuote = cleanQuoteText(quote);
  const cardBadgeLabel = (
    badgeLabel || (isEditorial ? "TAFSIR REDAKSI KOMEDIA" : "KUTIPAN PILIHAN")
  ).toUpperCase();
  const displayBoxLabel = isEditorial ? "TAFSIR REDAKSI · KOMEDIA" : "";

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleDownloadPng = async () => {
    setDownloading(true);
    setDownloadError("");

    try {
      if (typeof document !== "undefined" && document.fonts?.ready) {
        await document.fonts.ready;
      }

      const size = 1080;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas tidak didukung browser.");

      // Yellow brand background
      ctx.fillStyle = "#F9B825";
      ctx.fillRect(0, 0, size, size);

      // Subtle playful editorial dot matrix
      ctx.fillStyle = "rgba(28, 25, 63, 0.085)";
      for (let gx = 28; gx < size; gx += 38) {
        for (let gy = 28; gy < size; gy += 38) {
          ctx.beginPath();
          ctx.arc(gx, gy, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Offset navy shadow behind card frame
      const cardX = 68;
      const cardY = 68;
      const cardW = size - 136;
      const cardH = size - 136;
      ctx.fillStyle = "#1C193F";
      ctx.fillRect(cardX + 16, cardY + 16, cardW, cardH);

      // Main card surface
      ctx.fillStyle = "#FFFDF5";
      ctx.fillRect(cardX, cardY, cardW, cardH);

      // Yellow inner wash so card keeps bold #F9B825 background
      ctx.fillStyle = "#F9B825";
      ctx.fillRect(cardX + 6, cardY + 6, cardW - 12, cardH - 12);

      // Top heavy navy masthead bar
      ctx.fillStyle = "#1C193F";
      ctx.fillRect(cardX, cardY, cardW, 20);

      // Crisp navy outer border
      ctx.lineWidth = 6;
      ctx.strokeStyle = "#1C193F";
      ctx.strokeRect(cardX, cardY, cardW, cardH);

      // Header pill badge (auto-sized so "TAFSIR REDAKSI KOMEDIA" fits with generous padding)
      ctx.font = '800 18px "Plus Jakarta Sans", Inter, Arial, sans-serif';
      const badgeTextW = ctx.measureText(cardBadgeLabel).width;
      const badgeW = Math.max(280, badgeTextW + 56);
      const badgeH = 44;
      const badgeX = (size - badgeW) / 2;
      const badgeY = cardY + 64;
      ctx.fillStyle = "#1C193F";
      ctx.fillRect(badgeX, badgeY, badgeW, badgeH);
      ctx.fillStyle = "#F9B825";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(cardBadgeLabel, size / 2, badgeY + badgeH / 2 + 1);

      // Signature quote mark square
      const qBoxSize = 86;
      const qBoxX = (size - qBoxSize) / 2;
      const qBoxY = badgeY + 74;
      ctx.fillStyle = "#1C193F";
      drawRoundedRect(ctx, qBoxX + 6, qBoxY + 6, qBoxSize, qBoxSize, 18);
      ctx.fill();
      ctx.fillStyle = "#FFFDF5";
      drawRoundedRect(ctx, qBoxX, qBoxY, qBoxSize, qBoxSize, 18);
      ctx.fill();
      ctx.lineWidth = 4.5;
      ctx.strokeStyle = "#1C193F";
      ctx.stroke();

      ctx.fillStyle = "#1C193F";
      ctx.font = '700 84px Lora, Georgia, serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("“", size / 2, qBoxY + qBoxSize / 2 + 16);

      // Quote body (auto-scale font size cleanly, stripped of duplicate quotes)
      const quoteMaxW = cardW - 144;
      const quotedText = `“${cleanedQuote}”`;
      const contentTop = qBoxY + qBoxSize + 52;
      const footerRuleY = cardY + cardH - 188;
      const maxQuoteHeight = footerRuleY - contentTop - (attribution ? 74 : 26);

      let fontSize = quotedText.length > 180 ? 34 : quotedText.length > 120 ? 40 : 46;
      let lines: string[] = [];
      let lineHeight = fontSize * 1.44;

      while (fontSize >= 26) {
        ctx.font = `italic 600 ${fontSize}px Lora, Georgia, serif`;
        lines = wrapCanvasText(ctx, quotedText, quoteMaxW);
        lineHeight = fontSize * 1.44;
        if (lines.length * lineHeight <= maxQuoteHeight) break;
        fontSize -= 2;
      }

      const blockHeight = lines.length * lineHeight + (attribution ? 48 : 0);
      let drawY = contentTop + Math.max(0, (footerRuleY - contentTop - blockHeight) / 2) + lineHeight / 2;

      ctx.fillStyle = "#1C193F";
      ctx.font = `italic 600 ${fontSize}px Lora, Georgia, serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (const line of lines) {
        ctx.fillText(line, size / 2, drawY);
        drawY += lineHeight;
      }

      if (attribution) {
        ctx.font = '800 19px "Plus Jakarta Sans", Inter, Arial, sans-serif';
        ctx.fillStyle = "rgba(28, 25, 63, 0.86)";
        const attrLines = wrapCanvasText(ctx, `— ${attribution.toUpperCase()}`, quoteMaxW);
        drawY += 16;
        for (const aLine of attrLines.slice(0, 2)) {
          ctx.fillText(aLine, size / 2, drawY);
          drawY += 26;
        }
      }

      // Footer divider line
      ctx.strokeStyle = "rgba(28, 25, 63, 0.35)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cardX + 56, footerRuleY);
      ctx.lineTo(cardX + cardW - 56, footerRuleY);
      ctx.stroke();

      // Article title (left-aligned) & KOMEDIA logo (right-aligned)
      const footerCenterY = footerRuleY + (cardY + cardH - footerRuleY) / 2;
      const logoSize = 76;
      const logoX = cardX + cardW - 56 - logoSize;
      const logoY = footerCenterY - logoSize / 2;

      // Article title on left
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillStyle = "rgba(28, 25, 63, 0.72)";
      ctx.font = '800 15px "Plus Jakarta Sans", Inter, Arial, sans-serif';
      ctx.fillText("ARTIKEL", cardX + 56, footerRuleY + 30);

      ctx.fillStyle = "#1C193F";
      ctx.font = '700 22px Lora, Georgia, serif';
      const titleMaxW = logoX - (cardX + 56) - 36;
      const titleLines = wrapCanvasText(ctx, articleTitle, titleMaxW).slice(0, 2);
      if (titleLines.length === 2 && wrapCanvasText(ctx, articleTitle, titleMaxW).length > 2) {
        titleLines[1] = `${titleLines[1].replace(/[.,;:!?-]*$/, "")}…`;
      }
      titleLines.forEach((tLine, i) => {
        ctx.fillText(tLine, cardX + 56, footerRuleY + 56 + i * 30);
      });

      ctx.fillStyle = "rgba(28, 25, 63, 0.85)";
      ctx.font = '800 17px "Plus Jakarta Sans", Inter, Arial, sans-serif';
      ctx.fillText("KOMEDIA", cardX + 56, cardY + cardH - 52);
      ctx.font = 'italic 600 16px Lora, Georgia, serif';
      ctx.fillStyle = "rgba(28, 25, 63, 0.72)";
      ctx.fillText("· Stories Beyond the Surface", cardX + 152, cardY + cardH - 52);

      // Draw official logo
      try {
        const logoImg = await loadImage("/logo-komedia.jpg");
        ctx.save();
        drawRoundedRect(ctx, logoX, logoY, logoSize, logoSize, 16);
        ctx.clip();
        ctx.drawImage(logoImg, logoX, logoY, logoSize, logoSize);
        ctx.restore();
        drawRoundedRect(ctx, logoX, logoY, logoSize, logoSize, 16);
        ctx.lineWidth = 4;
        ctx.strokeStyle = "#1C193F";
        ctx.stroke();
      } catch {
        ctx.fillStyle = "#1C193F";
        drawRoundedRect(ctx, logoX, logoY, logoSize, logoSize, 16);
        ctx.fill();
        ctx.fillStyle = "#F9B825";
        ctx.font = '800 28px "Plus Jakarta Sans", Inter, Arial, sans-serif';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("K", logoX + logoSize / 2, logoY + logoSize / 2);
      }

      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `kutipan-komedia-${articleSlug.slice(0, 40)}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      setDownloadError("Gagal membuat gambar PNG. Silakan coba lagi.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <>
      <QuoteReveal
        ariaLabel={isEditorial ? "Tafsir Redaksi KOMEDIA" : "Kutipan Sorotan"}
        className={
          isEditorial
            ? "article-pullquote group/quote !my-0 !mx-0 !border-[3px] !border-[#1C193F] !border-t-[8px] !border-t-[#1C193F] !bg-[#F9B825] !px-6 !py-8 !text-[#1C193F] !shadow-[7px_7px_0px_#1C193F] sm:!px-10 sm:!py-9"
            : "article-pullquote group/quote"
        }
      >
        {/* Tiny corner button: Kutip & Bagikan */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={
            isEditorial
              ? "tactile-btn absolute right-3 top-3 inline-flex items-center gap-1 rounded-[2px] border-2 border-[#1C193F] bg-[#FFFDF5] px-2.5 py-1 font-sans text-[10px] font-extrabold not-italic uppercase tracking-[0.08em] text-[#1C193F] shadow-2xs hover:bg-[#1C193F] hover:text-[#F9B825]"
              : "tactile-btn absolute right-3 top-3 inline-flex items-center gap-1 rounded-[2px] border border-[#1C193F]/35 bg-[#FFFDF5]/95 px-2.5 py-1 font-sans text-[10px] font-extrabold not-italic uppercase tracking-[0.08em] text-[#1C193F] shadow-2xs hover:border-[#1C193F] hover:bg-[#1C193F] hover:text-[#F9B825] dark:border-[#F9B825]/45 dark:bg-[#12102B]/90 dark:text-[#F9B825] dark:hover:border-[#F9B825] dark:hover:bg-[#F9B825] dark:hover:text-[#1C193F]"
          }
          aria-label="Kutip dan bagikan sebagai kartu gambar"
        >
          <Share2 className="h-3 w-3" strokeWidth={2.4} />
          <span>Kutip &amp; Bagikan</span>
        </button>

        {isEditorial && (
          <div className="mb-3 mt-5 flex justify-center sm:mt-1">
            <span className="inline-block border-2 border-[#1C193F] bg-[#1C193F] px-3 py-1 font-display text-[10px] font-extrabold not-italic uppercase tracking-[0.16em] text-[#F9B825]">
              {displayBoxLabel}
            </span>
          </div>
        )}

        <span
          className={
            isEditorial
              ? "quote-mark-badge quote-spring-mark mx-auto mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#1C193F] bg-[#FFFDF5] text-[#1C193F]"
              : "quote-mark-badge quote-spring-mark mx-auto mb-3 mt-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#1C193F] bg-[#FFFDF5] text-[#1C193F] sm:mt-1 dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F]"
          }
          aria-hidden="true"
        >
          <Quote className="h-5 w-5 fill-current" />
        </span>

        <p
          className={
            isEditorial
              ? "!mb-0 font-serif text-[20px] font-bold italic leading-[1.52] text-[#1C193F] sm:text-[23px]"
              : "text-[#1C193F] dark:text-white"
          }
        >
          &ldquo;{cleanedQuote}&rdquo;
        </p>

        {attribution && (
          <footer
            className={
              isEditorial
                ? "mt-3 font-sans text-[11px] font-extrabold uppercase not-italic tracking-[0.12em] text-[#1C193F]/85"
                : "font-sans text-[11px] font-extrabold uppercase not-italic tracking-[0.12em] text-[#1C193F]/80 dark:text-[#F9B825]"
            }
          >
            — {attribution}
          </footer>
        )}
      </QuoteReveal>

      {/* Preview Modal */}
      {open && (
        <div
          className="animate-modal-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-[#0E0C22]/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
          onClick={() => setOpen(false)}
        >
          <div
            className="animate-modal-pop relative w-full max-w-lg overflow-hidden rounded-[2px] border-[3px] border-[#1C193F] bg-[#FFFDF5] shadow-[8px_8px_0px_#F9B825] dark:border-[#F9B825] dark:bg-[#14122E] dark:shadow-[8px_8px_0px_rgba(249,184,37,0.3)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b-2 border-[#1C193F] bg-[#1C193F] px-5 py-3 text-white dark:border-[#F9B825]/40">
              <div>
                <h3
                  id="quote-modal-title"
                  className="font-display text-xs font-extrabold uppercase tracking-[0.14em] text-[#F9B825]"
                >
                  Kartu Kutipan Siap Bagikan
                </h3>
                <p className="text-[11px] text-white/70">
                  Pratinjau visual 1080×1080 px (PNG)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup pratinjau kartu kutipan"
                className="tactile-icon inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-white/25 text-white hover:border-[#F9B825] hover:bg-[#F9B825] hover:text-[#1C193F]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Card Preview Stage */}
            <div className="p-5 sm:p-6">
              <div className="bg-komedia-dots-navy relative mx-auto aspect-square w-full max-w-[390px] overflow-hidden border-[3px] border-[#1C193F] border-t-[10px] bg-[#F9B825] p-6 text-[#1C193F] shadow-[6px_6px_0px_#1C193F] flex flex-col justify-between">
                <div className="flex flex-col items-center text-center">
                  <span className="inline-block bg-[#1C193F] px-3 py-1 font-display text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#F9B825]">
                    {cardBadgeLabel}
                  </span>
                  <span
                    className="mt-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#1C193F] bg-[#FFFDF5] text-[#1C193F] shadow-[3px_3px_0px_#1C193F]"
                    aria-hidden="true"
                  >
                    <Quote className="h-5 w-5 fill-current" />
                  </span>
                </div>

                <div className="my-auto py-4 text-center">
                  <p className="font-serif text-[16px] font-semibold italic leading-[1.48] text-[#1C193F] sm:text-[18px]">
                    &ldquo;{cleanedQuote}&rdquo;
                  </p>
                  {attribution && (
                    <p className="mt-3 font-sans text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#1C193F]/80">
                      — {attribution}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between gap-3 border-t-2 border-[#1C193F]/30 pt-3">
                  <div className="min-w-0 text-left">
                    <p className="text-[8.5px] font-extrabold uppercase tracking-[0.14em] text-[#1C193F]/70">
                      Artikel
                    </p>
                    <p className="line-clamp-2 font-serif text-[11px] font-bold leading-snug text-[#1C193F]">
                      {articleTitle}
                    </p>
                    <p className="mt-1 text-[9px] font-extrabold text-[#1C193F]">
                      KOMEDIA{" "}
                      <span className="font-serif font-semibold italic text-[#1C193F]/75">
                        &middot; Stories Beyond the Surface
                      </span>
                    </p>
                  </div>
                  <img
                    src="/logo-komedia.jpg"
                    alt="Logo KOMEDIA"
                    className="h-11 w-11 shrink-0 rounded-lg border-2 border-[#1C193F] object-cover"
                  />
                </div>
              </div>

              {downloadError && (
                <p className="mt-3 text-center text-xs font-semibold text-[#B45309] dark:text-[#FBBF24]">
                  {downloadError}
                </p>
              )}

              {/* Actions */}
              <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="tactile-btn rounded-[2px] border-2 border-[#1C193F]/25 px-4 py-2 text-xs font-bold text-[#1C193F] hover:border-[#1C193F] dark:border-white/25 dark:text-white dark:hover:border-[#F9B825] dark:hover:text-[#F9B825]"
                >
                  Tutup
                </button>
                <button
                  type="button"
                  onClick={() => void handleDownloadPng()}
                  disabled={downloading}
                  className="tactile-btn inline-flex items-center gap-2 rounded-[2px] border-2 border-[#1C193F] bg-[#F9B825] px-5 py-2 text-xs font-extrabold uppercase tracking-wider text-[#1C193F] shadow-[3px_3px_0px_#1C193F] hover:bg-[#1C193F] hover:text-[#F9B825] disabled:opacity-60 dark:border-[#F9B825] dark:shadow-none"
                >
                  {downloading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Download className="h-4 w-4" />
                  )}
                  {downloading ? "Menyiapkan PNG..." : "Unduh Gambar (PNG)"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
