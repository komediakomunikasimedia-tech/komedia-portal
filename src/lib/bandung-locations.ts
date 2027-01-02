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
  isCustom?: boolean;
}

export interface CoverageLocationPayload {
  id?: string | null;
  label?: string | null;
  lat?: number | null;
  lng?: number | null;
}

export function formatCoordsText(lat: number, lng: number): string {
  const latDir = lat < 0 ? "S" : "N";
  const lngDir = lng < 0 ? "W" : "E";
  return `${Math.abs(lat).toFixed(4)}°${latDir} · ${Math.abs(lng).toFixed(4)}°${lngDir}`;
}

export function formatDecimalCoords(lat: number, lng: number): string {
  return `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
}

export function isValidLatLng(lat: unknown, lng: unknown): boolean {
  return (
    typeof lat === "number" &&
    typeof lng === "number" &&
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180
  );
}

export function deriveShortLabel(label: string): string {
  const trimmed = label.trim();
  if (!trimmed) return "Lokasi Liputan";
  const firstSegment = trimmed.split(/[·,–—/|]/)[0]?.trim() || trimmed;
  if (firstSegment.length <= 24) return firstSegment;
  return `${firstSegment.slice(0, 22).trim()}…`;
}

export const BANDUNG_DEFAULT_CENTER: [number, number] = [-6.899, 107.619];

export const BANDUNG_LOCATIONS: BandungLocation[] = [
  {
    id: "kopi-tahura",
    label: "Kopi Tahura · Dago Pakar",
    shortLabel: "Kopi Tahura",
    area: "Dago Pakar · Bandung Utara",
    lat: -6.8565,
    lng: 107.6328,
    coordsText: formatCoordsText(-6.8565, 107.6328),
    keywords: [
      "kopi tahura",
      "glow magical forest",
      "taman hutan pinus",
      "hutan pinus kopi tahura",
      "hutan pinus tahura",
    ],
  },
  {
    id: "tahura-djuanda",
    label: "Tahura Ir. H. Djuanda",
    shortLabel: "Tahura Djuanda",
    area: "Dago Pakar · Bandung Utara",
    lat: -6.8586,
    lng: 107.6305,
    coordsText: formatCoordsText(-6.8586, 107.6305),
    keywords: [
      "tahura ir. h. djuanda",
      "taman hutan raya",
      "tahura djuanda",
      "titan arum",
      "bunga bangkai",
      "hutan lindung djuanda",
      "tahura",
      "djuanda",
      "dago pakar",
    ],
  },
  {
    id: "sungai-cikapundung",
    label: "Sungai Cikapundung",
    shortLabel: "Cikapundung",
    area: "Teras Cikapundung · Coblong",
    lat: -6.8858,
    lng: 107.6062,
    coordsText: formatCoordsText(-6.8858, 107.6062),
    keywords: [
      "teras cikapundung",
      "sungai cikapundung",
      "cikapundung",
      "river cleanup",
      "bersih sungai",
      "world cleanup",
      "aksi bersih sungai",
    ],
  },
  {
    id: "braga-alun-alun",
    label: "Braga & Alun-Alun",
    shortLabel: "Braga & Alun-Alun",
    area: "Pusat Kota · Sumur Bandung",
    lat: -6.9178,
    lng: 107.6095,
    coordsText: formatCoordsText(-6.9178, 107.6095),
    keywords: [
      "jalan braga",
      "braga",
      "alun-alun bandung",
      "alun alun bandung",
      "alun-alun",
      "alun alun",
      "asia afrika",
      "sumur bandung",
      "pendopo bandung",
      "banceuy",
      "naripan",
    ],
  },
  {
    id: "gedung-sate-gasibu",
    label: "Gedung Sate / Gasibu",
    shortLabel: "Gedung Sate",
    area: "Bandung Wetan · Citarum",
    lat: -6.9025,
    lng: 107.6188,
    coordsText: formatCoordsText(-6.9025, 107.6188),
    keywords: [
      "gedung sate",
      "gasibu",
      "lapangan gasibu",
      "jalan diponegoro",
      "balai kota bandung",
    ],
  },
  {
    id: "dago",
    label: "Dago",
    shortLabel: "Dago",
    area: "Ir. H. Juanda · Dipatiukur",
    lat: -6.8856,
    lng: 107.6138,
    coordsText: formatCoordsText(-6.8856, 107.6138),
    keywords: ["dago atas", "dago bawah", "dipatiukur", "coblong", "dago"],
  },
  {
    id: "lembang",
    label: "Lembang",
    shortLabel: "Lembang",
    area: "Bandung Barat · Dataran Tinggi",
    lat: -6.8117,
    lng: 107.6175,
    coordsText: formatCoordsText(-6.8117, 107.6175),
    keywords: [
      "lembang",
      "tangkuban perahu",
      "tangkuban",
      "maribaya",
      "cibodas lembang",
      "bandung barat",
    ],
  },
  {
    id: "gedebage",
    label: "Bandung Timur / Gedebage",
    shortLabel: "Gedebage",
    area: "Bandung Timur · Ujungberung",
    lat: -6.9499,
    lng: 107.6946,
    coordsText: formatCoordsText(-6.9499, 107.6946),
    keywords: [
      "gedebage",
      "bandung timur",
      "ujungberung",
      "cibiru",
      "al-jabbar",
      "al jabbar",
      "summarecon bandung",
      "rancasari",
      "arcamanik",
      "antapani",
    ],
  },
  {
    id: "dayeuhkolot",
    label: "Bandung Selatan / Dayeuhkolot",
    shortLabel: "Dayeuhkolot",
    area: "Kab. Bandung · Cekungan Selatan",
    lat: -6.9896,
    lng: 107.6249,
    coordsText: formatCoordsText(-6.9896, 107.6249),
    keywords: [
      "dayeuhkolot",
      "bandung selatan",
      "bojongsoang",
      "baleendah",
      "soreang",
      "buahbatu",
      "citarum",
    ],
  },
  {
    id: "cimahi",
    label: "Cimahi",
    shortLabel: "Cimahi",
    area: "Kota Cimahi · Koridor Barat",
    lat: -6.8722,
    lng: 107.5425,
    coordsText: formatCoordsText(-6.8722, 107.5425),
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
 * Mengurai nilai kolom `coverage_location` dari Supabase.
 * Mendukung 2 format:
 * 1) ID preset polos (contoh: "kopi-tahura", "tahura-djuanda")
 * 2) JSON koordinat presisi (contoh: {"id":"kopi-tahura","label":"Kopi Tahura, Dago Pakar","lat":-6.8565,"lng":107.6328})
 */
export function parseCoverageLocationValue(
  raw?: string | null
): CoverageLocationPayload {
  const trimmed = raw?.trim();
  if (!trimmed) return {};

  if (trimmed.startsWith("{")) {
    try {
      const parsed = JSON.parse(trimmed) as Record<string, unknown>;
      const id =
        typeof parsed.id === "string" && parsed.id.trim()
          ? parsed.id.trim()
          : null;
      const label =
        typeof parsed.label === "string" && parsed.label.trim()
          ? parsed.label.trim()
          : null;
      const latNum =
        typeof parsed.lat === "number"
          ? parsed.lat
          : typeof parsed.lat === "string"
            ? Number(parsed.lat)
            : NaN;
      const lngNum =
        typeof parsed.lng === "number"
          ? parsed.lng
          : typeof parsed.lng === "string"
            ? Number(parsed.lng)
            : NaN;
      const hasCoords = isValidLatLng(latNum, lngNum);

      return {
        id,
        label,
        lat: hasCoords ? Number(latNum.toFixed(6)) : null,
        lng: hasCoords ? Number(lngNum.toFixed(6)) : null,
      };
    } catch {
      return {};
    }
  }

  const preset = getBandungLocationById(trimmed);
  if (preset) {
    return {
      id: preset.id,
      label: preset.label,
      lat: preset.lat,
      lng: preset.lng,
    };
  }

  return { label: trimmed };
}

/**
 * Mengubah pilihan dropdown + nama tempat spesifik + koordinat GPS dari /admin
 * menjadi string yang disimpan ke kolom `coverage_location` (tanpa migrasi DB tambahan).
 */
export function serializeCoverageLocation(input: {
  locationId: string;
  placeLabel: string;
  lat: number | null;
  lng: number | null;
}): string | null {
  const cleanId = input.locationId.trim();
  const cleanLabel = input.placeLabel.trim();
  const hasCoords =
    input.lat !== null &&
    input.lng !== null &&
    isValidLatLng(input.lat, input.lng);

  if (!cleanId && !cleanLabel && !hasCoords) {
    return null;
  }

  const preset = getBandungLocationById(cleanId);

  if (preset && !hasCoords && (!cleanLabel || cleanLabel === preset.label)) {
    return preset.id;
  }

  if (
    preset &&
    hasCoords &&
    Math.abs((input.lat as number) - preset.lat) < 0.00005 &&
    Math.abs((input.lng as number) - preset.lng) < 0.00005 &&
    (!cleanLabel || cleanLabel === preset.label)
  ) {
    return preset.id;
  }

  const payload: Record<string, string | number> = {};
  if (cleanId) payload.id = cleanId;
  if (cleanLabel) {
    payload.label = cleanLabel;
  } else if (preset) {
    payload.label = preset.label;
  }
  if (hasCoords) {
    payload.lat = Number((input.lat as number).toFixed(6));
    payload.lng = Number((input.lng as number).toFixed(6));
  }

  return Object.keys(payload).length > 0 ? JSON.stringify(payload) : null;
}

function buildLocationFromPayload(
  parsed: CoverageLocationPayload
): BandungLocation | null {
  const preset = getBandungLocationById(parsed.id);
  const hasCoords =
    parsed.lat !== null &&
    parsed.lat !== undefined &&
    parsed.lng !== null &&
    parsed.lng !== undefined &&
    isValidLatLng(parsed.lat, parsed.lng);

  if (hasCoords) {
    const lat = parsed.lat as number;
    const lng = parsed.lng as number;
    const matchesPresetCoords =
      preset &&
      Math.abs(lat - preset.lat) < 0.0001 &&
      Math.abs(lng - preset.lng) < 0.0001;
    const label = parsed.label || preset?.label || "Titik Liputan Bandung";
    const shortLabel =
      matchesPresetCoords && (!parsed.label || parsed.label === preset.label)
        ? preset.shortLabel
        : deriveShortLabel(label);

    return {
      id: matchesPresetCoords
        ? preset.id
        : `custom:${lat.toFixed(5)},${lng.toFixed(5)}`,
      label,
      shortLabel,
      area: preset?.area ?? "Bandung Raya · Titik Presisi",
      lat,
      lng,
      coordsText: formatCoordsText(lat, lng),
      keywords: preset?.keywords ?? [],
      isCustom: !matchesPresetCoords,
    };
  }

  if (preset) {
    if (parsed.label && parsed.label !== preset.label) {
      return {
        ...preset,
        label: parsed.label,
        shortLabel: deriveShortLabel(parsed.label),
      };
    }
    return preset;
  }

  return null;
}

/**
 * Deteksi otomatis lokasi Bandung Raya dari judul, slug, tag, ringkasan, dan isi.
 * Guard eksplisit memastikan "kopi tahura" dan "tahura" tidak pernah jatuh ke Braga/Alun-Alun.
 */
export function detectBandungLocationFromText(input: {
  title: string;
  slug: string;
  tags?: string[];
  excerpt?: string;
  contentSample?: string;
}): BandungLocation | null {
  const titleAndSlug = [input.slug, input.title, ...(input.tags ?? [])]
    .join(" ")
    .toLowerCase();
  const secondary = [input.excerpt ?? "", input.contentSample ?? ""]
    .join(" ")
    .toLowerCase();
  const combined = `${titleAndSlug} ${secondary}`;

  // Guard prioritas tinggi: cegah false-positive kata umum ("kopi", "pusat kota", dll.)
  if (
    titleAndSlug.includes("kopi tahura") ||
    titleAndSlug.includes("kopi-tahura") ||
    (titleAndSlug.includes("tahura") && titleAndSlug.includes("kopi")) ||
    secondary.includes("kopi tahura")
  ) {
    return BANDUNG_LOCATION_BY_ID["kopi-tahura"];
  }

  if (
    titleAndSlug.includes("tahura") ||
    titleAndSlug.includes("titan arum") ||
    titleAndSlug.includes("titan-arum") ||
    titleAndSlug.includes("djuanda") ||
    secondary.includes("taman hutan raya")
  ) {
    return BANDUNG_LOCATION_BY_ID["tahura-djuanda"];
  }

  if (
    titleAndSlug.includes("cikapundung") ||
    titleAndSlug.includes("river cleanup") ||
    titleAndSlug.includes("river-cleanup") ||
    secondary.includes("sungai cikapundung") ||
    secondary.includes("teras cikapundung")
  ) {
    return BANDUNG_LOCATION_BY_ID["sungai-cikapundung"];
  }

  // Pencocokan skor kata kunci berbobot (frasa multi-kata diberi bobot lebih tinggi)
  let bestLoc: BandungLocation | null = null;
  let bestScore = 0;

  for (const loc of BANDUNG_LOCATIONS) {
    let score = 0;
    for (const kw of loc.keywords) {
      const isPhrase = kw.includes(" ");
      if (titleAndSlug.includes(kw)) {
        score += isPhrase ? 10 : 5;
      } else if (combined.includes(kw)) {
        score += isPhrase ? 4 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestLoc = loc;
    }
  }

  return bestScore > 0 ? bestLoc : null;
}

/**
 * Mencocokkan artikel ke koordinat presisi di Bandung Raya.
 * Prioritas 1: Koordinat / lokasi eksplisit dari kolom coverage_location (/admin).
 * Prioritas 2: Deteksi otomatis akurat dari judul, slug, ringkasan, tag, dan isi artikel.
 */
export function resolveArticleLocation(article: Article): BandungLocation | null {
  const parsedExplicit = parseCoverageLocationValue(article.coverageLocation);
  const explicit = buildLocationFromPayload(parsedExplicit);
  if (explicit) return explicit;

  const contentSample = article.blocks
    .slice(0, 6)
    .map((b) => [b.content ?? "", ...(b.items ?? [])].join(" "))
    .join(" ");

  const detected = detectBandungLocationFromText({
    title: article.title,
    slug: article.slug,
    tags: article.tags,
    excerpt: article.excerpt,
    contentSample,
  });

  if (detected && parsedExplicit.label) {
    return {
      ...detected,
      label: parsedExplicit.label,
      shortLabel: deriveShortLabel(parsedExplicit.label),
    };
  }

  return detected;
}
