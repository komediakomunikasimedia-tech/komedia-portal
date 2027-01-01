export type CategorySlug =
  | "society-culture"
  | "environment-public-spaces"
  | "lifestyle"
  | "human-interest";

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
    slug: "society-culture",
    name: "Society & Culture",
    shortName: "Society & Culture",
    description:
      "Cerita di balik dinamika sosial, budaya pop, tradisi lokal, tren digital, dan keresahan generasi masa kini yang digali dari sudut pandang segar.",
    hex: "#1C193F",
    badgeClass:
      "bg-[#1C193F] text-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F]",
    dotClass: "bg-[#1C193F] dark:bg-[#F9B825]",
    borderClass: "border-[#1C193F] dark:border-[#F9B825]",
    textClass: "text-[#1C193F] dark:text-[#F9B825]",
    softBgClass: "bg-[#1C193F]/10 dark:bg-[#F9B825]/15",
  },
  {
    slug: "environment-public-spaces",
    name: "Environment & Public Spaces",
    shortName: "Environment",
    description:
      "Menyoroti ruang publik, transportasi kota, taman, iklim, dan cara warga merawat lingkungan tempat kita hidup bersama.",
    hex: "#0F766E",
    badgeClass: "bg-[#0F766E] text-white",
    dotClass: "bg-[#0F766E]",
    borderClass: "border-[#0F766E]",
    textClass: "text-[#0F766E] dark:text-[#5EEAD4]",
    softBgClass: "bg-[#0F766E]/10 dark:bg-[#0F766E]/20",
  },
  {
    slug: "lifestyle",
    name: "Lifestyle",
    shortName: "Lifestyle",
    description:
      "Menyelami gaya hidup urban, ritual keseharian, kuliner, hobi, literasi, dan cara kita merawat keseimbangan hidup di tengah ritme yang cepat.",
    hex: "#F9B825",
    badgeClass: "bg-[#F9B825] text-[#1C193F] ring-1 ring-inset ring-[#1C193F]/25",
    dotClass: "bg-[#F9B825] ring-1 ring-[#1C193F]/40",
    borderClass: "border-[#F9B825]",
    textClass: "text-[#9A6B00] dark:text-[#F9B825]",
    softBgClass: "bg-[#F9B825]/25 dark:bg-[#F9B825]/15",
  },
  {
    slug: "human-interest",
    name: "Human Interest",
    shortName: "Human Interest",
    description:
      "Potret manusia, kisah personal, dan sudut-sudut kehidupan yang luput dari permukaan namun dekat dengan hati dan realitas kita.",
    hex: "#B45309",
    badgeClass: "bg-[#B45309] text-white",
    dotClass: "bg-[#B45309]",
    borderClass: "border-[#B45309]",
    textClass: "text-[#B45309] dark:text-[#FBBF24]",
    softBgClass: "bg-[#B45309]/10 dark:bg-[#B45309]/20",
  },
];

export const SITE_TAGLINES = {
  primary: "Stories Beyond the Surface",
  secondary: "Kita Menyajikan, Audiens Menafsirkan",
  combined: "Stories Beyond the Surface",
  philosophy:
    "Tidak sekadar melihat apa yang tampak, tetapi menggali cerita dan perspektif yang ada di baliknya.",
  niche: "Komunikasi Media · Feature Journalism",
  brandFull: "KOMEDIA (Komunikasi Media)",
};

export function normalizeCategorySlug(slug: string): CategorySlug {
  switch (slug) {
    case "society-culture":
    case "society":
    case "culture":
      return "society-culture";
    case "environment-public-spaces":
    case "environment-public-space":
      return "environment-public-spaces";
    case "lifestyle":
      return "lifestyle";
    case "human-interest":
      return "human-interest";
    default:
      return "society-culture";
  }
}

export function getCategoryMeta(slug: CategorySlug | string): CategoryMeta {
  const normalized = normalizeCategorySlug(slug);
  return CATEGORIES.find((c) => c.slug === normalized) ?? CATEGORIES[0];
}

export interface SocialLink {
  id: "instagram" | "tiktok";
  label: string;
  handle: string;
  url: string;
  hoverClass: string;
}

export const RESEARCHER_WA_DEFAULT = "628814573614";
export const RESEARCHER_WA_NUMBER =
  (process.env.NEXT_PUBLIC_RESEARCHER_WA ?? RESEARCHER_WA_DEFAULT).replace(
    /\D/g,
    ""
  ) || RESEARCHER_WA_DEFAULT;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "instagram",
    label: "Instagram",
    handle: "Instagram KOMEDIA",
    url: "https://www.instagram.com/invites/contact/?utm_content=zt7x67g&cnvx=h9724vqmcp45",
    hoverClass: "hover:bg-[#1C193F] hover:border-[#1C193F] hover:text-[#F9B825]",
  },
  {
    id: "tiktok",
    label: "TikTok",
    handle: "@portalkomedia",
    url: "https://www.tiktok.com/@portalkomedia?_r=1&_t=ZS-9CdXENtsQz7",
    hoverClass: "hover:bg-[#1C193F] hover:border-[#1C193F] hover:text-[#F9B825]",
  },
];
