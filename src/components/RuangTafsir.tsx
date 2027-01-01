"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Check, Quote } from "lucide-react";
import type { StarterComment } from "@/data/articles";
import { getSupabaseClient } from "@/lib/supabase/client";

interface PollData {
  question: string;
  options: string[];
}

interface RuangTafsirProps {
  articleId?: string;
  slug: string;
  question: string;
  context: string;
  poll?: PollData;
  starterComments: StarterComment[];
}

const DEFAULT_POLL: PollData = {
  question:
    "Setelah membaca liputan ini, bagaimana pandanganmu terhadap isu yang diangkat?",
  options: [
    "Sangat relevan dengan keseharian",
    "Menarik, perlu sudut pandang tambahan",
    "Saya punya pandangan yang berbeda",
  ],
};

function getInitialPollCounts(slug: string, optionCount: number): number[] {
  const safeCount = Math.max(2, optionCount);
  const key = (slug || "komedia-poll").trim().toLowerCase();

  // FNV-1a 32-bit deterministic hash so every article (including new Supabase slugs)
  // produces a stable, realistic distribution between 15 and 25 initial votes.
  let hash = 2166136261;
  for (let i = 0; i < key.length; i++) {
    hash ^= key.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const unsigned = hash >>> 0;

  const targetTotal = 15 + (unsigned % 11); // 15..25 initial votes
  const minPerOption = safeCount <= 2 ? 4 : 2;
  const remaining = Math.max(0, targetTotal - safeCount * minPerOption);

  // Build varied positive weights so shares look organic (not flat 33/33/33)
  const weights = Array.from({ length: safeCount }, (_, idx) => {
    const mixed = Math.imul(unsigned ^ ((idx + 1) * 2654435761), 2246822519) >>> 0;
    const base = 18 + (mixed % 65);
    // Slight realistic skew toward the leading option determined by hash
    const leadIndex = (unsigned >>> 4) % safeCount;
    return idx === leadIndex ? base + 36 : base;
  });

  const weightSum = weights.reduce((acc, w) => acc + w, 0);
  const counts = weights.map(
    (w) => minPerOption + Math.floor((remaining * w) / weightSum)
  );

  // Distribute rounding remainder deterministically so total strictly equals targetTotal
  let allocated = counts.reduce((acc, c) => acc + c, 0);
  let cursor = (unsigned >>> 8) % safeCount;
  while (allocated < targetTotal) {
    counts[cursor] += 1;
    allocated += 1;
    cursor = (cursor + 1) % safeCount;
  }

  return counts;
}

function getRoundedPercentages(counts: number[]): number[] {
  const total = counts.reduce((sum, val) => sum + val, 0);
  if (total <= 0) return counts.map(() => 0);

  const raw = counts.map((val) => (val / total) * 100);
  const floored = raw.map((p) => Math.floor(p));
  let remainder = 100 - floored.reduce((sum, p) => sum + p, 0);

  const order = raw
    .map((val, idx) => ({ idx, frac: val - floored[idx] }))
    .sort((a, b) => b.frac - a.frac);

  for (let i = 0; i < order.length && remainder > 0; i++) {
    floored[order[i].idx] += 1;
    remainder -= 1;
  }

  return floored;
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
  poll,
  starterComments,
}: RuangTafsirProps) {
  const storageKey = `komedia-ruang-tafsir-${slug}`;
  const pollStorageKey = `komedia-poll-${slug}`;

  const activePoll = useMemo<PollData>(() => {
    const customOptions = poll?.options
      ?.map((o) => o.trim())
      .filter(Boolean)
      .slice(0, 3);
    if (poll?.question?.trim() && customOptions && customOptions.length >= 2) {
      return {
        question: poll.question.trim(),
        options: customOptions,
      };
    }
    return DEFAULT_POLL;
  }, [poll]);

  const baseCounts = useMemo(
    () => getInitialPollCounts(slug, activePoll.options.length),
    [slug, activePoll.options.length]
  );

  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [comments, setComments] = useState<StarterComment[]>(starterComments);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    try {
      const savedVote = window.localStorage.getItem(pollStorageKey);
      if (savedVote !== null) {
        const idx = Number.parseInt(savedVote, 10);
        if (Number.isInteger(idx) && idx >= 0 && idx < activePoll.options.length) {
          setSelectedOption(idx);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, [pollStorageKey, activePoll.options.length]);

  const handleVote = (optionIndex: number) => {
    setSelectedOption(optionIndex);
    try {
      window.localStorage.setItem(pollStorageKey, String(optionIndex));
    } catch {
      // Ignore storage errors
    }
  };

  const pollCounts = useMemo(() => {
    return baseCounts.map((count, idx) =>
      selectedOption === idx ? count + 1 : count
    );
  }, [baseCounts, selectedOption]);

  const totalVotes = useMemo(
    () => pollCounts.reduce((sum, val) => sum + val, 0),
    [pollCounts]
  );

  const pollPercentages = useMemo(
    () => getRoundedPercentages(pollCounts),
    [pollCounts]
  );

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
      className="ruang-tafsir-box mt-12 scroll-mt-28 overflow-hidden rounded-[2px] border-[3px] border-[#1C193F] bg-[#FFFDF5] shadow-[6px_6px_0px_#1C193F] dark:border-[#F9B825] dark:bg-[#161333] dark:shadow-[6px_6px_0px_rgba(249,184,37,0.3)]"
      aria-labelledby="ruang-tafsir-heading"
    >
      {/* Editorial Prompt Header (Playful Yellow Base) */}
      <div className="border-b-2 border-[#1C193F] bg-[#F9B825] px-6 py-6 text-[#1C193F] dark:border-[#F9B825]/40 dark:bg-[#1C193F] dark:text-white sm:px-8">
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 border-l-[3px] border-[#1C193F] pl-2.5 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#1C193F] dark:border-[#F9B825] dark:text-[#F9B825]">
            Ruang Tafsir &middot; Diskusi Terbuka
          </div>
          <span
            className="quote-spring-mark h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-[#1C193F] bg-[#FFFDF5] text-[#1C193F] dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F]"
            aria-hidden="true"
          >
            <Quote className="h-4 w-4 fill-current" />
          </span>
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

      {/* Poll + Form + Newspaper-style Comments List */}
      <div className="p-6 sm:p-8">
        {/* Compact 1-Click Interactive Reader Poll */}
        <div className="mb-7 rounded-sm border-2 border-[#1C193F]/20 bg-[#FAFAFA] p-4 dark:border-[#F9B825]/35 dark:bg-[#12102B] sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="border-l-[3px] border-[#F9B825] pl-2 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#9A6B00] dark:text-[#F9B825]">
              Jajak Pendapat Pembaca &middot; 1-Klik
            </span>
            <span className="text-[11px] font-bold tabular-nums text-[#1C193F]/70 dark:text-[#CBD5E1]">
              {totalVotes} suara {selectedOption !== null ? "tercatat" : "· Pilih 1 opsi"}
            </span>
          </div>

          <p className="mt-2 font-serif text-[15.5px] font-bold leading-snug text-[#1C193F] dark:text-[#F8FAFC]">
            {activePoll.question}
          </p>

          <div className="mt-3.5 space-y-2.5" role="radiogroup" aria-label={activePoll.question}>
            {activePoll.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const hasVoted = selectedOption !== null;
              const pct = pollPercentages[idx] ?? 0;
              const count = pollCounts[idx] ?? 0;

              return (
                <button
                  key={`${idx}-${option}`}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleVote(idx)}
                  className={`tactile-btn group relative w-full overflow-hidden rounded-[2px] border-2 px-3.5 py-2.5 text-left transition ${
                    isSelected
                      ? "border-[#1C193F] bg-white dark:border-[#F9B825] dark:bg-[#1E1B4B]"
                      : "border-[#1C193F]/20 bg-white hover:border-[#1C193F] hover:bg-[#F9B825]/10 dark:border-white/20 dark:bg-[#1A173C] dark:hover:border-[#F9B825] dark:hover:bg-[#24204F]"
                  }`}
                >
                  {/* Animated Percentage Bar (always populated from realistic seed votes) */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-y-0 left-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isSelected
                        ? "bg-[#F9B825]/45 dark:bg-[#F9B825]/32"
                        : hasVoted
                          ? "bg-[#1C193F]/10 dark:bg-white/10"
                          : "bg-[#F9B825]/22 dark:bg-[#F9B825]/14"
                    }`}
                    style={{ width: `${pct}%` }}
                  />

                  <span className="relative z-10 flex items-center justify-between gap-3">
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 transition ${
                          isSelected
                            ? "border-[#1C193F] bg-[#1C193F] text-[#F9B825] dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F]"
                            : "border-[#1C193F]/35 group-hover:border-[#1C193F] dark:border-[#CBD5E1]/55 dark:group-hover:border-[#F9B825]"
                        }`}
                      >
                        {isSelected && <Check className="h-2.5 w-2.5" strokeWidth={3.2} />}
                      </span>
                      <span
                        className={`text-[13px] leading-snug ${
                          isSelected
                            ? "font-extrabold text-[#1C193F] dark:text-[#F8FAFC]"
                            : "font-semibold text-[#1C193F]/90 dark:text-[#E2E8F0]"
                        }`}
                      >
                        {option}
                      </span>
                    </span>

                    <span className="flex shrink-0 items-center gap-1.5 text-[11.5px] tabular-nums">
                      <span className="hidden font-medium text-[#1C193F]/55 dark:text-[#CBD5E1]/75 sm:inline">
                        {count} suara
                      </span>
                      <span
                        className={`font-extrabold ${
                          isSelected
                            ? "text-[#1C193F] dark:text-[#F9B825]"
                            : "text-[#1C193F]/75 dark:text-[#CBD5E1]"
                        }`}
                      >
                        {pct}%
                      </span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <p className="mt-2.5 text-[11px] font-medium text-[#1C193F]/65 dark:text-[#CBD5E1]/80">
              Terima kasih sudah berpartisipasi! Klik opsi lain jika ingin mengubah
              pilihanmu, atau lanjutkan argumenmu di kolom komentar di bawah.
            </p>
          )}
        </div>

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
                className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-[#1C193F] placeholder:text-slate-400 transition focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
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
                className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-[#1C193F] placeholder:text-slate-400 transition focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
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
              className="w-full resize-none rounded-sm border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm leading-relaxed text-[#1C193F] placeholder:text-slate-400 transition focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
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
              className="tactile-btn rounded-[2px] bg-[#1C193F] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#F9B825] hover:bg-[#F9B825] hover:text-[#1C193F] disabled:opacity-60 dark:bg-[#F9B825] dark:text-[#1C193F] dark:hover:bg-white"
            >
              {isSubmitting ? "Mengirim..." : "Kirim Tanggapan"}
            </button>
          </div>

          {submitted && (
            <div className="rounded-sm border-2 border-[#0F766E] bg-[#0F766E]/10 px-4 py-2.5 text-xs font-bold text-[#0F766E] dark:text-[#5EEAD4]">
              Terima kasih! Tanggapanmu sudah ditambahkan ke Ruang Tafsir.
            </div>
          )}
        </form>

        {/* Comments List with Hairline Dividers */}
        <div className="mt-8 border-t-2 border-slate-200 pt-5 dark:border-white/15">
          <div className="mb-2 border-l-[3px] border-[#F9B825] pl-2.5">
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
