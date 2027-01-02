import type { CategorySlug } from "@/lib/categories";

export type ArticleStatus = "draft" | "published" | "archived";

export type ArchivePhotoItem = {
  id: string;
  url: string;
  caption: string;
  storage_path?: string;
};

export type DbCoverageArchiveRow = {
  id: string;
  title: string;
  slug: string;
  coverage_date: string;
  location: string;
  photographer: string;
  description: string;
  cover_image_url: string | null;
  photos: ArchivePhotoItem[] | null;
  created_at: string;
};

export type DbArticleRow = {
  id: string;
  title: string;
  slug: string;
  category: CategorySlug;
  summary: string;
  content: string;
  video_url: string | null;
  image_url: string | null;
  reporter: string;
  editor: string;
  visual_credit: string;
  discussion_prompt: string | null;
  editorial_quote?: string | null;
  poll_question?: string | null;
  poll_options?: string[] | null;
  coverage_location?: string | null;
  archive_id?: string | null;
  is_headline: boolean;
  status: ArticleStatus;
  created_at: string;
};

export type PitchStatus = "baru" | "sedang_diriset" | "selesai";

export type DbEditorialPitchRow = {
  id: string;
  sender_name: string;
  location: string;
  story_brief: string;
  status: PitchStatus;
  created_at: string;
};

export type DbCommentRow = {
  id: string;
  article_id: string;
  reader_name: string;
  comment_text: string;
  created_at: string;
};

export type Database = {
  public: {
    Tables: {
      coverage_archives: {
        Row: DbCoverageArchiveRow;
        Insert: {
          id?: string;
          title: string;
          slug: string;
          coverage_date?: string;
          location: string;
          photographer: string;
          description?: string;
          cover_image_url?: string | null;
          photos?: ArchivePhotoItem[];
          created_at?: string;
        };
        Update: Partial<DbCoverageArchiveRow>;
        Relationships: [];
      };
      articles: {
        Row: DbArticleRow;
        Insert: {
          id?: string;
          title: string;
          slug: string;
          category: CategorySlug;
          summary: string;
          content: string;
          video_url?: string | null;
          image_url?: string | null;
          reporter: string;
          editor: string;
          visual_credit: string;
          discussion_prompt?: string | null;
          editorial_quote?: string | null;
          poll_question?: string | null;
          poll_options?: string[] | null;
          coverage_location?: string | null;
          archive_id?: string | null;
          is_headline?: boolean;
          status?: ArticleStatus;
          created_at?: string;
        };
        Update: Partial<DbArticleRow>;
        Relationships: [
          {
            foreignKeyName: "articles_archive_id_fkey";
            columns: ["archive_id"];
            isOneToOne: false;
            referencedRelation: "coverage_archives";
            referencedColumns: ["id"];
          },
        ];
      };
      editorial_pitches: {
        Row: DbEditorialPitchRow;
        Insert: {
          id?: string;
          sender_name: string;
          location: string;
          story_brief: string;
          status?: PitchStatus;
          created_at?: string;
        };
        Update: Partial<DbEditorialPitchRow>;
        Relationships: [];
      };
      comments: {
        Row: DbCommentRow;
        Insert: {
          id?: string;
          article_id: string;
          reader_name: string;
          comment_text: string;
          created_at?: string;
        };
        Update: Partial<DbCommentRow>;
        Relationships: [
          {
            foreignKeyName: "comments_article_id_fkey";
            columns: ["article_id"];
            isOneToOne: false;
            referencedRelation: "articles";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};
