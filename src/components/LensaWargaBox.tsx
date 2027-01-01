"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, ExternalLink, MapPin, PenLine } from "lucide-react";
import { RESEARCHER_WA_NUMBER } from "@/lib/categories";
import { getSupabaseClient } from "@/lib/supabase/client";
import { RevealOnScroll } from "./MotionPrimitives";
import { WhatsAppIcon } from "./SocialIcons";

interface PitchRecord {
  id: string;
  senderName: string;
  location: string;
  storyBrief: string;
  waUrl: string;
  createdAt: string;
}

function buildResearcherWhatsAppUrl({
  senderName,
  location,
  storyBrief,
}: {
  senderName: string;
  location: string;
  storyBrief: string;
}): string {
  const message = [
    "Halo Kak Karmila (Tim Researcher KOMEDIA), ada usulan topik liputan dari Lensa Warga:",
    "",
    `*Nama:* ${senderName}`,
    `*Lokasi Bandung:* ${location}`,
    `*Usulan Topik/Cerita:* ${storyBrief}`,
  ].join("\n");

  return `https://wa.me/${RESEARCHER_WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

const STORAGE_KEY = "komedia-lensa-warga-pitches";

const BANDUNG_LOCATION_SUGGESTIONS = [
  "Tahura Ir. H. Djuanda",
  "Dago / Dipatiukur",
  "Sungai Cikapundung",
  "Braga / Asia Afrika",
  "Buahbatu",
  "Cihampelas",
  "Antapani",
  "Gedebage",
  "Lembang",
  "Cimahi",
];

export function LensaWargaBox() {
  const [senderName, setSenderName] = useState("");
  const [location, setLocation] = useState("");
  const [storyBrief, setStoryBrief] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [lastSubmitted, setLastSubmitted] = useState<PitchRecord | null>(null);
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PitchRecord[];
        if (Array.isArray(parsed)) setSavedCount(parsed.length);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = senderName.trim();
    const cleanLocation = location.trim();
    const cleanBrief = storyBrief.trim();

    if (!cleanName || !cleanLocation || !cleanBrief) {
      setError("Mohon lengkapi nama/inisial, lokasi, dan cerita singkatnya.");
      return;
    }

    if (cleanBrief.length < 15) {
      setError(
        "Ceritakan sedikit lebih detail (minimal 15 karakter) agar redaksi mudah menindaklanjuti."
      );
      return;
    }

    setError("");
    setSubmitting(true);

    const waUrl = buildResearcherWhatsAppUrl({
      senderName: cleanName,
      location: cleanLocation,
      storyBrief: cleanBrief,
    });

    // Buka WhatsApp segera saat aksi klik pengguna agar tidak terblokir popup blocker
    window.open(waUrl, "_blank", "noopener,noreferrer");

    const record: PitchRecord = {
      id: `pitch-${Date.now()}`,
      senderName: cleanName,
      location: cleanLocation,
      storyBrief: cleanBrief,
      waUrl,
      createdAt: new Intl.DateTimeFormat("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(new Date()),
    };

    // Simpan ke Supabase hanya bila tabel story_pitches telah diaktifkan via env
    // agar tidak menimbulkan error 404 pada console browser.
    const supabasePitchEnabled =
      process.env.NEXT_PUBLIC_ENABLE_SUPABASE_PITCHES === "true";

    if (supabasePitchEnabled) {
      try {
        const supabase = getSupabaseClient();
        if (supabase) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          await (supabase as any).from("story_pitches").insert({
            sender_name: cleanName,
            location: cleanLocation,
            story_brief: cleanBrief,
          });
        }
      } catch {
        // Fallback aman ke konfirmasi lokal tanpa mengganggu pengguna
      }
    }

    try {
      const existingRaw = window.localStorage.getItem(STORAGE_KEY);
      const existing: PitchRecord[] = existingRaw ? JSON.parse(existingRaw) : [];
      const updated = [record, ...(Array.isArray(existing) ? existing : [])].slice(
        0,
        20
      );
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setSavedCount(updated.length);
    } catch {
      setSavedCount((c) => c + 1);
    }

    setLastSubmitted(record);
    setSenderName("");
    setLocation("");
    setStoryBrief("");
    setSubmitting(false);
  };

  return (
    <section
      id="lensa-warga"
      aria-labelledby="lensa-warga-heading"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8"
    >
      <RevealOnScroll className="overflow-hidden rounded-[2px] border-[3px] border-[#1C193F] bg-[#FFFDF5] shadow-[8px_8px_0px_#1C193F] dark:border-[#F9B825] dark:bg-[#161333] dark:shadow-[8px_8px_0px_rgba(249,184,37,0.3)]">
        <div className="grid lg:grid-cols-12">
          {/* Left Editorial Invitation Column (Navy #1C193F base) */}
          <div className="bg-komedia-dots-gold flex flex-col justify-between border-b-[3px] border-[#1C193F] bg-[#1C193F] p-6 text-white dark:border-[#F9B825] sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r-[3px]">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-[2px] border-2 border-[#F9B825] bg-[#F9B825] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#1C193F]">
                <PenLine className="h-3 w-3" strokeWidth={2.6} />
                Lensa Warga &middot; Kolom Pembaca
              </span>

              <h2
                id="lensa-warga-heading"
                className="mt-5 font-serif text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-white sm:text-[32px]"
              >
                Punya Cerita dari Sudut Bandung yang Luput dari Sorotan?
              </h2>

              <p className="mt-4 text-sm leading-[1.7] text-white/80 sm:text-[15px]">
                Dari taman lingkungan yang berubah fungsi, sosok inspiratif di
                ujung gang, hingga persoalan ruang publik di sekitarmu—kirimkan
                usulan liputan singkat ke meja redaksi{" "}
                <strong className="font-extrabold text-[#F9B825]">
                  KOMEDIA
                </strong>
                .
              </p>
            </div>

            <div className="mt-7 border-t border-white/15 pt-5">
              <div className="flex flex-wrap items-center gap-3 text-xs text-white/75">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#F9B825]">
                  <MapPin className="h-3.5 w-3.5" />
                  Cakupan Bandung Raya
                </span>
                <span className="text-white/30">&middot;</span>
                <span>Boleh nama lengkap atau inisial</span>
              </div>
              {savedCount > 0 && (
                <p className="mt-2 font-serif text-xs italic text-white/65">
                  Kamu sudah mencatat {savedCount} usulan topik dari perangkat
                  ini.
                </p>
              )}
            </div>
          </div>

          {/* Right Form Column (min-h locked to prevent layout jump on submit) */}
          <div className="min-h-[388px] bg-[#FFFDF5] p-6 dark:bg-[#161333] sm:p-8 lg:col-span-7">
            {lastSubmitted ? (
              <div className="animate-stagger-up flex h-full min-h-[324px] flex-col justify-center rounded-[2px] border-2 border-[#0F766E] bg-[#0F766E]/8 p-6 dark:border-[#2DD4BF]/60 dark:bg-[#0F766E]/15 sm:p-7">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#0F766E] dark:text-[#5EEAD4]"
                    strokeWidth={2.4}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0F766E] dark:text-[#5EEAD4]">
                      Siap Dikirim via WhatsApp
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-bold text-[#1C193F] dark:text-white">
                      Terima kasih, {lastSubmitted.senderName}!
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#1C193F]/80 dark:text-white/80">
                      Format pesan usulan dari kawasan{" "}
                      <strong>{lastSubmitted.location}</strong> sudah dibuka di
                      tab WhatsApp Kak Karmila (Tim Researcher KOMEDIA).
                    </p>

                    <blockquote className="mt-4 border-l-[3px] border-[#F9B825] bg-white/80 px-4 py-3 font-serif text-sm italic leading-relaxed text-[#1C193F] dark:bg-[#12102B] dark:text-white/90">
                      &ldquo;{lastSubmitted.storyBrief}&rdquo;
                    </blockquote>

                    <div className="mt-5 flex flex-wrap items-center gap-2.5">
                      <a
                        href={lastSubmitted.waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tactile-btn inline-flex items-center gap-2 rounded-[2px] border-2 border-[#1C193F] bg-[#1C193F] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.08em] text-white shadow-[3px_3px_0px_#25D366] hover:bg-[#12102B] dark:border-[#25D366] dark:bg-[#12102B] dark:shadow-none"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>Buka Ulang WhatsApp</span>
                        <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                      </a>

                      <button
                        type="button"
                        onClick={() => setLastSubmitted(null)}
                        className="tactile-btn inline-flex items-center gap-2 rounded-[2px] border-2 border-[#1C193F] bg-[#F9B825] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.08em] text-[#1C193F] shadow-[3px_3px_0px_#1C193F] hover:bg-[#1C193F] hover:text-[#F9B825] dark:border-[#F9B825] dark:shadow-none"
                      >
                        Usulkan Topik Lain
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="border-b-2 border-[#1C193F]/15 pb-3 dark:border-white/10">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#9A6B00] dark:text-[#F9B825]">
                    Formulir Redaksi Ringkas
                  </p>
                  <p className="mt-0.5 font-serif text-lg font-bold text-[#1C193F] dark:text-white">
                    Usulkan Topik Liputan (Lensa Warga)
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="pitch-name"
                      className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#1C193F]/80 dark:text-white/80"
                    >
                      Nama / Inisial *
                    </label>
                    <input
                      id="pitch-name"
                      type="text"
                      maxLength={80}
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Contoh: Raka / R.P."
                      className="w-full rounded-[2px] border-2 border-[#1C193F]/25 bg-white px-3.5 py-2.5 text-sm text-[#1C193F] placeholder:text-slate-400 transition focus:border-[#1C193F] focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pitch-location"
                      className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#1C193F]/80 dark:text-white/80"
                    >
                      Lokasi di Bandung *
                    </label>
                    <input
                      id="pitch-location"
                      type="text"
                      list="bandung-locations"
                      maxLength={100}
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Contoh: Dago Pakar, Braga, Buahbatu"
                      className="w-full rounded-[2px] border-2 border-[#1C193F]/25 bg-white px-3.5 py-2.5 text-sm text-[#1C193F] placeholder:text-slate-400 transition focus:border-[#1C193F] focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
                    />
                    <datalist id="bandung-locations">
                      {BANDUNG_LOCATION_SUGGESTIONS.map((loc) => (
                        <option key={loc} value={loc} />
                      ))}
                    </datalist>
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor="pitch-brief"
                      className="block text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#1C193F]/80 dark:text-white/80"
                    >
                      Cerita / Isu Singkat *
                    </label>
                    <span className="text-[11px] font-semibold tabular-nums text-[#1C193F]/50 dark:text-white/50">
                      {storyBrief.length}/500
                    </span>
                  </div>
                  <textarea
                    id="pitch-brief"
                    rows={3}
                    maxLength={500}
                    value={storyBrief}
                    onChange={(e) => setStoryBrief(e.target.value)}
                    placeholder="Ceritakan secara singkat peristiwa, tempat, atau keresahan warga yang menurutmu layak diliput KOMEDIA..."
                    className="w-full resize-none rounded-[2px] border-2 border-[#1C193F]/25 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#1C193F] placeholder:text-slate-400 transition focus:border-[#1C193F] focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
                  />
                </div>

                {error && (
                  <p className="rounded-[2px] border-l-4 border-[#B45309] bg-[#B45309]/10 px-3 py-2 text-xs font-bold text-[#B45309] dark:text-[#FBBF24]">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <p className="text-[11.5px] text-[#1C193F]/65 dark:text-white/65">
                    Terhubung langsung ke WhatsApp Researcher KOMEDIA (Kak Karmila).
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="tactile-btn inline-flex items-center gap-2.5 rounded-[2px] border-2 border-[#1C193F] bg-[#FFFDF5] px-4 py-2.5 text-xs font-extrabold uppercase tracking-[0.06em] text-[#1C193F] shadow-[4px_4px_0px_#1C193F] hover:bg-[#1C193F] hover:text-white disabled:opacity-60 dark:border-[#25D366] dark:bg-[#12102B] dark:text-white dark:shadow-[4px_4px_0px_rgba(37,211,102,0.3)] dark:hover:bg-[#25D366]/15"
                  >
                    <WhatsAppIcon className="h-5 w-5 shrink-0" />
                    <span>
                      {submitting
                        ? "Membuka WhatsApp..."
                        : "Kirim ke WhatsApp Researcher"}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
