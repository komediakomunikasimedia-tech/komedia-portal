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
  tagline: "Stories Behind Headline, Fresh Perspectives.",
  eyebrow: "Feature Journalism · Sociocultural Issues",
  summary:
    "KOMEDIA (Kelompok Media Konvergensi) hadir dengan gaya jurnalisme sastrawi yang hangat, menghibur, sekaligus tajam membedah persoalan sosiokultural sehari-hari. Bagi kami, berita bukan cuma soal siapa yang paling cepat tayang—melainkan cerita manusia di balik headline dan sudut pandang segar yang bikin pembaca manggut-manggut, senyum tipis, lalu ikut berpikir.",
  pillars: [
    {
      title: "Stories Behind Headline",
      description:
        "Kami masuk ke lorong-lorong cerita yang sering terlewat berita kilat: keresahan kecil, latar sosial, dan suara orang biasa yang sebenarnya membentuk wajah zaman.",
      color: "#E53E3E",
    },
    {
      title: "Fresh Perspectives",
      description:
        "Membongkar isu populer dan gejala masyarakat dengan kacamata yang tidak klise—tetap berbasis riset dan verifikasi, namun disampaikan luwes tanpa menggurui.",
      color: "#5338F5",
    },
    {
      title: "Hangat & Menghibur",
      description:
        "Persoalan serius tak harus ditulis kaku seperti surat edaran. Lewat storytelling yang mengalir dan sentuhan humor yang proporsional, tulisan panjang jadi enak dinikmati sampai titik terakhir.",
      color: "#F7C325",
    },
    {
      title: "Terbuka di Ruang Tafsir",
      description:
        "Setiap artikel bukan vonis final. Lewat kotak diskusi Ruang Tafsir, kami mengundang pembaca berbagi cerita, sudut pandang lain, atau sanggahan yang santun.",
      color: "#0D9488",
    },
  ],
};

export const VISION_MISSION = {
  vision:
    "Menjadi rumah jurnalisme feature dan esai sosiokultural yang hangat, independen, dan tajam—tempat pembaca menemukan cerita di balik headline serta perspektif segar tentang kehidupan kita bersama.",
  missions: [
    "Menghadirkan laporan mendalam dan feature storytelling seputar isu Society, Culture, Environment & Public Space, dan Human Interest dengan bahasa yang renyah dan bernas.",
    "Mengedepankan riset lapangan, empati, dan ketajaman sudut pandang untuk menghadirkan cerita yang relevan dengan denyut keseharian pembaca.",
    "Menjaga ruang percakapan publik yang sehat, setara, dan menghargai keberagaman opini melalui rubrik diskusi terbuka Ruang Tafsir.",
    "Menjadi ruang tumbuh kolaboratif bagi insan kreatif Kelompok Media Konvergensi dalam kerja peliputan, visual multimedia, dan pengelolaan platform digital.",
  ],
};

export const TEAM_DIVISIONS: TeamDivision[] = [
  {
    id: "pimpinan",
    title: "Pimpinan Redaksi",
    subtitle:
      "Pengarah arah editorial, penjaga napas storytelling, standar mutu jurnalistik, dan tata kelola redaksi Kelompok Media Konvergensi.",
    accentHex: "#F7C325",
    badgeClass: "bg-[#F7C325] text-[#19113B]",
    members: [
      {
        name: "Claudia Cynthia Bella",
        role: "Pemimpin Redaksi",
        division: "Pimpinan Redaksi",
        initials: "CC",
        accent: "#19113B",
      },
      {
        name: "Raven Sashqia Salzabila",
        role: "Wakil Pemimpin Redaksi",
        division: "Pimpinan Redaksi",
        initials: "RS",
        accent: "#5338F5",
      },
    ],
  },
  {
    id: "liputan",
    title: "Tim Liputan",
    subtitle:
      "Penjelajah lapangan, penggali kisah di balik peristiwa, periset isu sosiokultural, dan penulis esai feature.",
    accentHex: "#E53E3E",
    badgeClass: "bg-[#E53E3E] text-white",
    members: [
      {
        name: "Muhammad Radi",
        role: "Reporter & Penulis",
        division: "Tim Liputan",
        initials: "MR",
        accent: "#E53E3E",
      },
      {
        name: "Rahma Ranjani",
        role: "Reporter & Penulis",
        division: "Tim Liputan",
        initials: "RR",
        accent: "#C53030",
      },
      {
        name: "Gestri Maharani Nurapiati",
        role: "Reporter & Riset",
        division: "Tim Liputan",
        initials: "GM",
        accent: "#5338F5",
      },
      {
        name: "Regita Nur Agustina",
        role: "Reporter & Editor Bahasa",
        division: "Tim Liputan",
        initials: "RN",
        accent: "#0D9488",
      },
      {
        name: "Mohamad Ramdhan",
        role: "Reporter & Investigasi",
        division: "Tim Liputan",
        initials: "MD",
        accent: "#19113B",
      },
      {
        name: "Refin Saeful Hakim",
        role: "Reporter & Opini",
        division: "Tim Liputan",
        initials: "RF",
        accent: "#B7791F",
      },
    ],
  },
  {
    id: "produksi",
    title: "Tim Produksi",
    subtitle:
      "Peracik visual editorial, fotografi, videografi, ilustrasi, siniar, dan distribusi cerita di kanal media sosial.",
    accentHex: "#0D9488",
    badgeClass: "bg-[#0D9488] text-white",
    members: [
      {
        name: "Adzka Ghaziyah",
        role: "Fotografer & Videografer",
        division: "Tim Produksi",
        initials: "AG",
        accent: "#0D9488",
      },
      {
        name: "Adela Sintia Rahmayanti",
        role: "Desainer Visual",
        division: "Tim Produksi",
        initials: "AS",
        accent: "#5338F5",
      },
      {
        name: "Nindy Charlote Fitria",
        role: "Produser Multimedia",
        division: "Tim Produksi",
        initials: "NC",
        accent: "#E53E3E",
      },
      {
        name: "Muhammad Arya Putra",
        role: "Video Editor",
        division: "Tim Produksi",
        initials: "MA",
        accent: "#19113B",
      },
      {
        name: "Maharani Gavrila Rahdi",
        role: "Direktur Kreatif",
        division: "Tim Produksi",
        initials: "MG",
        accent: "#B7791F",
      },
      {
        name: "Karmila Regina Mulyono",
        role: "Ilustrator & Layout",
        division: "Tim Produksi",
        initials: "KR",
        accent: "#0F766E",
      },
      {
        name: "Nabila Rahayu",
        role: "Audio & Siniar",
        division: "Tim Produksi",
        initials: "NR",
        accent: "#4338CA",
      },
      {
        name: "Herdita Aulia Nurhalimah",
        role: "Manajer Media Sosial",
        division: "Tim Produksi",
        initials: "HA",
        accent: "#C53030",
      },
    ],
  },
  {
    id: "webmaster",
    title: "Webmaster & IT",
    subtitle:
      "Pengembang platform digital, arsitektur situs, kenyamanan baca long-form, performa, dan keamanan sistem KOMEDIA.",
    accentHex: "#5338F5",
    badgeClass: "bg-[#5338F5] text-white",
    members: [
      {
        name: "Muhammad Ilham Hidayatullah",
        role: "Webmaster & IT",
        division: "Webmaster & IT",
        initials: "MI",
        accent: "#5338F5",
      },
      {
        name: "Rafi Fauzan",
        role: "Webmaster & IT",
        division: "Webmaster & IT",
        initials: "RF",
        accent: "#19113B",
      },
    ],
  },
];
