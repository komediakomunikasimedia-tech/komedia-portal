export interface TeamMember {
  name: string;
  role: string;
  division: string;
  initials: string;
  accent: string;
}

export interface TeamRoleGroup {
  roleTitle: string;
  badgeClass: string;
  members: TeamMember[];
}

export interface TeamDivision {
  id: string;
  title: string;
  subtitle: string;
  accentHex: string;
  badgeClass: string;
  groups: TeamRoleGroup[];
}

export const EDITORIAL_PHILOSOPHY = {
  tagline: "Kita Menyajikan, Audiens Menafsirkan",
  approach: "Stories Beyond the Surface",
  eyebrow: "Feature Journalism · Komunikasi Media",
  summary:
    "KOMEDIA (Komunikasi Media) hadir dengan pendekatan feature journalism yang mengangkat story behind every day melalui fresh perspectives. Bukan sekadar menyampaikan berita, KOMEDIA menggali cerita di balik peristiwa dan mengajak audiens melihat, memahami, serta berpikir dari sudut pandang yang berbeda.",
  pillars: [
    {
      number: "Pilar 1",
      title: "Story Behind Everyday Life",
      description:
        "Cara kami memandang setiap peristiwa. Kami tidak hanya menyampaikan apa yang terjadi, tetapi juga menggali cerita di baliknya, menemukan sisi yang kerap terlewat, dan menghadirkan perspektif yang membuat audiens melihat sesuatu lebih jauh.",
      color: "#1C193F",
    },
    {
      number: "Pilar 2",
      title: "Fresh Perspectives",
      description:
        "Kami menghadirkan sudut pandang baru dalam setiap pemberitaan. Kami berupaya melihat isu dari sisi yang berbeda, menggali hal-hal yang kerap terlewat, dan menyajikan cerita yang tidak hanya informatif, tetapi juga mengajak audiens berpikir lebih kritis.",
      color: "#F9B825",
    },
    {
      number: "Pilar 3",
      title: "Open to Interpretation",
      description:
        "Komitmen kami untuk tidak membatasi cara audiens memahami sebuah peristiwa. Kami menyajikan informasi dan berbagai sudut pandang, sekaligus membuka ruang bagi audiens untuk berdiskusi, berpendapat, dan membangun interpretasi mereka sendiri.",
      color: "#0F766E",
    },
  ],
};

export const BRAND_IDENTITY = {
  logoTitle: "Simbol Tanda Kutip (Gasket Cowboy Rounded)",
  logoDescription:
    "Bentuk tanda kutip yang membulat dan ekspresif dengan tipografi Gasket Cowboy Rounded merangkai huruf KOMEDIA di dalamnya. Tanda kutip melambangkan suara, kutipan kehidupan, dan cerita manusia yang layak didengar. Gaya membulatnya menghadirkan kesan terbuka, ramah, dan dekat dengan audiens tanpa kehilangan ketegasan karakter editorial.",
  taglineTitle: "Kita Menyajikan, Audiens Menafsirkan",
  taglineDescription:
    "KOMEDIA tidak mendikte kesimpulan tunggal. Kami menyajikan fakta, konteks, dan beragam sudut pandang agar setiap pembaca bebas merangkai pemahamannya sendiri secara kritis dan jernih.",
  philosophyTitle: "Stories Beyond the Surface",
  philosophyDescription:
    "Tidak sekadar melihat apa yang tampak, tetapi menggali cerita dan perspektif yang ada di baliknya. Kami menyelami lapisan keseharian yang kerap terlewat untuk menghadirkan kisah yang lebih utuh dan bermakna.",
  colors: [
    {
      name: "Kuning / Emas",
      hex: "#F9B825",
      role: "Warna Aksen",
      textHex: "#1C193F",
      meaning:
        "Melambangkan energi kreatif, rasa ingin tahu, optimisme, dan kehangatan dalam bercerita. Digunakan sebagai sorotan aksen untuk menandai gagasan penting, rubrik pilihan, kutipan, dan interaksi pembaca.",
    },
    {
      name: "Biru Tua / Navy",
      hex: "#1C193F",
      role: "Warna Utama",
      textHex: "#FFFFFF",
      meaning:
        "Merepresentasikan kredibilitas, kedalaman berpikir, ketegasan prinsip jurnalistik, dan ketenangan saat membaca cerita panjang. Menjadi fondasi visual yang kokoh dan tepercaya di seluruh platform KOMEDIA.",
    },
  ],
};

export const VISION_MISSION = {
  vision:
    "Menjadi rumah jurnalisme feature dan esai sosiokultural yang hangat, independen, dan tajam sebagai tempat pembaca menemukan cerita di balik peristiwa serta perspektif segar tentang kehidupan kita bersama.",
  missions: [
    "Menghadirkan laporan mendalam dan feature storytelling seputar isu Society & Culture, Environment & Public Spaces, Lifestyle, dan Human Interest dengan bahasa yang renyah dan bernas.",
    "Mengedepankan riset lapangan, empati, dan ketajaman sudut pandang untuk menghadirkan cerita yang relevan dengan denyut keseharian pembaca.",
    "Menjaga ruang percakapan publik yang sehat, setara, dan menghargai keberagaman opini melalui rubrik diskusi terbuka Ruang Tafsir.",
    "Menjadi ruang tumbuh kolaboratif bagi insan kreatif Komunikasi Media dalam kerja peliputan, visual multimedia, dan pengelolaan platform digital.",
  ],
};

export const TEAM_DIVISIONS: TeamDivision[] = [
  {
    id: "pimpinan",
    title: "Pimpinan Redaksi",
    subtitle:
      "Pengarah arah editorial, penjaga napas storytelling, standar mutu jurnalistik, dan tata kelola redaksi KOMEDIA (Komunikasi Media).",
    accentHex: "#F9B825",
    badgeClass: "bg-[#F9B825] text-[#1C193F]",
    groups: [
      {
        roleTitle: "Pimpinan Utama",
        badgeClass: "bg-[#1C193F] text-[#F9B825]",
        members: [
          {
            name: "Claudia Cynthia Bella",
            role: "Pemimpin Redaksi",
            division: "Pimpinan Redaksi",
            initials: "CC",
            accent: "#1C193F",
          },
          {
            name: "Raven Sashqia Salzabila",
            role: "Wakil Pemimpin Redaksi",
            division: "Pimpinan Redaksi",
            initials: "RS",
            accent: "#2E2A68",
          },
        ],
      },
    ],
  },
  {
    id: "liputan",
    title: "Tim Liputan",
    subtitle:
      "Penjelajah lapangan yang menggali cerita di balik permukaan melalui pelaporan teks, dokumentasi video, dan fotografi jurnalistik.",
    accentHex: "#1C193F",
    badgeClass: "bg-[#1C193F] text-[#F9B825]",
    groups: [
      {
        roleTitle: "Reporter",
        badgeClass: "bg-[#1C193F]/10 text-[#1C193F] dark:bg-[#F9B825]/15 dark:text-[#F9B825]",
        members: [
          {
            name: "Muhammad Radi",
            role: "Reporter",
            division: "Tim Liputan",
            initials: "MR",
            accent: "#1C193F",
          },
          {
            name: "Rahma Ranjani",
            role: "Reporter",
            division: "Tim Liputan",
            initials: "RR",
            accent: "#2E2A68",
          },
        ],
      },
      {
        roleTitle: "Videographer",
        badgeClass: "bg-[#0F766E]/10 text-[#0F766E] dark:bg-[#0F766E]/25 dark:text-[#5EEAD4]",
        members: [
          {
            name: "Gestri Maharani Nurapiati",
            role: "Videographer",
            division: "Tim Liputan",
            initials: "GM",
            accent: "#0F766E",
          },
          {
            name: "Regita Nur Agustina",
            role: "Videographer",
            division: "Tim Liputan",
            initials: "RN",
            accent: "#115E59",
          },
        ],
      },
      {
        roleTitle: "Fotographer",
        badgeClass: "bg-[#B45309]/10 text-[#B45309] dark:bg-[#B45309]/25 dark:text-[#FBBF24]",
        members: [
          {
            name: "Mohamad Ramdhan",
            role: "Fotographer",
            division: "Tim Liputan",
            initials: "MD",
            accent: "#B45309",
          },
          {
            name: "Refin Saeful Hakim",
            role: "Fotographer",
            division: "Tim Liputan",
            initials: "RF",
            accent: "#92400E",
          },
        ],
      },
    ],
  },
  {
    id: "produksi",
    title: "Tim Produksi",
    subtitle:
      "Pengolah naskah dan visual, penggerak kanal distribusi media sosial, serta pengembang ekosistem digital KOMEDIA.",
    accentHex: "#0F766E",
    badgeClass: "bg-[#0F766E] text-white",
    groups: [
      {
        roleTitle: "Editor",
        badgeClass: "bg-[#F9B825]/25 text-[#1C193F] dark:bg-[#F9B825]/20 dark:text-[#F9B825]",
        members: [
          {
            name: "Adzka Ghaziyah",
            role: "Editor",
            division: "Tim Produksi",
            initials: "AG",
            accent: "#1C193F",
          },
          {
            name: "Adela Sintia Rahmayanti",
            role: "Editor",
            division: "Tim Produksi",
            initials: "AS",
            accent: "#2E2A68",
          },
          {
            name: "Nindy Charlote Fitria",
            role: "Editor",
            division: "Tim Produksi",
            initials: "NC",
            accent: "#0F766E",
          },
          {
            name: "Muhammad Arya Putra",
            role: "Editor",
            division: "Tim Produksi",
            initials: "MA",
            accent: "#B45309",
          },
        ],
      },
      {
        roleTitle: "Social Media Specialist",
        badgeClass: "bg-[#1C193F]/10 text-[#1C193F] dark:bg-[#F9B825]/15 dark:text-[#F9B825]",
        members: [
          {
            name: "Maharani Gavrila Rahdi",
            role: "Social Media Specialist",
            division: "Tim Produksi",
            initials: "MG",
            accent: "#B45309",
          },
          {
            name: "Karmila Regina Mulyono",
            role: "Social Media Specialist",
            division: "Tim Produksi",
            initials: "KR",
            accent: "#0F766E",
          },
          {
            name: "Nabila Rahayu",
            role: "Social Media Specialist",
            division: "Tim Produksi",
            initials: "NR",
            accent: "#2E2A68",
          },
          {
            name: "Herdita Aulia Nurhalimah",
            role: "Social Media Specialist",
            division: "Tim Produksi",
            initials: "HA",
            accent: "#1C193F",
          },
        ],
      },
      {
        roleTitle: "Webmaster & IT",
        badgeClass: "bg-[#0F766E]/10 text-[#0F766E] dark:bg-[#0F766E]/25 dark:text-[#5EEAD4]",
        members: [
          {
            name: "Muhammad Ilham Hidayatullah",
            role: "Lead Webmaster",
            division: "Tim Produksi",
            initials: "MI",
            accent: "#1C193F",
          },
          {
            name: "Rafi Fauzan",
            role: "Webmaster",
            division: "Tim Produksi",
            initials: "RF",
            accent: "#0F766E",
          },
        ],
      },
    ],
  },
];
