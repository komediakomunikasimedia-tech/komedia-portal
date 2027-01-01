"use client";

import React, { useEffect, useState } from "react";

export const DEFAULT_COVER_FALLBACK = "/images/komedia-cover-fallback.svg";

interface SafeImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src"> {
  src?: string | null;
  alt: string;
  fallbackSrc?: string;
}

/**
 * Wrapper gambar editorial aman:
 * - Menangani URL kosong/rusak/format tak didukung browser (.heic/.heif)
 * - Fallback otomatis via `onError` tanpa risiko ikon broken image atau loop tak terbatas
 */
export function SafeImage({
  src,
  alt,
  fallbackSrc = DEFAULT_COVER_FALLBACK,
  onError,
  ...rest
}: SafeImageProps) {
  const isUnsupportedHeic = (url?: string | null) =>
    Boolean(url && /\.(heic|heif)(\?.*)?$/i.test(url.trim()));

  const resolveInitial = (url?: string | null) => {
    const trimmed = url?.trim();
    if (!trimmed || isUnsupportedHeic(trimmed)) return fallbackSrc;
    return trimmed;
  };

  const [currentSrc, setCurrentSrc] = useState<string>(() =>
    resolveInitial(src)
  );
  const [didFallback, setDidFallback] = useState<boolean>(
    () => !src?.trim() || isUnsupportedHeic(src)
  );

  useEffect(() => {
    const next = resolveInitial(src);
    setCurrentSrc(next);
    setDidFallback(!src?.trim() || isUnsupportedHeic(src));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, fallbackSrc]);

  const handleError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    if (!didFallback && currentSrc !== fallbackSrc) {
      setDidFallback(true);
      setCurrentSrc(fallbackSrc);
    }
    onError?.(e);
  };

  return (
    <img
      {...rest}
      src={currentSrc}
      alt={alt}
      onError={handleError}
    />
  );
}
