import type { Article } from "@/data/articles";

export interface BandungLocation {
  id: string;
  label: string;
  shortLabel: string;
  area: string;
  lat: number;
  lng: number;
  coordsText: string;
  keywords: string[];
}

export const BANDUNG_LOCATIONS: BandungLocation[] = [
  {
    id: "tahura-djuanda",
    label: "Tahura Ir. H. Djuanda",
    shortLabel: "Tahura Djuanda",
    area: "Dago Pakar · Bandung Utara",
    lat: -6.8569,
    lng: 107.6326,
    coordsText: "6°51'S · 107°38'E",
    keywords: ["titan arum", "tahura", "djuanda", "bunga bangkai", "hutan lindung", "pakar"],
  },
  {
    id: "sungai-cikapundung",
    label: "Sungai Cikapundung",
    shortLabel: "Cikapundung",
    area: "Koridor Dago – Braga",
    lat: -6.9062,
    lng: 107.6095,
    coordsText: "6°54'S · 107°37'E",
    keywords: ["cikapundung", "river cleanup", "bersih sungai", "sungai", "world cleanup", "parit"],
  },
  {
    id: "braga-alun-alun",
    label: "Jalan Braga / Alun-Alun",
    shortLabel: "Braga & Alun-Alun",
    area: "Pusat Kota · Sumur Bandung",
    lat: -6.9178,
    lng: 107.6093,
    coordsText: "6°55'S · 107°37'E",
    keywords: ["braga", "alun-alun", "alun alun", "asia afrika", "trotoar", "pusat kota", "pasar lama", "kafe", "kopi", "krl", "angkot"],
  },
  {
    id: "gedung-sate-gasibu",
    label: "Gedung Sate / Gasibu",
    shortLabel: "Gedung Sate",
    area: "Bandung Wetan · Citarum",
    lat: -6.9025,
    lng: 107.6188,
    coordsText: "6°54'S · 107°37'E",
    keywords: ["gedung sate", "gasibu", "diponegoro", "balai kota", "taman kota", "taman", "pohon"],
  },
  {
    id: "dago",
    label: "Dago",
    shortLabel: "Dago",
    area: "Ir. H. Juanda · Dipatiukur",
    lat: -6.8856,
    lng: 107.6138,
    coordsText: "6°53'S · 107°37'E",
    keywords: ["dago", "dipatiukur", "coblong", "du", "kampus", "mahasiswa", "klub baca", "silent reading", "slow living"],
  },
  {
    id: "lembang",
    label: "Lembang",
    shortLabel: "Lembang",
    area: "Bandung Barat · Dataran Tinggi",
    lat: -6.8117,
    lng: 107.6175,
    coordsText: "6°49'S · 107°37'E",
    keywords: ["lembang", "tangkuban", "maribaya", "cicurug", "cibodas", "kebun", "dataran tinggi", "bandung barat"],
  },
  {
    id: "gedebage",
    label: "Bandung Timur / Gedebage",
    shortLabel: "Gedebage",
    area: "Bandung Timur · Ujungberung",
    lat: -6.9499,
    lng: 107.6946,
    coordsText: "6°57'S · 107°42'E",
    keywords: ["gedebage", "bandung timur", "ujungberung", "cibiru", "al-jabbar", "al jabbar", "summarecon", "rancasari", "arcamanik", "antapani"],
  },
  {
    id: "dayeuhkolot",
    label: "Bandung Selatan / Dayeuhkolot",
    shortLabel: "Dayeuhkolot",
    area: "Kab. Bandung · Cekungan Selatan",
    lat: -6.9896,
    lng: 107.6249,
    coordsText: "6°59'S · 107°37'E",
    keywords: ["dayeuhkolot", "bandung selatan", "bojongsoang", "baleendah", "soreang", "buahbatu", "citarum", "banjir"],
  },
  {
    id: "cimahi",
    label: "Cimahi",
    shortLabel: "Cimahi",
    area: "Kota Cimahi · Koridor Barat",
    lat: -6.8722,
    lng: 107.5425,
    coordsText: "6°52'S · 107°33'E",
    keywords: ["cimahi", "baros", "cibabat", "cimindi", "leuwigajah", "padalarang"],
  },
];

export const BANDUNG_LOCATION_BY_ID: Record<string, BandungLocation> =
  Object.fromEntries(BANDUNG_LOCATIONS.map((loc) => [loc.id, loc]));

export function getBandungLocationById(
  id?: string | null
): BandungLocation | undefined {
  if (!id) return undefined;
  return BANDUNG_LOCATION_BY_ID[id.trim()];
}

/**
 * Mencocokkan artikel ke salah satu kawasan Bandung Raya.
 * Prioritas 1: Metadata eksplisit coverage_location dari formulir /admin.
 * Prioritas 2: Deteksi otomatis kata kunci dari judul, slug, ringkasan, tag, dan isi artikel.
 */
export function resolveArticleLocation(article: Article): BandungLocation | null {
  const explicit = getBandungLocationById(article.coverageLocation);
  if (explicit) return explicit;

  const contentSample = article.blocks
    .slice(0, 6)
    .map((b) => [b.content ?? "", ...(b.items ?? [])].join(" "))
    .join(" ");

  const titleAndSlug = [article.slug, article.title, ...article.tags]
    .join(" ")
    .toLowerCase();
  const secondary = [article.excerpt, contentSample].join(" ").toLowerCase();

  let bestLoc: BandungLocation | null = null;
  let bestScore = 0;

  for (const loc of BANDUNG_LOCATIONS) {
    let score = 0;
    for (const kw of loc.keywords) {
      if (titleAndSlug.includes(kw)) score += 5;
      else if (secondary.includes(kw)) score += 2;
    }
    if (score > bestScore) {
      bestScore = score;
      bestLoc = loc;
    }
  }

  return bestScore > 0 ? bestLoc : null;
}
