import type { CategorySlug } from "@/lib/categories";

export interface ArticleBlock {
  type: "paragraph" | "heading" | "quote" | "list" | "takeaway";
  content?: string;
  items?: string[];
  attribution?: string;
}

export interface StarterComment {
  id: string;
  name: string;
  role?: string;
  body: string;
  createdAt: string;
}

export interface Article {
  id?: string; // UUID dari Supabase saat terhubung ke database
  slug: string;
  title: string;
  excerpt: string;
  category: CategorySlug;
  date: string;
  publishedAt: string; // ISO string for sorting
  readTime: string;
  isHero?: boolean;
  isFeatured?: boolean;
  isBreaking?: boolean;
  imageUrl: string;
  imageAlt: string;
  imageCaption: string;
  youtubeUrl?: string; // Optional YouTube embed ID
  youtubeTitle?: string;
  credits: {
    reporter: string;
    editor: string;
    visual: string; // Fotografer / Videografer
  };
  tags: string[];
  blocks: ArticleBlock[];
  ruangTafsir: {
    question: string;
    context: string;
    starterComments: StarterComment[];
  };
}

export const ARTICLES: Article[] = [
  {
    slug: "jebakan-algoritma-fyp-ruang-gema-digital-gen-z",
    title: "Jebakan Algoritma FYP: Saat Linimasa Merasa Lebih Mengenal Kita dari Diri Sendiri",
    excerpt:
      "Personalisasi ekstrem di media sosial memang bikin betah scrolling, tapi pelan-pelan menyempitkan cara generasi muda membaca isu publik yang kompleks.",
    category: "fenomena-media",
    date: "27 Des 2026",
    publishedAt: "2026-12-27T09:00:00+08:00",
    readTime: "6 menit baca",
    isHero: true,
    isBreaking: true,
    imageUrl:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Ilustrasi layar media sosial di ponsel pintar",
    imageCaption:
      "Personalisasi konten berbasis waktu tonton membentuk gelembung informasi unik di setiap perangkat pengguna.",
    credits: {
      reporter: "Radi",
      editor: "Claudia",
      visual: "Adzka",
    },
    tags: ["Algoritma", "Echo Chamber", "Media Sosial", "Gen Z"],
    blocks: [
      {
        type: "paragraph",
        content:
          "Pernahkah kamu membuka aplikasi video pendek hanya untuk 'istirahat lima menit', lalu tiba-tiba satu jam berlalu dan seluruh berandamu dipenuhi satu jenis opini yang sama persis dengan yang baru saja kamu sukai? Fenomena ini bukan kebetulan—ia adalah hasil rancangan arsitektur atensi yang bekerja dalam hitungan milidetik.",
      },
      {
        type: "paragraph",
        content:
          "Bagi audiens usia 17 hingga 25 tahun, platform media sosial bukan lagi sekadar tempat hiburan. Ia sudah menjadi ruang utama untuk mencari berita, memahami isu sosial, hingga membentuk pandangan politik. Masalahnya, sistem rekomendasi dirancang untuk memaksimalkan durasi layar, bukan memperluas cakrawala berpikir.",
      },
      {
        type: "heading",
        content: "Ketika 'Relevan' Berubah Menjadi 'Homogen'",
      },
      {
        type: "paragraph",
        content:
          "Dalam kajian komunikasi digital, situasi ini dikenal sebagai ruang gema atau echo chamber. Ketika pengguna hanya berinteraksi dengan pandangan yang selaras, algoritma menyimpulkan bahwa sudut pandang lain tidak menarik—sehingga perlahan disingkirkan dari layar.",
      },
      {
        type: "quote",
        content:
          "Algoritma tidak berniat memecah belah secara sadar; ia hanya mempelajari bahwa emosi yang kuat dan rasa pembenaran diri membuat jari kita berhenti menggulir lebih lama.",
        attribution: "Dosen Kajian Media Digital dalam diskusi KOMEDIA",
      },
      {
        type: "paragraph",
        content:
          "Akibatnya, dua mahasiswa yang duduk bersebelahan di ruang kelas bisa saja memiliki 'realitas informasi' yang sama sekali berbeda. Diskusi publik pun rentan bergeser dari tukar argumen menjadi saling menghakimi, karena masing-masing merasa apa yang tampil di linimasanya adalah kebenaran mayoritas.",
      },
      {
        type: "heading",
        content: "Meretas Balik Kebiasaan Konsumsi Informasi",
      },
      {
        type: "list",
        items: [
          "Lakukan 'reset informasi' secara berkala dengan mencari topik dari sumber kredibel yang tidak biasa kamu ikuti.",
          "Biasakan membaca lebih dari satu judul atau potongan klip 30 detik sebelum membentuk kesimpulan.",
          "Gunakan fitur 'Tidak Tertarik' saat linimasa mulai dipenuhi konten provokatif tanpa konteks data.",
          "Periksa ulang berita viral melalui media arus utama atau kanal cek fakta independen.",
        ],
      },
      {
        type: "takeaway",
        content:
          "Kunci literasi di era algoritma bukan meninggalkan media sosial sepenuhnya, melainkan membangun kesadaran kritis atas apa yang sengaja disodorkan ke layar kita setiap hari.",
      },
    ],
    ruangTafsir: {
      question:
        "Seberapa sering kamu merasa linimasa media sosialmu terlalu 'seragam', dan cara apa yang paling ampuh menurutmu untuk keluar dari ruang gema digital?",
      context:
        "Bagikan pengalaman pribadimu saat berhadapan dengan rekomendasi konten yang terasa memicu emosi atau mempersempit sudut pandang.",
      starterComments: [
        {
          id: "c1",
          name: "Nabila P.",
          role: "Mahasiswi Ilmu Komunikasi",
          body: "Relate banget! Dulu FYP aku isinya cuma satu narasi soal isu kampus, sampai akhirnya sengaja follow beberapa jurnalis dan akun cek fakta biar perspektifnya lebih imbang.",
          createdAt: "2 jam lalu",
        },
        {
          id: "c2",
          name: "Dimas Arya",
          role: "Pembaca KOMEDIA",
          body: "Menurutku yang paling sulit itu sadar kapan kita sedang divalidasi oleh algoritma. Fitur 'reset feed' lumayan membantu kalau mulai terasa terlalu bising.",
          createdAt: "45 menit lalu",
        },
      ],
    },
  },
  {
    slug: "cara-bedakan-framing-jurnalisme-dan-clickbait-viral",
    title: "Bukan Sekadar Judul Heboh: Cara Membedakan Framing Jurnalistik dan Clickbait",
    excerpt:
      "Dua media bisa meliput peristiwa yang sama namun menghasilkan rasa yang berbeda. Memahami teknik framing membantu pembaca tidak mudah terpancing narasi.",
    category: "edukasi-komunikasi",
    date: "26 Des 2026",
    publishedAt: "2026-12-26T16:30:00+08:00",
    readTime: "5 menit baca",
    isHero: true,
    isBreaking: true,
    imageUrl:
      "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Koran dan gawai untuk membaca berita modern",
    imageCaption:
      "Memahami pilihan kata, sudut pandang, dan sumber kutipan menjadi keterampilan dasar membaca berita secara kritis.",
    youtubeUrl: "https://www.youtube.com/embed/AD7N-1Mj-DU",
    youtubeTitle: "Pengantar Literasi Media: Crash Course Media Literacy #1",
    credits: {
      reporter: "Rahma",
      editor: "Raven",
      visual: "Arya",
    },
    tags: ["Framing", "Literasi Media", "Jurnalisme", "Clickbait"],
    blocks: [
      {
        type: "paragraph",
        content:
          "Satu keputusan kebijakan bisa ditulis dengan dua kepala berita yang bertolak belakang: satu menekankan 'peluang efisiensi anggaran', sementara lainnya menyoroti 'ancaman pemangkasan fasilitas publik'. Keduanya belum tentu berbohong, tetapi keduanya sedang melakukan framing.",
      },
      {
        type: "heading",
        content: "Apa Sebenarnya Framing Itu?",
      },
      {
        type: "paragraph",
        content:
          "Dalam teori komunikasi Robert Entman, framing adalah proses memilih aspek tertentu dari realitas yang dipersepsikan lalu membuatnya lebih menonjol dalam sebuah teks komunikasi. Wartawan selalu memiliki ruang terbatas, sehingga pemilihan sudut pandang menjadi bagian tak terpisahkan dari kerja redaksi.",
      },
      {
        type: "paragraph",
        content:
          "Berbeda dengan framing yang tetap berpijak pada fakta dan verifikasi, clickbait sengaja memelintir rasa penasaran pembaca dengan judul berlebihan, tanda baca dramatis, atau potongan kalimat yang menutupi inti informasi sebenarnya demi klik iklan.",
      },
      {
        type: "list",
        items: [
          "Perhatikan siapa saja narasumber yang dikutip: apakah hanya satu pihak atau sudah mencakup suara yang terdampak?",
          "Cermati pilihan kata sifat emosional seperti 'mengejutkan', 'tak terduga', atau 'bikin geram'.",
          "Bandingkan judul dengan paragraf pertama dan data pendukung di dalam tubuh berita.",
          "Lihat foto sampul dan takarirnya—apakah sesuai konteks peristiwa atau sekadar memancing kemarahan?",
        ],
      },
      {
        type: "takeaway",
        content:
          "Pembaca yang cerdas tidak berhenti pada pertanyaan 'apakah berita ini benar?', tetapi melanjutkannya dengan pertanyaan 'sudut pandang apa yang sedang ditonjolkan, dan apa yang luput diceritakan?'",
      },
    ],
    ruangTafsir: {
      question:
        "Judul berita seperti apa yang paling sering membuatmu ragu atau langsung kesal sebelum sempat membaca isinya?",
      context:
        "Apakah menurutmu media digital di Indonesia masih perlu menggunakan gaya judul agresif demi bertahan secara ekonomi?",
      starterComments: [
        {
          id: "c3",
          name: "Tania S.",
          role: "Pengelola Pers Mahasiswa",
          body: "Paling sering kesal sama judul model 'Warganet Geram!' padahal setelah dibuka cuma mengutip dua komentar di media sosial. Framing kayak gitu bikin isu penting jadi dangkal.",
          createdAt: "5 jam lalu",
        },
      ],
    },
  },
  {
    slug: "kebangkitan-pers-mahasiswa-di-era-reels-dan-podcast",
    title: "Dari Majalah Cetak ke Reels & Siniar: Wajah Baru Pers Mahasiswa di Indonesia",
    excerpt:
      "Lembaga pers kampus tak lagi menunggu mading penuh debu. Mereka bertransformasi memproduksi liputan visual cepat tanpa mengorbankan kedalaman riset.",
    category: "liputan-kampus",
    date: "25 Des 2026",
    publishedAt: "2026-12-25T14:00:00+08:00",
    readTime: "7 menit baca",
    isHero: true,
    isBreaking: true,
    imageUrl:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Mahasiswa berdiskusi dalam ruang redaksi kampus",
    imageCaption:
      "Tim redaksi mahasiswa berkolaborasi mengemas liputan investigasi menjadi format lintas kanal.",
    credits: {
      reporter: "Geges",
      editor: "Claudia",
      visual: "Nindy",
    },
    tags: ["Pers Mahasiswa", "Liputan Kampus", "Multimedia", "Podcast"],
    blocks: [
      {
        type: "paragraph",
        content:
          "Ruang sekretariat pers mahasiswa pada malam hari kini terdengar berbeda. Selain suara ketukan papan ketik yang menyunting laporan utama, terdengar pula hitungan mundur perekaman suara siniar dan diskusi transisi video vertikal berdurasi 60 detik.",
      },
      {
        type: "paragraph",
        content:
          "Perubahan pola konsumsi informasi mahasiswa memaksa banyak redaksi kampus beradaptasi. Laporan panjang tetap diproduksi sebagai arsip investigasi di situs web, namun pintu masuk utamanya kini berupa karusel infografik Instagram, utas Threads, dan video ringkas di TikTok.",
      },
      {
        type: "heading",
        content: "Menjaga Etika di Tengah Kecepatan Produksi",
      },
      {
        type: "paragraph",
        content:
          "Tantangan terbesar bukan soal alat produksi, melainkan menjaga disiplin verifikasi. Format pendek sering kali menggoda redaksi muda untuk memangkas konteks krusial demi mengejar keterbacaan visual.",
      },
      {
        type: "quote",
        content:
          "Ringkas bukan berarti dangkal. Tugas kita adalah membuat isu kampus yang rumit terasa relevan sejak tiga detik pertama tanpa menghilangkan fakta pentingnya.",
        attribution: "Koordinator Produksi Multimedia Pers Kampus",
      },
      {
        type: "takeaway",
        content:
          "Transformasi pers mahasiswa menunjukkan bahwa jurnalisme kritis tetap hidup selama redaksi mau berbicara dalam bahasa medium tempat pembacanya berkumpul.",
      },
    ],
    ruangTafsir: {
      question:
        "Format berita kampus mana yang paling sering kamu baca sampai tuntas: artikel web panjang, karusel infografik, video pendek, atau siniar?",
      context:
        "Beri alasan kenapa format tersebut paling cocok dengan ritme aktivitas kuliah atau kerjamu sehari-hari.",
      starterComments: [
        {
          id: "c4",
          name: "Fajar K.",
          role: "Mahasiswa Semester 5",
          body: "Biasanya tertarik dulu dari karusel Instagram karena enak dibaca di angkot/commuter. Kalau topiknya daging banget, baru klik link ke artikel panjang di web!",
          createdAt: "1 hari lalu",
        },
      ],
    },
  },
  {
    slug: "budaya-slow-media-obat-lelah-doomscrolling",
    title: "Opini: Kenapa 'Slow Media' Mulai Dibutuhkan di Tengah Kelelahan Doomscrolling",
    excerpt:
      "Semakin cepat arus kabar berganti, semakin banyak anak muda merasa kewalahan dan memilih berhenti membaca berita. Saatnya memberi ruang untuk jeda informasi.",
    category: "opini-perspektif",
    date: "24 Des 2026",
    publishedAt: "2026-12-24T11:15:00+08:00",
    readTime: "4 menit baca",
    isFeatured: true,
    isBreaking: true,
    imageUrl:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Meja baca tenang dengan buku dan catatan",
    imageCaption:
      "Membaca secara utuh dan terukur membantu mengurangi kelelahan kognitif akibat paparan notifikasi konstan.",
    credits: {
      reporter: "Refin",
      editor: "Raven",
      visual: "Adel",
    },
    tags: ["Opini", "Slow Media", "Kesehatan Mental", "Doomscrolling"],
    blocks: [
      {
        type: "paragraph",
        content:
          "Ada paradoks unik yang dialami generasi kita: belum pernah informasi semudah ini diakses, namun belum pernah pula kita merasa sedemikian cemas dan bingung saat memprosesnya. Fenomena news fatigue—kelelahan akibat paparan berita buruk bertubi-tubi—perlahan membuat banyak pembaca memilih menutup mata.",
      },
      {
        type: "paragraph",
        content:
          "Di titik inilah gerakan slow media menawarkan napas baru. Seperti halnya slow food yang mengajak kita menghargai proses, slow media menekankan kualitas, kedalaman, dan ketenangan ketimbang perlombaan 'paling cepat tayang'.",
      },
      {
        type: "heading",
        content: "Menjadi Pembaca yang Berdaulat",
      },
      {
        type: "paragraph",
        content:
          "Berita tidak seharusnya menjadi sirene darurat yang berbunyi 24 jam di saku celana. Dengan menjadwalkan waktu khusus membaca satu atau dua ulasan mendalam setiap hari, kita justru memperoleh pemahaman jauh lebih utuh dibanding menelan lima puluh judul panik sekaligus.",
      },
      {
        type: "takeaway",
        content:
          "Tidak mengetahui sebuah kabar di menit pertama tidak membuatmu ketinggalan zaman—memahaminya dengan jernih jauh lebih bernilai.",
      },
    ],
    ruangTafsir: {
      question:
        "Apakah kamu pernah sengaja 'puasa berita' karena merasa kewalahan? Apa perubahan yang paling terasa setelah membatasi arus informasi?",
      context:
        "Menurutmu, apa tanggung jawab media untuk ikut menjaga kesehatan mental pembacanya?",
      starterComments: [
        {
          id: "c5",
          name: "Keisha M.",
          role: "Desainer Lepas",
          body: "Pernah matiin semua notifikasi portal berita selama dua minggu. Tidur jauh lebih nyenyak, dan pas baca berita jadi lebih fokus milih sumber yang benar-benar mendalam.",
          createdAt: "2 hari lalu",
        },
      ],
    },
  },
  {
    slug: "deepfake-suara-ai-tantangan-baru-verifikasi-fakta",
    title: "Kloning Suara & Deepfake AI: Ketika 'Lihat dan Dengar Sendiri' Tak Lagi Cukup",
    excerpt:
      "Teknologi generatif mempermudah produksi kreatif sekaligus membuka celah manipulasi pesan. Inilah langkah verifikasi cepat sebelum menekan tombol bagikan.",
    category: "fenomena-media",
    date: "23 Des 2026",
    publishedAt: "2026-12-23T19:00:00+08:00",
    readTime: "6 menit baca",
    isFeatured: true,
    isBreaking: true,
    imageUrl:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Visualisasi kecerdasan buatan dan teknologi media digital",
    imageCaption:
      "Perkembangan teknologi sintesis audio dan visual menuntut metode verifikasi berlapis di ruang redaksi.",
    credits: {
      reporter: "Ramdhan",
      editor: "Rere",
      visual: "Karmila",
    },
    tags: ["AI", "Deepfake", "Cek Fakta", "Keamanan Digital"],
    blocks: [
      {
        type: "paragraph",
        content:
          "Dahulu, sebuah rekaman suara atau video dianggap bukti paling kuat untuk memastikan kebenaran suatu peristiwa. Kini, hanya dengan sampel audio beberapa detik, perangkat kecerdasan buatan mampu meniru intonasi, napas, hingga gaya bicara seseorang dengan kemiripan yang mengecoh.",
      },
      {
        type: "heading",
        content: "Tiga Detik Berhenti Sebelum Sebarkan",
      },
      {
        type: "paragraph",
        content:
          "Pelaku manipulasi biasanya mengandalkan kepanikan dan rasa urgensi. Rekaman palsu sering dikirimkan ke grup percakapan keluarga atau komunitas kampus disertai kalimat 'cepat sebarkan sebelum dihapus'.",
      },
      {
        type: "list",
        items: [
          "Periksa konsistensi gerak bibir, kedipan mata, serta bayangan pencahayaan pada video.",
          "Dengarkan pola jeda napas dan artikulasi yang terasa terlalu mulus atau datar pada audio.",
          "Lakukan pencarian balik kata kunci atau tangkapan layar (reverse image search).",
          "Konfirmasi lewat kanal resmi institusi atau akun terverifikasi tokoh yang bersangkutan.",
        ],
      },
      {
        type: "takeaway",
        content:
          "Di era media sintetis, sikap skeptis yang sehat adalah bentuk kepedulian sosial untuk melindungi orang terdekat dari informasi palsu.",
      },
    ],
    ruangTafsir: {
      question:
        "Menurutmu, apakah semua konten visual dan suara yang dibuat dengan AI wajib diberi label khusus secara tegas di setiap platform?",
      context:
        "Bagaimana keseimbangan antara kebebasan berkarya menggunakan AI dan hak publik untuk mengetahui keaslian informasi?",
      starterComments: [],
    },
  },
  {
    slug: "public-speaking-bukan-bakat-ini-rumus-struktur-pesan",
    title: "Public Speaking Bukan Soal Tidak Gugup: Rumus Menyusun Pesan yang Langsung Nyambung",
    excerpt:
      "Banyak mahasiswa mengira pembicara hebat terlahir percaya diri. Padahal, kuncinya terletak pada struktur argumen, empati audiens, dan latihan jeda.",
    category: "edukasi-komunikasi",
    date: "22 Des 2026",
    publishedAt: "2026-12-22T08:45:00+08:00",
    readTime: "5 menit baca",
    isFeatured: true,
    imageUrl:
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Pembicara menyampaikan presentasi di hadapan audiens",
    imageCaption:
      "Penguasaan materi dan empati terhadap audiens membantu meredam kecemasan saat berbicara di depan umum.",
    credits: {
      reporter: "Rere",
      editor: "Claudia",
      visual: "Maharani",
    },
    tags: ["Public Speaking", "Komunikasi Interpersonal", "Edukasi", "Mahasiswa"],
    blocks: [
      {
        type: "paragraph",
        content:
          "Rasa gugup menjelang presentasi adalah respons biologis yang wajar. Bahkan penyiar berita dan pembicara berpengalaman tetap merasakannya. Perbedaannya hanya satu: mereka tidak mencoba menghilangkan gugup, melainkan mengarahkan energinya pada pesan yang ingin disampaikan.",
      },
      {
        type: "heading",
        content: "Kerangka Sederhana: Poin – Bukti – Relevansi",
      },
      {
        type: "paragraph",
        content:
          "Daripada menghafal seluruh naskah kata demi kata—yang justru rentan membuat pikiran kosong saat satu kata terlupa—biasakan memegang kerangka tiga bagian: apa gagasan utamamu, cerita atau data apa yang mendukungnya, dan mengapa audiens harus peduli.",
      },
      {
        type: "list",
        items: [
          "Buka dengan pertanyaan atau fakta mengejutkan dalam 15 detik pertama.",
          "Gunakan jeda 2 detik setelah kalimat penting agar pesan mengendap.",
          "Arahkan kontak mata secara bergantian ke beberapa zona ruangan.",
          "Tutup dengan satu ajakan tindakan atau simpulan yang mudah diingat.",
        ],
      },
      {
        type: "takeaway",
        content:
          "Audiens tidak sedang mencari pembicara yang sempurna tanpa celah; mereka mencari manusia yang jujur, jelas, dan tulus berbagi gagasan.",
      },
    ],
    ruangTafsir: {
      question:
        "Bagian mana dari berbicara di depan umum yang paling bikin kamu gugup: membuka presentasi, menjaga alur di tengah, atau sesi tanya jawab?",
      context:
        "Bagikan juga trik sederhana yang biasa kamu lakukan untuk menenangkan diri sebelum tampil!",
      starterComments: [
        {
          id: "c6",
          name: "Bima Pratama",
          role: "Mahasiswa Teknik",
          body: "Paling deg-degan pas sesi tanya jawab sih! Tapi tips pakai jeda 2 detik sebelum jawab benar-benar bikin kelihatan lebih tenang dan terstruktur.",
          createdAt: "3 hari lalu",
        },
      ],
    },
  },
  {
    slug: "festival-komunikasi-kreatif-kampus-2026-sorot-etika-digital",
    title: "Festival Komunikasi Kreatif Kampus 2026 Soroti Etika Konten & Kesehatan Ruang Digital",
    excerpt:
      "Ratusan kreator muda, dosen komunikasi, dan pegiat literasi berkumpul membahas bagaimana membuat konten berdampak tanpa mengejar sensasi.",
    category: "liputan-kampus",
    date: "20 Des 2026",
    publishedAt: "2026-12-20T17:20:00+08:00",
    readTime: "4 menit baca",
    imageUrl:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Suasana seminar dan festival kreatif mahasiswa",
    imageCaption:
      "Sesi talkshow utama membahas peran kreator muda dalam menjaga kualitas ruang percakapan daring.",
    youtubeUrl: "https://www.youtube.com/embed/VXhLmkrN0-I",
    youtubeTitle: "Pengaruh & Persuasi Media: Crash Course Media Literacy #6",
    credits: {
      reporter: "Radi",
      editor: "Raven",
      visual: "Adzka",
    },
    tags: ["Festival Kampus", "Kreator Muda", "Etika Digital"],
    blocks: [
      {
        type: "paragraph",
        content:
          "Aula utama gedung komunikasi dipenuhi ratusan peserta sejak pagi. Festival tahunan bertajuk 'Bersuara Tanpa Memecah' itu menghadirkan lokakarya penulisan naskah video pendek, klinik cek fakta, serta pameran foto jurnalistik karya mahasiswa.",
      },
      {
        type: "paragraph",
        content:
          "Salah satu topik yang paling memantik diskusi adalah dilema monetisasi konten. Banyak kreator muda mengaku tertekan oleh metrik tayangan sehingga terkadang tergoda memakai sudut pandang ekstrem demi viralitas cepat.",
      },
      {
        type: "takeaway",
        content:
          "Kreativitas yang dibangun di atas empati dan kredibilitas mungkin tumbuh lebih perlahan, namun membangun komunitas pembaca yang jauh lebih setia.",
      },
    ],
    ruangTafsir: {
      question:
        "Menurutmu, siapa yang paling bertanggung jawab menjaga kualitas konten digital: kreator, algoritma platform, atau audiens yang menonton?",
      context:
        "Tulis argumenmu dengan santai dan sertakan contoh fenomena yang pernah kamu temui.",
      starterComments: [],
    },
  },
  {
    slug: "etika-jurnalisme-warga-di-tengah-bencana-dan-krisis",
    title: "Opini: Jurnalisme Warga di Situasi Krisis, Antara Menolong dan Melanggar Privasi",
    excerpt:
      "Ponsel di genggaman membuat siapa saja bisa menjadi pelapor peristiwa pertama. Namun empati harus selalu mendahului keinginan merekam dan mengunggah.",
    category: "opini-perspektif",
    date: "19 Des 2026",
    publishedAt: "2026-12-19T13:10:00+08:00",
    readTime: "5 menit baca",
    imageUrl:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Seseorang merekam dan mengetik berita melalui perangkat digital",
    imageCaption:
      "Etika kemanusiaan menjadi kompas penting saat warga melaporkan peristiwa darurat melalui media sosial.",
    credits: {
      reporter: "Ramdhan",
      editor: "Claudia",
      visual: "Herdita",
    },
    tags: ["Jurnalisme Warga", "Etika", "Opini", "Privasi"],
    blocks: [
      {
        type: "paragraph",
        content:
          "Ketika sebuah kecelakaan atau bencana terjadi, video pertama hampir selalu muncul dari kamera warga sebelum tim media profesional tiba di lokasi. Informasi ini sangat berharga untuk mempercepat bantuan dan memetakan situasi darurat.",
      },
      {
        type: "paragraph",
        content:
          "Namun, tanpa pemahaman etika dasar, unggahan cepat bisa melukai martabat korban dan keluarganya. Wajah korban dalam kondisi rentan, plat nomor kendaraan, hingga lokasi detail yang belum terverifikasi sering beredar luas tanpa sensor.",
      },
      {
        type: "quote",
        content:
          "Kecepatan unggahan tidak pernah lebih berharga daripada keselamatan dan rasa aman manusia yang terekam di dalam frame.",
        attribution: "Redaksi KOMEDIA",
      },
      {
        type: "takeaway",
        content:
          "Sebelum membagikan video peristiwa krisis, tanyakan dua hal: apakah ini membantu publik mengambil tindakan aman, dan apakah aku akan merasa tenang jika korban itu adalah keluargaku sendiri?",
      },
    ],
    ruangTafsir: {
      question:
        "Di mana batas wajar antara kebebasan melaporkan kejadian darurat secara langsung dengan perlindungan privasi korban di ruang publik?",
      context:
        "Diskusi ini mengajak kita merumuskan standar etika bersama sebagai pengguna aktif media sosial.",
      starterComments: [],
    },
  },
  {
    slug: "membedah-strategi-pr-krisis-kampus-di-era-viral",
    title: "Membedah Komunikasi Krisis: Mengapa Klarifikasi Kaku Justru Memperburuk Situasi",
    excerpt:
      "Surat edaran bernada defensif sering kali memicu gelombang kritik baru di media sosial. Pelajaran komunikasi krisis dari kasus-kasus yang viral sepanjang tahun.",
    category: "edukasi-komunikasi",
    date: "17 Des 2026",
    publishedAt: "2026-12-17T10:00:00+08:00",
    readTime: "6 menit baca",
    imageUrl:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Tim komunikasi sedang berdiskusi menyusun strategi krisis",
    imageCaption:
      "Kecepatan, kejujuran, dan empati menjadi tiga fondasi utama komunikasi krisis modern.",
    credits: {
      reporter: "Rahma",
      editor: "Rere",
      visual: "Abil",
    },
    tags: ["Public Relations", "Komunikasi Krisis", "Edukasi"],
    blocks: [
      {
        type: "paragraph",
        content:
          "Dalam pelajaran Hubungan Masyarakat modern, ada satu prinsip klasik yang tak pernah lekang: krisis jarang membesar karena kesalahannya semata, melainkan karena cara institusi merespons kesalahan itu kepada publik.",
      },
      {
        type: "paragraph",
        content:
          "Rilis klarifikasi yang ditulis terlalu birokratis, menyalahkan 'kesalahpahaman warganet', atau menuntut penghapusan kritik justru memperbesar kecurigaan dan memicu fenomena Streisand Effect—saat upaya menyembunyikan isu membuatnya semakin viral.",
      },
      {
        type: "takeaway",
        content:
          "Publik masa kini menghargai kejujuran yang cepat, pengakuan tanggung jawab yang jelas, dan langkah perbaikan konkret yang bisa dipantau.",
      },
    ],
    ruangTafsir: {
      question:
        "Menurutmu, contoh permintaan maaf atau klarifikasi publik seperti apa yang terasa benar-benar tulus dan bukan sekadar template humas?",
      context:
        "Sebutkan unsur penting yang wajib ada dalam sebuah pernyataan klarifikasi yang bertanggung jawab.",
      starterComments: [],
    },
  },
  {
    slug: "budaya-meme-sebagai-bahasa-kritik-sosial-generasi-muda",
    title: "Lebih dari Sekadar Lelucon: Cara Meme Menjadi Bahasa Kritik Sosial Baru",
    excerpt:
      "Dari isu biaya hidup hingga kebijakan publik, generasi muda kerap merangkum kegelisahan serius lewat satu gambar humor yang tajam dan cepat menyebar.",
    category: "fenomena-media",
    date: "15 Des 2026",
    publishedAt: "2026-12-15T15:40:00+08:00",
    readTime: "5 menit baca",
    imageUrl:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Sekelompok anak muda berdiskusi dan tertawa bersama",
    imageCaption:
      "Humor visual mempermudah percakapan isu berat agar terasa lebih cair dan inklusif di kalangan pembaca muda.",
    credits: {
      reporter: "Geges",
      editor: "Raven",
      visual: "Adel",
    },
    tags: ["Budaya Pop", "Meme", "Kritik Sosial", "Komunikasi Visual"],
    blocks: [
      {
        type: "paragraph",
        content:
          "Jika generasi sebelumnya menyalurkan kritik lewat kartun editorial di halaman koran pagi, generasi muda hari ini memiliki meme. Dalam satu kanvas gambar sederhana dan dua baris takarir, persoalan struktural bisa diterjemahkan menjadi satire yang mudah dipahami lintas latar belakang.",
      },
      {
        type: "paragraph",
        content:
          "Keunggulan meme terletak pada sifatnya yang partisipatif. Setiap pembaca bisa memodifikasi format yang sama sesuai konteks lokal mereka, menciptakan resonansi emosional yang cepat dan hangat.",
      },
      {
        type: "takeaway",
        content:
          "Meski jenaka, meme tetap berfungsi sebagai cermin sosial—ia menunjukkan isu apa yang paling dirasakan dan dipedulikan oleh anak muda saat ini.",
      },
    ],
    ruangTafsir: {
      question:
        "Apakah humor dan meme membuat diskusi isu sosial jadi lebih inklusif, atau justru kadang membuat persoalan serius terkesan disepelekan?",
      context:
        "Tidak ada jawaban tunggal—mari baca sudut pandang satu sama lain di Ruang Tafsir!",
      starterComments: [],
    },
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getBreakingArticles(): Article[] {
  return ARTICLES.filter((a) => a.isBreaking).slice(0, 5);
}

export function getHeroArticles(): Article[] {
  return ARTICLES.filter((a) => a.isHero).slice(0, 3);
}

export function getFeaturedArticles(): Article[] {
  return ARTICLES.filter((a) => a.isFeatured).slice(0, 3);
}
