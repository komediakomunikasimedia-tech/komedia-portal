"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, MessageSquareText, Send } from "lucide-react";
import type { StarterComment } from "@/data/articles";
import { getSupabaseClient } from "@/lib/supabase/client";

interface RuangTafsirProps {
  articleId?: string;
  slug: string;
  question: string;
  context: string;
  starterComments: StarterComment[];
}

function formatCommentTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function RuangTafsir({
  articleId,
  slug,
  question,
  context,
  starterComments,
}: RuangTafsirProps) {
  const storageKey = `komedia-ruang-tafsir-${slug}`;
  const [comments, setComments] = useState<StarterComment[]>(starterComments);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let active = true;

    const loadComments = async () => {
      const supabase = getSupabaseClient();
      if (supabase && articleId) {
        const { data, error: fetchErr } = await supabase
          .from("comments")
          .select("id, reader_name, comment_text, created_at")
          .eq("article_id", articleId)
          .order("created_at", { ascending: false });

        if (!fetchErr && data && active) {
          const mapped: StarterComment[] = data.map((row) => ({
            id: row.id,
            name: row.reader_name,
            role: "Pembaca KOMEDIA",
            body: row.comment_text,
            createdAt: formatCommentTime(row.created_at),
          }));
          setComments([...mapped, ...starterComments]);
          return;
        }
      }

      // Fallback localStorage saat Supabase belum terhubung
      try {
        const saved = window.localStorage.getItem(storageKey);
        if (saved && active) {
          const parsed = JSON.parse(saved) as StarterComment[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            setComments([...parsed, ...starterComments]);
          }
        }
      } catch {
        // Ignore storage errors
      }
    };

    void loadComments();
    return () => {
      active = false;
    };
  }, [articleId, storageKey, starterComments]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedBody = body.trim();

    if (!trimmedName || !trimmedBody) {
      setError("Mohon lengkapi nama dan tanggapanmu terlebih dahulu.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    const supabase = getSupabaseClient();
    if (supabase && articleId) {
      const { data, error: insertErr } = await supabase
        .from("comments")
        .insert({
          article_id: articleId,
          reader_name: trimmedName,
          comment_text: trimmedBody,
        })
        .select("id, reader_name, comment_text, created_at")
        .single();

      if (insertErr) {
        setError("Gagal mengirim tanggapan ke server. Silakan coba lagi.");
        setIsSubmitting(false);
        return;
      }

      const savedComment: StarterComment = {
        id: data.id,
        name: data.reader_name,
        role: role.trim() || "Pembaca KOMEDIA",
        body: data.comment_text,
        createdAt: "Baru saja",
      };
      setComments((prev) => [savedComment, ...prev]);
    } else {
      const newComment: StarterComment = {
        id: `user-${Date.now()}`,
        name: trimmedName,
        role: role.trim() || "Pembaca KOMEDIA",
        body: trimmedBody,
        createdAt: "Baru saja",
      };

      try {
        const saved = window.localStorage.getItem(storageKey);
        const existing: StarterComment[] = saved ? JSON.parse(saved) : [];
        const updatedUserComments = [newComment, ...existing];
        window.localStorage.setItem(
          storageKey,
          JSON.stringify(updatedUserComments)
        );
        setComments([...updatedUserComments, ...starterComments]);
      } catch {
        setComments((prev) => [newComment, ...prev]);
      }
    }

    setName("");
    setRole("");
    setBody("");
    setIsSubmitting(false);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  const getInitials = (fullName: string) =>
    fullName
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? "")
      .join("");

  return (
    <section
      id="ruang-tafsir"
      className="mt-12 scroll-mt-28 overflow-hidden rounded-[2px] border-[3px] border-[#1C193F] bg-[#FFFDF5] shadow-[6px_6px_0px_#1C193F] dark:border-[#F9B825] dark:bg-[#161333] dark:shadow-[6px_6px_0px_rgba(249,184,37,0.3)]"
      aria-labelledby="ruang-tafsir-heading"
    >
      {/* Editorial Prompt Header (Playful Yellow Base) */}
      <div className="border-b-2 border-[#1C193F] bg-[#F9B825] px-6 py-6 text-[#1C193F] dark:border-[#F9B825]/40 dark:bg-[#1C193F] dark:text-white sm:px-8">
        <div className="inline-flex items-center gap-2 border-l-[3px] border-[#1C193F] pl-2.5 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#1C193F] dark:border-[#F9B825] dark:text-[#F9B825]">
          Ruang Tafsir &middot; Diskusi Terbuka
        </div>

        <h2
          id="ruang-tafsir-heading"
          className="mt-3 font-serif text-[22px] font-bold italic leading-snug tracking-[-0.01em] sm:text-[26px]"
        >
          &ldquo;{question}&rdquo;
        </h2>

        <p className="mt-2 max-w-2xl text-sm font-medium leading-relaxed text-[#1C193F]/85 dark:text-white/75">
          {context}
        </p>
      </div>

      {/* Form + Newspaper-style Comments List */}
      <div className="p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="tafsir-name"
                className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-white/70"
              >
                Nama Panggilan *
              </label>
              <input
                id="tafsir-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Dita Putri"
                className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-[#1C193F] placeholder:text-slate-400 transition focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-white/20 dark:bg-[#24204F] dark:text-white dark:placeholder:text-white/40 dark:focus:border-[#F9B825]"
              />
            </div>

            <div>
              <label
                htmlFor="tafsir-role"
                className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-white/70"
              >
                Latar Belakang (Opsional)
              </label>
              <input
                id="tafsir-role"
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Contoh: Mahasiswa Komunikasi"
                className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-[#1C193F] placeholder:text-slate-400 transition focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-white/20 dark:bg-[#24204F] dark:text-white dark:placeholder:text-white/40 dark:focus:border-[#F9B825]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="tafsir-body"
              className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-white/70"
            >
              Sudut Pandang / Komentarmu *
            </label>
            <textarea
              id="tafsir-body"
              rows={3}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Tulis tafsir, pengalaman, atau sanggahanmu dengan santun dan argumentatif..."
              className="w-full resize-none rounded-sm border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm leading-relaxed text-[#1C193F] placeholder:text-slate-400 transition focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-white/20 dark:bg-[#24204F] dark:text-white dark:placeholder:text-white/40 dark:focus:border-[#F9B825]"
            />
          </div>

          {error && (
            <p className="text-xs font-semibold text-[#B45309] dark:text-[#FBBF24]">{error}</p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[11px] text-slate-500 dark:text-white/55">
              {articleId
                ? "Komentarmu langsung tersimpan ke database Ruang Tafsir KOMEDIA."
                : "Mode pratinjau: tersimpan lokal di browser hingga URL Supabase aktif."}
            </p>

            <button
              type="submit"
              disabled={isSubmitting}
              className="tactile-btn group inline-flex items-center gap-2 rounded-[2px] bg-[#1C193F] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#F9B825] hover:bg-[#F9B825] hover:text-[#1C193F] disabled:opacity-60 dark:bg-[#F9B825] dark:text-[#1C193F] dark:hover:bg-white"
            >
              <Send className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              {isSubmitting ? "Mengirim..." : "Kirim Tanggapan"}
            </button>
          </div>

          {submitted && (
            <div className="flex items-center gap-2 rounded-sm border border-[#0F766E]/30 bg-[#0F766E]/10 px-4 py-2.5 text-xs font-semibold text-[#0F766E] dark:text-[#5EEAD4]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              Terima kasih! Tanggapanmu sudah ditambahkan ke Ruang Tafsir.
            </div>
          )}
        </form>

        {/* Comments List with Hairline Dividers */}
        <div className="mt-8 border-t-2 border-slate-200 pt-5 dark:border-white/15">
          <div className="mb-2 flex items-center gap-2">
            <MessageSquareText className="h-4 w-4 text-[#F9B825]" />
            <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#1C193F] dark:text-white">
              Tanggapan Pembaca ({comments.length})
            </h3>
          </div>

          {comments.length === 0 ? (
            <div className="mt-3 border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center dark:border-white/15 dark:bg-white/5">
              <p className="text-sm font-semibold text-[#1C193F] dark:text-white/80">
                Belum ada tanggapan di artikel ini.
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-white/55">
                Jadilah yang pertama membuka perspektif di Ruang Tafsir.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-white/10">
              {comments.map((comment) => (
                <div key={comment.id} className="py-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#1C193F] text-xs font-extrabold text-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F]">
                      {getInitials(comment.name)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-extrabold text-[#1C193F] dark:text-white">
                            {comment.name}
                          </span>
                          {comment.role && (
                            <span className="border-l border-slate-300 pl-2 text-[11px] font-medium text-slate-500 dark:border-white/20 dark:text-white/60">
                              {comment.role}
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] font-medium text-slate-400 dark:text-white/45">
                          {comment.createdAt}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-white/80">
                        {comment.body}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
