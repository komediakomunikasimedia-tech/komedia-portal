import React from "react";
import Link from "next/link";
import { CATEGORIES, SITE_TAGLINES, SOCIAL_LINKS } from "@/lib/categories";
import { SocialIcon } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="mt-14 border-t-4 border-[#F7C325] bg-[#19113B] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-block">
              <img
                src="/logo-komedia-dark.png"
                alt="KOMEDIA - Kelompok Media Konvergensi"
                className="h-9 w-auto object-contain sm:h-10"
              />
            </Link>

            <p className="mt-4 font-serif text-base italic tracking-wide text-[#F7C325]">
              {SITE_TAGLINES.primary} &middot; {SITE_TAGLINES.secondary}
            </p>

            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-white/75">
              Jurnalisme feature seputar{" "}
              <strong className="font-semibold text-white">
                {SITE_TAGLINES.niche}
              </strong>{" "}
              yang hangat, menghibur, dan tajam. Menyusuri cerita di balik
              headline dan mengajak pembaca ngobrol santai lewat{" "}
              <span className="font-semibold text-[#F7C325]">Ruang Tafsir</span>
              .
            </p>

            {/* Social Links (Instagram & TikTok) */}
            <div className="mt-6">
              <p className="mb-3 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-white/55">
                Ikuti Kami di Media Sosial
              </p>
              <div className="flex flex-wrap gap-2.5">
                {SOCIAL_LINKS.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${soc.label} ${soc.handle}`}
                    className={`tactile-btn group inline-flex items-center gap-2.5 rounded-[2px] border border-white/25 bg-white/8 px-4 py-2 text-xs font-bold text-white hover:-translate-y-0.5 ${soc.hoverClass}`}
                  >
                    <SocialIcon
                      id={soc.id}
                      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
                    />
                    <span>{soc.label}</span>
                    <span className="text-[11px] font-medium opacity-75">
                      {soc.handle}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h3 className="border-b border-white/15 pb-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#F7C325]">
              Rubrik Utama
            </h3>
            <ul className="mt-4 space-y-2.5">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/?kategori=${cat.slug}#berita-terbaru`}
                    className="group inline-flex items-center gap-2.5 text-sm text-white/80 transition hover:text-white"
                  >
                    <span
                      className="h-2.5 w-1"
                      style={{ backgroundColor: cat.hex }}
                    />
                    <span>{cat.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Editorial Links */}
          <div className="lg:col-span-2">
            <h3 className="border-b border-white/15 pb-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#F7C325]">
              Redaksi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/tentang" className="transition hover:text-white">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link
                  href="/tentang#visi-misi"
                  className="transition hover:text-white"
                >
                  Visi &amp; Misi
                </Link>
              </li>
              <li>
                <Link
                  href="/tentang#struktur-redaksi"
                  className="transition hover:text-white"
                >
                  Susunan Redaksi
                </Link>
              </li>
              <li>
                <Link
                  href="/#berita-terbaru"
                  className="transition hover:text-white"
                >
                  Indeks Tulisan
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsroom Contact */}
          <div className="lg:col-span-2">
            <h3 className="border-b border-white/15 pb-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#F7C325]">
              Kontak Redaksi
            </h3>
            <div className="mt-4 space-y-2 text-sm text-white/75">
              <p className="font-semibold text-white">KOMEDIA Desk</p>
              <p className="text-xs text-white/65">redaksi@komedia.id</p>
              <div className="pt-2">
                <Link
                  href="/tentang"
                  className="inline-flex items-center rounded-sm bg-[#F7C325] px-3.5 py-2 text-xs font-extrabold text-[#19113B] transition hover:bg-white"
                >
                  Profil Redaksi →
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-white/55 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} KOMEDIA (Kelompok Media
            Konvergensi). Hak cipta dilindungi.
          </p>
          <p className="font-serif italic text-white/70">
            {SITE_TAGLINES.combined}
          </p>
        </div>
      </div>
    </footer>
  );
}
