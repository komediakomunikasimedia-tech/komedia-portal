import React from "react";
import Link from "next/link";
import type { CoverageArchive } from "@/lib/archives-service";
import { RevealOnScroll } from "./MotionPrimitives";

interface ArticleArchiveSectionProps {
  archive: CoverageArchive;
}

export function ArticleArchiveSection({ archive }: ArticleArchiveSectionProps) {
  const previewPhotos = archive.photos.slice(0, 4);
  if (previewPhotos.length === 0) return null;

  const gridColsClass =
    previewPhotos.length === 3
      ? "grid-cols-1 sm:grid-cols-3"
      : previewPhotos.length === 2
        ? "grid-cols-2"
        : previewPhotos.length === 1
          ? "grid-cols-1 sm:grid-cols-2"
          : "grid-cols-2 sm:grid-cols-4";

  return (
    <RevealOnScroll className="mx-auto mb-10 max-w-3xl">
      <section
        aria-labelledby="dokumentasi-visual-liputan-title"
        className="border-[2.5px] border-[#1C193F] border-t-[7px] border-t-[#1C193F] bg-white p-5 shadow-[6px_6px_0px_#F9B825] dark:border-[#F9B825] dark:border-t-[#F9B825] dark:bg-[#161333] dark:shadow-[6px_6px_0px_rgba(249,184,37,0.25)] sm:p-7"
      >
        {/* Header Seksi */}
        <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-[#1C193F]/15 pb-4 dark:border-white/10">
          <div>
            <span className="inline-block border border-[#1C193F] bg-[#F9B825] px-2.5 py-0.5 font-display text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#1C193F]">
              Dokumentasi Visual Liputan
            </span>
            <h2
              id="dokumentasi-visual-liputan-title"
              className="mt-2.5 font-serif text-xl font-bold leading-snug text-[#1C193F] dark:text-white sm:text-2xl"
            >
              {archive.title}
            </h2>
            <p className="mt-1 text-xs font-semibold text-[#1C193F]/70 dark:text-white/65">
              Fotografer:{" "}
              <span className="font-extrabold text-[#1C193F] dark:text-[#F9B825]">
                {archive.photographer}
              </span>
              {archive.location ? (
                <>
                  {" "}
                  &middot; <span>{archive.location}</span>
                </>
              ) : null}
              {archive.formattedDate ? (
                <>
                  {" "}
                  &middot; <span>{archive.formattedDate}</span>
                </>
              ) : null}
            </p>
          </div>
        </div>

        {/* Grid Pratinjau 3-4 Foto */}
        <div className={`mt-5 grid gap-3 ${gridColsClass}`}>
          {previewPhotos.map((photo, idx) => (
            <Link
              key={photo.id}
              href={`/arsip?album=${encodeURIComponent(archive.slug)}`}
              className="group block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F9B825]"
              aria-label={`Lihat dokumentasi foto ${idx + 1}: ${photo.caption || archive.title}`}
            >
              <div className="editorial-photo-frame relative aspect-[4/3] w-full">
                <img
                  src={photo.url}
                  alt={photo.caption || `${archive.title} — Foto ${idx + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                />
                {idx === previewPhotos.length - 1 &&
                  archive.photos.length > previewPhotos.length && (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#1C193F]/70 text-center">
                      <span className="font-display text-sm font-extrabold text-[#F9B825]">
                        +{archive.photos.length - previewPhotos.length} Foto
                      </span>
                    </div>
                  )}
              </div>
            </Link>
          ))}
        </div>

        {/* Tombol Tegas ke Halaman Arsip Album */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
          {archive.description ? (
            <p className="max-w-md line-clamp-2 font-serif text-[13px] italic text-[#1C193F]/75 dark:text-white/70">
              {archive.description}
            </p>
          ) : (
            <span />
          )}
          <Link
            href={`/arsip?album=${encodeURIComponent(archive.slug)}`}
            className="tactile-btn inline-flex items-center justify-center rounded-[2px] border-2 border-[#1C193F] bg-[#1C193F] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.08em] text-[#F9B825] shadow-[3px_3px_0px_#F9B825] hover:bg-[#F9B825] hover:text-[#1C193F] hover:shadow-[3px_3px_0px_#1C193F] dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F] dark:shadow-none dark:hover:bg-white"
          >
            Lihat Semua Foto Liputan ({archive.photos.length} Foto) →
          </Link>
        </div>
      </section>
    </RevealOnScroll>
  );
}
