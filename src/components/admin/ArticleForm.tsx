"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ImagePlus,
  Loader2,
  Save,
  Trash2,
} from "lucide-react";
import {
  CATEGORIES,
  normalizeCategorySlug,
  type CategorySlug,
} from "@/lib/categories";
import {
  isValidLatLng,
  parseCoverageLocationValue,
  serializeCoverageLocation,
} from "@/lib/bandung-locations";
import { BandungLocationPicker } from "./BandungLocationPicker";
import { getSupabaseClient } from "@/lib/supabase/client";
import type {
  ArticleStatus,
  DbArticleRow,
  DbCoverageArchiveRow,
} from "@/lib/supabase/types";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 90);
}

function getYoutubeEmbedPreview(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (trimmed.includes("/embed/")) return trimmed;
  try {
    const parsed = new URL(trimmed);
    const id =
      parsed.hostname === "youtu.be"
        ? parsed.pathname.slice(1)
        : parsed.searchParams.get("v");
    return id ? `https://www.youtube.com/embed/${id}` : null;
  } catch {
    return null;
  }
}

interface ArticleFormProps {
  mode: "create" | "edit";
  initialData?: DbArticleRow;
}

export function ArticleForm({ mode, initialData }: ArticleFormProps) {
  const router = useRouter();

  const [title, setTitle] = useState(initialData?.title ?? "");
  const [slug, setSlug] = useState(initialData?.slug ?? "");
  const [slugEditedManually, setSlugEditedManually] = useState(
    mode === "edit"
  );
  const [category, setCategory] = useState<CategorySlug>(
    initialData?.category
      ? normalizeCategorySlug(initialData.category)
      : "society-culture"
  );
  const [summary, setSummary] = useState(initialData?.summary ?? "");
  const [imageUrl, setImageUrl] = useState(initialData?.image_url ?? "");
  const [videoUrl, setVideoUrl] = useState(initialData?.video_url ?? "");
  const [content, setContent] = useState(initialData?.content ?? "");
  const [reporter, setReporter] = useState(initialData?.reporter ?? "");
  const [editor, setEditor] = useState(initialData?.editor ?? "");
  const [visualCredit, setVisualCredit] = useState(
    initialData?.visual_credit ?? ""
  );
  const [discussionPrompt, setDiscussionPrompt] = useState(
    initialData?.discussion_prompt ?? ""
  );
  const [editorialQuote, setEditorialQuote] = useState(
    initialData?.editorial_quote ?? ""
  );
  const initialPollOptions = Array.isArray(initialData?.poll_options)
    ? initialData.poll_options
    : [];
  const [pollQuestion, setPollQuestion] = useState(
    initialData?.poll_question ?? ""
  );
  const [pollOption1, setPollOption1] = useState(initialPollOptions[0] ?? "");
  const [pollOption2, setPollOption2] = useState(initialPollOptions[1] ?? "");
  const [pollOption3, setPollOption3] = useState(initialPollOptions[2] ?? "");
  const [status, setStatus] = useState<ArticleStatus>(
    initialData?.status === "published" ? "published" : "draft"
  );
  const [isHeadline, setIsHeadline] = useState(
    initialData?.is_headline ?? false
  );
  const [archiveId, setArchiveId] = useState<string>(
    initialData?.archive_id ?? ""
  );
  const parsedInitialLocation = parseCoverageLocationValue(
    initialData?.coverage_location
  );
  const [coverageLocationId, setCoverageLocationId] = useState<string>(
    parsedInitialLocation.id ?? ""
  );
  const [coveragePlaceLabel, setCoveragePlaceLabel] = useState<string>(
    parsedInitialLocation.label ?? ""
  );
  const [coverageLatInput, setCoverageLatInput] = useState<string>(
    parsedInitialLocation.lat !== null &&
      parsedInitialLocation.lat !== undefined
      ? String(parsedInitialLocation.lat)
      : ""
  );
  const [coverageLngInput, setCoverageLngInput] = useState<string>(
    parsedInitialLocation.lng !== null &&
      parsedInitialLocation.lng !== undefined
      ? String(parsedInitialLocation.lng)
      : ""
  );
  const [archiveOptions, setArchiveOptions] = useState<
    Pick<DbCoverageArchiveRow, "id" | "title" | "slug" | "coverage_date">[]
  >([]);
  const [archiveLoadError, setArchiveLoadError] = useState("");

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    let active = true;
    const loadArchiveOptions = async () => {
      const { data, error: fetchErr } = await supabase
        .from("coverage_archives")
        .select("id, title, slug, coverage_date")
        .order("coverage_date", { ascending: false });

      if (!active) return;

      if (fetchErr) {
        setArchiveLoadError(
          "Daftar album belum dapat dimuat (pastikan tabel & akses coverage_archives sudah diaktifkan)."
        );
        return;
      }

      setArchiveOptions(data ?? []);
    };

    void loadArchiveOptions();
    return () => {
      active = false;
    };
  }, []);

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [uploadSuccess, setUploadSuccess] = useState("");

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugEditedManually) {
      setSlug(slugify(val));
    }
  };

  const handleUploadThumbnail = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    setUploadSuccess("");

    const isHeic =
      /\.(heic|heif)$/i.test(file.name) ||
      /image\/hei(c|f)/i.test(file.type);
    if (isHeic) {
      setError(
        "Format HEIC/HEIF tidak didukung sebagian besar browser web. Mohon konversi atau simpan foto ke format JPG, PNG, atau WebP terlebih dahulu."
      );
      e.target.value = "";
      return;
    }

    if (!file.type.startsWith("image/")) {
      setError("File harus berupa gambar (JPG, PNG, WebP, atau GIF).");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Ukuran foto maksimal 5 MB.");
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      setError("Koneksi Supabase belum aktif.");
      return;
    }

    setUploading(true);
    try {
      const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
      const safeSlug = slugify(slug || title || "berita") || "berita";
      const filePath = `thumbnails/${Date.now()}-${safeSlug}.${ext}`;

      const { error: uploadErr } = await supabase.storage
        .from("media-portal")
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadErr) {
        setError(
          `Gagal mengupload foto ke bucket media-portal: ${uploadErr.message}`
        );
        return;
      }

      const { data: publicData } = supabase.storage
        .from("media-portal")
        .getPublicUrl(filePath);

      setImageUrl(publicData.publicUrl);
      setUploadSuccess("Foto berhasil diupload ke bucket media-portal.");
    } catch {
      setError("Terjadi kesalahan saat mengupload foto.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const cleanSlug = slugify(slug || title);
    if (
      !title.trim() ||
      !cleanSlug ||
      !summary.trim() ||
      !content.trim() ||
      !reporter.trim() ||
      !editor.trim() ||
      !visualCredit.trim()
    ) {
      setError(
        "Mohon lengkapi seluruh kolom wajib (Judul, Slug, Ringkasan, Isi Berita, dan Kredit Redaksi)."
      );
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      setError("Koneksi Supabase belum aktif.");
      return;
    }

    const cleanedPollOptions = [pollOption1, pollOption2, pollOption3]
      .map((opt) => opt.trim())
      .filter(Boolean);
    const trimmedPollQuestion = pollQuestion.trim();

    if (trimmedPollQuestion && cleanedPollOptions.length < 2) {
      setError(
        "Untuk mengaktifkan Jajak Pendapat (Polling), mohon isi minimal 2 opsi jawaban."
      );
      return;
    }

    setSaving(true);

    const hasPollInput =
      trimmedPollQuestion.length > 0 || cleanedPollOptions.length > 0;
    const hasExistingPollColumns =
      initialData !== undefined &&
      ("poll_question" in initialData || "poll_options" in initialData);
    const trimmedEditorialQuote = editorialQuote.trim();
    const hasExistingEditorialQuoteColumn =
      initialData !== undefined && "editorial_quote" in initialData;
    const hasExistingArchiveColumn =
      initialData !== undefined && "archive_id" in initialData;
    const hasExistingLocationColumn =
      initialData !== undefined && "coverage_location" in initialData;

    const payload: {
      title: string;
      slug: string;
      category: CategorySlug;
      summary: string;
      content: string;
      image_url: string | null;
      video_url: string | null;
      reporter: string;
      editor: string;
      visual_credit: string;
      discussion_prompt: string | null;
      editorial_quote?: string | null;
      poll_question?: string | null;
      poll_options?: string[] | null;
      coverage_location?: string | null;
      archive_id?: string | null;
      status: ArticleStatus;
      is_headline: boolean;
    } = {
      title: title.trim(),
      slug: cleanSlug,
      category,
      summary: summary.trim(),
      content: content.trim(),
      image_url: imageUrl.trim() || null,
      video_url: videoUrl.trim() || null,
      reporter: reporter.trim(),
      editor: editor.trim(),
      visual_credit: visualCredit.trim(),
      discussion_prompt: discussionPrompt.trim() || null,
      status,
      is_headline: isHeadline,
    };

    if (trimmedEditorialQuote.length > 0 || hasExistingEditorialQuoteColumn) {
      payload.editorial_quote = trimmedEditorialQuote || null;
    }

    if (hasPollInput || hasExistingPollColumns) {
      payload.poll_question =
        trimmedPollQuestion && cleanedPollOptions.length >= 2
          ? trimmedPollQuestion
          : null;
      payload.poll_options =
        trimmedPollQuestion && cleanedPollOptions.length >= 2
          ? cleanedPollOptions
          : null;
    }

    if (archiveId.trim().length > 0 || hasExistingArchiveColumn) {
      payload.archive_id = archiveId.trim() || null;
    }

    const parsedLatRaw = coverageLatInput.trim().replace(",", ".");
    const parsedLngRaw = coverageLngInput.trim().replace(",", ".");
    const hasPartialCoords =
      (parsedLatRaw.length > 0 && parsedLngRaw.length === 0) ||
      (parsedLatRaw.length === 0 && parsedLngRaw.length > 0);
    const parsedLat = parsedLatRaw ? Number(parsedLatRaw) : null;
    const parsedLng = parsedLngRaw ? Number(parsedLngRaw) : null;

    if (
      hasPartialCoords ||
      (parsedLat !== null &&
        parsedLng !== null &&
        !isValidLatLng(parsedLat, parsedLng))
    ) {
      setError(
        "Koordinat GPS belum valid. Pastikan Latitude (-90 s/d 90) dan Longitude (-180 s/d 180) diisi keduanya."
      );
      setSaving(false);
      return;
    }

    const serializedLocation = serializeCoverageLocation({
      locationId: coverageLocationId,
      placeLabel: coveragePlaceLabel,
      lat: parsedLat,
      lng: parsedLng,
    });

    if (serializedLocation !== null || hasExistingLocationColumn) {
      payload.coverage_location = serializedLocation;
    }

    try {
      const formatSaveError = (err: { code?: string; message: string }) => {
        if (err.code === "23505") {
          return "Slug sudah digunakan artikel lain. Silakan ubah slug agar unik.";
        }
        if (err.code === "42703" || err.message.includes("editorial_quote")) {
          return "Kolom editorial_quote belum ada di tabel articles Supabase. Jalankan: ALTER TABLE articles ADD COLUMN IF NOT EXISTS editorial_quote text;";
        }
        if (err.message.includes("archive_id")) {
          return "Kolom archive_id belum ada di tabel articles Supabase. Jalankan migrasi pada supabase/schema.sql.";
        }
        if (
          err.message.includes("poll_question") ||
          err.message.includes("poll_options")
        ) {
          return "Kolom poll_question / poll_options belum ada di tabel articles Supabase. Jalankan: ALTER TABLE articles ADD COLUMN IF NOT EXISTS poll_question text, ADD COLUMN IF NOT EXISTS poll_options jsonb;";
        }
        return err.message;
      };

      const isMissingLocationCol = (err: {
        code?: string;
        message: string;
      }) =>
        err.message.toLowerCase().includes("coverage_location") ||
        (err.code === "PGRST204" &&
          err.message.toLowerCase().includes("coverage_location"));

      if (mode === "create") {
        let { error: insertErr } = await supabase
          .from("articles")
          .insert(payload);

        if (insertErr && isMissingLocationCol(insertErr)) {
          const fallbackPayload = { ...payload };
          delete fallbackPayload.coverage_location;
          const retry = await supabase
            .from("articles")
            .insert(fallbackPayload);
          insertErr = retry.error;
        }

        if (insertErr) {
          setError(`Gagal menyimpan berita: ${formatSaveError(insertErr)}`);
          setSaving(false);
          return;
        }
      } else if (initialData) {
        let { error: updateErr } = await supabase
          .from("articles")
          .update(payload)
          .eq("id", initialData.id);

        if (updateErr && isMissingLocationCol(updateErr)) {
          const fallbackPayload = { ...payload };
          delete fallbackPayload.coverage_location;
          const retry = await supabase
            .from("articles")
            .update(fallbackPayload)
            .eq("id", initialData.id);
          updateErr = retry.error;
        }

        if (updateErr) {
          setError(`Gagal memperbarui berita: ${formatSaveError(updateErr)}`);
          setSaving(false);
          return;
        }
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Terjadi kesalahan jaringan saat menyimpan berita.");
      setSaving(false);
    }
  };

  const embedPreview = getYoutubeEmbedPreview(videoUrl);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#1C193F] pb-4 dark:border-[#F9B825]">
        <div>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 transition hover:text-[#1C193F] dark:text-white/60 dark:hover:text-[#F9B825]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Daftar Berita
          </Link>
          <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#1C193F] dark:text-white">
            {mode === "create" ? "Tambah Berita Baru" : "Edit Berita"}
          </h1>
        </div>

        <button
          type="submit"
          disabled={saving || uploading}
          className="inline-flex items-center gap-2 rounded-sm bg-[#1C193F] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#F9B825] transition hover:bg-[#F9B825] hover:text-[#1C193F] disabled:opacity-60 dark:bg-[#F9B825] dark:text-[#1C193F] dark:hover:bg-white"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          {saving
            ? "Menyimpan..."
            : mode === "create"
              ? "Simpan Berita"
              : "Simpan Perubahan"}
        </button>
      </div>

      {error && (
        <div className="rounded-sm border-l-4 border-[#E53E3E] bg-[#E53E3E]/10 px-4 py-3 text-sm font-semibold text-[#c53030] dark:text-[#ff9c9c]">
          {error}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Main Editorial Column (8 cols) */}
        <div className="space-y-5 lg:col-span-8">
          <div className="rounded-sm border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#161333] sm:p-6 space-y-4">
            <h2 className="border-b border-slate-200 pb-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#1C193F] dark:border-white/10 dark:text-[#F9B825]">
              Konten Utama
            </h2>

            {/* Judul */}
            <div>
              <label
                htmlFor="field-title"
                className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-white/75"
              >
                Judul Berita *
              </label>
              <input
                id="field-title"
                type="text"
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="Contoh: Jebakan Algoritma FYP di Kalangan Mahasiswa"
                className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-[#1C193F] placeholder:font-normal placeholder:text-slate-400 focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
              />
            </div>

            {/* Slug */}
            <div>
              <label
                htmlFor="field-slug"
                className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-white/75"
              >
                Slug URL *{" "}
                <span className="font-normal normal-case text-slate-400">
                  (otomatis terisi dari judul)
                </span>
              </label>
              <div className="flex items-center rounded-sm border border-slate-300 bg-slate-50 dark:border-[#F9B825]/35 dark:bg-[#12102B]">
                <span className="border-r border-slate-300 px-3 py-2.5 text-xs font-mono text-slate-500 dark:border-white/15 dark:text-[#CBD5E1]/70">
                  /berita/
                </span>
                <input
                  id="field-slug"
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => {
                    setSlugEditedManually(true);
                    setSlug(e.target.value);
                  }}
                  onBlur={() => setSlug(slugify(slug))}
                  placeholder="judul-berita-anda"
                  className="w-full bg-transparent px-3 py-2.5 text-xs font-mono text-[#1C193F] placeholder:text-slate-400 focus:outline-none dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:bg-[#1E1B4B]"
                />
              </div>
            </div>

            {/* Summary */}
            <div>
              <label
                htmlFor="field-summary"
                className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-white/75"
              >
                Ringkasan Singkat *
              </label>
              <textarea
                id="field-summary"
                required
                rows={2}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="1–2 kalimat inti berita yang tampil di kartu beranda dan preview..."
                className="w-full resize-none rounded-sm border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-[#1C193F] placeholder:text-slate-400 focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
              />
            </div>

            {/* Content */}
            <div>
              <label
                htmlFor="field-content"
                className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-white/75"
              >
                Isi Berita *
              </label>
              <p className="mb-2 text-[11px] text-slate-500 dark:text-white/55">
                Pisahkan paragraf dengan satu baris kosong. Awali baris dengan{" "}
                <code className="rounded-sm bg-slate-200 px-1 dark:bg-white/10">
                  ## 
                </code>{" "}
                untuk subjudul atau{" "}
                <code className="rounded-sm bg-slate-200 px-1 dark:bg-white/10">
                  &gt; 
                </code>{" "}
                untuk kutipan menonjol.
              </p>
              <textarea
                id="field-content"
                required
                rows={12}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Tulis isi artikel lengkap di sini..."
                className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3.5 py-3 text-sm leading-relaxed text-[#1C193F] placeholder:text-slate-400 focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
              />
            </div>
          </div>

          {/* Quotes / Kesimpulan Redaksi KOMEDIA (Opsional) */}
          <div className="rounded-sm border-2 border-[#1C193F] border-l-[6px] border-l-[#F9B825] bg-[#FFFDF5] p-5 dark:border-[#F9B825]/50 dark:border-l-[#F9B825] dark:bg-[#161333] sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="field-editorial-quote"
                className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#1C193F] dark:text-[#F9B825]"
              >
                Quotes / Kesimpulan Redaksi KOMEDIA
              </label>
              <span className="rounded-[2px] border border-[#1C193F] bg-[#F9B825] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#1C193F]">
                Opsional · Penutup Artikel
              </span>
            </div>
            <p className="mt-1.5 text-xs text-slate-600 dark:text-white/65">
              Jika diisi, tampil sebagai kotak kuning-navy berlabel{" "}
              <strong>TAFSIR REDAKSI · KOMEDIA</strong> dengan tombol{" "}
              <strong>Kutip &amp; Bagikan</strong> tepat sebelum Ruang Tafsir. Disimpan
              ke kolom{" "}
              <code className="rounded-sm bg-slate-200 px-1 dark:bg-white/10">
                editorial_quote
              </code>
              .
            </p>
            <textarea
              id="field-editorial-quote"
              rows={3}
              value={editorialQuote}
              onChange={(e) => setEditorialQuote(e.target.value)}
              placeholder="Contoh: Kota yang sehat tidak diukur dari banyaknya kafe estetik, melainkan dari tersedianya ruang duduk gratis bagi warganya."
              className="mt-3 w-full resize-none rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#1C193F] placeholder:text-slate-400 focus:border-[#1C193F] focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
            />
          </div>

          {/* Pertanyaan Pemantik Ruang Tafsir & Polling Opsional */}
          <div className="space-y-5 rounded-sm border border-slate-200 border-l-4 border-l-[#F9B825] bg-white p-5 dark:border-white/10 dark:border-l-[#F9B825] dark:bg-[#161333] sm:p-6">
            <div>
              <h2 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#9A6B00] dark:text-[#F9B825]">
                Pertanyaan Pemantik Ruang Tafsir
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-white/60">
                Pertanyaan diskusi terbuka yang akan tampil di kotak Ruang Tafsir
                di bawah artikel.
              </p>
              <textarea
                id="field-discussion"
                rows={2}
                value={discussionPrompt}
                onChange={(e) => setDiscussionPrompt(e.target.value)}
                placeholder="Contoh: Menurutmu, apakah algoritma media sosial membantu atau justru membatasi wawasan kita?"
                className="mt-3 w-full resize-none rounded-sm border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-[#1C193F] placeholder:text-slate-400 focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
              />
            </div>

            <div className="border-t border-slate-200 pt-4 dark:border-white/10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#1C193F] dark:text-[#F9B825]">
                  Jajak Pendapat Pembaca / Polling (Opsional)
                </h3>
                <span className="rounded-sm bg-[#F9B825]/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#9A6B00] dark:text-[#F9B825]">
                  Tampil di Ruang Tafsir
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500 dark:text-white/60">
                Kosongkan jika ingin menggunakan polling reflektif bawaan. Disimpan
                ke kolom <code className="rounded-sm bg-slate-200 px-1 dark:bg-white/10">poll_question</code>{" "}
                &amp; <code className="rounded-sm bg-slate-200 px-1 dark:bg-white/10">poll_options</code>.
              </p>

              <div className="mt-3 space-y-3">
                <div>
                  <label
                    htmlFor="field-poll-question"
                    className="mb-1 block text-[11px] font-bold text-slate-600 dark:text-white/75"
                  >
                    Pertanyaan Jajak Pendapat
                  </label>
                  <input
                    id="field-poll-question"
                    type="text"
                    value={pollQuestion}
                    onChange={(e) => setPollQuestion(e.target.value)}
                    placeholder="Contoh: Menurutmu, apakah kafe layak menggantikan ruang publik kota?"
                    className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-[#1C193F] placeholder:text-slate-400 focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
                  />
                </div>

                <div className="grid gap-2.5 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="field-poll-opt-1"
                      className="mb-1 block text-[11px] font-bold text-slate-600 dark:text-white/75"
                    >
                      Opsi Jawaban 1
                    </label>
                    <input
                      id="field-poll-opt-1"
                      type="text"
                      value={pollOption1}
                      onChange={(e) => setPollOption1(e.target.value)}
                      placeholder="Ya, sangat membantu"
                      className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-[#1C193F] placeholder:text-slate-400 focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="field-poll-opt-2"
                      className="mb-1 block text-[11px] font-bold text-slate-600 dark:text-white/75"
                    >
                      Opsi Jawaban 2
                    </label>
                    <input
                      id="field-poll-opt-2"
                      type="text"
                      value={pollOption2}
                      onChange={(e) => setPollOption2(e.target.value)}
                      placeholder="Tergantung kondisi"
                      className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-[#1C193F] placeholder:text-slate-400 focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="field-poll-opt-3"
                      className="mb-1 block text-[11px] font-bold text-slate-600 dark:text-white/75"
                    >
                      Opsi Jawaban 3
                    </label>
                    <input
                      id="field-poll-opt-3"
                      type="text"
                      value={pollOption3}
                      onChange={(e) => setPollOption3(e.target.value)}
                      placeholder="Tidak, kota harus turun tangan"
                      className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-[#1C193F] placeholder:text-slate-400 focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Lokasi & Pemilih Titik Koordinat Presisi Bandung */}
          <BandungLocationPicker
            locationId={coverageLocationId}
            placeLabel={coveragePlaceLabel}
            latInput={coverageLatInput}
            lngInput={coverageLngInput}
            articleTitle={title}
            articleSlug={slug}
            articleSummary={summary}
            articleContent={content}
            onChange={(next) => {
              setCoverageLocationId(next.locationId);
              setCoveragePlaceLabel(next.placeLabel);
              setCoverageLatInput(next.latInput);
              setCoverageLngInput(next.lngInput);
            }}
          />
        </div>

        {/* Right Metadata & Media Column (4 cols) */}
        <div className="space-y-5 lg:col-span-4">
          {/* Publikasi */}
          <div className="rounded-sm border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#161333] space-y-4">
            <h2 className="border-b border-slate-200 pb-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#1C193F] dark:border-white/10 dark:text-[#F9B825]">
              Publikasi &amp; Rubrik
            </h2>

            <div>
              <label
                htmlFor="field-category"
                className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-white/75"
              >
                Rubrik *
              </label>
              <select
                id="field-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as CategorySlug)}
                className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-[#1C193F] focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="field-status"
                className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-white/75"
              >
                Status Berita *
              </label>
              <select
                id="field-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as ArticleStatus)}
                className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-[#1C193F] focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
              >
                <option value="draft">Draft (Belum Tayang)</option>
                <option value="published">Published (Tayang Publik)</option>
              </select>
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 rounded-sm border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-[#24204F]">
              <input
                type="checkbox"
                checked={isHeadline}
                onChange={(e) => setIsHeadline(e.target.checked)}
                className="h-4 w-4 accent-[#1C193F] dark:accent-[#F9B825]"
              />
              <div>
                <p className="text-xs font-extrabold text-[#1C193F] dark:text-white">
                  Jadikan Headline Utama
                </p>
                <p className="text-[11px] text-slate-500 dark:text-white/55">
                  Tampil di slider besar halaman beranda
                </p>
              </div>
            </label>

            <div>
              <label
                htmlFor="field-archive"
                className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-white/75"
              >
                Tautkan Album Dokumentasi Liputan{" "}
                <span className="font-normal normal-case text-slate-400">
                  (opsional)
                </span>
              </label>
              <select
                id="field-archive"
                value={archiveId}
                onChange={(e) => setArchiveId(e.target.value)}
                className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-[#1C193F] focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
              >
                <option value="">— Tidak ada album tertaut —</option>
                {archiveOptions.map((album) => (
                  <option key={album.id} value={album.id}>
                    {album.title}
                    {album.coverage_date ? ` (${album.coverage_date})` : ""}
                  </option>
                ))}
              </select>
              {archiveLoadError ? (
                <p className="mt-1 text-[11px] text-[#B45309] dark:text-[#FBBF24]">
                  {archiveLoadError}
                </p>
              ) : (
                <p className="mt-1 text-[11px] text-slate-500 dark:text-white/55">
                  Menampilkan seksi <strong>Dokumentasi Visual Liputan</strong> di
                  bawah artikel menuju halaman <code>/arsip</code>.
                </p>
              )}
            </div>
          </div>

          {/* Upload Foto Thumbnail */}
          <div className="rounded-sm border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#161333] space-y-3">
            <h2 className="border-b border-slate-200 pb-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#1C193F] dark:border-white/10 dark:text-[#F9B825]">
              Foto Thumbnail
            </h2>

            {imageUrl ? (
              <div className="relative overflow-hidden rounded-sm border border-slate-200 dark:border-white/15">
                <img
                  src={imageUrl}
                  alt="Preview thumbnail"
                  className="aspect-[16/10] w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => {
                    setImageUrl("");
                    setUploadSuccess("");
                  }}
                  aria-label="Hapus foto thumbnail"
                  className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-sm bg-[#E53E3E] px-2 py-1 text-[10px] font-bold text-white hover:bg-[#c53030]"
                >
                  <Trash2 className="h-3 w-3" />
                  Ganti
                </button>
              </div>
            ) : (
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-sm border border-dashed border-slate-300 bg-slate-50 px-4 py-7 text-center transition hover:border-[#F9B825] dark:border-white/20 dark:bg-[#24204F]">
                {uploading ? (
                  <Loader2 className="h-6 w-6 animate-spin text-[#1C193F] dark:text-[#F9B825]" />
                ) : (
                  <ImagePlus className="h-6 w-6 text-[#1C193F] dark:text-[#F9B825]" />
                )}
                <span className="mt-2 text-xs font-bold text-[#1C193F] dark:text-white">
                  {uploading
                    ? "Mengupload ke media-portal..."
                    : "Pilih Foto Thumbnail"}
                </span>
                <span className="mt-0.5 text-[11px] text-slate-500 dark:text-white/55">
                  JPG, PNG, WebP · Maks. 5 MB (hindari HEIC)
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  disabled={uploading}
                  onChange={handleUploadThumbnail}
                  className="sr-only"
                />
              </label>
            )}

            {uploadSuccess && (
              <p className="text-[11px] font-bold text-[#0F766E] dark:text-[#5EEAD4]">
                {uploadSuccess}
              </p>
            )}

            <div>
              <label
                htmlFor="field-image-url"
                className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-white/55"
              >
                URL Foto (otomatis terisi setelah upload)
              </label>
              <input
                id="field-image-url"
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://..."
                className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-[#1C193F] placeholder:text-slate-400 focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
              />
            </div>
          </div>

          {/* Link Video YouTube */}
          <div className="rounded-sm border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#161333] space-y-3">
            <h2 className="border-b border-slate-200 pb-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#1C193F] dark:border-white/10 dark:text-[#F9B825]">
              Video YouTube (Opsional)
            </h2>
            <input
              id="field-video-url"
              type="url"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-[#1C193F] placeholder:text-slate-400 focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-white/20 dark:bg-[#24204F] dark:text-white"
            />
            {embedPreview && (
              <div className="aspect-video overflow-hidden rounded-sm bg-black">
                <iframe
                  src={embedPreview}
                  title="Preview video YouTube"
                  className="h-full w-full"
                  allowFullScreen
                />
              </div>
            )}
          </div>

          {/* Kredit Redaksi */}
          <div className="rounded-sm border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#161333] space-y-3">
            <h2 className="border-b border-slate-200 pb-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#1C193F] dark:border-white/10 dark:text-[#F9B825]">
              Kredit Redaksi
            </h2>

            <div>
              <label
                htmlFor="field-reporter"
                className="mb-1 block text-[11px] font-bold text-slate-600 dark:text-white/75"
              >
                Nama Reporter *
              </label>
              <input
                id="field-reporter"
                type="text"
                required
                value={reporter}
                onChange={(e) => setReporter(e.target.value)}
                placeholder="Contoh: Muhammad Radi"
                className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-[#1C193F] placeholder:text-slate-400 focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
              />
            </div>

            <div>
              <label
                htmlFor="field-editor"
                className="mb-1 block text-[11px] font-bold text-slate-600 dark:text-white/75"
              >
                Nama Editor *
              </label>
              <input
                id="field-editor"
                type="text"
                required
                value={editor}
                onChange={(e) => setEditor(e.target.value)}
                placeholder="Contoh: Adzka Ghaziyah"
                className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-[#1C193F] placeholder:text-slate-400 focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
              />
            </div>

            <div>
              <label
                htmlFor="field-visual"
                className="mb-1 block text-[11px] font-bold text-slate-600 dark:text-white/75"
              >
                Kredit Foto / Video *
              </label>
              <input
                id="field-visual"
                type="text"
                required
                value={visualCredit}
                onChange={(e) => setVisualCredit(e.target.value)}
                placeholder="Contoh: Mohamad Ramdhan"
                className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-[#1C193F] placeholder:text-slate-400 focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:placeholder:text-[#CBD5E1]/70 dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
