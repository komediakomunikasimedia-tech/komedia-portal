export interface TeamMember {
  name: string;
  role: string;
  division: string;
  initials: string;
  accent: string;
}

export interface TeamDivision {
  id: string;
  title: string;
  subtitle: string;
  accentHex: string;
  badgeClass: string;
  members: TeamMember[];
}

export const EDITORIAL_PHILOSOPHY = {
  tagline: "Memahami Pesan, Mengurai Makna, Merawat Ruang Publik.",
  summary:
    "KOMEDIA (Komunikasi Media) lahir dari kesadaran bahwa generasi muda usia 17–25 tahun hidup di tengah arus informasi tercepat dalam sejarah. Kami percaya berita tidak cukup sekadar cepat—ia harus jernih, kritis, berempati, dan membuka ruang dialog yang sehat.",
  pillars: [
    {
      title: "Jernih & Verifikatif",
      description:
        "Setiap liputan mengutamakan konteks, sumber yang dapat dipertanggungjawabkan, serta bahasa yang lugas tanpa sensasionalisme murahan.",
      color: "#E53E3E",
    },
    {
      title: "Edukatif & Relevan",
      description:
        "Teori komunikasi dan literasi media diterjemahkan ke dalam kisah nyata sehari-hari yang dekat dengan kehidupan kampus dan dunia digital.",
      color: "#F7C325",
    },
    {
      title: "Terbuka & Dialogis",
      description:
        "Melalui fitur Ruang Tafsir, pembaca tidak hanya menjadi konsumen pasif, melainkan ikut memperkaya sudut pandang bersama redaksi.",
      color: "#5338F5",
    },
    {
      title: "Kreatif & Lintas Platform",
      description:
        "Menghadirkan jurnalisme multimedia melalui teks, fotografi editorial, video pendek, dan siniar untuk merangkul kebiasaan audiens masa kini.",
      color: "#0D9488",
    },
  ],
};

export const VISION_MISSION = {
  vision:
    "Menjadi portal berita dan edukasi komunikasi media independen terdepan yang membentuk ekosistem informasi kritis, sehat, dan inklusif bagi generasi muda Indonesia.",
  missions: [
    "Menyajikan berita dan analisis fenomena media dengan standar jurnalistik yang akurat, berimbang, dan mudah dipahami audiens usia 17–25 tahun.",
    "Mengembangkan konten edukasi literasi digital dan komunikasi praktis yang memberdayakan pembaca menghadapi hoaks, bias algoritma, dan disinformasi.",
    "Menghidupkan tradisi berpikir kritis dan diskusi terbuka yang beretika melalui rubrik Opini & Perspektif serta fitur Ruang Tafsir.",
    "Menjadi laboratorium kolaborasi jurnalistik kampus yang mencetak talenta peliputan, produksi visual, dan pengembangan web modern.",
  ],
};

export const TEAM_DIVISIONS: TeamDivision[] = [
  {
    id: "pimpinan",
    title: "Pimpinan Redaksi",
    subtitle: "Pengarah visi editorial, standar mutu jurnalistik, dan tata kelola redaksi.",
    accentHex: "#F7C325",
    badgeClass: "bg-[#F7C325] text-[#19113B]",
    members: [
      {
        name: "Claudia",
        role: "Pemimpin Redaksi (Pemred)",
        division: "Pimpinan Redaksi",
        initials: "CL",
        accent: "#19113B",
      },
      {
        name: "Raven",
        role: "Wakil Pemimpin Redaksi (Wapemred)",
        division: "Pimpinan Redaksi",
        initials: "RV",
        accent: "#5338F5",
      },
    ],
  },
  {
    id: "liputan",
    title: "Tim Liputan",
    subtitle: "Garda terdepan pelaporan lapangan, wawancara narasumber, riset data, dan penulisan berita.",
    accentHex: "#E53E3E",
    badgeClass: "bg-[#E53E3E] text-white",
    members: [
      { name: "Radi", role: "Reporter & Penulis", division: "Tim Liputan", initials: "RD", accent: "#E53E3E" },
      { name: "Rahma", role: "Reporter & Penulis", division: "Tim Liputan", initials: "RH", accent: "#C53030" },
      { name: "Geges", role: "Reporter & Riset", division: "Tim Liputan", initials: "GG", accent: "#5338F5" },
      { name: "Rere", role: "Reporter & Editor Bahasa", division: "Tim Liputan", initials: "RR", accent: "#0D9488" },
      { name: "Ramdhan", role: "Reporter & Investigasi", division: "Tim Liputan", initials: "RM", accent: "#19113B" },
      { name: "Refin", role: "Reporter & Opini", division: "Tim Liputan", initials: "RF", accent: "#B7791F" },
    ],
  },
  {
    id: "produksi",
    title: "Tim Produksi",
    subtitle: "Pengolah visual editorial, fotografi, videografi, desain grafis, dan distribusi konten multimedia.",
    accentHex: "#0D9488",
    badgeClass: "bg-[#0D9488] text-white",
    members: [
      { name: "Adzka", role: "Fotografer & Videografer", division: "Tim Produksi", initials: "AZ", accent: "#0D9488" },
      { name: "Adel", role: "Desainer Visual", division: "Tim Produksi", initials: "AD", accent: "#5338F5" },
      { name: "Nindy", role: "Produser Multimedia", division: "Tim Produksi", initials: "ND", accent: "#E53E3E" },
      { name: "Arya", role: "Video Editor", division: "Tim Produksi", initials: "AR", accent: "#19113B" },
      { name: "Maharani", role: "Direktur Kreatif", division: "Tim Produksi", initials: "MH", accent: "#B7791F" },
      { name: "Karmila", role: "Ilustrator & Layout", division: "Tim Produksi", initials: "KM", accent: "#0F766E" },
      { name: "Abil", role: "Audio & Siniar", division: "Tim Produksi", initials: "AB", accent: "#4338CA" },
      { name: "Herdita", role: "Manajer Media Sosial", division: "Tim Produksi", initials: "HD", accent: "#C53030" },
    ],
  },
  {
    id: "webmaster",
    title: "Webmaster",
    subtitle: "Pengembang platform digital, arsitektur web, performa situs, dan keamanan sistem KOMEDIA.",
    accentHex: "#5338F5",
    badgeClass: "bg-[#5338F5] text-white",
    members: [
      { name: "Ilham", role: "Lead Webmaster & Frontend", division: "Webmaster", initials: "IL", accent: "#5338F5" },
      { name: "Rafi", role: "Webmaster & Infrastructure", division: "Webmaster", initials: "RF", accent: "#19113B" },
    ],
  },
];
