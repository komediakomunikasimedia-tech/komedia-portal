import React, { Suspense } from "react";
import { fetchPublishedArticles } from "@/lib/articles-service";
import { HeroSection } from "@/components/HeroSection";
import { LatestNewsFeed } from "@/components/LatestNewsFeed";
import { BandungCoverageMap } from "@/components/BandungCoverageMap";
import { LensaWargaBox } from "@/components/LensaWargaBox";

export const dynamic = "force-dynamic";

function FeedSkeleton() {
  return (
    <div
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
      aria-hidden="true"
    >
      <div className="editorial-skeleton h-10 w-64 rounded-[2px] bg-[#1C193F]/10 dark:bg-white/10" />
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <div className="editorial-skeleton h-64 w-full border-2 border-[#1C193F]/10 bg-[#1C193F]/6 dark:bg-white/5" />
          <div className="grid gap-6 md:grid-cols-12">
            <div className="editorial-skeleton h-56 bg-[#1C193F]/6 dark:bg-white/5 md:col-span-7" />
            <div className="editorial-skeleton h-56 bg-[#1C193F]/10 dark:bg-white/10 md:col-span-5" />
          </div>
        </div>
        <div className="editorial-skeleton h-80 bg-[#F9B825]/35 dark:bg-white/5 lg:col-span-4" />
      </div>
    </div>
  );
}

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
      <Suspense fallback={<FeedSkeleton />}>
        <LatestNewsFeed articles={allArticles} />
      </Suspense>
      <BandungCoverageMap articles={allArticles} />
      <LensaWargaBox />
    </>
  );
}
