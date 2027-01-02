import {
  ARTICLES,
  type Article,
  type ArticleBlock,
} from "@/data/articles";
import { getCategoryMeta, normalizeCategorySlug } from "@/lib/categories";
import { createServerSupabaseClient } from "./supabase/server";
import type { DbArticleRow } from "./supabase/types";

function formatDateID(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(isoDate));
  } catch {
    return isoDate;
  }
}

function estimateReadTime(text: string): string {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(2, Math.ceil(words / 180));
  return `${minutes} menit baca`;
}

function parseContentToBlocks(content: string): ArticleBlock[] {
  const lines = content
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return lines.map((chunk): ArticleBlock => {
    if (chunk.startsWith("## ")) {
      return { type: "heading", content: chunk.replace(/^##\s+/, "") };
    }
    if (chunk.startsWith("> ")) {
      const raw = chunk.replace(/^>\s+/, "");
      const [quoteBody, attribution] = raw.split(/\s+[—–]\s+/);
      return {
        type: "quote",
        content: quoteBody.trim(),
        attribution: attribution?.trim(),
      };
    }
    return { type: "paragraph", content: chunk };
  });
}

function normalizeYoutubeEmbed(url: string | null): string | undefined {
  if (!url) return undefined;
  if (url.includes("/embed/")) return url;
  try {
    const parsed = new URL(url);
    const id =
      parsed.hostname === "youtu.be"
        ? parsed.pathname.slice(1)
        : parsed.searchParams.get("v");
    return id ? `https://www.youtube.com/embed/${id}` : url;
  } catch {
    return url;
  }
}

function parsePollOptions(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw
      .map((item) => (typeof item === "string" ? item.trim() : ""))
      .filter(Boolean)
      .slice(0, 3);
  }
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (!trimmed) return [];
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return parsed
          .map((item) => (typeof item === "string" ? item.trim() : ""))
          .filter(Boolean)
          .slice(0, 3);
      }
    } catch {
      return trimmed
        .split(/\r?\n|\|/)
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 3);
    }
  }
  return [];
}

const TITAN_ARUM_LOCAL_COVER = "/images/titan-arum-tahura.jpg";
const DEFAULT_COVER_FALLBACK = "/images/komedia-cover-fallback.svg";

function resolveCoverImageUrl(rawUrl: string | null, slug: string): string {
  const trimmed = rawUrl?.trim() ?? "";
  const isHeic = /\.(heic|heif)(\?.*)?$/i.test(trimmed);
  const isTitanArum =
    slug.toLowerCase().includes("titan-arum") ||
    trimmed.toLowerCase().includes("titan-arum");

  // Foto asli Titan Arum di Supabase berformat .heic (tidak didukung Chrome/Edge/Android).
  // Arahkan otomatis ke salinan JPEG teroptimasi dari foto asli liputan redaksi.
  if (isTitanArum && (!trimmed || isHeic)) {
    return TITAN_ARUM_LOCAL_COVER;
  }

  if (!trimmed || isHeic) {
    return DEFAULT_COVER_FALLBACK;
  }

  return trimmed;
}

function mapDbArticle(row: DbArticleRow): Article {
  const category = normalizeCategorySlug(row.category);
  const pollQuestion = row.poll_question?.trim() ?? "";
  const pollOptions = parsePollOptions(row.poll_options);
  const hasCustomPoll = pollQuestion.length > 0 && pollOptions.length >= 2;

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.summary,
    category,
    date: formatDateID(row.created_at),
    publishedAt: row.created_at,
    readTime: estimateReadTime(row.content),
    isHero: row.is_headline,
    isFeatured: !row.is_headline,
    isBreaking: true,
    imageUrl: resolveCoverImageUrl(row.image_url, row.slug),
    imageAlt: row.title,
    imageCaption: row.summary,
    youtubeUrl: normalizeYoutubeEmbed(row.video_url),
    youtubeTitle: row.title,
    credits: {
      reporter: row.reporter,
      editor: row.editor,
      visual: row.visual_credit,
    },
    tags: [getCategoryMeta(category).name],
    blocks: parseContentToBlocks(row.content),
    editorialQuote: row.editorial_quote?.trim() || undefined,
    coverageLocation: row.coverage_location?.trim() || undefined,
    archiveId: row.archive_id ?? undefined,
    ruangTafsir: {
      question:
        row.discussion_prompt ||
        "Bagaimana sudut pandangmu terhadap topik ini?",
      context:
        "Sampaikan tanggapan, pengalaman, atau sanggahanmu secara terbuka dan santun di Ruang Tafsir.",
      poll: hasCustomPoll
        ? { question: pollQuestion, options: pollOptions }
        : undefined,
      starterComments: [],
    },
  };
}

/**
 * Mengambil artikel berstatus 'published' dari Supabase.
 * Jika Supabase belum dikonfigurasi dengan URL project asli atau tabel masih kosong,
 * otomatis fallback ke data dummy lokal agar tampilan tetap aktif.
 */
export async function fetchPublishedArticles(): Promise<Article[]> {
  const supabase = createServerSupabaseClient();
  if (!supabase) return ARTICLES;

  try {
    const { data, error } = await supabase
      .from("articles")
      .select("*")
      .eq("status", "published")
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) {
      return ARTICLES;
    }

    return data.map(mapDbArticle);
  } catch {
    return ARTICLES;
  }
}

export async function fetchArticleBySlug(
  slug: string
): Promise<Article | undefined> {
  const supabase = createServerSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .eq("slug", slug)
        .eq("status", "published")
        .maybeSingle();

      if (!error && data) {
        return mapDbArticle(data);
      }
    } catch {
      // Fallback ke data dummy
    }
  }

  return ARTICLES.find((a) => a.slug === slug);
}
