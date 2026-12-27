export type CategorySlug =
  | "society"
  | "culture"
  | "environment-public-space"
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
    slug: "society",
    name: "Society",
    shortName: "Society",
    description:
      "Cerita di balik dinamika sosial, kebiasaan urban, isu keseharian, dan keresahan generasi masa kini yang diceritakan secara hangat dan tajam.",
    hex: "#E53E3E",
    badgeClass: "bg-[#E53E3E] text-white",
    dotClass: "bg-[#E53E3E]",
    borderClass: "border-[#E53E3E]",
    textClass: "text-[#E53E3E] dark:text-[#ff7878]",
    softBgClass: "bg-[#E53E3E]/10 dark:bg-[#E53E3E]/20",
  },
  {
    slug: "culture",
    name: "Culture",
    shortName: "Culture",
    description:
      "Menyelami budaya pop, tradisi lokal, tren digital, musik, film, hingga gaya hidup dari sudut pandang yang segar dan menghibur.",
    hex: "#5338F5",
    badgeClass: "bg-[#5338F5] text-white",
    dotClass: "bg-[#5338F5]",
    borderClass: "border-[#5338F5]",
    textClass: "text-[#5338F5] dark:text-[#9c8cff]",
    softBgClass: "bg-[#5338F5]/10 dark:bg-[#5338F5]/20",
  },
  {
    slug: "environment-public-space",
    name: "Environment & Public Space",
    shortName: "Environment",
    description:
      "Menyoroti ruang publik, transportasi kota, taman, iklim, dan cara warga merawat lingkungan tempat kita hidup bersama.",
    hex: "#0D9488",
    badgeClass: "bg-[#0D9488] text-white",
    dotClass: "bg-[#0D9488]",
    borderClass: "border-[#0D9488]",
    textClass: "text-[#0D9488] dark:text-[#3ee0d0]",
    softBgClass: "bg-[#0D9488]/10 dark:bg-[#0D9488]/20",
  },
  {
    slug: "human-interest",
    name: "Human Interest",
    shortName: "Human Interest",
    description:
      "Potret manusia, kisah personal, dan sudut-sudut kehidupan yang luput dari headline utama namun dekat dengan hati kita.",
    hex: "#F7C325",
    badgeClass: "bg-[#F7C325] text-[#19113B]",
    dotClass: "bg-[#F7C325]",
    borderClass: "border-[#F7C325]",
    textClass: "text-[#9c7600] dark:text-[#F7C325]",
    softBgClass: "bg-[#F7C325]/20 dark:bg-[#F7C325]/15",
  },
];

export const SITE_TAGLINES = {
  primary: "Stories Behind Headline",
  secondary: "Fresh Perspectives",
  combined: "Stories Behind Headline · Fresh Perspectives",
  niche: "Sociocultural Issues",
};

export function getCategoryMeta(slug: CategorySlug): CategoryMeta {
  return CATEGORIES.find((c) => c.slug === slug) ?? CATEGORIES[0];
}

export interface SocialLink {
  id: "instagram" | "tiktok";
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
    id: "tiktok",
    label: "TikTok",
    handle: "@komedia.media",
    url: "https://tiktok.com",
    hoverClass: "hover:bg-[#0D9488] hover:border-[#0D9488] hover:text-white",
  },
];
