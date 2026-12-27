"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import {
  CATEGORIES,
  SITE_TAGLINES,
  SOCIAL_LINKS,
  getCategoryMeta,
} from "@/lib/categories";
import { ARTICLES } from "@/data/articles";
import { useTheme } from "./ThemeProvider";
import { SocialIcon } from "./SocialIcons";

export function Navbar() {
  const { theme, toggleTheme, mounted } = useTheme();
  const pathname = usePathname();
  const router = useRouter();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setSearchFocused(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(event.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q)) ||
        a.credits.reporter.toLowerCase().includes(q) ||
        getCategoryMeta(a.category).name.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    setSearchFocused(false);
    setMobileOpen(false);
    router.push(`/?q=${encodeURIComponent(trimmed)}#berita-terbaru`);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Utility Bar */}
      <div className="bg-[#19113B] text-white/85">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-[11px] sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="font-bold tracking-wider uppercase text-[#F7C325]">
              KOMEDIA
            </span>
            <span className="text-white/30">|</span>
            <span className="hidden sm:inline font-serif italic text-[11.5px] tracking-wide text-white/85">
              {SITE_TAGLINES.combined}
            </span>
            <span className="sm:hidden font-serif italic text-[11px] text-white/85">
              {SITE_TAGLINES.primary}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="hidden md:inline text-[10.5px] uppercase tracking-wider text-white/50 mr-1">
              {SITE_TAGLINES.niche}
            </span>
            <span className="hidden md:inline text-white/25">|</span>
            {SOCIAL_LINKS.map((soc) => (
              <a
                key={soc.id}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={soc.label}
                title={`${soc.label} (${soc.handle})`}
                className="inline-flex h-6 w-6 items-center justify-center rounded-sm text-white/85 transition hover:bg-white/15 hover:text-[#F7C325]"
              >
                <SocialIcon id={soc.id} className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Sticky Editorial Navbar */}
      <div className="border-b border-slate-200 bg-white/98 backdrop-blur-md transition-colors dark:border-white/10 dark:bg-[#110B2B]/98">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Transparent Trimmed Logo (Auto light/dark variant — no white box!) */}
          <Link
            href="/"
            className="flex shrink-0 items-center focus:outline-none"
            aria-label="KOMEDIA - Beranda"
          >
            <img
              src="/logo-komedia.png"
              alt="KOMEDIA - Komunikasi Media"
              className="block h-8 w-auto object-contain sm:h-9 lg:h-10 dark:hidden"
            />
            <img
              src="/logo-komedia-dark.png"
              alt="KOMEDIA - Komunikasi Media"
              className="hidden h-8 w-auto object-contain sm:h-9 lg:h-10 dark:block"
            />
          </Link>

          {/* Desktop Single-Row Navigation Menu */}
          <nav
            className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 lg:flex xl:gap-1"
            aria-label="Menu Kategori"
          >
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/?kategori=${cat.slug}#berita-terbaru`}
                className="group relative flex h-16 shrink-0 items-center px-2 text-[12.5px] font-bold text-[#19113B] whitespace-nowrap transition hover:text-[#5338F5] dark:text-white/90 dark:hover:text-[#F7C325] xl:px-3 xl:text-[13px]"
              >
                <span>{cat.name}</span>
                <span
                  className="absolute bottom-0 left-2 right-2 h-[3px] origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100 xl:left-3 xl:right-3"
                  style={{ backgroundColor: cat.hex }}
                />
              </Link>
            ))}

            <span className="mx-1 h-4 w-px shrink-0 bg-slate-300 dark:bg-white/20 xl:mx-1.5" />

            <Link
              href="/tentang"
              className={`relative flex h-16 shrink-0 items-center px-2 text-[12.5px] font-bold whitespace-nowrap transition xl:px-3 xl:text-[13px] ${
                pathname === "/tentang"
                  ? "text-[#5338F5] dark:text-[#F7C325]"
                  : "text-[#19113B]/80 hover:text-[#19113B] dark:text-white/80 dark:hover:text-white"
              }`}
            >
              <span>Tentang</span>
              <span
                className={`absolute bottom-0 left-2 right-2 h-[3px] bg-[#19113B] transition-transform duration-200 dark:bg-[#F7C325] xl:left-3 xl:right-3 ${
                  pathname === "/tentang" ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </Link>
          </nav>

          {/* Right Utilities: Search + Dark Mode + Mobile Toggle */}
          <div className="flex shrink-0 items-center gap-2">
            {/* Desktop Search */}
            <div ref={searchWrapRef} className="relative hidden md:block">
              <form onSubmit={handleSearchSubmit} className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400 dark:text-white/50" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  placeholder="Cari berita..."
                  aria-label="Cari berita"
                  className="h-9 w-36 rounded-sm border border-slate-300 bg-slate-50 pl-8 pr-3 text-xs font-medium text-[#19113B] placeholder:text-slate-400 transition focus:w-52 focus:border-[#19113B] focus:bg-white focus:outline-none dark:border-white/20 dark:bg-white/5 dark:text-white dark:placeholder:text-white/45 dark:focus:border-[#F7C325] dark:focus:bg-[#19113B] xl:w-44"
                />
              </form>

              {/* Live Search Dropdown */}
              {searchFocused && searchQuery.trim().length > 0 && (
                <div className="absolute right-0 mt-1.5 w-80 overflow-hidden rounded-sm border border-slate-200 bg-white shadow-xl dark:border-white/15 dark:bg-[#150E32]">
                  <div className="border-b border-slate-200 bg-slate-50 px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-white/60">
                    Hasil Pencarian ({searchResults.length})
                  </div>
                  {searchResults.length === 0 ? (
                    <div className="px-4 py-6 text-center text-xs text-slate-500 dark:text-white/60">
                      Tidak ditemukan artikel untuk &ldquo;{searchQuery}&rdquo;.
                    </div>
                  ) : (
                    <ul className="divide-y divide-slate-200 dark:divide-white/10">
                      {searchResults.map((item) => {
                        const meta = getCategoryMeta(item.category);
                        return (
                          <li key={item.slug}>
                            <Link
                              href={`/berita/${item.slug}`}
                              onClick={() => {
                                setSearchFocused(false);
                                setSearchQuery("");
                              }}
                              className="flex items-start gap-3 px-3.5 py-3 transition hover:bg-slate-50 dark:hover:bg-white/5"
                            >
                              <img
                                src={item.imageUrl}
                                alt={item.imageAlt}
                                className="h-12 w-16 shrink-0 rounded-sm object-cover"
                              />
                              <div className="min-w-0 flex-1">
                                <span
                                  className="text-[10px] font-extrabold uppercase tracking-wider"
                                  style={{ color: meta.hex }}
                                >
                                  {meta.shortName}
                                </span>
                                <p className="mt-0.5 line-clamp-2 text-xs font-bold leading-snug text-[#19113B] dark:text-white">
                                  {item.title}
                                </p>
                              </div>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                  {searchResults.length > 0 && (
                    <button
                      type="button"
                      onClick={handleSearchSubmit}
                      className="w-full border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-center text-xs font-bold text-[#19113B] transition hover:bg-[#19113B] hover:text-white dark:border-white/10 dark:bg-white/5 dark:text-[#F7C325] dark:hover:bg-[#F7C325] dark:hover:text-[#19113B]"
                    >
                      Lihat semua hasil &ldquo;{searchQuery}&rdquo; →
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Dark Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"
              }
              title={
                theme === "dark" ? "Ganti ke Mode Terang" : "Ganti ke Mode Gelap"
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-slate-300 bg-white text-[#19113B] transition hover:border-[#19113B] hover:bg-[#19113B] hover:text-[#F7C325] dark:border-white/20 dark:bg-white/5 dark:text-[#F7C325] dark:hover:border-[#F7C325] dark:hover:bg-[#F7C325] dark:hover:text-[#19113B]"
            >
              {mounted && theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Buka menu navigasi"
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-slate-300 bg-white text-[#19113B] transition hover:bg-[#19113B] hover:text-white dark:border-white/20 dark:bg-white/5 dark:text-white lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-4 shadow-lg dark:border-white/10 dark:bg-[#110B2B] lg:hidden">
            <form onSubmit={handleSearchSubmit} className="relative mb-4">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-white/50" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari berita, topik, atau reporter..."
                className="h-10 w-full rounded-sm border border-slate-300 bg-slate-50 pl-9 pr-4 text-sm text-[#19113B] placeholder:text-slate-400 focus:border-[#19113B] focus:bg-white focus:outline-none dark:border-white/20 dark:bg-white/5 dark:text-white dark:placeholder:text-white/45"
              />
            </form>

            <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/10 dark:border-white/10">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/?kategori=${cat.slug}#berita-terbaru`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-3 text-sm font-bold text-[#19113B] transition hover:text-[#5338F5] dark:text-white dark:hover:text-[#F7C325]"
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className="h-2.5 w-1"
                      style={{ backgroundColor: cat.hex }}
                    />
                    {cat.name}
                  </span>
                </Link>
              ))}
              <Link
                href="/tentang"
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-sm font-bold text-[#19113B] transition hover:text-[#5338F5] dark:text-[#F7C325]"
              >
                Tentang Redaksi
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              {SOCIAL_LINKS.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={soc.label}
                  className="inline-flex items-center gap-2 rounded-sm border border-slate-200 px-3.5 py-2 text-xs font-bold text-[#19113B] transition hover:bg-[#19113B] hover:text-[#F7C325] dark:border-white/15 dark:text-white"
                >
                  <SocialIcon id={soc.id} className="h-4 w-4" />
                  <span>{soc.label}</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
