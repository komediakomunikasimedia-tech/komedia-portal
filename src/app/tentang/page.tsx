import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Compass, Eye, Palette, Quote, Sparkles, Target, Users } from "lucide-react";
import {
  BRAND_IDENTITY,
  EDITORIAL_PHILOSOPHY,
  TEAM_DIVISIONS,
  VISION_MISSION,
} from "@/data/team";
import { CATEGORIES, SITE_TAGLINES, SOCIAL_LINKS } from "@/lib/categories";
import { SocialIcon } from "@/components/SocialIcons";
import { AnimatedWords, RevealOnScroll } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Tentang Redaksi",
  description:
    "Mengenal KOMEDIA (Komunikasi Media): Stories Beyond the Surface, identitas logo dan warna, visi & misi, 4 rubrik utama, serta susunan lengkap 18 anggota redaksi.",
};

export default function AboutPage() {
  const totalMembers = TEAM_DIVISIONS.reduce(
    (sum, div) =>
      sum + div.groups.reduce((gSum, group) => gSum + group.members.length, 0),
    0
  );

  return (
    <div className="pb-12">
      {/* Playful Editorial Hero Banner (Yellow #F9B825 Base & Navy #1C193F Ink) */}
      <section className="bg-komedia-dots-navy border-b-[3px] border-[#1C193F] bg-[#F9B825] text-[#1C193F] dark:border-[#F9B825]/60 dark:bg-[#1C193F] dark:text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="animate-stagger-up inline-block border-l-[3px] border-[#1C193F] pl-3 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#1C193F] dark:border-[#F9B825] dark:text-[#F9B825]">
                Tentang KOMEDIA &middot; {EDITORIAL_PHILOSOPHY.eyebrow}
              </span>

              <h1 className="mt-4 font-serif text-3xl font-bold leading-[1.14] tracking-[-0.02em] text-[#1C193F] dark:text-[#F9B825] sm:text-5xl">
                <AnimatedWords
                  text={SITE_TAGLINES.primary}
                  baseDelay={60}
                  step={55}
                />
              </h1>

              <p
                className="animate-stagger-up mt-5 max-w-3xl font-serif text-base font-medium leading-relaxed text-[#1C193F]/90 dark:text-white/90 sm:text-lg"
                style={{ animationDelay: "260ms" }}
              >
                {EDITORIAL_PHILOSOPHY.summary}
              </p>

              <div
                className="animate-stagger-up mt-8 flex flex-wrap gap-3"
                style={{ animationDelay: "360ms" }}
              >
                <a
                  href="#struktur-redaksi"
                  className="tactile-btn inline-flex items-center gap-2 rounded-[2px] border-2 border-[#1C193F] bg-[#1C193F] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#F9B825] shadow-[4px_4px_0px_#FFFDF5] hover:bg-[#FFFDF5] hover:text-[#1C193F] dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F] dark:shadow-none dark:hover:bg-white"
                >
                  <Users className="h-4 w-4" />
                  Susunan Redaksi ({totalMembers})
                </a>
                <a
                  href="#identitas-komedia"
                  className="tactile-btn inline-flex items-center gap-2 rounded-[2px] border-2 border-[#1C193F] bg-[#FFFDF5] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#1C193F] hover:bg-[#1C193F] hover:text-[#F9B825] dark:border-white/40 dark:bg-transparent dark:text-white dark:hover:bg-white dark:hover:text-[#1C193F]"
                >
                  <Palette className="h-4 w-4" />
                  Identitas &amp; Filosofi Logo
                </a>
              </div>
            </div>

            <div className="hidden justify-end lg:col-span-4 lg:flex">
              <div className="flex flex-col items-center rounded-2xl border-[3px] border-[#1C193F] bg-[#FFFDF5] p-6 shadow-[8px_8px_0px_#1C193F] dark:border-[#F9B825] dark:bg-[#14122E] dark:shadow-[8px_8px_0px_rgba(249,184,37,0.3)]">
                <img
                  src="/logo-komedia.jpg"
                  alt="Logo KOMEDIA - Komunikasi Media"
                  className="animate-logo-kinetic h-40 w-40 rounded-2xl object-cover ring-2 ring-[#1C193F]"
                />
                <p className="mt-4 text-center font-display text-sm font-extrabold uppercase tracking-[0.18em] text-[#1C193F] dark:text-[#F9B825]">
                  KOMEDIA
                </p>
                <p className="mt-0.5 text-center text-xs font-semibold text-[#1C193F]/75 dark:text-white/75">
                  Komunikasi Media
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gaya Editorial (3 Pilar) */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <RevealOnScroll className="mb-6 flex items-center gap-2.5 border-b-[3px] border-[#1C193F] pb-3 dark:border-[#F9B825]">
          <Compass className="h-5 w-5 text-[#1C193F] dark:text-[#F9B825]" />
          <h2 className="text-xl font-extrabold tracking-tight text-[#1C193F] dark:text-white sm:text-2xl">
            Gaya Editorial &amp; 3 Pilar Utama
          </h2>
        </RevealOnScroll>

        <div className="grid gap-5 md:grid-cols-3">
          {EDITORIAL_PHILOSOPHY.pillars.map((pillar, idx) => (
            <RevealOnScroll key={pillar.title} delay={idx * 70}>
              <div
                className="editorial-card-offset flex h-full flex-col rounded-[2px] border-2 border-[#1C193F] bg-[#FFFDF5] p-6 dark:border-[#F9B825]/40 dark:bg-[#161333]"
                style={{ borderTopWidth: "5px", borderTopColor: pillar.color }}
              >
                <span className="inline-block w-fit rounded-[2px] bg-[#F9B825]/35 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#1C193F] dark:bg-[#F9B825]/20 dark:text-[#F9B825]">
                  {pillar.number}
                </span>
                <h3 className="mt-2.5 font-serif text-lg font-bold text-[#1C193F] dark:text-white">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#1C193F]/80 dark:text-white/75">
                  {pillar.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Identitas & Filosofi Logo/Warna (Tagline "Kita Menyajikan, Audiens Menafsirkan" dipertahankan di sini) */}
      <section
        id="identitas-komedia"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 pt-14 sm:px-6 lg:px-8"
      >
        <RevealOnScroll className="mb-6 flex flex-col gap-1 border-b-[3px] border-[#1C193F] pb-3 dark:border-[#F9B825] sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-2.5">
            <Palette className="h-5 w-5 text-[#1C193F] dark:text-[#F9B825]" />
            <h2 className="text-xl font-extrabold tracking-tight text-[#1C193F] dark:text-white sm:text-2xl">
              Identitas &amp; Filosofi Logo serta Warna
            </h2>
          </div>
          <p className="font-serif text-sm italic text-[#1C193F]/70 dark:text-white/65">
            KOMEDIA (Komunikasi Media)
          </p>
        </RevealOnScroll>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Logo Symbol & Typography Card */}
          <RevealOnScroll className="flex flex-col gap-6 rounded-[2px] border-2 border-[#1C193F] bg-[#FFFDF5] p-6 shadow-[6px_6px_0px_#F9B825] dark:border-[#F9B825]/60 dark:bg-[#161333] dark:shadow-none sm:flex-row sm:items-center sm:p-8 lg:col-span-7">
            <div className="mx-auto shrink-0 sm:mx-0">
              <img
                src="/logo-komedia.jpg"
                alt="Simbol Logo KOMEDIA - Tanda Kutip Gasket Cowboy Rounded"
                className="h-36 w-36 rounded-2xl object-cover ring-2 ring-[#1C193F] sm:h-44 sm:w-44"
              />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#1C193F] bg-[#F9B825] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#1C193F]">
                <Quote className="h-3 w-3" />
                Filosofi Logo
              </span>
              <h3 className="mt-2.5 font-serif text-xl font-bold text-[#1C193F] dark:text-white">
                {BRAND_IDENTITY.logoTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#1C193F]/80 dark:text-white/75">
                {BRAND_IDENTITY.logoDescription}
              </p>
            </div>
          </RevealOnScroll>

          {/* Tagline & Approach Card */}
          <RevealOnScroll
            delay={90}
            className="flex flex-col justify-between gap-5 rounded-[2px] border-[3px] border-[#1C193F] bg-[#F9B825] p-6 text-[#1C193F] shadow-[6px_6px_0px_#1C193F] dark:border-[#F9B825] dark:bg-[#1C193F] dark:text-white dark:shadow-[6px_6px_0px_rgba(249,184,37,0.3)] sm:p-8 lg:col-span-5"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#1C193F] dark:text-[#F9B825]">
                <Sparkles className="h-3.5 w-3.5" />
                Filosofi Tagline
              </span>
              <h3 className="mt-2 font-serif text-xl font-bold italic leading-snug text-[#1C193F] dark:text-[#F9B825]">
                &ldquo;{BRAND_IDENTITY.taglineTitle}&rdquo;
              </h3>
              <p className="mt-2 text-sm font-medium leading-relaxed text-[#1C193F]/85 dark:text-white/80">
                {BRAND_IDENTITY.taglineDescription}
              </p>
            </div>

            <div className="border-t-2 border-[#1C193F]/25 pt-4 dark:border-white/15">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#1C193F]/80 dark:text-[#F9B825]">
                Filosofi Pendekatan
              </span>
              <h4 className="mt-1 font-serif text-lg font-bold text-[#1C193F] dark:text-white">
                {BRAND_IDENTITY.philosophyTitle}
              </h4>
              <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#1C193F]/85 dark:text-white/80">
                {BRAND_IDENTITY.philosophyDescription}
              </p>
            </div>
          </RevealOnScroll>
        </div>

        {/* Color Palette Meaning */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {BRAND_IDENTITY.colors.map((swatch, idx) => (
            <RevealOnScroll key={swatch.hex} delay={idx * 70}>
              <div className="editorial-card-offset flex items-start gap-4 rounded-[2px] border-2 border-[#1C193F] bg-[#FFFDF5] p-5 dark:border-[#F9B825]/45 dark:bg-[#161333]">
                <div
                  className="flex h-20 w-24 shrink-0 flex-col items-center justify-center rounded-lg border-2 border-[#1C193F] text-center shadow-xs"
                  style={{
                    backgroundColor: swatch.hex,
                    color: swatch.textHex,
                  }}
                >
                  <span className="font-mono text-xs font-extrabold tracking-wide">
                    {swatch.hex}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-serif text-base font-bold text-[#1C193F] dark:text-white">
                      {swatch.name}
                    </h3>
                    <span className="rounded-[2px] bg-[#1C193F]/8 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1C193F] dark:bg-white/10 dark:text-white/80">
                      {swatch.role}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#1C193F]/80 dark:text-white/75">
                    {swatch.meaning}
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* 4 Rubrik Utama */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <RevealOnScroll className="mb-6 flex flex-col gap-1 border-b-[3px] border-[#1C193F] pb-3 dark:border-[#F9B825]/60 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-xl font-extrabold tracking-tight text-[#1C193F] dark:text-white sm:text-2xl">
            Empat Rubrik Utama
          </h2>
          <p className="font-serif text-sm italic text-[#1C193F]/65 dark:text-white/60">
            {SITE_TAGLINES.primary}
          </p>
        </RevealOnScroll>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat, idx) => (
            <RevealOnScroll key={cat.slug} delay={idx * 55}>
              <Link
                href={`/?kategori=${cat.slug}#berita-terbaru`}
                className="editorial-card-offset group flex h-full flex-col justify-between rounded-[2px] border-2 border-[#1C193F] bg-[#FFFDF5] p-5 dark:border-[#F9B825]/45 dark:bg-[#161333]"
              >
                <div>
                  <span
                    className={`inline-block rounded-[2px] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${cat.badgeClass}`}
                  >
                    {cat.name}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-[#1C193F]/80 dark:text-white/75">
                    {cat.description}
                  </p>
                </div>
                <span className="mt-4 inline-block text-xs font-extrabold text-[#1C193F] transition group-hover:translate-x-1 dark:text-[#F9B825]">
                  Jelajahi rubrik →
                </span>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Visi & Misi */}
      <section
        id="visi-misi"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 pt-14 sm:px-6 lg:px-8"
      >
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Visi */}
          <RevealOnScroll className="flex flex-col justify-between rounded-[2px] border-[3px] border-[#1C193F] bg-[#F9B825] p-7 text-[#1C193F] shadow-[6px_6px_0px_#1C193F] dark:border-[#F9B825] dark:bg-[#1C193F] dark:text-white dark:shadow-[6px_6px_0px_rgba(249,184,37,0.3)] lg:col-span-5 sm:p-8">
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] bg-[#1C193F] text-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F]">
                <Eye className="h-5 w-5" />
              </span>
              <p className="mt-5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#1C193F]/80 dark:text-[#F9B825]">
                Visi Kami
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold leading-snug sm:text-[26px]">
                {VISION_MISSION.vision}
              </h2>
            </div>

            <div className="mt-8 flex items-center gap-3 border-t-2 border-[#1C193F]/25 pt-5 dark:border-white/15">
              <img
                src="/logo-komedia.jpg"
                alt="KOMEDIA"
                className="h-10 w-10 rounded-lg object-cover ring-2 ring-[#1C193F]"
              />
              <div className="border-l-2 border-[#1C193F]/30 pl-3 dark:border-white/25">
                <span className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#1C193F] dark:text-[#F9B825]">
                  KOMEDIA
                </span>
                <span className="block font-serif text-xs italic text-[#1C193F]/80 dark:text-white/75">
                  {SITE_TAGLINES.primary}
                </span>
              </div>
            </div>
          </RevealOnScroll>

          {/* Misi */}
          <RevealOnScroll
            delay={80}
            className="rounded-[2px] border-2 border-[#1C193F] bg-[#FFFDF5] p-7 dark:border-[#F9B825]/45 dark:bg-[#161333] lg:col-span-7 sm:p-8"
          >
            <div className="flex items-center gap-3 border-b-2 border-[#1C193F] pb-4 dark:border-[#F9B825]/40">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] bg-[#1C193F] text-[#F9B825] dark:bg-[#0F766E] dark:text-white">
                <Target className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#9A6B00] dark:text-[#F9B825]">
                  Langkah Redaksi
                </p>
                <h2 className="text-2xl font-extrabold text-[#1C193F] dark:text-white">
                  Misi KOMEDIA
                </h2>
              </div>
            </div>

            <ul className="mt-2 divide-y divide-[#1C193F]/15 dark:divide-white/10">
              {VISION_MISSION.missions.map((mission, idx) => (
                <li key={idx} className="flex items-start gap-4 py-4">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[2px] border border-[#1C193F] bg-[#F9B825] text-xs font-extrabold text-[#1C193F]">
                    0{idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-[#1C193F]/85 dark:text-white/80">
                    {mission}
                  </p>
                </li>
              ))}
            </ul>
          </RevealOnScroll>
        </div>
      </section>

      {/* Struktur Redaksi (18 Anggota per Divisi & Jabatan) */}
      <section
        id="struktur-redaksi"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 pt-16 sm:px-6 lg:px-8"
      >
        <RevealOnScroll className="mb-8 flex flex-col gap-2 border-b-[3px] border-[#1C193F] pb-3 dark:border-[#F9B825] sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#9A6B00] dark:text-[#F9B825]">
              Komunikasi Media
            </p>
            <h2 className="mt-0.5 text-2xl font-extrabold tracking-tight text-[#1C193F] dark:text-white sm:text-3xl">
              Susunan Redaksi KOMEDIA
            </h2>
          </div>
          <p className="text-sm font-semibold text-[#1C193F]/70 dark:text-white/65">
            {totalMembers} anggota redaksi per divisi &amp; jabatan
          </p>
        </RevealOnScroll>

        <div className="space-y-8">
          {TEAM_DIVISIONS.map((division, dIdx) => {
            const divCount = division.groups.reduce(
              (sum, group) => sum + group.members.length,
              0
            );
            return (
              <RevealOnScroll
                key={division.id}
                delay={dIdx * 60}
                className="rounded-[2px] border-2 border-[#1C193F] bg-[#FFFDF5] p-6 dark:border-[#F9B825]/45 dark:bg-[#161333] sm:p-7"
              >
                <div className="mb-6 border-b-2 border-[#1C193F]/15 pb-4 dark:border-white/10">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`rounded-[2px] border border-[#1C193F]/30 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider ${division.badgeClass}`}
                    >
                      {division.title}
                    </span>
                    <span className="text-xs font-bold text-[#1C193F]/60 dark:text-white/60">
                      {divCount} Anggota
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#1C193F]/75 dark:text-white/70">
                    {division.subtitle}
                  </p>
                </div>

                <div className="space-y-6">
                  {division.groups.map((group) => (
                    <div key={`${division.id}-${group.roleTitle}`}>
                      {division.groups.length > 1 && (
                        <div className="mb-3 flex items-center gap-2">
                          <span
                            className={`rounded-[2px] px-2 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider ${group.badgeClass}`}
                          >
                            {group.roleTitle}
                          </span>
                          <span className="text-[11px] font-bold text-[#1C193F]/45 dark:text-white/45">
                            ({group.members.length})
                          </span>
                        </div>
                      )}

                      <div
                        className={`grid gap-3.5 sm:grid-cols-2 ${
                          group.members.length >= 4
                            ? "lg:grid-cols-4"
                            : "lg:grid-cols-2"
                        }`}
                      >
                        {group.members.map((member) => (
                          <div
                            key={`${division.id}-${member.name}`}
                            className="editorial-card-offset flex items-start gap-3.5 rounded-[2px] border-2 border-[#1C193F]/20 bg-[#FAFAFA] p-4 dark:border-white/15 dark:bg-[#24204F]"
                          >
                            <div
                              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-sm font-extrabold text-white"
                              style={{ backgroundColor: member.accent }}
                            >
                              {member.initials}
                            </div>
                            <div className="min-w-0">
                              <h3 className="text-[15px] font-extrabold leading-snug text-[#1C193F] dark:text-white">
                                {member.name}
                              </h3>
                              <p className="mt-0.5 text-xs font-bold leading-snug text-[#9A6B00] dark:text-[#F9B825]">
                                {member.role}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </section>

      {/* Social Media Hub (Official Instagram & TikTok @portalkomedia) */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <RevealOnScroll className="border-t-[3px] border-[#1C193F] pt-8 dark:border-[#F9B825]">
          <div className="text-center">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#9A6B00] dark:text-[#F9B825]">
              Kanal Resmi
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#1C193F] dark:text-white">
              Ikuti KOMEDIA di Instagram &amp; TikTok
            </h2>
            <p className="mx-auto mt-2 max-w-lg font-serif text-sm italic text-[#1C193F]/70 dark:text-white/65">
              {SITE_TAGLINES.primary} — hadir juga dalam format karusel dan
              video pendek.
            </p>
          </div>

          <div className="mx-auto mt-7 grid max-w-2xl gap-4 sm:grid-cols-2">
            {SOCIAL_LINKS.map((soc) => (
              <a
                key={soc.id}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-card-offset group flex items-center gap-4 rounded-[2px] border-2 border-[#1C193F] bg-[#F9B825] px-6 py-5 text-[#1C193F] hover:bg-[#1C193F] hover:text-[#F9B825] dark:border-[#F9B825] dark:bg-[#161333] dark:text-white dark:hover:bg-[#F9B825] dark:hover:text-[#1C193F]"
              >
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#1C193F] text-[#F9B825] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#F9B825] group-hover:text-[#1C193F] dark:bg-[#F9B825] dark:text-[#1C193F] dark:group-hover:bg-[#1C193F] dark:group-hover:text-[#F9B825]">
                  <SocialIcon id={soc.id} className="h-6 w-6" />
                </span>
                <div className="min-w-0 text-left">
                  <span className="block font-serif text-lg font-bold">
                    {soc.label}
                  </span>
                  <span className="block text-xs font-semibold opacity-80">
                    {soc.handle}
                  </span>
                </div>
                <span className="ml-auto text-sm font-extrabold opacity-75 transition-transform duration-200 group-hover:translate-x-1 group-hover:opacity-100">
                  →
                </span>
              </a>
            ))}
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
}
