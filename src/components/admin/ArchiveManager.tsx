"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  ImagePlus,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  X,
} from "lucide-react";
import {
  formatArchiveDate,
  normalizeArchivePhotos,
  slugifyArchive,
} from "@/lib/archives-service";
import { getSupabaseClient } from "@/lib/supabase/client";
import type {
  ArchivePhotoItem,
  DbCoverageArchiveRow,
} from "@/lib/supabase/types";

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function generatePhotoId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `photo-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function ArchiveManager() {
  const [albums, setAlbums] = useState<DbCoverageArchiveRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Form states
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);
  const [coverageDate, setCoverageDate] = useState(getTodayIsoDate());
  const [location, setLocation] = useState("");
  const [photographer, setPhotographer] = useState("");
  const [description, setDescription] = useState("");
  const [photos, setPhotos] = useState<ArchivePhotoItem[]>([]);

  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState("");
  const [saving, setSaving] = useState(false);

  const loadAlbums = useCallback(async () => {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    setLoading(true);
    setError("");

    const { data, error: fetchErr } = await supabase
      .from("coverage_archives")
      .select("*")
      .order("coverage_date", { ascending: false })
      .order("created_at", { ascending: false });

    if (fetchErr) {
      if (fetchErr.code === "42501") {
        setError(
          "Akses ditolak untuk tabel coverage_archives (42501). Jalankan perintah GRANT & RLS policy di supabase/schema.sql pada Supabase SQL Editor."
        );
      } else {
        setError(`Gagal memuat arsip foto liputan: ${fetchErr.message}`);
      }
      setLoading(false);
      return;
    }

    setAlbums(data ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadAlbums();
  }, [loadAlbums]);

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setSlug("");
    setSlugEdited(false);
    setCoverageDate(getTodayIsoDate());
    setLocation("");
    setPhotographer("");
    setDescription("");
    setPhotos([]);
    setUploadProgress("");
    setError("");
    setSuccessMsg("");
  };

  const openCreateForm = () => {
    resetForm();
    setEditorOpen(true);
  };

  const openEditForm = (album: DbCoverageArchiveRow) => {
    setEditingId(album.id);
    setTitle(album.title);
    setSlug(album.slug);
    setSlugEdited(true);
    setCoverageDate(
      /^\d{4}-\d{2}-\d{2}/.test(album.coverage_date)
        ? album.coverage_date.slice(0, 10)
        : getTodayIsoDate()
    );
    setLocation(album.location ?? "");
    setPhotographer(album.photographer ?? "");
    setDescription(album.description ?? "");
    const normalized = normalizeArchivePhotos(album.photos).map((p) => ({
      id: p.id,
      url: p.url,
      caption: p.caption,
      ...(p.storagePath ? { storage_path: p.storagePath } : {}),
    }));
    setPhotos(normalized);
    setError("");
    setSuccessMsg("");
    setEditorOpen(true);
  };

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugEdited) {
      setSlug(slugifyArchive(val));
    }
  };

  const handleMultiUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    const files = Array.from(fileList);
    const supabase = getSupabaseClient();
    if (!supabase) {
      setError("Koneksi Supabase belum aktif.");
      return;
    }

    setError("");
    setSuccessMsg("");
    setUploading(true);

    const safeSlug = slugifyArchive(slug || title || "liputan") || "liputan";
    const uploadedItems: ArchivePhotoItem[] = [];
    const failedFiles: string[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      setUploadProgress(`Mengupload ${i + 1} / ${files.length} foto...`);

      if (!file.type.startsWith("image/")) {
        failedFiles.push(`${file.name} (bukan gambar)`);
        continue;
      }

      if (file.size > 10 * 1024 * 1024) {
        failedFiles.push(`${file.name} (> 10 MB)`);
        continue;
      }

      const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
      const filePath = `archives/${safeSlug}/${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}.${ext}`;

      const { error: uploadErr } = await supabase.storage
        .from("media-portal")
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadErr) {
        failedFiles.push(`${file.name} (${uploadErr.message})`);
        continue;
      }

      const { data: publicData } = supabase.storage
        .from("media-portal")
        .getPublicUrl(filePath);

      uploadedItems.push({
        id: generatePhotoId(),
        url: publicData.publicUrl,
        caption: "",
        storage_path: filePath,
      });
    }

    if (uploadedItems.length > 0) {
      setPhotos((prev) => [...prev, ...uploadedItems]);
      setSuccessMsg(
        `${uploadedItems.length} foto berhasil diupload. Isi keterangan foto (caption) bila perlu, lalu klik Simpan Album.`
      );
    }

    if (failedFiles.length > 0) {
      setError(`Sebagian file gagal diupload: ${failedFiles.join(", ")}`);
    }

    setUploadProgress("");
    setUploading(false);
    e.target.value = "";
  };

  const handleUpdateCaption = (photoId: string, caption: string) => {
    setPhotos((prev) =>
      prev.map((item) => (item.id === photoId ? { ...item, caption } : item))
    );
  };

  const handleRemovePhoto = async (photo: ArchivePhotoItem) => {
    setPhotos((prev) => prev.filter((item) => item.id !== photo.id));

    if (photo.storage_path) {
      const supabase = getSupabaseClient();
      if (supabase) {
        // Bersihkan file dari storage bila memungkinkan (tidak memblokir penghapusan dari daftar)
        await supabase.storage
          .from("media-portal")
          .remove([photo.storage_path]);
      }
    }
  };

  const handleSaveAlbum = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    const cleanSlug = slugifyArchive(slug || title);
    if (!title.trim() || !cleanSlug || !location.trim() || !photographer.trim()) {
      setError(
        "Mohon lengkapi Judul Liputan, Slug, Lokasi, dan Nama Fotografer."
      );
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      setError("Koneksi Supabase belum aktif.");
      return;
    }

    setSaving(true);

    const payload = {
      title: title.trim(),
      slug: cleanSlug,
      coverage_date: coverageDate || getTodayIsoDate(),
      location: location.trim(),
      photographer: photographer.trim(),
      description: description.trim(),
      cover_image_url: photos[0]?.url ?? null,
      photos,
    };

    try {
      if (editingId) {
        const { error: updateErr } = await supabase
          .from("coverage_archives")
          .update(payload)
          .eq("id", editingId);

        if (updateErr) {
          setError(
            updateErr.code === "23505"
              ? "Slug album sudah digunakan. Silakan ubah slug agar unik."
              : `Gagal memperbarui album: ${updateErr.message}`
          );
          setSaving(false);
          return;
        }
        setSuccessMsg("Album dokumentasi berhasil diperbarui.");
      } else {
        const { error: insertErr } = await supabase
          .from("coverage_archives")
          .insert(payload);

        if (insertErr) {
          setError(
            insertErr.code === "23505"
              ? "Slug album sudah digunakan. Silakan ubah slug agar unik."
              : `Gagal menyimpan album: ${insertErr.message}`
          );
          setSaving(false);
          return;
        }
        setSuccessMsg("Album dokumentasi baru berhasil ditambahkan.");
      }

      setSaving(false);
      setEditorOpen(false);
      resetForm();
      await loadAlbums();
    } catch {
      setError("Terjadi kesalahan jaringan saat menyimpan album.");
      setSaving(false);
    }
  };

  const handleDeleteAlbum = async (album: DbCoverageArchiveRow) => {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    setDeletingId(album.id);
    setError("");
    setSuccessMsg("");

    const { error: delErr } = await supabase
      .from("coverage_archives")
      .delete()
      .eq("id", album.id);

    if (delErr) {
      setError(`Gagal menghapus album: ${delErr.message}`);
      setDeletingId(null);
      setConfirmDeleteId(null);
      return;
    }

    // Bersihkan file foto dari bucket media-portal bila ada storage_path
    const albumPhotos = normalizeArchivePhotos(album.photos);
    const paths = albumPhotos
      .map((p) => p.storagePath)
      .filter((p): p is string => Boolean(p));
    if (paths.length > 0) {
      await supabase.storage.from("media-portal").remove(paths);
    }

    setAlbums((prev) => prev.filter((item) => item.id !== album.id));
    setDeletingId(null);
    setConfirmDeleteId(null);
    setSuccessMsg(`Album "${album.title}" berhasil dihapus.`);
  };

  return (
    <div className="space-y-6">
      {/* Header Aksi */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight text-[#1C193F] dark:text-white">
            Kelola Arsip Foto Liputan
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-white/60">
            Unggah banyak foto sekaligus ke Supabase Storage (
            <code>media-portal/archives/</code>), tambahkan caption per foto,
            dan tautkan ke artikel berita.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void loadAlbums()}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-sm border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#1C193F] transition hover:border-[#1C193F] disabled:opacity-60 dark:border-white/20 dark:bg-[#161333] dark:text-white"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            Muat Ulang
          </button>
          <button
            type="button"
            onClick={openCreateForm}
            className="inline-flex items-center gap-1.5 rounded-sm bg-[#1C193F] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#F9B825] transition hover:bg-[#F9B825] hover:text-[#1C193F] dark:bg-[#F9B825] dark:text-[#1C193F] dark:hover:bg-white"
          >
            <Plus className="h-4 w-4" />
            Buat Album Baru
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-sm border-l-4 border-[#E53E3E] bg-[#E53E3E]/10 px-4 py-3 text-xs font-semibold text-[#c53030] dark:text-[#ff9c9c]">
          {error}
        </div>
      )}

      {successMsg && !editorOpen && (
        <div className="rounded-sm border-l-4 border-[#0F766E] bg-[#0F766E]/10 px-4 py-3 text-xs font-semibold text-[#0F766E] dark:text-[#5EEAD4]">
          {successMsg}
        </div>
      )}

      {/* Form Tambah / Edit Album */}
      {editorOpen && (
        <form
          onSubmit={handleSaveAlbum}
          className="space-y-5 rounded-sm border-2 border-[#1C193F] border-t-[6px] border-t-[#F9B825] bg-white p-5 shadow-[5px_5px_0px_#1C193F] dark:border-[#F9B825] dark:bg-[#161333] dark:shadow-none sm:p-6"
        >
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3 dark:border-white/10">
            <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-[#1C193F] dark:text-[#F9B825]">
              {editingId ? "Edit Album Dokumentasi" : "Tambah Album Dokumentasi Baru"}
            </h3>
            <button
              type="button"
              onClick={() => {
                setEditorOpen(false);
                resetForm();
              }}
              aria-label="Tutup form album"
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-slate-300 text-slate-600 hover:border-[#1C193F] hover:text-[#1C193F] dark:border-white/20 dark:text-white/75"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {successMsg && (
            <div className="rounded-sm border-l-4 border-[#0F766E] bg-[#0F766E]/10 px-3.5 py-2.5 text-xs font-semibold text-[#0F766E] dark:text-[#5EEAD4]">
              {successMsg}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="album-title"
                className="mb-1 block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-white/75"
              >
                Judul Liputan *
              </label>
              <input
                id="album-title"
                type="text"
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="Contoh: Liputan Tahura Sultan Adam"
                className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-[#1C193F] placeholder:font-normal placeholder:text-slate-400 focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
              />
            </div>

            <div>
              <label
                htmlFor="album-slug"
                className="mb-1 block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-white/75"
              >
                Slug Album *
              </label>
              <div className="flex items-center rounded-sm border border-slate-300 bg-slate-50 dark:border-[#F9B825]/35 dark:bg-[#12102B]">
                <span className="border-r border-slate-300 px-2.5 py-2 font-mono text-[11px] text-slate-500 dark:border-white/15 dark:text-[#CBD5E1]/70">
                  ?album=
                </span>
                <input
                  id="album-slug"
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => {
                    setSlugEdited(true);
                    setSlug(e.target.value);
                  }}
                  onBlur={() => setSlug(slugifyArchive(slug))}
                  placeholder="liputan-tahura"
                  className="w-full bg-transparent px-3 py-2 font-mono text-xs text-[#1C193F] focus:outline-none dark:bg-[#12102B] dark:text-[#F8FAFC] dark:focus:bg-[#1E1B4B]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="album-date"
                className="mb-1 block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-white/75"
              >
                Tanggal Liputan *
              </label>
              <input
                id="album-date"
                type="date"
                required
                value={coverageDate}
                onChange={(e) => setCoverageDate(e.target.value)}
                className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-[#1C193F] focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
              />
            </div>

            <div>
              <label
                htmlFor="album-location"
                className="mb-1 block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-white/75"
              >
                Lokasi *
              </label>
              <input
                id="album-location"
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Contoh: Mandiangin, Kab. Banjar"
                className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-[#1C193F] placeholder:text-slate-400 focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
              />
            </div>

            <div>
              <label
                htmlFor="album-photographer"
                className="mb-1 block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-white/75"
              >
                Nama Fotografer *
              </label>
              <input
                id="album-photographer"
                type="text"
                required
                value={photographer}
                onChange={(e) => setPhotographer(e.target.value)}
                placeholder="Contoh: Mohamad Ramdhan"
                className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-[#1C193F] placeholder:text-slate-400 focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
              />
            </div>

            <div>
              <label
                htmlFor="album-description"
                className="mb-1 block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-white/75"
              >
                Deskripsi Singkat Liputan
              </label>
              <textarea
                id="album-description"
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Konteks singkat mengenai liputan dan momen yang didokumentasikan..."
                className="w-full resize-none rounded-sm border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-[#1C193F] placeholder:text-slate-400 focus:border-[#1C193F] focus:bg-white focus:outline-none dark:border-[#F9B825]/35 dark:bg-[#12102B] dark:text-[#F8FAFC] dark:focus:border-[#F9B825] dark:focus:bg-[#1E1B4B]"
              />
            </div>
          </div>

          {/* Multi-Upload Foto */}
          <div className="space-y-3 border-t border-slate-200 pt-4 dark:border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#1C193F] dark:text-[#F9B825]">
                  Galeri Foto Album ({photos.length} Foto)
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-white/60">
                  Pilih banyak foto sekaligus (Ctrl/Shift + klik). Foto pertama
                  otomatis menjadi sampul album.
                </p>
              </div>

              <label
                className={`inline-flex cursor-pointer items-center gap-2 rounded-sm border-2 border-[#1C193F] bg-[#F9B825] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#1C193F] transition hover:bg-[#1C193F] hover:text-[#F9B825] ${
                  uploading ? "pointer-events-none opacity-65" : ""
                }`}
              >
                {uploading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <ImagePlus className="h-4 w-4" />
                )}
                {uploading
                  ? uploadProgress || "Mengupload..."
                  : "Upload Banyak Foto"}
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  disabled={uploading}
                  onChange={handleMultiUpload}
                  className="sr-only"
                />
              </label>
            </div>

            {photos.length === 0 ? (
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-sm border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center transition hover:border-[#F9B825] dark:border-white/20 dark:bg-[#12102B]">
                <ImagePlus className="h-7 w-7 text-[#1C193F] dark:text-[#F9B825]" />
                <span className="mt-2 text-xs font-bold text-[#1C193F] dark:text-white">
                  Klik untuk memilih beberapa foto sekaligus
                </span>
                <span className="mt-0.5 text-[11px] text-slate-500 dark:text-white/55">
                  JPG, PNG, WebP · Maks. 10 MB per foto
                </span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  disabled={uploading}
                  onChange={handleMultiUpload}
                  className="sr-only"
                />
              </label>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {photos.map((photo, idx) => (
                  <div
                    key={photo.id}
                    className="flex flex-col overflow-hidden rounded-sm border border-slate-200 bg-slate-50 dark:border-white/15 dark:bg-[#12102B]"
                  >
                    <div className="relative aspect-[4/3] w-full bg-slate-200 dark:bg-black/30">
                      <img
                        src={photo.url}
                        alt={photo.caption || `Foto ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute left-2 top-2 rounded-sm bg-[#1C193F]/90 px-2 py-0.5 font-display text-[10px] font-extrabold text-[#F9B825]">
                        #{idx + 1}
                        {idx === 0 ? " · Sampul" : ""}
                      </span>
                      <button
                        type="button"
                        onClick={() => void handleRemovePhoto(photo)}
                        title="Hapus foto ini"
                        aria-label={`Hapus foto ke-${idx + 1}`}
                        className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-sm bg-[#E53E3E] text-white transition hover:bg-[#c53030]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="p-2.5">
                      <label
                        htmlFor={`caption-${photo.id}`}
                        className="mb-1 block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-white/55"
                      >
                        Caption Foto #{idx + 1}
                      </label>
                      <textarea
                        id={`caption-${photo.id}`}
                        rows={2}
                        value={photo.caption}
                        onChange={(e) =>
                          handleUpdateCaption(photo.id, e.target.value)
                        }
                        placeholder="Tulis keterangan foto singkat..."
                        className="w-full resize-none rounded-sm border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-[#1C193F] placeholder:text-slate-400 focus:border-[#1C193F] focus:outline-none dark:border-[#F9B825]/30 dark:bg-[#161333] dark:text-[#F8FAFC] dark:focus:border-[#F9B825]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-slate-200 pt-4 dark:border-white/10">
            <button
              type="button"
              onClick={() => {
                setEditorOpen(false);
                resetForm();
              }}
              className="rounded-sm border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#1C193F] dark:border-white/20 dark:text-white/80"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={saving || uploading}
              className="inline-flex items-center gap-2 rounded-sm bg-[#1C193F] px-5 py-2 text-xs font-extrabold uppercase tracking-wider text-[#F9B825] transition hover:bg-[#F9B825] hover:text-[#1C193F] disabled:opacity-60 dark:bg-[#F9B825] dark:text-[#1C193F] dark:hover:bg-white"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {saving
                ? "Menyimpan..."
                : editingId
                  ? "Simpan Perubahan Album"
                  : "Simpan Album Baru"}
            </button>
          </div>
        </form>
      )}

      {/* Daftar Album */}
      <div className="overflow-hidden rounded-sm border border-slate-200 bg-white dark:border-white/10 dark:bg-[#161333]">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-16">
            <Loader2 className="h-6 w-6 animate-spin text-[#1C193F] dark:text-[#F9B825]" />
            <p className="mt-2.5 text-xs font-semibold text-slate-500 dark:text-white/60">
              Mengambil data album dari Supabase...
            </p>
          </div>
        ) : albums.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <p className="text-base font-bold text-[#1C193F] dark:text-white">
              Belum ada album dokumentasi di tabel coverage_archives.
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-white/60">
              Klik <strong>Buat Album Baru</strong> untuk mengunggah kumpulan
              foto liputan pertama Anda.
            </p>
            <button
              type="button"
              onClick={openCreateForm}
              className="mt-5 inline-flex items-center gap-2 rounded-sm bg-[#1C193F] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#F9B825] transition hover:bg-[#F9B825] hover:text-[#1C193F] dark:bg-[#F9B825] dark:text-[#1C193F]"
            >
              <Plus className="h-4 w-4" />
              Buat Album Pertama
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 dark:divide-white/10">
            {albums.map((album) => {
              const photoList = normalizeArchivePhotos(album.photos);
              const coverUrl = album.cover_image_url || photoList[0]?.url;
              const isConfirming = confirmDeleteId === album.id;

              return (
                <div
                  key={album.id}
                  className="flex flex-col gap-4 p-4 transition hover:bg-slate-50/70 dark:hover:bg-white/5 sm:flex-row sm:items-center sm:justify-between sm:p-5"
                >
                  <div className="flex min-w-0 items-start gap-4">
                    {coverUrl ? (
                      <img
                        src={coverUrl}
                        alt={album.title}
                        className="h-16 w-24 shrink-0 rounded-sm border border-slate-200 object-cover dark:border-white/15"
                      />
                    ) : (
                      <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-sm bg-slate-100 text-[10px] font-bold text-slate-400 dark:bg-white/10">
                        Tanpa Foto
                      </div>
                    )}

                    <div className="min-w-0">
                      <h3 className="truncate font-extrabold text-[#1C193F] dark:text-white">
                        {album.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-white/70">
                        {formatArchiveDate(album.coverage_date)} &middot;{" "}
                        {album.location} &middot; Foto:{" "}
                        <span className="font-bold">{album.photographer}</span>
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        <span className="rounded-sm bg-[#F9B825]/25 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#1C193F] dark:text-[#F9B825]">
                          {photoList.length} Foto
                        </span>
                        <span className="font-mono text-[10px] text-slate-500 dark:text-white/50">
                          /arsip?album={album.slug}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    {isConfirming ? (
                      <>
                        <button
                          type="button"
                          onClick={() => void handleDeleteAlbum(album)}
                          disabled={deletingId === album.id}
                          className="rounded-sm bg-[#E53E3E] px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-[#c53030] disabled:opacity-60"
                        >
                          {deletingId === album.id ? "..." : "Ya, Hapus"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-sm border border-slate-300 px-2.5 py-1.5 text-[11px] font-bold text-slate-600 dark:border-white/20 dark:text-white/75"
                        >
                          Batal
                        </button>
                      </>
                    ) : (
                      <>
                        <Link
                          href={`/arsip?album=${encodeURIComponent(album.slug)}`}
                          target="_blank"
                          title="Lihat album di halaman /arsip"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-slate-200 text-slate-600 transition hover:border-[#0F766E] hover:text-[#0F766E] dark:border-white/15 dark:text-white/70"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => openEditForm(album)}
                          className="inline-flex h-8 items-center gap-1 rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#1C193F] transition hover:border-[#F9B825] hover:bg-[#1C193F] hover:text-[#F9B825] dark:border-white/20 dark:bg-transparent dark:text-white dark:hover:border-[#F9B825] dark:hover:text-[#F9B825]"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(album.id)}
                          className="inline-flex h-8 items-center gap-1 rounded-sm border border-[#E53E3E]/40 bg-[#E53E3E]/5 px-2.5 text-xs font-bold text-[#E53E3E] transition hover:bg-[#E53E3E] hover:text-white"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Hapus
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
