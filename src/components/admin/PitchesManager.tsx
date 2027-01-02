"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Check,
  Clock,
  Copy,
  Database,
  Inbox,
  Loader2,
  MapPin,
  RefreshCw,
  Search,
  Trash2,
  UserRound,
} from "lucide-react";
import { PITCH_LOCAL_STORAGE_KEY } from "@/components/LensaWargaBox";
import { getSupabaseClient } from "@/lib/supabase/client";
import type { DbEditorialPitchRow, PitchStatus } from "@/lib/supabase/types";

const STATUS_META: Record<
  PitchStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  baru: {
    label: "Baru",
    badgeClass:
      "bg-[#F9B825]/25 text-[#9A6B00] border-[#F9B825]/60 dark:text-[#F9B825]",
    dotClass: "bg-[#F9B825]",
  },
  sedang_diriset: {
    label: "Sedang Diriset",
    badgeClass:
      "bg-[#0284C7]/15 text-[#0369A1] border-[#0284C7]/40 dark:text-[#7DD3FC]",
    dotClass: "bg-[#0284C7]",
  },
  selesai: {
    label: "Selesai",
    badgeClass:
      "bg-[#0F766E]/15 text-[#0F766E] border-[#0F766E]/40 dark:text-[#5EEAD4]",
    dotClass: "bg-[#0F766E]",
  },
};

const SQL_SNIPPET = `create table if not exists public.editorial_pitches (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null check (char_length(trim(sender_name)) between 1 and 80),
  location text not null check (char_length(trim(location)) between 1 and 120),
  story_brief text not null check (char_length(trim(story_brief)) between 10 and 1000),
  status text not null default 'baru' check (status in ('baru', 'sedang_diriset', 'selesai')),
  created_at timestamptz not null default now()
);
create index if not exists idx_editorial_pitches_status_created on public.editorial_pitches (status, created_at desc);
grant insert on public.editorial_pitches to anon, authenticated;
grant select, update, delete on public.editorial_pitches to authenticated;
alter table public.editorial_pitches enable row level security;
drop policy if exists "Publik kirim usulan editorial_pitches" on public.editorial_pitches;
drop policy if exists "Admin baca usulan editorial_pitches" on public.editorial_pitches;
drop policy if exists "Admin ubah status editorial_pitches" on public.editorial_pitches;
drop policy if exists "Admin hapus editorial_pitches" on public.editorial_pitches;
create policy "Publik kirim usulan editorial_pitches" on public.editorial_pitches for insert to anon, authenticated with check (char_length(trim(sender_name)) > 0 and char_length(trim(location)) > 0 and char_length(trim(story_brief)) >= 10);
create policy "Admin baca usulan editorial_pitches" on public.editorial_pitches for select to authenticated using (true);
create policy "Admin ubah status editorial_pitches" on public.editorial_pitches for update to authenticated using (true) with check (true);
create policy "Admin hapus editorial_pitches" on public.editorial_pitches for delete to authenticated using (true);
alter table public.articles add column if not exists coverage_location text;`;

function formatDateTimeID(iso: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function readLocalFallback(): DbEditorialPitchRow[] {
  try {
    const raw = window.localStorage.getItem(PITCH_LOCAL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as DbEditorialPitchRow[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalFallback(rows: DbEditorialPitchRow[]) {
  try {
    window.localStorage.setItem(PITCH_LOCAL_STORAGE_KEY, JSON.stringify(rows));
  } catch {
    // Ignore storage errors
  }
}

interface PitchesManagerProps {
  onNewCountChange?: (count: number) => void;
}

export function PitchesManager({ onNewCountChange }: PitchesManagerProps) {
  const [pitches, setPitches] = useState<DbEditorialPitchRow[]>([]);
  const [sourceMode, setSourceMode] = useState<"supabase" | "local">("supabase");
  const [needsSqlSetup, setNeedsSqlSetup] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | PitchStatus>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [copiedSql, setCopiedSql] = useState(false);

  const loadPitches = useCallback(async () => {
    setLoading(true);
    setError("");
    setNeedsSqlSetup(false);

    const supabase = getSupabaseClient();
    if (!supabase) {
      const localRows = readLocalFallback();
      setPitches(localRows);
      setSourceMode("local");
      setLoading(false);
      return;
    }

    const { data, error: fetchErr } = await supabase
      .from("editorial_pitches")
      .select("*")
      .order("created_at", { ascending: false });

    if (fetchErr) {
      const msg = fetchErr.message.toLowerCase();
      const missingTable =
        fetchErr.code === "42P01" ||
        fetchErr.code === "PGRST205" ||
        fetchErr.code === "42501" ||
        msg.includes("editorial_pitches") ||
        msg.includes("does not exist");

      if (missingTable) {
        setNeedsSqlSetup(true);
        setSourceMode("local");
        setPitches(readLocalFallback());
      } else {
        setError(`Gagal memuat usulan Lensa Warga: ${fetchErr.message}`);
      }
      setLoading(false);
      return;
    }

    setSourceMode("supabase");
    setPitches(data ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadPitches();
  }, [loadPitches]);

  useEffect(() => {
    const newCount = pitches.filter((p) => p.status === "baru").length;
    onNewCountChange?.(newCount);
  }, [pitches, onNewCountChange]);

  const handleStatusChange = async (id: string, nextStatus: PitchStatus) => {
    setUpdatingId(id);
    setError("");

    if (sourceMode === "local") {
      const updated = pitches.map((item) =>
        item.id === id ? { ...item, status: nextStatus } : item
      );
      setPitches(updated);
      writeLocalFallback(updated);
      setUpdatingId(null);
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      setUpdatingId(null);
      return;
    }

    const { error: updateErr } = await supabase
      .from("editorial_pitches")
      .update({ status: nextStatus })
      .eq("id", id);

    if (updateErr) {
      setError(`Gagal mengubah status: ${updateErr.message}`);
      setUpdatingId(null);
      return;
    }

    setPitches((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: nextStatus } : item
      )
    );
    setUpdatingId(null);
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    setError("");

    if (sourceMode === "local") {
      const updated = pitches.filter((item) => item.id !== id);
      setPitches(updated);
      writeLocalFallback(updated);
      setDeletingId(null);
      setConfirmDeleteId(null);
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      setDeletingId(null);
      return;
    }

    const { error: delErr } = await supabase
      .from("editorial_pitches")
      .delete()
      .eq("id", id);

    if (delErr) {
      setError(`Gagal menghapus usulan: ${delErr.message}`);
      setDeletingId(null);
      setConfirmDeleteId(null);
      return;
    }

    setPitches((prev) => prev.filter((item) => item.id !== id));
    setDeletingId(null);
    setConfirmDeleteId(null);
  };

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(SQL_SNIPPET);
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 2500);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = SQL_SNIPPET;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 2500);
    }
  };

  const stats = useMemo(
    () => ({
      total: pitches.length,
      baru: pitches.filter((p) => p.status === "baru").length,
      sedang_diriset: pitches.filter((p) => p.status === "sedang_diriset")
        .length,
      selesai: pitches.filter((p) => p.status === "selesai").length,
    }),
    [pitches]
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return pitches.filter((p) => {
      const matchStatus = statusFilter === "all" || p.status === statusFilter;
      const matchSearch =
        !q ||
        p.sender_name.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.story_brief.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [pitches, statusFilter, searchQuery]);

  return (
    <div className="space-y-6">
      {/* SQL 1-Klik Setup Card bila tabel belum dibuat */}
      {needsSqlSetup && (
        <div className="rounded-sm border-2 border-[#F9B825] bg-[#FFFDF5] p-5 dark:bg-[#161333]">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#9A6B00] dark:text-[#F9B825]">
                <Database className="h-3.5 w-3.5" />
                Aktivasi Tabel Supabase (Sekali Klik)
              </p>
              <h2 className="mt-1 text-base font-extrabold text-[#1C193F] dark:text-white">
                Tabel <code>editorial_pitches</code> belum aktif di Supabase
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-white/70">
                Saat ini usulan dari perangkat ini disimpan sementara secara
                lokal. Salin skrip SQL singkat di bawah ini, lalu jalankan di{" "}
                <strong>Supabase Dashboard &gt; SQL Editor &gt; Run</strong>{" "}
                untuk mengaktifkan kotak masuk privat Lensa Warga &amp; kolom
                lokasi peta Bandung.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void handleCopySql()}
              className="inline-flex items-center gap-1.5 rounded-sm border-2 border-[#1C193F] bg-[#1C193F] px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider text-[#F9B825] transition hover:bg-[#F9B825] hover:text-[#1C193F] dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F]"
            >
              {copiedSql ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  SQL Tersalin!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Salin SQL 1-Klik
                </>
              )}
            </button>
          </div>
          <pre className="mt-3 max-h-40 overflow-auto rounded-sm bg-[#12102B] p-3 font-mono text-[10.5px] leading-relaxed text-[#E2E8F0]">
            {SQL_SNIPPET}
          </pre>
        </div>
      )}

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-sm border border-slate-200 border-t-4 border-t-[#1C193F] bg-white p-4 dark:border-white/10 dark:border-t-[#F9B825] dark:bg-[#161333]">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-white/60">
            Total Usulan
          </p>
          <p className="mt-1 text-2xl font-extrabold tabular-nums text-[#1C193F] dark:text-white">
            {stats.total}
          </p>
        </div>
        <div className="rounded-sm border border-slate-200 border-t-4 border-t-[#F9B825] bg-white p-4 dark:border-white/10 dark:bg-[#161333]">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-white/60">
            Baru Masuk
          </p>
          <p className="mt-1 text-2xl font-extrabold tabular-nums text-[#9A6B00] dark:text-[#F9B825]">
            {stats.baru}
          </p>
        </div>
        <div className="rounded-sm border border-slate-200 border-t-4 border-t-[#0284C7] bg-white p-4 dark:border-white/10 dark:bg-[#161333]">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-white/60">
            Sedang Diriset
          </p>
          <p className="mt-1 text-2xl font-extrabold tabular-nums text-[#0369A1] dark:text-[#7DD3FC]">
            {stats.sedang_diriset}
          </p>
        </div>
        <div className="rounded-sm border border-slate-200 border-t-4 border-t-[#0F766E] bg-white p-4 dark:border-white/10 dark:bg-[#161333]">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-white/60">
            Selesai
          </p>
          <p className="mt-1 text-2xl font-extrabold tabular-nums text-[#0F766E] dark:text-[#5EEAD4]">
            {stats.selesai}
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {(["all", "baru", "sedang_diriset", "selesai"] as const).map(
            (st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-sm border px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition ${
                  statusFilter === st
                    ? "border-[#1C193F] bg-[#1C193F] text-[#F9B825] dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F]"
                    : "border-slate-300 bg-white text-slate-600 hover:border-[#1C193F] dark:border-white/15 dark:bg-[#161333] dark:text-white/75"
                }`}
              >
                {st === "all" ? "Semua" : STATUS_META[st].label}
              </button>
            )
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama, lokasi, cerita..."
              className="h-9 w-full rounded-sm border border-slate-300 bg-white pl-9 pr-3 text-xs text-[#1C193F] placeholder:text-slate-400 focus:border-[#1C193F] focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
            />
          </div>
          <button
            type="button"
            onClick={() => void loadPitches()}
            disabled={loading}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-sm border border-slate-300 bg-white px-3 text-xs font-bold text-[#1C193F] transition hover:border-[#1C193F] disabled:opacity-60 dark:border-white/20 dark:bg-[#161333] dark:text-white"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
            />
            Segarkan
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-sm border-l-4 border-[#E53E3E] bg-[#E53E3E]/10 px-4 py-3 text-xs font-semibold text-[#c53030] dark:text-[#ff9c9c]">
          {error}
        </div>
      )}

      {/* List */}
      <div className="space-y-3">
        {loading ? (
          <div className="flex flex-col items-center justify-center rounded-sm border border-slate-200 bg-white py-16 dark:border-white/10 dark:bg-[#161333]">
            <Loader2 className="h-6 w-6 animate-spin text-[#1C193F] dark:text-[#F9B825]" />
            <p className="mt-2.5 text-xs font-semibold text-slate-500 dark:text-white/60">
              Memuat kotak masuk Lensa Warga...
            </p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-sm border border-slate-200 bg-white px-6 py-16 text-center dark:border-white/10 dark:bg-[#161333]">
            <Inbox className="mx-auto h-8 w-8 text-slate-300 dark:text-white/25" />
            <p className="mt-3 text-base font-bold text-[#1C193F] dark:text-white">
              {pitches.length === 0
                ? "Belum ada usulan topik liputan masuk."
                : "Tidak ada usulan yang cocok dengan filter."}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-white/60">
              Usulan pembaca dari formulir Lensa Warga di beranda akan muncul di
              sini secara privat untuk ditinjau tim Researcher.
            </p>
          </div>
        ) : (
          filtered.map((pitch) => {
            const meta = STATUS_META[pitch.status] ?? STATUS_META.baru;
            const isConfirming = confirmDeleteId === pitch.id;

            return (
              <article
                key={pitch.id}
                className="rounded-sm border border-slate-200 border-l-4 border-l-[#1C193F] bg-white p-5 transition hover:border-slate-300 dark:border-white/10 dark:border-l-[#F9B825] dark:bg-[#161333]"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0 flex-1 space-y-2.5">
                    {/* Meta Chips */}
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${meta.badgeClass}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`}
                        />
                        {meta.label}
                      </span>

                      <span className="inline-flex items-center gap-1 rounded-sm bg-slate-100 px-2 py-0.5 font-bold text-[#1C193F] dark:bg-white/10 dark:text-white">
                        <UserRound className="h-3 w-3 opacity-70" />
                        {pitch.sender_name}
                      </span>

                      <span className="inline-flex items-center gap-1 rounded-sm bg-[#F9B825]/15 px-2 py-0.5 font-bold text-[#9A6B00] dark:text-[#F9B825]">
                        <MapPin className="h-3 w-3" />
                        {pitch.location}
                      </span>

                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-white/55">
                        <Clock className="h-3 w-3" />
                        {formatDateTimeID(pitch.created_at)}
                      </span>
                    </div>

                    {/* Brief Text */}
                    <blockquote className="border-l-2 border-[#F9B825] pl-3.5 font-serif text-[15px] leading-relaxed text-[#1C193F] dark:text-white/90">
                      {pitch.story_brief}
                    </blockquote>
                  </div>

                  {/* Actions: Status Select + Delete */}
                  <div className="flex shrink-0 flex-wrap items-center gap-2 lg:flex-col lg:items-end">
                    <div className="flex items-center gap-1.5">
                      <label
                        htmlFor={`status-${pitch.id}`}
                        className="sr-only"
                      >
                        Ubah status usulan
                      </label>
                      <select
                        id={`status-${pitch.id}`}
                        value={pitch.status}
                        disabled={updatingId === pitch.id}
                        onChange={(e) =>
                          void handleStatusChange(
                            pitch.id,
                            e.target.value as PitchStatus
                          )
                        }
                        className="h-8 rounded-sm border border-slate-300 bg-slate-50 px-2.5 text-xs font-bold text-[#1C193F] focus:border-[#1C193F] focus:outline-none disabled:opacity-60 dark:border-[#F9B825]/40 dark:bg-[#12102B] dark:text-white"
                      >
                        <option value="baru">Status: Baru</option>
                        <option value="sedang_diriset">
                          Status: Sedang Diriset
                        </option>
                        <option value="selesai">Status: Selesai</option>
                      </select>
                    </div>

                    {isConfirming ? (
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => void handleDelete(pitch.id)}
                          disabled={deletingId === pitch.id}
                          className="rounded-sm bg-[#E53E3E] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#c53030] disabled:opacity-60"
                        >
                          {deletingId === pitch.id ? "..." : "Ya, Hapus"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-sm border border-slate-300 px-2 py-1 text-[11px] font-bold text-slate-600 dark:border-white/20 dark:text-white/75"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(pitch.id)}
                        className="inline-flex h-8 items-center gap-1 rounded-sm border border-[#E53E3E]/40 bg-[#E53E3E]/5 px-2.5 text-xs font-bold text-[#E53E3E] transition hover:bg-[#E53E3E] hover:text-white"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Hapus
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
