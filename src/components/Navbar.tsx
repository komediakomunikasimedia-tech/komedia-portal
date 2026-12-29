"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, Moon, Search, Sun } from "lucide-react";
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
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchTapKey, setSearchTapKey] = useState(0);
  const [themeTapKey, setThemeTapKey] = useState(0);

  const searchWrapRef = useRef<HTMLDivElement>(null);
  const desktopInputRef = useRef<HTMLInputElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);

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
        if (!searchQuery.trim()) {
          setSearchOpen(false);
        }
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setSearchFocused(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [searchQuery]);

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

  const handleSearchIconClick = () => {
    setSearchTapKey((k) => k + 1);
    if (!searchOpen) {
      setSearchOpen(true);
      setSearchFocused(true);
      requestAnimationFrame(() => {
        desktopInputRef.current?.focus();
      });
    } else if (searchQuery.trim()) {
      setSearchFocused(false);
      router.push(`/?q=${encodeURIComponent(searchQuery.trim())}#berita-terbaru`);
    } else {
      setSearchOpen(false);
      setSearchFocused(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      setSearchTapKey((k) => k + 1);
      mobileInputRef.current?.focus();
      return;
    }
    setSearchTapKey((k) => k + 1);
    setSearchFocused(false);
    setSearchOpen(false);
    setMobileOpen(false);
    router.push(`/?q=${encodeURIComponent(trimmed)}#berita-terbaru`);
  };

  const handleThemeClick = () => {
    setThemeTapKey((k) => k + 1);
    toggleTheme();
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Utility Bar */}
      <div className="border-b border-[#F9B825]/30 bg-[#1C193F] text-white/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-[11px] sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="font-extrabold tracking-[0.16em] uppercase text-[#F9B825]">
              KOMEDIA
            </span>
            <span className="text-white/25" aria-hidden="true">
              /
            </span>
            <span className="hidden font-serif italic text-[11.5px] tracking-wide text-white/85 sm:inline">
              {SITE_TAGLINES.combined}
            </span>
            <span className="font-serif italic text-[11px] text-white/85 sm:hidden">
              {SITE_TAGLINES.primary}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="mr-1 hidden text-[10px] font-semibold uppercase tracking-[0.14em] text-white/60 md:inline">
              Komunikasi Media
            </span>
            <span
              className="hidden h-3 w-px bg-white/20 md:inline-block"
              aria-hidden="true"
            />
            {SOCIAL_LINKS.map((soc) => (
              <a
                key={soc.id}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={soc.label}
                title={`${soc.label} (${soc.handle})`}
                className="tactile-icon group inline-flex h-6 w-6 items-center justify-center rounded-sm text-white/85 hover:bg-white/15 hover:text-[#F9B825] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F9B825]"
              >
                <SocialIcon
                  id={soc.id}
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Sticky Editorial Navbar */}
      <div className="relative border-b-2 border-[#1C193F] bg-[#FAF7F2]/96 backdrop-blur-md transition-colors dark:border-[#F9B825]/60 dark:bg-[#14122E]/96">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[68px] lg:px-8">
          {/* New Official Logo + Wordmark */}
          <Link
            href="/"
            className="tactile-btn flex shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F9B825]"
            aria-label="KOMEDIA - Beranda"
          >
            <img
              src="/logo-komedia.jpg"
              alt="Logo KOMEDIA - Komunikasi Media"
              className="h-9 w-9 shrink-0 rounded-lg object-cover ring-1 ring-[#1C193F]/15 sm:h-10 sm:w-10 dark:ring-[#F9B825]/40"
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[17px] font-extrabold tracking-[0.06em] text-[#1C193F] dark:text-white sm:text-[18px]">
                KOMEDIA
              </span>
              <span className="mt-0.5 text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#1C193F]/65 dark:text-[#F9B825]/90">
                Komunikasi Media
              </span>
            </span>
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
                className="group relative flex h-[68px] shrink-0 items-center px-2.5 text-[11.5px] font-bold uppercase tracking-[0.05em] text-[#1C193F] whitespace-nowrap transition-colors hover:text-[#1C193F] active:scale-[0.97] dark:text-white/90 dark:hover:text-[#F9B825] xl:px-3.5 xl:text-[12px]"
              >
                <span>{cat.name}</span>
                <span
                  className="absolute bottom-0 left-2.5 right-2.5 h-[3px] origin-left scale-x-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 xl:left-3.5 xl:right-3.5"
                  style={{ backgroundColor: "#F9B825" }}
                />
              </Link>
            ))}

            <span
              className="mx-1.5 h-4 w-px shrink-0 bg-[#1C193F]/20 dark:bg-white/20"
              aria-hidden="true"
            />

            <Link
              href="/tentang"
              className={`group relative flex h-[68px] shrink-0 items-center px-2.5 text-[11.5px] font-bold uppercase tracking-[0.05em] whitespace-nowrap transition-colors active:scale-[0.97] xl:px-3.5 xl:text-[12px] ${
                pathname === "/tentang"
                  ? "text-[#1C193F] dark:text-[#F9B825]"
                  : "text-[#1C193F]/80 hover:text-[#1C193F] dark:text-white/80 dark:hover:text-[#F9B825]"
              }`}
            >
              <span>Tentang</span>
              <span
                className={`absolute bottom-0 left-2.5 right-2.5 h-[3px] origin-left bg-[#F9B825] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] xl:left-3.5 xl:right-3.5 ${
                  pathname === "/tentang"
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </Link>
          </nav>

          {/* Right Utilities: Interactive Search + Theme + Morphing Hamburger */}
          <div className="flex shrink-0 items-center gap-2">
            {/* Desktop Expanding Search */}
            <div ref={searchWrapRef} className="relative hidden md:flex md:items-center">
              <form
                onSubmit={handleSearchSubmit}
                className={`flex items-center overflow-hidden border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  searchOpen
                    ? "w-56 border-[#1C193F] bg-white dark:border-[#F9B825] dark:bg-[#1C193F] xl:w-64"
                    : "w-9 border-[#1C193F]/25 bg-transparent hover:border-[#1C193F] dark:border-white/25 dark:hover:border-[#F9B825]"
                }`}
              >
                <button
                  type="button"
                  onClick={handleSearchIconClick}
                  aria-label={searchOpen ? "Cari artikel" : "Buka pencarian"}
                  title="Cari berita"
                  className="tactile-icon flex h-9 w-9 shrink-0 items-center justify-center text-[#1C193F] hover:text-[#B45309] dark:text-white dark:hover:text-[#F9B825]"
                >
                  <span key={searchTapKey} className="inline-flex animate-icon-tap">
                    <Search className="h-4 w-4" strokeWidth={2.2} />
                  </span>
                </button>
                <input
                  ref={desktopInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  onFocus={() => setSearchFocused(true)}
                  placeholder="Cari cerita, topik..."
                  aria-label="Cari berita"
                  tabIndex={searchOpen ? 0 : -1}
                  className={`h-9 bg-transparent pr-3 text-xs font-medium text-[#1C193F] placeholder:text-[#1C193F]/45 focus:outline-none dark:text-white dark:placeholder:text-white/45 transition-all duration-200 ${
                    searchOpen ? "w-full opacity-100" : "w-0 opacity-0 pointer-events-none"
                  }`}
                />
              </form>

              {/* Live Search Dropdown */}
              {searchOpen && searchFocused && searchQuery.trim().length > 0 && (
                <div className="animate-dropdown-in absolute right-0 top-full mt-2 w-80 overflow-hidden border border-[#1C193F] bg-[#FAF7F2] shadow-lg dark:border-[#F9B825]/50 dark:bg-[#161333] sm:w-96">
                  <div className="flex items-center justify-between border-b border-[#1C193F]/15 bg-[#1C193F]/5 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#1C193F]/70 dark:border-white/10 dark:bg-white/5 dark:text-white/65">
                    <span>Hasil Pencarian</span>
                    <span className="tabular-nums">{searchResults.length} artikel</span>
                  </div>
                  {searchResults.length === 0 ? (
                    <div className="px-4 py-6 text-center font-serif text-sm italic text-[#1C193F]/60 dark:text-white/60">
                      Tidak ditemukan tulisan untuk &ldquo;{searchQuery}&rdquo;.
                    </div>
                  ) : (
                    <ul className="divide-y divide-[#1C193F]/10 dark:divide-white/10">
                      {searchResults.map((item) => {
                        const meta = getCategoryMeta(item.category);
                        return (
                          <li key={item.slug}>
                            <Link
                              href={`/berita/${item.slug}`}
                              onClick={() => {
                                setSearchFocused(false);
                                setSearchOpen(false);
                                setSearchQuery("");
                              }}
                              className="group flex items-start gap-3.5 px-4 py-3 transition-colors hover:bg-[#1C193F]/[0.04] active:bg-[#1C193F]/[0.08] dark:hover:bg-white/5"
                            >
                              <div className="editorial-photo-frame h-14 w-20 shrink-0">
                                <img
                                  src={item.imageUrl}
                                  alt={item.imageAlt}
                                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <span
                                  className={`text-[10px] font-extrabold uppercase tracking-[0.1em] ${meta.textClass}`}
                                >
                                  {meta.shortName}
                                </span>
                                <p className="mt-0.5 line-clamp-2 font-serif text-[13px] font-bold leading-snug text-[#1C193F] dark:text-white">
                                  <span className="editorial-headline-link editorial-headline-link-sm">
                                    {item.title}
                                  </span>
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
                      className="tactile-btn w-full border-t border-[#1C193F]/15 bg-[#1C193F] px-4 py-2.5 text-center text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#F9B825] hover:bg-[#F9B825] hover:text-[#1C193F]"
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
              onClick={handleThemeClick}
              aria-label={
                theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"
              }
              title={
                theme === "dark" ? "Ganti ke Mode Terang" : "Ganti ke Mode Gelap"
              }
              className="tactile-icon inline-flex h-9 w-9 items-center justify-center border border-[#1C193F]/25 bg-transparent text-[#1C193F] hover:border-[#1C193F] hover:bg-[#1C193F] hover:text-[#F9B825] dark:border-white/25 dark:text-[#F9B825] dark:hover:border-[#F9B825] dark:hover:bg-[#F9B825] dark:hover:text-[#1C193F]"
            >
              <span key={themeTapKey} className="inline-flex animate-pop-in">
                {mounted && theme === "dark" ? (
                  <Sun className="h-4 w-4" strokeWidth={2.2} />
                ) : (
                  <Moon className="h-4 w-4" strokeWidth={2.2} />
                )}
              </span>
            </button>

            {/* Morphing Hamburger Menu Button (3 lines -> X) */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className={`tactile-btn inline-flex h-9 w-9 items-center justify-center border lg:hidden ${
                mobileOpen
                  ? "border-[#1C193F] bg-[#1C193F] text-[#F9B825] dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F]"
                  : "border-[#1C193F]/25 bg-transparent text-[#1C193F] hover:border-[#1C193F] hover:bg-[#1C193F] hover:text-white dark:border-white/25 dark:text-white dark:hover:border-[#F9B825]"
              }`}
            >
              <span className="relative block h-4 w-[18px]" aria-hidden="true">
                <span
                  className="hamburger-line top-1/2 -mt-px"
                  style={{
                    transform: mobileOpen
                      ? "translateY(0) rotate(45deg)"
                      : "translateY(-6px) rotate(0deg)",
                  }}
                />
                <span
                  className="hamburger-line top-1/2 -mt-px"
                  style={{
                    opacity: mobileOpen ? 0 : 1,
                    transform: mobileOpen ? "scaleX(0)" : "scaleX(1)",
                  }}
                />
                <span
                  className="hamburger-line top-1/2 -mt-px"
                  style={{
                    transform: mobileOpen
                      ? "translateY(0) rotate(-45deg)"
                      : "translateY(6px) rotate(0deg)",
                  }}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Smooth Sliding Mobile Navigation Drawer */}
        <div
          id="mobile-nav-drawer"
          className="drawer-panel absolute inset-x-0 top-full border-b-2 border-[#1C193F] bg-[#FAF7F2] shadow-xl dark:border-[#F9B825]/60 dark:bg-[#14122E] lg:hidden"
          data-open={mobileOpen ? "true" : "false"}
          aria-hidden={!mobileOpen}
          style={{
            pointerEvents: mobileOpen ? "auto" : "none",
            visibility: mobileOpen ? "visible" : "hidden",
            transitionProperty: "grid-template-rows, opacity, visibility",
            transitionDuration: mobileOpen ? "340ms, 240ms, 0ms" : "300ms, 200ms, 300ms",
          }}
        >
          <div className="drawer-panel-inner">
            <div className="px-4 pb-6 pt-4 sm:px-6">
              {/* Mobile Search */}
              <form
                onSubmit={handleSearchSubmit}
                className="relative mb-5 flex items-center border border-[#1C193F]/30 bg-white focus-within:border-[#1C193F] dark:border-white/25 dark:bg-white/5 dark:focus-within:border-[#F9B825]"
              >
                <input
                  ref={mobileInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari cerita, topik, atau reporter..."
                  className="h-11 w-full bg-transparent pl-3.5 pr-2 text-sm text-[#1C193F] placeholder:text-[#1C193F]/45 focus:outline-none dark:text-white dark:placeholder:text-white/45"
                  tabIndex={mobileOpen ? 0 : -1}
                />
                <button
                  type="submit"
                  aria-label="Cari"
                  className="tactile-icon flex h-11 w-11 shrink-0 items-center justify-center text-[#1C193F] hover:text-[#B45309] dark:text-[#F9B825]"
                  tabIndex={mobileOpen ? 0 : -1}
                >
                  <Search className="h-4 w-4" strokeWidth={2.3} />
                </button>
              </form>

              {/* Editorial Rubric Menu */}
              <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#1C193F]/50 dark:text-white/50">
                Empat Rubrik Utama
              </p>
              <nav
                className="divide-y divide-[#1C193F]/12 border-y border-[#1C193F]/20 dark:divide-white/10 dark:border-white/15"
                aria-label="Menu Mobile"
              >
                {CATEGORIES.map((cat, idx) => (
                  <Link
                    key={cat.slug}
                    href={`/?kategori=${cat.slug}#berita-terbaru`}
                    onClick={() => setMobileOpen(false)}
                    tabIndex={mobileOpen ? 0 : -1}
                    style={{
                      transitionDelay: mobileOpen ? `${idx * 40 + 60}ms` : "0ms",
                    }}
                    className={`group flex items-center justify-between py-3.5 transition-all duration-300 active:translate-x-1 ${
                      mobileOpen
                        ? "translate-x-0 opacity-100"
                        : "-translate-x-2 opacity-0"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`h-4 w-1 shrink-0 transition-transform duration-200 group-hover:scale-y-125 ${cat.dotClass}`}
                      />
                      <span className="font-serif text-[17px] font-bold text-[#1C193F] transition-colors group-hover:text-[#1C193F] dark:text-white dark:group-hover:text-[#F9B825]">
                        <span className="editorial-headline-link editorial-headline-link-sm">
                          {cat.name}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#1C193F]/40 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F9B825] dark:text-white/40 dark:group-hover:text-[#F9B825]" />
                  </Link>
                ))}
                <Link
                  href="/tentang"
                  onClick={() => setMobileOpen(false)}
                  tabIndex={mobileOpen ? 0 : -1}
                  style={{
                    transitionDelay: mobileOpen ? "220ms" : "0ms",
                  }}
                  className={`group flex items-center justify-between py-3.5 transition-all duration-300 active:translate-x-1 ${
                    mobileOpen
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-2 opacity-0"
                  }`}
                >
                  <span className="font-serif text-[17px] font-bold text-[#1C193F] transition-colors group-hover:text-[#B45309] dark:text-[#F9B825]">
                    <span className="editorial-headline-link editorial-headline-link-sm">
                      Tentang Redaksi
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#1C193F]/40 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 dark:text-[#F9B825]/60" />
                </Link>
              </nav>

              {/* Social Links */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <span className="font-serif text-xs italic text-[#1C193F]/60 dark:text-white/55">
                  {SITE_TAGLINES.primary}
                </span>
                <div className="flex items-center gap-2">
                  {SOCIAL_LINKS.map((soc) => (
                    <a
                      key={soc.id}
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={soc.label}
                      tabIndex={mobileOpen ? 0 : -1}
                      className="tactile-btn inline-flex items-center gap-2 border border-[#1C193F]/25 bg-white px-3 py-1.5 text-xs font-bold text-[#1C193F] hover:border-[#F9B825] hover:bg-[#F9B825] hover:text-[#1C193F] dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:border-[#F9B825] dark:hover:bg-[#F9B825] dark:hover:text-[#1C193F]"
                    >
                      <SocialIcon id={soc.id} className="h-3.5 w-3.5" />
                      <span>{soc.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle click-away backdrop when mobile drawer is open */}
      <div
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 -z-10 bg-[#0E0C22]/45 backdrop-blur-[1px] transition-opacity duration-300 lg:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />
    </header>
  );
}
