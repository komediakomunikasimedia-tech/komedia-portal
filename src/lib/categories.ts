export type CategorySlug =
  | "fenomena-media"
  | "edukasi-komunikasi"
  | "opini-perspektif"
  | "liputan-kampus";

export interface CategoryMeta {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  hex: string;
  badgeClass: string;
  dotClass: string;
  borderClass: string;
  textClass: string;
  softBgClass: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "fenomena-media",
    name: "Fenomena Media",
    shortName: "Fenomena",
    description:
      "Membaca tren digital, algoritma, budaya viral, dan perubahan perilaku audiens muda.",
    hex: "#E53E3E",
    badgeClass: "bg-[#E53E3E] text-white",
    dotClass: "bg-[#E53E3E]",
    borderClass: "border-[#E53E3E]",
    textClass: "text-[#E53E3E] dark:text-[#ff7878]",
    softBgClass: "bg-[#E53E3E]/10 dark:bg-[#E53E3E]/20",
  },
  {
    slug: "edukasi-komunikasi",
    name: "Edukasi Komunikasi",
    shortName: "Edukasi",
    description:
      "Panduan literasi media, teori komunikasi populer, public speaking, dan verifikasi fakta.",
    hex: "#F7C325",
    badgeClass: "bg-[#F7C325] text-[#19113B]",
    dotClass: "bg-[#F7C325]",
    borderClass: "border-[#F7C325]",
    textClass: "text-[#9c7600] dark:text-[#F7C325]",
    softBgClass: "bg-[#F7C325]/20 dark:bg-[#F7C325]/15",
  },
  {
    slug: "opini-perspektif",
    name: "Opini & Perspektif",
    shortName: "Opini",
    description:
      "Esai kritis, analisis sudut pandang, dan gagasan segar dari mahasiswa serta pemerhati media.",
    hex: "#5338F5",
    badgeClass: "bg-[#5338F5] text-white",
    dotClass: "bg-[#5338F5]",
    borderClass: "border-[#5338F5]",
    textClass: "text-[#5338F5] dark:text-[#9c8cff]",
    softBgClass: "bg-[#5338F5]/10 dark:bg-[#5338F5]/20",
  },
  {
    slug: "liputan-kampus",
    name: "Liputan Kampus",
    shortName: "Kampus",
    description:
      "Kabar terbaru komunitas, pers mahasiswa, festival kreatif, dan dinamika kehidupan kampus.",
    hex: "#0D9488",
    badgeClass: "bg-[#0D9488] text-white",
    dotClass: "bg-[#0D9488]",
    borderClass: "border-[#0D9488]",
    textClass: "text-[#0D9488] dark:text-[#3ee0d0]",
    softBgClass: "bg-[#0D9488]/10 dark:bg-[#0D9488]/20",
  },
];

export function getCategoryMeta(slug: CategorySlug): CategoryMeta {
  return CATEGORIES.find((c) => c.slug === slug) ?? CATEGORIES[0];
}

export interface SocialLink {
  id: "instagram" | "threads" | "x" | "facebook" | "tiktok" | "youtube";
  label: string;
  handle: string;
  url: string;
  hoverClass: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "instagram",
    label: "Instagram",
    handle: "@komedia.id",
    url: "https://instagram.com",
    hoverClass: "hover:bg-[#E1306C] hover:border-[#E1306C] hover:text-white",
  },
  {
    id: "threads",
    label: "Threads",
    handle: "@komedia.id",
    url: "https://threads.net",
    hoverClass: "hover:bg-white hover:border-white hover:text-[#19113B]",
  },
  {
    id: "x",
    label: "X (Twitter)",
    handle: "@komedia_id",
    url: "https://x.com",
    hoverClass: "hover:bg-black hover:border-white/50 hover:text-white",
  },
  {
    id: "facebook",
    label: "Facebook",
    handle: "KOMEDIA Komunikasi Media",
    url: "https://facebook.com",
    hoverClass: "hover:bg-[#1877F2] hover:border-[#1877F2] hover:text-white",
  },
  {
    id: "tiktok",
    label: "TikTok",
    handle: "@komedia.media",
    url: "https://tiktok.com",
    hoverClass: "hover:bg-[#0D9488] hover:border-[#0D9488] hover:text-white",
  },
  {
    id: "youtube",
    label: "YouTube",
    handle: "KOMEDIA Official",
    url: "https://youtube.com",
    hoverClass: "hover:bg-[#E53E3E] hover:border-[#E53E3E] hover:text-white",
  },
];
