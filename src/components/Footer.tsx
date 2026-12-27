import React from "react";
import Link from "next/link";
import { CATEGORIES, SOCIAL_LINKS } from "@/lib/categories";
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
                alt="KOMEDIA - Komunikasi Media"
                className="h-9 w-auto object-contain sm:h-10"
              />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">
              Portal berita dan edukasi komunikasi media independen untuk
              generasi muda usia 17–25 tahun. Mengurai fenomena digital secara
              jernih, kritis, dan membuka ruang dialog terbuka lewat{" "}
              <span className="font-semibold text-[#F7C325]">Ruang Tafsir</span>
              .
            </p>

            {/* Social Links (Instagram, Threads, X, Facebook, TikTok, YouTube) */}
            <div className="mt-6">
              <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white/55">
                Terhubung di Media Sosial
              </p>
              <div className="flex flex-wrap gap-2">
                {SOCIAL_LINKS.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-sm border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/90 transition ${soc.hoverClass}`}
                  >
                    <SocialIcon id={soc.id} className="h-3.5 w-3.5" />
                    <span>{soc.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h3 className="border-b border-white/15 pb-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#F7C325]">
              Kanal Berita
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
                  Struktur Redaksi
                </Link>
              </li>
              <li>
                <Link
                  href="/#berita-terbaru"
                  className="transition hover:text-white"
                >
                  Indeks Berita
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
            &copy; {new Date().getFullYear()} KOMEDIA (Komunikasi Media). Hak
            cipta dilindungi.
          </p>
          <p>Dikelola oleh Tim Redaksi &amp; Webmaster KOMEDIA</p>
        </div>
      </div>
    </footer>
  );
}
