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

export const metadata: Metadata = {
  title: "Tentang Redaksi",
  description:
    "Mengenal KOMEDIA (Komunikasi Media): tagline Kita Menyajikan, Audiens Menafsirkan, filosofi Stories Beyond the Surface, identitas logo dan warna, visi & misi, 4 rubrik utama, serta susunan lengkap 18 anggota redaksi.",
};

export default function AboutPage() {
  const totalMembers = TEAM_DIVISIONS.reduce(
    (sum, div) =>
      sum + div.groups.reduce((gSum, group) => gSum + group.members.length, 0),
    0
  );

  return (
    <div className="pb-12">
      {/* Editorial Hero Banner */}
      <section className="border-b-4 border-[#F9B825] bg-[#1C193F] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-block border-l-2 border-[#F9B825] pl-3 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#F9B825]">
                Tentang KOMEDIA &middot; {EDITORIAL_PHILOSOPHY.eyebrow}
              </span>

              <h1 className="mt-4 font-serif text-3xl font-bold leading-[1.16] tracking-[-0.02em] sm:text-5xl">
                <span className="block italic font-semibold text-[#F9B825]">
                  {SITE_TAGLINES.primary}
                </span>
                <span className="mt-1.5 block text-2xl font-bold text-white sm:text-3xl">
                  {SITE_TAGLINES.secondary}
                </span>
              </h1>

              <p className="mt-5 max-w-3xl font-serif text-base leading-relaxed text-white/90 sm:text-lg">
                {EDITORIAL_PHILOSOPHY.summary}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#struktur-redaksi"
                  className="tactile-btn inline-flex items-center gap-2 rounded-[2px] bg-[#F9B825] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#1C193F] hover:bg-white"
                >
                  <Users className="h-4 w-4" />
                  Susunan Redaksi ({totalMembers})
                </a>
                <a
                  href="#identitas-komedia"
                  className="tactile-btn inline-flex items-center gap-2 rounded-[2px] border border-white/30 px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-white hover:text-[#1C193F]"
                >
                  <Palette className="h-4 w-4" />
                  Identitas &amp; Filosofi Logo
                </a>
              </div>
            </div>

            <div className="hidden justify-end lg:col-span-4 lg:flex">
              <div className="flex flex-col items-center rounded-2xl border border-[#F9B825]/35 bg-white/5 p-6 backdrop-blur-xs">
                <img
                  src="/logo-komedia.jpg"
                  alt="Logo KOMEDIA - Komunikasi Media"
                  className="h-40 w-40 rounded-2xl object-cover shadow-xl ring-2 ring-[#F9B825]/60"
                />
                <p className="mt-4 text-center font-display text-sm font-extrabold uppercase tracking-[0.18em] text-[#F9B825]">
                  KOMEDIA
                </p>
                <p className="mt-0.5 text-center text-xs text-white/75">
                  Komunikasi Media
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gaya Editorial (3 Pilar) */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center gap-2.5 border-b-2 border-[#1C193F] pb-3 dark:border-[#F9B825]">
          <Compass className="h-5 w-5 text-[#F9B825]" />
          <h2 className="text-xl font-extrabold tracking-tight text-[#1C193F] dark:text-white sm:text-2xl">
            Gaya Editorial &amp; 3 Pilar Utama
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {EDITORIAL_PHILOSOPHY.pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="flex flex-col rounded-sm border border-slate-200 bg-white p-6 shadow-xs dark:border-white/10 dark:bg-[#161333]"
              style={{ borderTopWidth: "4px", borderTopColor: pillar.color }}
            >
              <span className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#9A6B00] dark:text-[#F9B825]">
                {pillar.number}
              </span>
              <h3 className="mt-1.5 font-serif text-lg font-bold text-[#1C193F] dark:text-white">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-white/75">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Identitas & Filosofi Logo/Warna */}
      <section
        id="identitas-komedia"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 pt-14 sm:px-6 lg:px-8"
      >
        <div className="mb-6 flex flex-col gap-1 border-b-2 border-[#1C193F] pb-3 dark:border-[#F9B825] sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-2.5">
            <Palette className="h-5 w-5 text-[#F9B825]" />
            <h2 className="text-xl font-extrabold tracking-tight text-[#1C193F] dark:text-white sm:text-2xl">
              Identitas &amp; Filosofi Logo serta Warna
            </h2>
          </div>
          <p className="font-serif text-sm italic text-slate-500 dark:text-white/60">
            KOMEDIA (Komunikasi Media)
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Logo Symbol & Typography Card */}
          <div className="flex flex-col gap-6 rounded-sm border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#161333] sm:flex-row sm:items-center sm:p-8 lg:col-span-7">
            <div className="mx-auto shrink-0 sm:mx-0">
              <img
                src="/logo-komedia.jpg"
                alt="Simbol Logo KOMEDIA - Tanda Kutip Gasket Cowboy Rounded"
                className="h-36 w-36 rounded-2xl object-cover shadow-md ring-2 ring-[#1C193F]/10 sm:h-44 sm:w-44 dark:ring-[#F9B825]/40"
              />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#F9B825]/25 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#1C193F] dark:bg-[#F9B825]/20 dark:text-[#F9B825]">
                <Quote className="h-3 w-3" />
                Filosofi Logo
              </span>
              <h3 className="mt-2.5 font-serif text-xl font-bold text-[#1C193F] dark:text-white">
                {BRAND_IDENTITY.logoTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-white/75">
                {BRAND_IDENTITY.logoDescription}
              </p>
            </div>
          </div>

          {/* Tagline & Approach Card */}
          <div className="flex flex-col justify-between gap-5 rounded-sm border-t-4 border-[#F9B825] bg-[#1C193F] p-6 text-white sm:p-8 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#F9B825]">
                <Sparkles className="h-3.5 w-3.5" />
                Tagline Resmi
              </span>
              <h3 className="mt-2 font-serif text-xl font-bold italic leading-snug text-[#F9B825]">
                &ldquo;{BRAND_IDENTITY.taglineTitle}&rdquo;
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                {BRAND_IDENTITY.taglineDescription}
              </p>
            </div>

            <div className="border-t border-white/15 pt-4">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#F9B825]">
                Filosofi Pendekatan
              </span>
              <h4 className="mt-1 font-serif text-lg font-bold text-white">
                {BRAND_IDENTITY.philosophyTitle}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-white/80">
                {BRAND_IDENTITY.philosophyDescription}
              </p>
            </div>
          </div>
        </div>

        {/* Color Palette Meaning */}
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {BRAND_IDENTITY.colors.map((swatch) => (
            <div
              key={swatch.hex}
              className="flex items-start gap-4 rounded-sm border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#161333]"
            >
              <div
                className="flex h-20 w-24 shrink-0 flex-col items-center justify-center rounded-lg border border-black/10 text-center shadow-xs"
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
                  <span className="rounded-sm bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:bg-white/10 dark:text-white/75">
                    {swatch.role}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-white/75">
                  {swatch.meaning}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4 Rubrik Utama */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-1 border-b-2 border-[#1C193F] pb-3 dark:border-white/20 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-xl font-extrabold tracking-tight text-[#1C193F] dark:text-white sm:text-2xl">
            Empat Rubrik Utama
          </h2>
          <p className="font-serif text-sm italic text-slate-500 dark:text-white/60">
            Fokus liputan: {SITE_TAGLINES.secondary}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/?kategori=${cat.slug}#berita-terbaru`}
              className="group rounded-sm border border-slate-200 bg-[#FDFBF7] p-5 transition hover:border-[#F9B825] dark:border-white/10 dark:bg-[#161333] dark:hover:border-[#F9B825]"
            >
              <span
                className={`inline-block rounded-sm px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${cat.badgeClass}`}
              >
                {cat.name}
              </span>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-white/75">
                {cat.description}
              </p>
              <span className="mt-3 inline-block text-xs font-bold text-[#1C193F] transition group-hover:translate-x-1 dark:text-[#F9B825]">
                Jelajahi rubrik →
              </span>
            </Link>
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
          <div className="flex flex-col justify-between rounded-sm bg-[#1C193F] p-7 text-white lg:col-span-5 sm:p-8">
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#F9B825] text-[#1C193F]">
                <Eye className="h-5 w-5" />
              </span>
              <p className="mt-5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#F9B825]">
                Visi Kami
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold leading-snug sm:text-[26px]">
                {VISION_MISSION.vision}
              </h2>
            </div>

            <div className="mt-8 flex items-center gap-3 border-t border-white/15 pt-5">
              <img
                src="/logo-komedia.jpg"
                alt="KOMEDIA"
                className="h-9 w-9 rounded-lg object-cover ring-1 ring-white/25"
              />
              <div className="border-l border-white/20 pl-3">
                <span className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#F9B825]">
                  KOMEDIA
                </span>
                <span className="block font-serif text-xs italic text-white/75">
                  {SITE_TAGLINES.secondary}
                </span>
              </div>
            </div>
          </div>

          {/* Misi */}
          <div className="rounded-sm border border-slate-200 bg-white p-7 dark:border-white/10 dark:bg-[#161333] lg:col-span-7 sm:p-8">
            <div className="flex items-center gap-3 border-b border-slate-200 pb-4 dark:border-white/10">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#0F766E] text-white">
                <Target className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#5EEAD4]">
                  Langkah Redaksi
                </p>
                <h2 className="text-2xl font-extrabold text-[#1C193F] dark:text-white">
                  Misi KOMEDIA
                </h2>
              </div>
            </div>

            <ul className="mt-2 divide-y divide-slate-200 dark:divide-white/10">
              {VISION_MISSION.missions.map((mission, idx) => (
                <li key={idx} className="flex items-start gap-4 py-4">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-[#1C193F] text-xs font-extrabold text-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F]">
                    0{idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-white/80">
                    {mission}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Struktur Redaksi */}
      <section
        id="struktur-redaksi"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 pt-16 sm:px-6 lg:px-8"
      >
        <div className="mb-8 flex flex-col gap-2 border-b-2 border-[#1C193F] pb-3 dark:border-[#F9B825] sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#9A6B00] dark:text-[#F9B825]">
              Komunikasi Media
            </p>
            <h2 className="mt-0.5 text-2xl font-extrabold tracking-tight text-[#1C193F] dark:text-white sm:text-3xl">
              Susunan Redaksi KOMEDIA
            </h2>
          </div>
          <p className="text-sm font-medium text-slate-500 dark:text-white/60">
            {totalMembers} anggota redaksi per divisi &amp; jabatan
          </p>
        </div>

        <div className="space-y-8">
          {TEAM_DIVISIONS.map((division) => {
            const divCount = division.groups.reduce(
              (sum, group) => sum + group.members.length,
              0
            );
            return (
              <div
                key={division.id}
                className="rounded-sm border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#161333] sm:p-7"
                style={{
                  borderTopWidth: "4px",
                  borderTopColor: division.accentHex,
                }}
              >
                <div className="mb-6 border-b border-slate-200 pb-4 dark:border-white/10">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`rounded-sm px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider ${division.badgeClass}`}
                    >
                      {division.title}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 dark:text-white/55">
                      {divCount} Anggota
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 dark:text-white/70">
                    {division.subtitle}
                  </p>
                </div>

                <div className="space-y-6">
                  {division.groups.map((group) => (
                    <div key={`${division.id}-${group.roleTitle}`}>
                      {division.groups.length > 1 && (
                        <div className="mb-3 flex items-center gap-2">
                          <span
                            className={`rounded-sm px-2 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider ${group.badgeClass}`}
                          >
                            {group.roleTitle}
                          </span>
                          <span className="text-[11px] font-medium text-slate-400 dark:text-white/45">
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
                            className="flex items-start gap-3.5 rounded-sm border border-slate-200 bg-slate-50 p-4 transition hover:border-[#F9B825] dark:border-white/10 dark:bg-[#24204F] dark:hover:border-[#F9B825]"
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
                              <p className="mt-0.5 text-xs font-semibold leading-snug text-[#9A6B00] dark:text-[#F9B825]">
                                {member.role}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Social Media Hub (Instagram & TikTok) */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="border-t-2 border-[#1C193F] pt-8 dark:border-[#F9B825]">
          <div className="text-center">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#9A6B00] dark:text-[#F9B825]">
              Kanal Resmi
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#1C193F] dark:text-white">
              Ikuti KOMEDIA di Instagram &amp; TikTok
            </h2>
            <p className="mx-auto mt-2 max-w-lg font-serif text-sm italic text-slate-500 dark:text-white/65">
              {SITE_TAGLINES.combined} — hadir juga dalam format karusel dan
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
                className="tactile-btn group flex items-center gap-4 rounded-[2px] border border-[#1C193F]/20 bg-white px-6 py-5 hover:border-[#1C193F] hover:bg-[#1C193F] hover:text-white dark:border-white/10 dark:bg-[#161333] dark:hover:border-[#F9B825] dark:hover:bg-[#F9B825] dark:hover:text-[#1C193F]"
              >
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#1C193F] text-[#F9B825] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#F9B825] group-hover:text-[#1C193F] dark:bg-white/10 dark:group-hover:bg-[#1C193F] dark:group-hover:text-[#F9B825]">
                  <SocialIcon id={soc.id} className="h-6 w-6" />
                </span>
                <div className="min-w-0 text-left">
                  <span className="block font-serif text-lg font-bold">
                    {soc.label}
                  </span>
                  <span className="block text-xs opacity-70">{soc.handle}</span>
                </div>
                <span className="ml-auto text-sm font-bold opacity-60 transition-transform duration-200 group-hover:translate-x-1 group-hover:opacity-100">
                  →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
