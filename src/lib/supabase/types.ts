import type { CategorySlug } from "@/lib/categories";

export type ArticleStatus = "draft" | "published" | "archived";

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
  is_headline: boolean;
  status: ArticleStatus;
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
          is_headline?: boolean;
          status?: ArticleStatus;
          created_at?: string;
        };
        Update: Partial<DbArticleRow>;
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
