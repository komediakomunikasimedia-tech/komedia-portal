import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { fetchCoverageArchives } from "@/lib/archives-service";
import { SITE_TAGLINES } from "@/lib/categories";
import { ArchiveGalleryClient } from "@/components/ArchiveGalleryClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Arsip Dokumentasi Liputan",
  description:
    "Galeri foto dokumentasi lapangan, catatan lokasi, dan kredit fotografer dari setiap liputan KOMEDIA.",
};

export default async function ArsipPage({
  searchParams,
}: {
  searchParams: Promise<{ album?: string }>;
}) {
  const [{ album }, archives] = await Promise.all([
    searchParams,
    fetchCoverageArchives(),
  ]);

  const totalPhotos = archives.reduce(
    (sum, item) => sum + item.photos.length,
    0
  );

  return (
    <div className="bg-[#FFFDF5] transition-colors dark:bg-[#0E0C22]">
      {/* Masthead Editorial Photojournalism */}
      <section className="bg-komedia-dots-navy border-b-[3px] border-[#1C193F] bg-[#F9B825] text-[#1C193F] dark:border-[#F9B825] dark:bg-[#14122E] dark:text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#1C193F]/25 pb-4 dark:border-[#F9B825]/30">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo-komedia.jpg"
                alt="Logo KOMEDIA"
                className="h-7 w-7 rounded-md object-cover ring-2 ring-[#1C193F] dark:ring-[#F9B825]"
              />
              <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#1C193F] dark:text-[#F9B825]">
                KOMEDIA &middot; {SITE_TAGLINES.primary}
              </span>
            </div>

            <Link
              href="/"
              className="text-xs font-extrabold uppercase tracking-[0.1em] text-[#1C193F] hover:underline dark:text-[#F9B825]"
            >
              ← Kembali ke Beranda
            </Link>
          </div>

          <div className="mt-7 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display text-3xl font-extrabold uppercase leading-[1.06] tracking-[-0.02em] text-[#1C193F] dark:text-white sm:text-5xl">
                Arsip Dokumentasi Liputan
              </h1>
              <p className="mt-3.5 max-w-2xl font-serif text-base leading-relaxed text-[#1C193F]/85 dark:text-white/75 sm:text-lg">
                Kumpulan foto lapangan dari berbagai liputan KOMEDIA—lengkap
                dengan catatan lokasi, tanggal, keterangan foto, dan kredit
                fotografer di balik setiap bingkai.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <div className="border-2 border-[#1C193F] bg-[#FFFDF5] px-4 py-2.5 shadow-[4px_4px_0px_#1C193F] dark:border-[#F9B825] dark:bg-[#1C193F] dark:shadow-none">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#1C193F]/65 dark:text-white/60">
                  Total Album
                </p>
                <p className="mt-0.5 font-display text-2xl font-extrabold tabular-nums text-[#1C193F] dark:text-[#F9B825]">
                  {archives.length}
                </p>
              </div>
              <div className="border-2 border-[#1C193F] bg-[#1C193F] px-4 py-2.5 text-[#F9B825] shadow-[4px_4px_0px_#FFFDF5] dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F] dark:shadow-none">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#F9B825]/80 dark:text-[#1C193F]/75">
                  Foto Terarsip
                </p>
                <p className="mt-0.5 font-display text-2xl font-extrabold tabular-nums">
                  {totalPhotos}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Gallery */}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <ArchiveGalleryClient
          archives={archives}
          initialAlbumSlug={album?.trim() || undefined}
        />
      </main>
    </div>
  );
}
