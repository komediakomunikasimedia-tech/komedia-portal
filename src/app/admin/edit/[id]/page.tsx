"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Loader2 } from "lucide-react";
import { ArticleForm } from "@/components/admin/ArticleForm";
import { getSupabaseClient } from "@/lib/supabase/client";
import type { DbArticleRow } from "@/lib/supabase/types";

export default function EditArticlePage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [article, setArticle] = useState<DbArticleRow | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    const supabase = getSupabaseClient();
    if (!supabase) return;

    let active = true;
    const load = async () => {
      const { data, error: fetchErr } = await supabase
        .from("articles")
        .select("*")
        .eq("id", id)
        .maybeSingle();

      if (!active) return;

      if (fetchErr || !data) {
        setError(
          fetchErr?.message ?? "Artikel tidak ditemukan di database Supabase."
        );
        setLoading(false);
        return;
      }

      setArticle(data);
      setLoading(false);
    };

    void load();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="h-6 w-6 animate-spin text-[#1C193F] dark:text-[#F9B825]" />
        <p className="mt-3 text-xs font-semibold text-slate-500 dark:text-white/60">
          Memuat data berita...
        </p>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="rounded-sm border border-slate-200 border-t-4 border-t-[#E53E3E] bg-white p-8 dark:border-white/10 dark:bg-[#161333]">
        <p className="text-base font-extrabold text-[#1C193F] dark:text-white">
          Gagal memuat artikel
        </p>
        <p className="mt-1 text-sm text-slate-600 dark:text-white/70">
          {error}
        </p>
        <Link
          href="/admin"
          className="mt-4 inline-flex items-center gap-1.5 rounded-sm bg-[#1C193F] px-4 py-2 text-xs font-bold text-[#F9B825]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Daftar Berita
        </Link>
      </div>
    );
  }

  return <ArticleForm mode="edit" initialData={article} />;
}
