import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Compass, Eye, Target, Users } from "lucide-react";
import {
  EDITORIAL_PHILOSOPHY,
  TEAM_DIVISIONS,
  VISION_MISSION,
} from "@/data/team";
import { CATEGORIES, SITE_TAGLINES, SOCIAL_LINKS } from "@/lib/categories";
import { SocialIcon } from "@/components/SocialIcons";

export const metadata: Metadata = {
  title: "Tentang Redaksi",
  description:
    "Mengenal filosofi Stories Behind Headline & Fresh Perspectives, visi & misi, 4 rubrik utama, susunan lengkap redaksi Kelompok Media Konvergensi, serta Instagram & TikTok resmi KOMEDIA.",
};

export default function AboutPage() {
  const totalMembers = TEAM_DIVISIONS.reduce(
    (sum, div) => sum + div.members.length,
    0
  );

  return (
    <div className="pb-12">
      {/* Editorial Hero Banner */}
      <section className="border-b-4 border-[#F7C325] bg-[#19113B] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <span className="inline-block border-l-2 border-[#F7C325] pl-3 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#F7C325]">
              Tentang KOMEDIA &middot; {EDITORIAL_PHILOSOPHY.eyebrow}
            </span>

            <h1 className="mt-4 font-serif text-3xl font-bold leading-[1.15] tracking-[-0.02em] sm:text-5xl">
              <span className="italic font-semibold text-[#F7C325]">
                {SITE_TAGLINES.primary}
              </span>
              <span className="mx-2 text-white/35">&amp;</span>
              <span>{SITE_TAGLINES.secondary}.</span>
            </h1>

            <p className="mt-5 font-serif text-base leading-relaxed text-white/85 sm:text-lg">
              {EDITORIAL_PHILOSOPHY.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#struktur-redaksi"
                className="tactile-btn inline-flex items-center gap-2 rounded-[2px] bg-[#F7C325] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#19113B] hover:bg-white"
              >
                <Users className="h-4 w-4" />
                Susunan Redaksi ({totalMembers})
              </a>
              <Link
                href="/"
                className="tactile-btn inline-flex items-center gap-2 rounded-[2px] border border-white/30 px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-white hover:text-[#19113B]"
              >
                Baca Cerita Terbaru
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Filosofi & Dua Nilai Utama */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center gap-2.5 border-b-2 border-[#19113B] pb-3 dark:border-[#F7C325]">
          <Compass className="h-5 w-5 text-[#5338F5] dark:text-[#F7C325]" />
          <h2 className="text-xl font-extrabold tracking-tight text-[#19113B] dark:text-white sm:text-2xl">
            Gaya Editorial &amp; Nilai Utama
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EDITORIAL_PHILOSOPHY.pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-sm border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#150E32]"
              style={{ borderTopWidth: "4px", borderTopColor: pillar.color }}
            >
              <h3 className="text-base font-extrabold text-[#19113B] dark:text-white">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-white/75">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4 Rubrik Utama */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-1 border-b-2 border-[#19113B] pb-3 dark:border-white/20 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-xl font-extrabold tracking-tight text-[#19113B] dark:text-white sm:text-2xl">
            Empat Rubrik Utama
          </h2>
          <p className="font-serif text-sm italic text-slate-500 dark:text-white/60">
            Fokus liputan: {SITE_TAGLINES.niche}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/?kategori=${cat.slug}#berita-terbaru`}
              className="group rounded-sm border border-slate-200 bg-[#FDFBF7] p-5 transition hover:border-[#19113B] dark:border-white/10 dark:bg-[#150E32] dark:hover:border-[#F7C325]"
            >
              <span
                className={`inline-block rounded-sm px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${cat.badgeClass}`}
              >
                {cat.name}
              </span>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-white/75">
                {cat.description}
              </p>
              <span className="mt-3 inline-block text-xs font-bold text-[#19113B] transition group-hover:translate-x-1 dark:text-[#F7C325]">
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
          <div className="flex flex-col justify-between rounded-sm bg-[#19113B] p-7 text-white lg:col-span-5 sm:p-8">
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#F7C325] text-[#19113B]">
                <Eye className="h-5 w-5" />
              </span>
              <p className="mt-5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#F7C325]">
                Visi Kami
              </p>
              <h2 className="mt-2 text-2xl font-extrabold leading-snug sm:text-[26px]">
                {VISION_MISSION.vision}
              </h2>
            </div>

            <div className="mt-8 flex items-center gap-3 border-t border-white/15 pt-5">
              <img
                src="/logo-komedia-dark.png"
                alt="KOMEDIA"
                className="h-6 w-auto object-contain"
              />
              <span className="border-l border-white/20 pl-3 font-serif text-xs italic text-white/75">
                Hangat &middot; Menghibur &middot; Tajam
              </span>
            </div>
          </div>

          {/* Misi */}
          <div className="rounded-sm border border-slate-200 bg-white p-7 dark:border-white/10 dark:bg-[#150E32] lg:col-span-7 sm:p-8">
            <div className="flex items-center gap-3 border-b border-slate-200 pb-4 dark:border-white/10">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#0D9488] text-white">
                <Target className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0D9488] dark:text-[#3ee0d0]">
                  Langkah Redaksi
                </p>
                <h2 className="text-2xl font-extrabold text-[#19113B] dark:text-white">
                  Misi KOMEDIA
                </h2>
              </div>
            </div>

            <ul className="mt-2 divide-y divide-slate-200 dark:divide-white/10">
              {VISION_MISSION.missions.map((mission, idx) => (
                <li key={idx} className="flex items-start gap-4 py-4">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-[#19113B] text-xs font-extrabold text-[#F7C325] dark:bg-[#F7C325] dark:text-[#19113B]">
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
        <div className="mb-8 flex flex-col gap-2 border-b-2 border-[#19113B] pb-3 dark:border-[#F7C325] sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#E53E3E]">
              Kelompok Media Konvergensi
            </p>
            <h2 className="mt-0.5 text-2xl font-extrabold tracking-tight text-[#19113B] dark:text-white sm:text-3xl">
              Susunan Redaksi KOMEDIA
            </h2>
          </div>
          <p className="text-sm font-medium text-slate-500 dark:text-white/60">
            {totalMembers} anggota redaksi lintas divisi
          </p>
        </div>

        <div className="space-y-8">
          {TEAM_DIVISIONS.map((division) => (
            <div
              key={division.id}
              className="rounded-sm border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#150E32] sm:p-7"
            >
              <div className="mb-5 border-b border-slate-200 pb-4 dark:border-white/10">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`rounded-sm px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider ${division.badgeClass}`}
                  >
                    {division.title}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 dark:text-white/55">
                    {division.members.length} Orang
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600 dark:text-white/70">
                  {division.subtitle}
                </p>
              </div>

              <div
                className={`grid gap-3.5 sm:grid-cols-2 ${
                  division.id === "pimpinan" || division.id === "webmaster"
                    ? "lg:grid-cols-2"
                    : "lg:grid-cols-3 xl:grid-cols-4"
                }`}
              >
                {division.members.map((member) => (
                  <div
                    key={`${division.id}-${member.name}`}
                    className="flex items-start gap-3.5 rounded-sm border border-slate-200 bg-slate-50 p-4 transition hover:border-[#19113B] dark:border-white/10 dark:bg-[#1F1647] dark:hover:border-[#F7C325]"
                  >
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm text-sm font-extrabold text-white"
                      style={{ backgroundColor: member.accent }}
                    >
                      {member.initials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[15px] font-extrabold leading-snug text-[#19113B] dark:text-white">
                        {member.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium leading-snug text-slate-600 dark:text-white/65">
                        {member.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Social Media Hub (Instagram & TikTok saja) */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="border-t-2 border-[#19113B] pt-8 dark:border-[#F7C325]">
          <div className="text-center">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#5338F5] dark:text-[#F7C325]">
              Kanal Resmi
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#19113B] dark:text-white">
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
                className="tactile-btn group flex items-center gap-4 rounded-[2px] border border-[#19113B]/20 bg-white px-6 py-5 hover:border-[#19113B] hover:bg-[#19113B] hover:text-white dark:border-white/10 dark:bg-[#150E32] dark:hover:border-[#F7C325] dark:hover:bg-[#F7C325] dark:hover:text-[#19113B]"
              >
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[2px] bg-[#19113B] text-[#F7C325] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#F7C325] group-hover:text-[#19113B] dark:bg-white/10 dark:group-hover:bg-[#19113B] dark:group-hover:text-[#F7C325]">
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
