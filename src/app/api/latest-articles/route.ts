import { NextResponse } from "next/server";
import { fetchPublishedArticles } from "@/lib/articles-service";

export const dynamic = "force-dynamic";

export async function GET() {
  const articles = await fetchPublishedArticles();
  const payload = articles.slice(0, 20).map((a) => ({
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    category: a.category,
    date: a.date,
    publishedAt: a.publishedAt,
    imageUrl: a.imageUrl,
    imageAlt: a.imageAlt,
    reporter: a.credits.reporter,
    tags: a.tags,
  }));

  return NextResponse.json(
    { articles: payload },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );
}
