import React, { Suspense } from "react";
import { fetchPublishedArticles } from "@/lib/articles-service";
import { HeroSection } from "@/components/HeroSection";
import { LatestNewsFeed } from "@/components/LatestNewsFeed";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const allArticles = await fetchPublishedArticles();

  const heroCandidates = allArticles.filter((a) => a.isHero).slice(0, 3);
  const heroArticles =
    heroCandidates.length > 0 ? heroCandidates : allArticles.slice(0, 3);

  const heroSlugs = new Set(heroArticles.map((a) => a.slug));
  const featuredCandidates = allArticles
    .filter((a) => a.isFeatured && !heroSlugs.has(a.slug))
    .slice(0, 3);
  const featuredArticles =
    featuredCandidates.length >= 3
      ? featuredCandidates
      : allArticles.filter((a) => !heroSlugs.has(a.slug)).slice(0, 3);

  return (
    <>
      <HeroSection
        heroArticles={heroArticles}
        featuredArticles={featuredArticles}
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-12 text-center font-serif italic text-sm text-[#1C193F]/60 dark:text-white/60">
            Memuat cerita terbaru...
          </div>
        }
      >
        <LatestNewsFeed articles={allArticles} />
      </Suspense>
    </>
  );
}
