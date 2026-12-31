import { createServerSupabaseClient } from "./supabase/server";
import type {
  ArchivePhotoItem,
  DbCoverageArchiveRow,
} from "./supabase/types";

export interface CoveragePhoto {
  id: string;
  url: string;
  caption: string;
  storagePath?: string;
}

export interface CoverageArchive {
  id: string;
  title: string;
  slug: string;
  coverageDate: string;
  formattedDate: string;
  location: string;
  photographer: string;
  description: string;
  coverImageUrl: string | null;
  photos: CoveragePhoto[];
  createdAt: string;
}

export function slugifyArchive(text: string): string {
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

export function formatArchiveDate(dateValue: string): string {
  try {
    const normalized = /^\d{4}-\d{2}-\d{2}$/.test(dateValue)
      ? `${dateValue}T00:00:00`
      : dateValue;
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(normalized));
  } catch {
    return dateValue;
  }
}

export function normalizeArchivePhotos(raw: unknown): CoveragePhoto[] {
  let list: unknown[] = [];

  if (Array.isArray(raw)) {
    list = raw;
  } else if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (trimmed) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) list = parsed;
      } catch {
        list = [];
      }
    }
  }

  return list
    .map((item, idx): CoveragePhoto | null => {
      if (typeof item === "string" && item.trim()) {
        return {
          id: `photo-${idx + 1}`,
          url: item.trim(),
          caption: "",
        };
      }
      if (item && typeof item === "object") {
        const obj = item as Partial<ArchivePhotoItem> & {
          image_url?: string;
          storagePath?: string;
        };
        const url = (obj.url ?? obj.image_url ?? "").trim();
        if (!url) return null;
        return {
          id: (obj.id && String(obj.id).trim()) || `photo-${idx + 1}`,
          url,
          caption: typeof obj.caption === "string" ? obj.caption : "",
          storagePath: obj.storage_path ?? obj.storagePath,
        };
      }
      return null;
    })
    .filter((p): p is CoveragePhoto => p !== null);
}

export function mapDbArchive(row: DbCoverageArchiveRow): CoverageArchive {
  const photos = normalizeArchivePhotos(row.photos);
  const rawDate = row.coverage_date || row.created_at;

  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    coverageDate: rawDate,
    formattedDate: formatArchiveDate(rawDate),
    location: row.location || "Lokasi Liputan",
    photographer: row.photographer || "Tim Visual KOMEDIA",
    description: row.description || "",
    coverImageUrl: row.cover_image_url || photos[0]?.url || null,
    photos,
    createdAt: row.created_at,
  };
}

/**
 * Mengambil seluruh album arsip dokumentasi foto dari tabel coverage_archives.
 * Mengembalikan array kosong jika tabel belum siap/kosong atau akses ditolak.
 */
export async function fetchCoverageArchives(): Promise<CoverageArchive[]> {
  const supabase = createServerSupabaseClient();
  if (!supabase) return [];

  try {
    const { data, error } = await supabase
      .from("coverage_archives")
      .select("*")
      .order("coverage_date", { ascending: false })
      .order("created_at", { ascending: false });

    if (error || !data) {
      return [];
    }

    return data.map(mapDbArchive);
  } catch {
    return [];
  }
}

const MATCH_STOPWORDS = new Set([
  "yang",
  "dan",
  "untuk",
  "dari",
  "dengan",
  "pada",
  "dalam",
  "atau",
  "liputan",
  "dokumentasi",
  "foto",
  "arsip",
  "berita",
  "tentang",
  "balik",
  "ajak",
  "kita",
  "mereka",
  "akan",
  "bisa",
  "lebih",
  "saat",
  "jadi",
  "karena",
  "oleh",
  "para",
]);

function extractTopicTokens(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length >= 4 && !MATCH_STOPWORDS.has(w))
  );
}

/**
 * Mencari album dokumentasi foto yang ditautkan ke artikel:
 * 1. Prioritas utama: kecocokan persis dengan `archiveId`.
 * 2. Fallback opsional: kecocokan judul/topik album yang kuat (>= 2 kata kunci sama)
 *    hanya jika artikel tidak memiliki `archive_id`.
 */
export async function fetchArchiveForArticle(params: {
  archiveId?: string | null;
  articleTitle: string;
  tags?: string[];
}): Promise<CoverageArchive | null> {
  const archives = await fetchCoverageArchives();
  if (archives.length === 0) return null;

  if (params.archiveId) {
    const exact = archives.find((a) => a.id === params.archiveId);
    if (exact && exact.photos.length > 0) return exact;
    if (exact) return exact;
  }

  const articleTokens = extractTopicTokens(
    [params.articleTitle, ...(params.tags ?? [])].join(" ")
  );
  if (articleTokens.size === 0) return null;

  let bestMatch: CoverageArchive | null = null;
  let bestScore = 0;

  for (const album of archives) {
    if (album.photos.length === 0) continue;
    const albumTokens = extractTopicTokens(
      `${album.title} ${album.location} ${album.description}`
    );
    let score = 0;
    for (const token of albumTokens) {
      if (articleTokens.has(token)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = album;
    }
  }

  return bestScore >= 2 ? bestMatch : null;
}
