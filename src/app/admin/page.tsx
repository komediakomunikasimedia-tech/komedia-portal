"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Check,
  ExternalLink,
  FilePlus2,
  Inbox,
  Loader2,
  Pencil,
  RefreshCw,
  Search,
  Share2,
  Trash2,
} from "lucide-react";
import { ArchiveManager } from "@/components/admin/ArchiveManager";
import { PitchesManager } from "@/components/admin/PitchesManager";
import { getCategoryMeta } from "@/lib/categories";
import { getSupabaseClient } from "@/lib/supabase/client";
import type { DbArticleRow } from "@/lib/supabase/types";

function buildReleaseCopyText(article: DbArticleRow): string {
  const cat = getCategoryMeta(article.category);
  const origin =
    typeof window !== "undefined" &&
    window.location.hostname !== "localhost" &&
    window.location.hostname !== "127.0.0.1"
      ? window.location.origin
      : "https://komedia-portal.vercel.app";
  const url = `${origin}/berita/${article.slug}`;
  const cleanSummary = article.summary.trim().replace(/\s+/g, " ");

  return [
    `LIPUTAN BARU KOMEDIA!`,
    ``,
    `${article.title}`,
    `Rubrik: ${cat.name}`,
    ``,
    cleanSummary,
    ``,
    `Baca selengkapnya:`,
    url,
    ``,
    `#KOMEDIA #StoriesBeyondTheSurface #JurnalismeBandung`,
  ].join("\n");
}

function formatShortDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<
    "articles" | "pitches" | "archives"
  >("articles");
  const [articles, setArticles] = useState<DbArticleRow[]>([]);
  const [newPitchCount, setNewPitchCount] = useState<number>(0);
  const [copiedArticleId, setCopiedArticleId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "published" | "draft"
  >("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const loadArticles = useCallback(async () => {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    setLoading(true);
    setError("");

    const { data, error: fetchErr } = await supabase
      .from("articles")
      .select("*")
      .order("created_at", { ascending: false });

    if (fetchErr) {
      setError(`Gagal memuat daftar berita: ${fetchErr.message}`);
      setLoading(false);
      return;
    }

    setArticles(data ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadArticles();
  }, [loadArticles]);

  const handleCopyReleaseInfo = async (item: DbArticleRow) => {
    const text = buildReleaseCopyText(item);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopiedArticleId(item.id);
    window.setTimeout(() => {
      setCopiedArticleId((prev) => (prev === item.id ? null : prev));
    }, 2200);
  };

  const handleDelete = async (id: string) => {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    setDeletingId(id);
    setError("");

    const { error: delErr } = await supabase
      .from("articles")
      .delete()
      .eq("id", id);

    if (delErr) {
      setError(`Gagal menghapus berita: ${delErr.message}`);
      setDeletingId(null);
      setConfirmDeleteId(null);
      return;
    }

    setArticles((prev) => prev.filter((item) => item.id !== id));
    setDeletingId(null);
    setConfirmDeleteId(null);
  };

  const stats = useMemo(() => {
    return {
      total: articles.length,
      published: articles.filter((a) => a.status === "published").length,
      draft: articles.filter((a) => a.status === "draft").length,
      headline: articles.filter((a) => a.is_headline).length,
    };
  }, [articles]);

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const matchStatus = statusFilter === "all" || a.status === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.slug.toLowerCase().includes(q) ||
        a.reporter.toLowerCase().includes(q) ||
        a.editor.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [articles, statusFilter, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Page Title & Primary CTA */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#1C193F] pb-4 dark:border-[#F9B825]">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#9A6B00] dark:text-[#F9B825]">
            Manajemen Konten Supabase
          </p>
          <h1 className="mt-0.5 text-2xl font-extrabold tracking-tight text-[#1C193F] dark:text-white sm:text-3xl">
            {activeTab === "articles"
              ? "Daftar Berita KOMEDIA"
              : activeTab === "pitches"
                ? "Usulan Lensa Warga (Kotak Masuk Privat)"
                : "Arsip Dokumentasi Foto Liputan"}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          {activeTab === "articles" && (
            <>
              <button
                type="button"
                onClick={() => void loadArticles()}
                disabled={loading}
                className="inline-flex items-center gap-1.5 rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-xs font-bold text-[#1C193F] transition hover:border-[#1C193F] disabled:opacity-60 dark:border-white/20 dark:bg-[#161333] dark:text-white"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
                Muat Ulang
              </button>
              <Link
                href="/admin/tambah"
                className="inline-flex items-center gap-2 rounded-sm bg-[#1C193F] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#F9B825] transition hover:bg-[#F9B825] hover:text-[#1C193F] dark:bg-[#F9B825] dark:text-[#1C193F] dark:hover:bg-white"
              >
                <FilePlus2 className="h-4 w-4" />
                Tambah Berita
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Tab Navigasi Dashboard Admin */}
      <div
        className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3 dark:border-white/10"
        role="tablist"
        aria-label="Tab manajemen admin"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "articles"}
          onClick={() => setActiveTab("articles")}
          className={`rounded-sm border-2 px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition ${
            activeTab === "articles"
              ? "border-[#1C193F] bg-[#1C193F] text-[#F9B825] dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F]"
              : "border-slate-300 bg-white text-[#1C193F] hover:border-[#1C193F] dark:border-white/15 dark:bg-[#161333] dark:text-white/80"
          }`}
        >
          Kelola Berita ({articles.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "pitches"}
          onClick={() => setActiveTab("pitches")}
          className={`inline-flex items-center gap-2 rounded-sm border-2 px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition ${
            activeTab === "pitches"
              ? "border-[#1C193F] bg-[#1C193F] text-[#F9B825] dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F]"
              : "border-slate-300 bg-white text-[#1C193F] hover:border-[#1C193F] dark:border-white/15 dark:bg-[#161333] dark:text-white/80"
          }`}
        >
          <Inbox className="h-3.5 w-3.5" />
          Usulan Lensa Warga
          {newPitchCount > 0 && (
            <span className="rounded-full bg-[#F9B825] px-1.5 py-0.5 text-[10px] font-extrabold leading-none text-[#1C193F]">
              {newPitchCount}
            </span>
          )}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "archives"}
          onClick={() => setActiveTab("archives")}
          className={`rounded-sm border-2 px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition ${
            activeTab === "archives"
              ? "border-[#1C193F] bg-[#1C193F] text-[#F9B825] dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F]"
              : "border-slate-300 bg-white text-[#1C193F] hover:border-[#1C193F] dark:border-white/15 dark:bg-[#161333] dark:text-white/80"
          }`}
        >
          Kelola Arsip Foto Liputan
        </button>
      </div>

      {activeTab === "archives" ? (
        <ArchiveManager />
      ) : activeTab === "pitches" ? (
        <PitchesManager onNewCountChange={setNewPitchCount} />
      ) : (
        <>

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-sm border border-slate-200 border-t-4 border-t-[#1C193F] bg-white p-4 dark:border-white/10 dark:border-t-[#F9B825] dark:bg-[#161333]">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-white/60">
            Total Berita
          </p>
          <p className="mt-1 text-2xl font-extrabold tabular-nums text-[#1C193F] dark:text-white">
            {stats.total}
          </p>
        </div>
        <div className="rounded-sm border border-slate-200 border-t-4 border-t-[#0F766E] bg-white p-4 dark:border-white/10 dark:bg-[#161333]">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-white/60">
            Published
          </p>
          <p className="mt-1 text-2xl font-extrabold tabular-nums text-[#0F766E] dark:text-[#5EEAD4]">
            {stats.published}
          </p>
        </div>
        <div className="rounded-sm border border-slate-200 border-t-4 border-t-[#F9B825] bg-white p-4 dark:border-white/10 dark:bg-[#161333]">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-white/60">
            Draft
          </p>
          <p className="mt-1 text-2xl font-extrabold tabular-nums text-[#9A6B00] dark:text-[#F9B825]">
            {stats.draft}
          </p>
        </div>
        <div className="rounded-sm border border-slate-200 border-t-4 border-t-[#B45309] bg-white p-4 dark:border-white/10 dark:bg-[#161333]">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-white/60">
            Headline Utama
          </p>
          <p className="mt-1 text-2xl font-extrabold tabular-nums text-[#B45309] dark:text-[#FBBF24]">
            {stats.headline}
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-1.5">
          {(["all", "published", "draft"] as const).map((st) => (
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
              {st === "all"
                ? "Semua"
                : st === "published"
                  ? "Published"
                  : "Draft"}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari judul, slug, reporter..."
            className="h-9 w-full rounded-sm border border-slate-300 bg-white pl-9 pr-3 text-xs text-[#1C193F] placeholder:text-slate-400 focus:border-[#1C193F] focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
          />
        </div>
      </div>

      {error && (
        <div className="rounded-sm border-l-4 border-[#E53E3E] bg-[#E53E3E]/10 px-4 py-3 text-xs font-semibold text-[#c53030] dark:text-[#ff9c9c]">
          {error}
        </div>
      )}

      {/* Articles Table */}
      <div className="overflow-hidden rounded-sm border border-slate-200 bg-white dark:border-white/10 dark:bg-[#161333]">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-16">
            <Loader2 className="h-6 w-6 animate-spin text-[#1C193F] dark:text-[#F9B825]" />
            <p className="mt-2.5 text-xs font-semibold text-slate-500 dark:text-white/60">
              Mengambil data berita dari Supabase...
            </p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <p className="text-base font-bold text-[#1C193F] dark:text-white">
              {articles.length === 0
                ? "Belum ada berita di tabel articles Supabase."
                : "Tidak ada berita yang cocok dengan filter."}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-white/60">
              {articles.length === 0
                ? "Selama tabel kosong, halaman utama tetap menampilkan data contoh (dummy). Klik 'Tambah Berita' untuk mulai menerbitkan artikel asli."
                : "Coba ubah kata kunci pencarian atau pilih filter status lain."}
            </p>
            {articles.length === 0 && (
              <Link
                href="/admin/tambah"
                className="mt-5 inline-flex items-center gap-2 rounded-sm bg-[#1C193F] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#F9B825] transition hover:bg-[#F9B825] hover:text-[#1C193F] dark:bg-[#F9B825] dark:text-[#1C193F]"
              >
                <FilePlus2 className="h-4 w-4" />
                Tambah Berita Pertama
              </Link>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-white/60">
                <tr>
                  <th className="px-4 py-3">Artikel</th>
                  <th className="px-4 py-3">Rubrik</th>
                  <th className="px-4 py-3">Kredit</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Tanggal</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                {filtered.map((item) => {
                  const cat = getCategoryMeta(item.category);
                  const isConfirming = confirmDeleteId === item.id;
                  return (
                    <tr
                      key={item.id}
                      className="transition hover:bg-slate-50/70 dark:hover:bg-white/5"
                    >
                      <td className="max-w-sm px-4 py-3.5">
                        <div className="flex items-start gap-3">
                          {item.image_url ? (
                            <img
                              src={item.image_url}
                              alt={item.title}
                              className="h-12 w-16 shrink-0 rounded-sm object-cover bg-slate-100"
                            />
                          ) : (
                            <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-sm bg-slate-100 text-[10px] font-bold text-slate-400 dark:bg-white/10">
                              No Img
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="line-clamp-2 font-extrabold leading-snug text-[#1C193F] dark:text-white">
                              {item.title}
                            </p>
                            <div className="mt-1 flex flex-wrap items-center gap-2">
                              <span className="truncate font-mono text-[10px] text-slate-500 dark:text-white/50">
                                /{item.slug}
                              </span>
                              {item.is_headline && (
                                <span className="inline-block rounded-sm border border-[#1C193F]/30 bg-[#F9B825]/30 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#1C193F] dark:border-[#F9B825]/50 dark:text-[#F9B825]">
                                  Headline
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span
                          className={`inline-block rounded-sm px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${cat.badgeClass}`}
                        >
                          {cat.shortName}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 text-xs whitespace-nowrap">
                        <p className="font-bold text-[#1C193F] dark:text-white">
                          {item.reporter}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-white/55">
                          Ed: {item.editor}
                        </p>
                      </td>

                      <td className="px-4 py-3.5 whitespace-nowrap">
                        {item.status === "published" ? (
                          <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#0F766E]/15 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0F766E] dark:text-[#5EEAD4]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#0F766E]" />
                            Published
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#F9B825]/20 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#9A6B00] dark:text-[#F9B825]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#F9B825]" />
                            Draft
                          </span>
                        )}
                      </td>

                      <td className="px-4 py-3.5 text-xs text-slate-500 whitespace-nowrap dark:text-white/60">
                        {formatShortDate(item.created_at)}
                      </td>

                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        {isConfirming ? (
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => void handleDelete(item.id)}
                              disabled={deletingId === item.id}
                              className="rounded-sm bg-[#E53E3E] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#c53030] disabled:opacity-60"
                            >
                              {deletingId === item.id ? "..." : "Ya, Hapus"}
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
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => void handleCopyReleaseInfo(item)}
                              title="Salin info rilis artikel baru untuk WhatsApp/Instagram"
                              className={`inline-flex h-8 items-center gap-1 rounded-sm border px-2.5 text-xs font-bold transition ${
                                copiedArticleId === item.id
                                  ? "border-[#0F766E] bg-[#0F766E]/15 text-[#0F766E] dark:text-[#5EEAD4]"
                                  : "border-[#F9B825]/60 bg-[#F9B825]/15 text-[#9A6B00] hover:bg-[#F9B825] hover:text-[#1C193F] dark:text-[#F9B825]"
                              }`}
                            >
                              {copiedArticleId === item.id ? (
                                <>
                                  <Check className="h-3.5 w-3.5" />
                                  Tersalin!
                                </>
                              ) : (
                                <>
                                  <Share2 className="h-3.5 w-3.5" />
                                  Salin Info Rilis
                                </>
                              )}
                            </button>
                            {item.status === "published" && (
                              <Link
                                href={`/berita/${item.slug}`}
                                target="_blank"
                                title="Lihat di portal"
                                className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-slate-200 text-slate-600 transition hover:border-[#0F766E] hover:text-[#0F766E] dark:border-white/15 dark:text-white/70"
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                              </Link>
                            )}
                            <Link
                              href={`/admin/edit/${item.id}`}
                              title="Edit berita"
                              className="inline-flex h-8 items-center gap-1 rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#1C193F] transition hover:border-[#F9B825] hover:bg-[#1C193F] hover:text-[#F9B825] dark:border-white/20 dark:bg-transparent dark:text-white dark:hover:border-[#F9B825] dark:hover:text-[#F9B825]"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                              Edit
                            </Link>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(item.id)}
                              title="Hapus berita"
                              className="inline-flex h-8 items-center gap-1 rounded-sm border border-[#E53E3E]/40 bg-[#E53E3E]/5 px-2.5 text-xs font-bold text-[#E53E3E] transition hover:bg-[#E53E3E] hover:text-white"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              Hapus
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
        </>
      )}
    </div>
  );
}
