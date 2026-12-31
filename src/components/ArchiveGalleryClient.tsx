"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { CoverageArchive } from "@/lib/archives-service";
import { RevealOnScroll } from "./MotionPrimitives";

interface ArchiveGalleryClientProps {
  archives: CoverageArchive[];
  initialAlbumSlug?: string;
}

interface LightboxState {
  album: CoverageArchive;
  index: number;
}

export function ArchiveGalleryClient({
  archives,
  initialAlbumSlug,
}: ArchiveGalleryClientProps) {
  const validInitialSlug = useMemo(() => {
    if (!initialAlbumSlug) return "semua";
    const matched = archives.find((a) => a.slug === initialAlbumSlug);
    return matched ? matched.slug : "semua";
  }, [archives, initialAlbumSlug]);

  const [selectedSlug, setSelectedSlug] = useState<string>(validInitialSlug);
  const [highlightedSlug, setHighlightedSlug] = useState<string | null>(
    validInitialSlug !== "semua" ? validInitialSlug : null
  );
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  useEffect(() => {
    setSelectedSlug(validInitialSlug);
    setHighlightedSlug(validInitialSlug !== "semua" ? validInitialSlug : null);
  }, [validInitialSlug]);

  // Saat dibuka dari link artikel (?album=[slug]), arahkan fokus ke album tersebut
  useEffect(() => {
    if (validInitialSlug === "semua") return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(`album-${validInitialSlug}`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [validInitialSlug]);

  const visibleArchives = useMemo(() => {
    if (selectedSlug === "semua") return archives;
    return archives.filter((a) => a.slug === selectedSlug);
  }, [archives, selectedSlug]);

  const handleSelectFilter = (slug: string) => {
    setSelectedSlug(slug);
    setHighlightedSlug(slug === "semua" ? null : slug);

    try {
      const url = new URL(window.location.href);
      if (slug === "semua") {
        url.searchParams.delete("album");
      } else {
        url.searchParams.set("album", slug);
      }
      window.history.replaceState({}, "", url.toString());
    } catch {
      // Abaikan jika browser tidak mendukung replaceState
    }
  };

  const openLightbox = (album: CoverageArchive, index: number) => {
    setLightbox({ album, index });
  };

  const closeLightbox = useCallback(() => {
    setLightbox(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightbox((prev) => {
      if (!prev || prev.album.photos.length === 0) return prev;
      const total = prev.album.photos.length;
      return { ...prev, index: (prev.index - 1 + total) % total };
    });
  }, []);

  const showNext = useCallback(() => {
    setLightbox((prev) => {
      if (!prev || prev.album.photos.length === 0) return prev;
      const total = prev.album.photos.length;
      return { ...prev, index: (prev.index + 1) % total };
    });
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [lightbox, closeLightbox, showPrev, showNext]);

  // Empty State Editorial (tanpa teks teknis "Loading...")
  if (archives.length === 0) {
    return (
      <section className="mx-auto max-w-3xl py-10 sm:py-16">
        <div className="border-[3px] border-[#1C193F] border-t-[8px] bg-white p-8 text-center shadow-[7px_7px_0px_#F9B825] dark:border-[#F9B825] dark:bg-[#161333] dark:shadow-[7px_7px_0px_rgba(249,184,37,0.28)] sm:p-12">
          <div className="mx-auto mb-5 inline-flex items-center gap-2.5 border-2 border-[#1C193F] bg-[#F9B825] px-3.5 py-1.5 dark:border-[#F9B825]">
            <img
              src="/logo-komedia.jpg"
              alt="Logo KOMEDIA"
              className="h-5 w-5 rounded-[4px] object-cover ring-1 ring-[#1C193F]"
            />
            <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#1C193F]">
              Ruang Visual Redaksi
            </span>
          </div>

          <h2 className="font-serif text-2xl font-bold leading-snug text-[#1C193F] dark:text-white sm:text-3xl">
            Album dokumentasi liputan sedang disusun oleh tim fotografi kami.
          </h2>
          <p className="mx-auto mt-3.5 max-w-xl font-serif text-[15.5px] leading-relaxed text-[#1C193F]/75 dark:text-white/75">
            Halaman ini akan menghimpun jejak foto lapangan, catatan lokasi, dan
            kredit fotografer dari setiap liputan KOMEDIA. Kembali lagi segera
            untuk menelusuri cerita di balik lensa.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="tactile-btn inline-flex items-center rounded-[2px] border-2 border-[#1C193F] bg-[#1C193F] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.1em] text-[#F9B825] hover:bg-[#F9B825] hover:text-[#1C193F] dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F] dark:hover:bg-white"
            >
              Kembali ke Beranda →
            </Link>
            <Link
              href="/#berita-terbaru"
              className="tactile-btn inline-flex items-center rounded-[2px] border-2 border-[#1C193F] bg-[#FFFDF5] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.1em] text-[#1C193F] hover:bg-[#F9B825] dark:border-white/30 dark:bg-transparent dark:text-white dark:hover:border-[#F9B825] dark:hover:text-[#F9B825]"
            >
              Baca Berita Terbaru
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const activePhoto = lightbox
    ? lightbox.album.photos[lightbox.index]
    : undefined;

  return (
    <div className="space-y-10">
      {/* Filter Kategori berdasarkan Judul / Liputan */}
      <div className="border-y-2 border-[#1C193F] py-4 dark:border-[#F9B825]/50">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="shrink-0 font-display text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#1C193F]/75 dark:text-[#F9B825]">
            Pilih Liputan
          </span>
          <div
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:justify-end sm:pb-0"
            role="tablist"
            aria-label="Filter album dokumentasi liputan"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedSlug === "semua"}
              onClick={() => handleSelectFilter("semua")}
              className={`tactile-btn shrink-0 rounded-[2px] border-2 px-3.5 py-1.5 text-[11.5px] font-extrabold uppercase tracking-[0.06em] whitespace-nowrap ${
                selectedSlug === "semua"
                  ? "border-[#1C193F] bg-[#1C193F] text-[#F9B825] shadow-[3px_3px_0px_#F9B825] dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F] dark:shadow-none"
                  : "border-[#1C193F]/30 bg-white text-[#1C193F] hover:border-[#1C193F] hover:bg-[#F9B825]/25 dark:border-white/20 dark:bg-[#161333] dark:text-white/85 dark:hover:border-[#F9B825] dark:hover:text-[#F9B825]"
              }`}
            >
              Semua Liputan ({archives.length})
            </button>

            {archives.map((album) => {
              const active = selectedSlug === album.slug;
              return (
                <button
                  key={album.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectFilter(album.slug)}
                  className={`tactile-btn shrink-0 rounded-[2px] border-2 px-3.5 py-1.5 text-[11.5px] font-extrabold tracking-[0.02em] whitespace-nowrap ${
                    active
                      ? "border-[#1C193F] bg-[#1C193F] text-[#F9B825] shadow-[3px_3px_0px_#F9B825] dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F] dark:shadow-none"
                      : "border-[#1C193F]/30 bg-white text-[#1C193F] hover:border-[#1C193F] hover:bg-[#F9B825]/25 dark:border-white/20 dark:bg-[#161333] dark:text-white/85 dark:hover:border-[#F9B825] dark:hover:text-[#F9B825]"
                  }`}
                >
                  {album.title}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Daftar Album per Liputan */}
      <div className="space-y-14">
        {visibleArchives.map((album, albumIdx) => {
          const isHighlighted = highlightedSlug === album.slug;
          return (
            <RevealOnScroll key={album.id} delay={Math.min(albumIdx * 60, 180)}>
              <article
                id={`album-${album.slug}`}
                className={`scroll-mt-24 border-[2.5px] bg-white transition-colors dark:bg-[#161333] ${
                  isHighlighted
                    ? "border-[#1C193F] border-t-[8px] border-t-[#F9B825] shadow-[7px_7px_0px_#1C193F] dark:border-[#F9B825] dark:shadow-[7px_7px_0px_rgba(249,184,37,0.3)]"
                    : "border-[#1C193F] shadow-[5px_5px_0px_#F9B825] dark:border-[#F9B825]/45 dark:shadow-[5px_5px_0px_rgba(249,184,37,0.18)]"
                }`}
              >
                {/* Header Album */}
                <header className="border-b-2 border-[#1C193F] bg-[#FFFDF5] p-5 dark:border-[#F9B825]/35 dark:bg-[#14122E] sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-block border border-[#1C193F] bg-[#F9B825] px-2.5 py-0.5 font-display text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#1C193F]">
                        Album {String(albumIdx + 1).padStart(2, "0")}
                      </span>
                      {isHighlighted && (
                        <span className="inline-block bg-[#1C193F] px-2.5 py-0.5 font-display text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F]">
                          Album Disorot
                        </span>
                      )}
                    </div>
                    <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.12em] tabular-nums text-[#1C193F]/75 dark:text-[#F9B825]">
                      {album.photos.length} Foto Dokumentasi
                    </span>
                  </div>

                  <h2 className="mt-3.5 font-serif text-2xl font-bold leading-tight tracking-[-0.015em] text-[#1C193F] dark:text-white sm:text-3xl">
                    {album.title}
                  </h2>

                  {album.description && (
                    <p className="mt-2.5 max-w-3xl font-serif text-[15px] leading-relaxed text-[#1C193F]/80 dark:text-white/75">
                      {album.description}
                    </p>
                  )}

                  {/* Metadata Grid: Tanggal, Lokasi, Fotografer */}
                  <dl className="mt-5 grid gap-3 border-t border-[#1C193F]/15 pt-4 dark:border-white/10 sm:grid-cols-3">
                    <div className="border-l-[3px] border-[#1C193F] pl-3 dark:border-[#F9B825]">
                      <dt className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#1C193F]/60 dark:text-white/55">
                        Tanggal Liputan
                      </dt>
                      <dd className="mt-0.5 text-[13px] font-extrabold text-[#1C193F] dark:text-white">
                        {album.formattedDate}
                      </dd>
                    </div>

                    <div className="border-l-[3px] border-[#F9B825] pl-3">
                      <dt className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#1C193F]/60 dark:text-white/55">
                        Lokasi
                      </dt>
                      <dd className="mt-0.5 text-[13px] font-extrabold text-[#1C193F] dark:text-white">
                        {album.location}
                      </dd>
                    </div>

                    <div className="border-l-[3px] border-[#0F766E] pl-3">
                      <dt className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#1C193F]/60 dark:text-white/55">
                        Fotografer
                      </dt>
                      <dd className="mt-0.5 text-[13px] font-extrabold text-[#1C193F] dark:text-white">
                        {album.photographer}
                      </dd>
                    </div>
                  </dl>
                </header>

                {/* Grid Galeri Foto Dokumentasi */}
                <div className="p-5 sm:p-7">
                  {album.photos.length === 0 ? (
                    <div className="border border-dashed border-[#1C193F]/25 bg-[#FFFDF5] px-4 py-10 text-center font-serif text-sm italic text-[#1C193F]/65 dark:border-white/20 dark:bg-[#12102B] dark:text-white/60">
                      Foto untuk album liputan ini belum diunggah.
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
                      {album.photos.map((photo, photoIdx) => (
                        <button
                          key={photo.id}
                          type="button"
                          onClick={() => openLightbox(album, photoIdx)}
                          aria-label={`Buka foto ${photoIdx + 1} dari ${album.photos.length}: ${photo.caption || album.title}`}
                          className="group flex flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F9B825]"
                        >
                          <div className="editorial-photo-frame relative aspect-[4/3] w-full">
                            <img
                              src={photo.url}
                              alt={photo.caption || `${album.title} — Foto ${photoIdx + 1}`}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                            />
                            <span className="absolute bottom-2 right-2 border border-[#1C193F] bg-[#F9B825]/95 px-1.5 py-0.5 font-display text-[10px] font-extrabold tabular-nums text-[#1C193F]">
                              {photoIdx + 1}
                            </span>
                          </div>
                          {photo.caption ? (
                            <p className="mt-2 line-clamp-2 font-serif text-[12.5px] leading-snug text-[#1C193F]/80 transition-colors group-hover:text-[#1C193F] dark:text-white/75 dark:group-hover:text-[#F9B825]">
                              {photo.caption}
                            </p>
                          ) : (
                            <p className="mt-2 text-[11px] font-semibold text-[#1C193F]/50 group-hover:text-[#1C193F] dark:text-white/45 dark:group-hover:text-[#F9B825]">
                              Lihat foto #{photoIdx + 1}
                            </p>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </RevealOnScroll>
          );
        })}
      </div>

      {/* Tombol Kembali ke Semua Liputan jika sedang memfilter satu album */}
      {selectedSlug !== "semua" && archives.length > 1 && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => handleSelectFilter("semua")}
            className="tactile-btn rounded-[2px] border-2 border-[#1C193F] bg-[#FFFDF5] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.1em] text-[#1C193F] shadow-[3px_3px_0px_#1C193F] hover:bg-[#F9B825] dark:border-[#F9B825] dark:bg-[#161333] dark:text-[#F9B825] dark:shadow-none dark:hover:bg-[#F9B825] dark:hover:text-[#1C193F]"
          >
            Tampilkan Semua Liputan ({archives.length})
          </button>
        </div>
      )}

      {/* Modal Lightbox Interaktif */}
      {lightbox && activePhoto && (
        <div
          className="animate-modal-backdrop fixed inset-0 z-[120] flex flex-col justify-between bg-[#0E0C22]/95 p-3 text-white sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau foto ${lightbox.index + 1} dari ${lightbox.album.photos.length}`}
          onClick={closeLightbox}
        >
          {/* Bar Atas: Info Album + Nomor Urut + Tombol Tutup */}
          <div
            className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 border-b border-white/15 pb-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="truncate font-display text-xs font-extrabold uppercase tracking-[0.14em] text-[#F9B825]">
                {lightbox.album.title}
              </p>
              <p className="truncate text-[11px] font-medium text-white/70">
                Foto: {lightbox.album.photographer} &middot;{" "}
                {lightbox.album.location}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <span className="border border-[#F9B825]/60 bg-[#1C193F] px-3 py-1 font-display text-xs font-extrabold tabular-nums text-[#F9B825]">
                {lightbox.index + 1} / {lightbox.album.photos.length}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Tutup lightbox"
                className="tactile-icon inline-flex h-9 w-9 items-center justify-center rounded-[2px] border-2 border-white/30 bg-[#1C193F] text-white hover:border-[#F9B825] hover:bg-[#F9B825] hover:text-[#1C193F]"
              >
                <X className="h-4 w-4" strokeWidth={2.5} />
              </button>
            </div>
          </div>

          {/* Area Gambar Utama + Navigasi Sebelumnya / Berikutnya */}
          <div
            className="relative mx-auto flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center py-4"
            onClick={(e) => e.stopPropagation()}
          >
            {lightbox.album.photos.length > 1 && (
              <button
                type="button"
                onClick={showPrev}
                aria-label="Foto sebelumnya"
                className="tactile-icon absolute left-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-[2px] border-2 border-[#F9B825] bg-[#1C193F]/90 text-[#F9B825] hover:bg-[#F9B825] hover:text-[#1C193F] sm:left-2"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={2.6} />
              </button>
            )}

            <figure className="flex max-h-full w-full flex-col items-center justify-center px-12 sm:px-16">
              <img
                src={activePhoto.url}
                alt={
                  activePhoto.caption ||
                  `${lightbox.album.title} — Foto ${lightbox.index + 1}`
                }
                className="max-h-[68vh] w-auto max-w-full border-2 border-[#F9B825]/60 object-contain shadow-2xl"
              />
            </figure>

            {lightbox.album.photos.length > 1 && (
              <button
                type="button"
                onClick={showNext}
                aria-label="Foto berikutnya"
                className="tactile-icon absolute right-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-[2px] border-2 border-[#F9B825] bg-[#1C193F]/90 text-[#F9B825] hover:bg-[#F9B825] hover:text-[#1C193F] sm:right-2"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={2.6} />
              </button>
            )}
          </div>

          {/* Caption Bawah */}
          <div
            className="mx-auto w-full max-w-4xl border-t border-white/15 pt-3 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-serif text-sm italic leading-relaxed text-white/95 sm:text-[15.5px]">
              {activePhoto.caption ||
                `Dokumentasi ${lightbox.album.title} — bingkai ke-${lightbox.index + 1} dari ${lightbox.album.photos.length}.`}
            </p>
            {lightbox.album.photos.length > 1 && (
              <p className="mt-1.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white/50">
                Gunakan tombol panah kiri / kanan untuk berpindah foto &middot;
                Esc untuk menutup
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
