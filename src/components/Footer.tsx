import React from "react";
import Link from "next/link";
import { CATEGORIES, SITE_TAGLINES, SOCIAL_LINKS } from "@/lib/categories";
import { SocialIcon } from "./SocialIcons";
import { RevealOnScroll } from "./MotionPrimitives";

export function Footer() {
  return (
    <footer className="mt-14 border-t-[4px] border-[#1C193F] bg-[#F9B825] text-[#1C193F] dark:border-[#F9B825] dark:bg-[#14122E] dark:text-white">
      <RevealOnScroll className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14" y={22}>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link href="/" className="group inline-flex items-center gap-3">
              <img
                src="/logo-komedia.jpg"
                alt="Logo KOMEDIA - Komunikasi Media"
                className="h-12 w-12 rounded-xl object-cover ring-2 ring-[#1C193F] transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-2 dark:ring-[#F9B825]/60"
              />
              <span className="flex flex-col leading-none">
                <span className="font-display text-2xl font-extrabold tracking-[0.06em] text-[#1C193F] dark:text-[#F9B825]">
                  KOMEDIA
                </span>
                <span className="mt-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#1C193F]/80 dark:text-white/75">
                  Komunikasi Media
                </span>
              </span>
            </Link>

            <p className="mt-4 font-serif text-lg font-bold italic tracking-wide text-[#1C193F] dark:text-[#F9B825]">
              &ldquo;{SITE_TAGLINES.primary}&rdquo;
            </p>

            <p className="mt-2.5 max-w-md text-sm font-medium leading-relaxed text-[#1C193F]/85 dark:text-white/75">
              {SITE_TAGLINES.philosophy} Ikuti obrolan dan sudut pandang
              pembaca di{" "}
              <span className="font-extrabold underline decoration-2 underline-offset-4">
                Ruang Tafsir
              </span>
              .
            </p>

            {/* Social Links (Official Instagram & TikTok @portalkomedia) */}
            <div className="mt-6">
              <p className="mb-3 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#1C193F]/75 dark:text-[#F9B825]/80">
                Kanal Media Sosial Resmi
              </p>
              <div className="flex flex-wrap gap-2.5">
                {SOCIAL_LINKS.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${soc.label} ${soc.handle}`}
                    className="tactile-btn group inline-flex items-center gap-2.5 rounded-[2px] border-2 border-[#1C193F] bg-[#FFFDF5] px-4 py-2 text-xs font-extrabold text-[#1C193F] hover:-translate-y-0.5 hover:bg-[#1C193F] hover:text-[#F9B825] dark:border-[#F9B825]/60 dark:bg-[#1C193F] dark:text-white dark:hover:bg-[#F9B825] dark:hover:text-[#1C193F]"
                  >
                    <SocialIcon
                      id={soc.id}
                      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
                    />
                    <span>{soc.label}</span>
                    <span className="text-[11px] font-semibold opacity-75">
                      {soc.handle}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h3 className="border-b-2 border-[#1C193F] pb-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#1C193F] dark:border-[#F9B825]/50 dark:text-[#F9B825]">
              Rubrik Utama
            </h3>
            <ul className="mt-4 space-y-2.5">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/?kategori=${cat.slug}#berita-terbaru`}
                    className="group inline-flex items-center gap-2.5 text-sm font-bold text-[#1C193F]/90 transition hover:text-[#1C193F] dark:text-white/80 dark:hover:text-[#F9B825]"
                  >
                    <span className="h-2.5 w-1.5 bg-[#1C193F] transition-transform duration-200 group-hover:scale-y-125 dark:bg-[#F9B825]" />
                    <span className="editorial-headline-link editorial-headline-link-sm">
                      {cat.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Editorial Links */}
          <div className="lg:col-span-2">
            <h3 className="border-b-2 border-[#1C193F] pb-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#1C193F] dark:border-[#F9B825]/50 dark:text-[#F9B825]">
              Redaksi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-bold text-[#1C193F]/90 dark:text-white/80">
              <li>
                <Link
                  href="/arsip"
                  className="editorial-headline-link editorial-headline-link-sm transition hover:text-[#1C193F] dark:hover:text-[#F9B825]"
                >
                  Arsip Liputan
                </Link>
              </li>
              <li>
                <Link href="/tentang" className="editorial-headline-link editorial-headline-link-sm transition hover:text-[#1C193F] dark:hover:text-[#F9B825]">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link
                  href="/tentang#visi-misi"
                  className="editorial-headline-link editorial-headline-link-sm transition hover:text-[#1C193F] dark:hover:text-[#F9B825]"
                >
                  Visi &amp; Misi
                </Link>
              </li>
              <li>
                <Link
                  href="/tentang#struktur-redaksi"
                  className="editorial-headline-link editorial-headline-link-sm transition hover:text-[#1C193F] dark:hover:text-[#F9B825]"
                >
                  Susunan Redaksi
                </Link>
              </li>
              <li>
                <Link
                  href="/#berita-terbaru"
                  className="editorial-headline-link editorial-headline-link-sm transition hover:text-[#1C193F] dark:hover:text-[#F9B825]"
                >
                  Indeks Tulisan
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsroom Contact */}
          <div className="lg:col-span-2">
            <h3 className="border-b-2 border-[#1C193F] pb-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#1C193F] dark:border-[#F9B825]/50 dark:text-[#F9B825]">
              Kontak Redaksi
            </h3>
            <div className="mt-4 space-y-2 text-sm text-[#1C193F]/85 dark:text-white/75">
              <p className="font-extrabold text-[#1C193F] dark:text-white">
                KOMEDIA Desk
              </p>
              <p className="text-xs font-medium text-[#1C193F]/75 dark:text-white/65">
                redaksi@komedia.id
              </p>
              <div className="pt-2">
                <Link
                  href="/tentang"
                  className="tactile-btn inline-flex items-center rounded-[2px] border-2 border-[#1C193F] bg-[#1C193F] px-3.5 py-2 text-xs font-extrabold text-[#F9B825] hover:bg-[#FFFDF5] hover:text-[#1C193F] dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F] dark:hover:bg-white"
                >
                  Profil Redaksi →
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t-2 border-[#1C193F]/25 pt-5 text-xs font-semibold text-[#1C193F]/80 dark:border-white/15 dark:text-white/60 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} KOMEDIA (Komunikasi Media). Hak
            cipta dilindungi.
          </p>
          <p className="font-serif italic text-[#1C193F] dark:text-[#F9B825]">
            {SITE_TAGLINES.primary}
          </p>
        </div>
      </RevealOnScroll>
    </footer>
  );
}
