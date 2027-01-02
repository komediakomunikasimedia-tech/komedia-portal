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
  editorialQuote?: string;
  coverageLocation?: string;
  archiveId?: string;
  ruangTafsir: {
    question: string;
    context: string;
    poll?: {
      question: string;
      options: string[];
    };
    starterComments: StarterComment[];
  };
}

export const ARTICLES: Article[] = [
  {
    slug: "nongkrong-di-kafe-estetik-atau-cuma-nyari-tempat-bernapas",
    title:
      "Kenapa Kita Rela Bayar Kopi Rp45 Ribu Demi Numpang Duduk, Colokan, dan Merasa Masih Waras",
    excerpt:
      "Di kota yang makin pelit ruang duduk gratis, kedai kopi berubah fungsi dari tempat ngobrol menjadi ruang pelarian sunyi para pekerja dan mahasiswa.",
    category: "lifestyle",
    date: "27 Des 2026",
    publishedAt: "2026-12-27T09:00:00+08:00",
    readTime: "6 menit baca",
    isHero: true,
    isBreaking: true,
    imageUrl:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Suasana meja kedai kopi hangat dengan cangkir kopi dan laptop",
    imageCaption:
      "Sebagian besar pengunjung kedai kopi modern sesungguhnya bukan sedang membeli kafein, melainkan membeli tiga jam ketenangan.",
    credits: {
      reporter: "Muhammad Radi",
      editor: "Adzka Ghaziyah",
      visual: "Mohamad Ramdhan",
    },
    tags: ["Lifestyle", "Ruang Ketiga", "Gaya Hidup Urban", "Generasi Muda"],
    blocks: [
      {
        type: "paragraph",
        content:
          "Mari jujur sebentar: berapa kali dalam sebulan kita keluar rumah dengan niat 'nugas di luar biar fokus', lalu berujung menatap layar laptop sambil menyesap es kopi susu seharga satu setengah porsi nasi padang lengkap dengan rendang? Anehnya, saat ditanya kenapa tidak di rumah saja, jawabannya selalu serupa: di kamar terlalu sunyi, di ruang tamu terlalu berisik, dan entah kenapa otak seperti menolak bekerja kalau tidak melihat mesin espresso berdesis di latar belakang.",
      },
      {
        type: "paragraph",
        content:
          "Sosiolog Ray Oldenburg menyebut fenomena ini sebagai kebutuhan akan 'ruang ketiga'—tempat di luar rumah dan kantor atau kampus tempat manusia bisa hadir tanpa harus menjadi siapa-siapa. Masalahnya, di banyak kota Indonesia, ruang ketiga yang gratis makin hari makin terasa seperti spesies langka. Taman kota kadang kepanasan atau tutup sebelum malam, perpustakaan daerah sering keburu sepi sebelum jam pulang kerja, sementara bangku trotoar nyaris selalu kalah cepat dengan tiang rambu dan parkiran motor.",
      },
      {
        type: "heading",
        content: "Ketika Es Kopi Menjadi Tiket Masuk Sementara",
      },
      {
        type: "paragraph",
        content:
          "Akhirnya, kafe mengambil alih peran yang seharusnya diisi kota. Kita membayar Rp45 ribu bukan semata karena biji kopi dari ketinggian 1.400 mdpl, melainkan demi akses listrik yang tidak rewel, pendingin ruangan yang stabil, dan jaminan tidak akan diusir selama empat jam asal gelas plastik belum sepenuhnya kosong.",
      },
      {
        type: "quote",
        content:
          "Kafe modern tidak sedang menjual kopi mahal; ia sedang menyewakan sepetak ruang aman bagi warga kota yang bingung harus duduk di mana tanpa merasa mengganggu.",
        attribution: "Catatan Lapangan KOMEDIA, Desember 2026",
      },
      {
        type: "paragraph",
        content:
          "Di balik candaan soal 'anak skena' atau 'budak kopi kekinian', tersimpan cerita sosial yang jauh lebih lembut. Ada mahasiswa rantau yang rindu keramaian rumah tapi enggan menelepon orang tua terlalu malam. Ada pekerja lepas yang butuh melihat manusia lain bernapas di ruangan yang sama supaya hari tidak terasa begitu datar. Ada pula dua sahabat yang sengaja memilih tempat agak ramai karena pembicaraan berat terasa lebih mudah dimulai saat ditemani suara cangkir beradu.",
      },
      {
        type: "heading",
        content: "Yang Sebenarnya Kita Rindukan dari Kota",
      },
      {
        type: "list",
        items: [
          "Tempat duduk teduh di ruang publik yang tidak menuntut struk belanja sebagai syarat bertahan lama.",
          "Perpustakaan dan balai warga yang ramah jam malam, dengan fasilitas colokan dan penerangan layak.",
          "Akses jalan kaki yang aman dari rumah menuju taman atau titik kumpul komunitas terdekat.",
          "Kesadaran bahwa berkumpul dan bengong sebentar adalah kebutuhan manusia, bukan kemewahan konsumtif.",
        ],
      },
      {
        type: "takeaway",
        content:
          "Kalau suatu hari nanti taman kota kembali ramai bukan karena acara seremonial, barangkali harga kopi tak lagi jadi beban moral—kita bisa ngobrol panjang cukup bermodal termos dari rumah dan rasa lega.",
      },
    ],
    editorialQuote:
      "Kota yang sehat tidak diukur dari banyaknya kafe estetik, melainkan dari tersedianya ruang duduk gratis yang membuat warganya tetap merasa diterima.",
    ruangTafsir: {
      question:
        "Di kotamu, ada nggak sih tempat nongkrong atau duduk gratis yang benar-benar nyaman buat bengong, baca buku, atau ngobrol tanpa harus bayar?",
      context:
        "Ceritakan sudut favoritmu—atau justru curhat tentang betapa susahnya mencari ruang publik yang ramah tanpa keluar uang.",
      starterComments: [
        {
          id: "c1",
          name: "Nabila P.",
          role: "Pekerja Kreatif",
          body: "Relate sekali! Di daerahku taman yang ada bangku nyaman cuma satu, itu pun jam 6 sore udah mulai gelap. Akhirnya mau nggak mau ya larinya ke warkop atau kafe.",
          createdAt: "2 jam lalu",
        },
        {
          id: "c2",
          name: "Dimas Arya",
          role: "Mahasiswa Rantau",
          body: "Kadang cuma pengen kerja sambil dengar suara orang lewat biar nggak merasa sendirian di kosan. Kalau perpustakaan kota buka sampai jam 9 malam sih pasti penuh!",
          createdAt: "45 menit lalu",
        },
      ],
    },
  },
  {
    slug: "nasib-trotoar-kota-antara-pejalan-kaki-dan-motor-terburu-buru",
    title:
      "Cerita dari Pinggir Trotoar: Di Kota Ini, Pejalan Kaki Selalu Diminta Sabar",
    excerpt:
      "Mulai dari tiang listrik yang berdiri penuh percaya diri sampai motor yang numpang lewat saat macet—berjalan kaki di kota masih sering terasa seperti olahraga ekstrem.",
    category: "environment-public-spaces",
    date: "26 Des 2026",
    publishedAt: "2026-12-26T16:30:00+08:00",
    readTime: "7 menit baca",
    isHero: true,
    isBreaking: true,
    imageUrl:
      "https://images.unsplash.com/photo-1517732306149-e8f829eb588a?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Warga berjalan kaki melintasi ruang publik perkotaan",
    imageCaption:
      "Kualitas sebuah kota sering kali paling jujur terbaca dari seberapa nyaman seseorang berjalan kaki sejauh satu kilometer di dalamnya.",
    youtubeUrl: "https://www.youtube.com/embed/AD7N-1Mj-DU",
    youtubeTitle: "Pengantar Literasi Media: Crash Course Media Literacy #1",
    credits: {
      reporter: "Rahma Ranjani",
      editor: "Adela Sintia Rahmayanti",
      visual: "Gestri Maharani Nurapiati",
    },
    tags: ["Environment & Public Spaces", "Ruang Publik", "Trotoar", "Kota Layak Huni"],
    blocks: [
      {
        type: "paragraph",
        content:
          "Ada satu ujian kesabaran paling jujur yang bisa kamu coba besok pagi: berjalan kaki sejauh satu kilometer dari halte menuju tempat tujuan. Dalam perjalanan singkat itu, kamu akan diajak zigzag menghindari tiang listrik di tengah ubin pemandu, melompati pot tanaman yang tak terawat, lalu sesekali minggir penuh sopan santun karena sebuah sepeda motor dengan klakson nyaring merasa trotoar adalah jalur ekspres darurat.",
      },
      {
        type: "paragraph",
        content:
          "Lucunya, hampir semua pihak sebenarnya sepakat bahwa kota butuh lebih banyak pejalan kaki. Udara akan lebih bersih, kemacetan berkurang, dan interaksi antarwarga jadi lebih hidup. Namun di lapangan, niat mulia itu sering kandas oleh tata ruang yang diam-diam memperlakukan berjalan kaki sebagai pilihan terakhir orang yang belum mampu membeli kendaraan.",
      },
      {
        type: "heading",
        content: "Ketika Pohon Rindang Dianggap Menghabiskan Lahan",
      },
      {
        type: "paragraph",
        content:
          "Di luar soal hambatan fisik, panas terik juga ikut mengusir warga dari jalanan. Banyak proyek pelebaran aspal mengorbankan pohon peneduh yang sudah berdiri puluhan tahun, lalu menggantinya dengan tanaman hias mungil dalam pot semen. Hasilnya? Trotoar mungkin tampak rapi dalam foto peresmian, tetapi berubah jadi wajan teflon pukul dua belas siang.",
      },
      {
        type: "quote",
        content:
          "Kota yang beradab bukan kota di mana orang miskin naik mobil, melainkan kota di mana orang kaya pun senang berjalan kaki dan naik angkutan umum.",
        attribution: "Obrolan Komunitas Pejalan Kaki, Arsip Liputan KOMEDIA",
      },
      {
        type: "paragraph",
        content:
          "Padahal, warga tidak meminta trotoar marmer mewah atau lampu hias berwarna-warni. Mereka hanya butuh jalur yang rata, lebar yang masuk akal, kanopi pohon yang bikin keringat tidak langsung bercucuran, dan kepastian bahwa tubuh mereka dihargai setara dengan kendaraan bermotor.",
      },
      {
        type: "list",
        items: [
          "Jalur pemandu disabilitas (guiding block) yang benar-benar terbebas dari tiang dan papan reklame.",
          "Pohon peneduh berdaun lebat untuk menurunkan suhu permukaan trotoar secara alami.",
          "Pengawasan tegas tanpa kompromi bagi kendaraan yang merampas hak pejalan kaki.",
          "Integrasi trotoar dengan titik halte transportasi publik dan parkir sepeda yang aman.",
        ],
      },
      {
        type: "takeaway",
        content:
          "Setiap kali kita menuntut trotoar yang layak, kita sebenarnya sedang memperjuangkan hal paling mendasar: hak semua warga untuk sampai tujuan dengan utuh, tanpa harus bernegosiasi dengan knalpot.",
      },
    ],
    ruangTafsir: {
      question:
        "Rintangan paling 'ajaib' apa yang paling sering kamu temui waktu jalan kaki di trotoar sekitar tempat tinggalmu?",
      context:
        "Siapa tahu cerita absurd kita soal trotoar bisa ikut jadi pengingat bahwa ruang publik seharusnya dibuat untuk manusia, bukan cuma aspal.",
      starterComments: [
        {
          id: "c3",
          name: "Tania S.",
          role: "Pengguna Transportasi Umum",
          body: "Paling ngenes kalau guiding block buat teman tunanetra ujungnya langsung nabrak tiang listrik atau bak sampah. Kelihatan banget dibikin asal ada aja.",
          createdAt: "5 jam lalu",
        },
      ],
    },
  },
  {
    slug: "pak-hendrik-tukang-sol-sepatu-yang-menghafal-cerita-warga",
    title:
      "Di Sudut Pasar Lama, Pak Hendrik Menjahit Sepatu Robek dan Mendengar Rahasia yang Tak Jadi Dicuitkan",
    excerpt:
      "Selama dua puluh empat tahun duduk di bangku kayu pendek, ia tahu sepatu mana yang dipakai melamar kerja, mana yang habis kehujanan pulang lembur, dan siapa yang sedang patah hati.",
    category: "human-interest",
    date: "25 Des 2026",
    publishedAt: "2026-12-25T14:00:00+08:00",
    readTime: "7 menit baca",
    isHero: true,
    isBreaking: true,
    imageUrl:
      "https://images.unsplash.com/photo-1441986300917-64674bd6009f?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Potret sudut bengkel kerja sederhana yang hangat dan penuh cerita",
    imageCaption:
      "Di antara gulungan benang nilon dan bau lem kuning, pekerjaan kecil sering kali menyimpan kisah manusia yang paling utuh.",
    credits: {
      reporter: "Rahma Ranjani",
      editor: "Nindy Charlote Fitria",
      visual: "Refin Saeful Hakim",
    },
    tags: ["Human Interest", "Potret Warga", "Kisah Keseharian", "Pasar Tradisional"],
    blocks: [
      {
        type: "paragraph",
        content:
          "Kotak kayu berwarna cokelat gelap milik Pak Hendrik sudah miring sedikit di sudut kanannya, namun masih kokoh menampung enam gulung benang nilon, dua botol lem kuning, dan satu jarum lengkung yang ujungnya mulai mengilap karena terlalu sering bertemu kulit sepatu. Dari pukul tujuh pagi hingga menjelang magrib, bangku kecil di bawah pohon kersen dekat Pasar Lama itu jarang benar-benar sepi.",
      },
      {
        type: "paragraph",
        content:
          "Uniknya, tidak semua orang datang hanya untuk menambal sol yang menganga. Sebagian pelanggan tetap justru betah berjongkok lebih lama meski sepatunya sudah selesai dirapikan. Mereka bicara soal harga beras, atasan yang tiba-tiba berubah galak, sampai bingung memilih jurusan kuliah—percakapan yang mungkin tak pernah cukup panjang untuk diunggah di media sosial.",
      },
      {
        type: "heading",
        content: "Sepatu Selalu Jujur Soal Perjalanan Pemiliknya",
      },
      {
        type: "paragraph",
        content:
          "Sambil menarik benang putih dengan ritme stabil, Pak Hendrik tersenyum kecil. Ia bilang setiap pasang sepatu selalu membawa cerita sendiri. Bagian tumit yang habis miring tanda pemiliknya sering tergesa-gesa mengejar kereta; sepatu pantofel yang masih kaku biasanya baru dipakai sekali untuk wawancara pertama atau akad nikah.",
      },
      {
        type: "quote",
        content:
          "Zaman sekarang apa-apa gampang dibuang kalau sedikit rusak. Padahal kadang yang kita butuh cuma dijahit pelan-pelan, bukan langsung diganti yang baru.",
        attribution: "Pak Hendrik, Penjahit Sepatu Pasar Lama",
      },
      {
        type: "paragraph",
        content:
          "Di tengah dunia yang serba cepat dan memuja barang sekali pakai, ketekunan tangan-tangan seperti Pak Hendrik terasa seperti pengingat yang menenangkan. Ketika ia mengembalikan sepasang sepatu kanvas kusam dengan jahitan rapi seharga dua puluh ribu rupiah, ada rasa lega kecil yang ikut pulang bersama pemiliknya.",
      },
      {
        type: "takeaway",
        content:
          "Tidak semua kisah besar lahir di panggung konferensi pers. Banyak pelajaran paling hangat tentang merawat sesuatu justru duduk tenang di tepi pasar, di atas kotak kayu yang sudah sedikit miring.",
      },
    ],
    ruangTafsir: {
      question:
        "Ada nggak sosok pekerja kecil di sekitarmu—tukang jahit, penjaga warkop, abang gorengan—yang tanpa sadar sering bikin harimu terasa sedikit lebih ringan?",
      context:
        "Tulis nama sapaan atau cerita singkat tentang mereka. Mari beri ruang hangat untuk kisah-kisah yang jarang masuk headline.",
      starterComments: [
        {
          id: "c4",
          name: "Fajar K.",
          role: "Pembaca KOMEDIA",
          body: "Bapak tukang tambal ban depan gang rumahku selalu ngasih air minum gratis kalau lihat orang nuntun motor dari jauh pas siang bolong. Hal kecil tapi selalu bikin inget.",
          createdAt: "1 hari lalu",
        },
      ],
    },
  },
  {
    slug: "budaya-meme-dan-humor-kering-bahasa-kritik-anak-muda",
    title:
      "Kenapa Anak Muda Lebih Suka Membahas Isu Berat Lewat Meme daripada Esai Seribu Kata?",
    excerpt:
      "Satu gambar kucing menatap kosong dengan dua baris teks kadang lebih cepat membuat publik paham persoalan ketimbang siaran pers setebal empat halaman.",
    category: "society-culture",
    date: "24 Des 2026",
    publishedAt: "2026-12-24T11:15:00+08:00",
    readTime: "5 menit baca",
    isFeatured: true,
    isBreaking: true,
    imageUrl:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Sekelompok anak muda berbincang dan tertawa akrab",
    imageCaption:
      "Humor bekerja seperti jembatan: ia menurunkan rasa canggung agar persoalan serius terasa lebih dekat untuk diperbincangkan.",
    credits: {
      reporter: "Muhammad Radi",
      editor: "Muhammad Arya Putra",
      visual: "Mohamad Ramdhan",
    },
    tags: ["Society & Culture", "Meme", "Budaya Pop", "Kritik Sosial"],
    blocks: [
      {
        type: "paragraph",
        content:
          "Kalau orang tua dulu menyampaikan sindiran sosial lewat karikatur koran Minggu atau obrolan panjang di pos ronda, generasi hari ini punya senjata yang jauh lebih ringkas: gambar beresolusi seadanya dengan teks putih tebal di tengahnya. Entah soal biaya hidup, kebijakan yang terasa absurd, atau nasib gaji yang cuma numpang lewat, semuanya bisa dirangkum jadi satu meme yang bikin kita tertawa getir sebelum menekan tombol kirim ke grup WhatsApp.",
      },
      {
        type: "paragraph",
        content:
          "Sebagian pengamat lama kerap menganggap kebiasaan ini tanda anak muda tidak lagi serius. Padahal, justru karena terlalu sering capek menghadapi masalah yang terasa terlalu besar, humor menjadi cara paling manusiawi agar kewarasan tetap utuh. Menertawakan ironi bukan berarti pasrah—ia adalah cara halus untuk bilang: 'kami melihat apa yang salah, dan kami masih peduli'.",
      },
      {
        type: "heading",
        content: "Ketika Tawa Menjadi Pintu Masuk Diskusi",
      },
      {
        type: "quote",
        content:
          "Meme mungkin tidak menyelesaikan persoalan struktural dalam semalam, tetapi ia memastikan isu tersebut tidak mati dalam bahasa birokrasi yang membosankan.",
        attribution: "Redaksi KOMEDIA, Rubrik Society & Culture",
      },
      {
        type: "paragraph",
        content:
          "Menariknya lagi, kekuatan meme terletak pada sifatnya yang lentur. Satu format yang sama bisa diterjemahkan ke bahasa daerah, disesuaikan dengan keresahan mahasiswa di Bandung, pekerja di Jakarta, maupun pedagang kecil di Surabaya. Ia inklusif, tanpa perlu gelar akademik untuk ikut paham dan ikut bicara.",
      },
      {
        type: "takeaway",
        content:
          "Di balik satu lelucon receh yang viral malam ini, hampir selalu ada keresahan bersama yang akhirnya menemukan bahasanya sendiri.",
      },
    ],
    ruangTafsir: {
      question:
        "Menurutmu, humor dan meme bikin isu sosial jadi lebih gampang dipahami, atau justru kadang membuat masalah serius terasa disepelekan?",
      context:
        "Nggak ada jawaban tunggal di sini—tulis aja pandanganmu santai seperti ngobrol di teras.",
      starterComments: [
        {
          id: "c5",
          name: "Keisha M.",
          role: "Ilustrator Lepas",
          body: "Menurutku justru membantu banget sebagai pintu masuk. Habis ketawa lihat memenya, biasanya orang jadi penasaran 'eh emang ada kejadian apa sih?' lalu cari bacaan lebih dalam.",
          createdAt: "2 hari lalu",
        },
      ],
    },
  },
  {
    slug: "budaya-slow-living-dan-seni-menolak-buru-buru",
    title:
      "Slow Living Itu Mewah atau Cuma Cara Kita Berdamai Setelah Terlalu Lama Capek?",
    excerpt:
      "Media sosial penuh dengan video menyeduh teh pagi di teras berkabut. Tapi di dunia nyata, memperlambat langkah sering kali dimulai dari keberanian menutup ponsel jam sembilan malam.",
    category: "lifestyle",
    date: "23 Des 2026",
    publishedAt: "2026-12-23T19:00:00+08:00",
    readTime: "6 menit baca",
    isFeatured: true,
    isBreaking: true,
    imageUrl:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Meja kayu tenang dengan buku terbuka dan cahaya hangat",
    imageCaption:
      "Beristirahat tanpa rasa bersalah ternyata menjadi keterampilan paling sulit di era yang mengukur nilai diri dari seberapa sibuk kalender kita.",
    credits: {
      reporter: "Rahma Ranjani",
      editor: "Adzka Ghaziyah",
      visual: "Refin Saeful Hakim",
    },
    tags: ["Lifestyle", "Slow Living", "Kesehatan Mental", "Keseharian"],
    blocks: [
      {
        type: "paragraph",
        content:
          "Pernah tidak, kamu menonton video seseorang yang bangun pagi tanpa alarm, menyiram tanaman sambil tersenyum tenang, lalu membuat sarapan roti sourdough—sementara kamu menontonnya dari atas tempat tidur sambil panik menghitung berapa menit lagi absen kantor dibuka? Di titik itu, istilah slow living memang sering terasa seperti kemewahan yang hanya ramah bagi orang yang jadwalnya bisa diatur sendiri.",
      },
      {
        type: "heading",
        content: "Pelan Tidak Selalu Harus Pindah ke Desa",
      },
      {
        type: "paragraph",
        content:
          "Namun kalau kita kupas jauh dari estetika kamera sinematik, gagasan hidup lebih pelan sebenarnya sederhana sekali: berhenti memperlakukan setiap menit sebagai lomba produktivitas. Tidak semua pesan harus dibalas dalam tiga detik. Tidak semua berita harus dikomentari di hari yang sama.",
      },
      {
        type: "quote",
        content:
          "Tidak mengetahui sebuah kabar di menit pertama tidak membuatmu ketinggalan zaman; menjaga kepalamu tetap jernih jauh lebih berharga.",
        attribution: "Rahma Ranjani, Esai KOMEDIA",
      },
      {
        type: "list",
        items: [
          "Matikan notifikasi grup yang tidak mendesak setelah jam makan malam.",
          "Sisihkan lima belas menit sehari untuk makan tanpa menatap layar ponsel.",
          "Beri izin pada diri sendiri untuk tidak punya pendapat atas setiap tren yang lewat.",
        ],
      },
      {
        type: "takeaway",
        content:
          "Hidup pelan tidak selalu butuh rumah kayu di kaki gunung. Kadang ia cuma butuh keberanian meletakkan gawai sebentar dan menyeduh teh panas tanpa difoto.",
      },
    ],
    ruangTafsir: {
      question:
        "Versi 'istirahat pelan' paling realistis yang bisa kamu lakukan di tengah kesibukan minggu ini itu seperti apa?",
      context:
        "Barangkali kebiasaan sederhana kamu bisa menular jadi napas baru buat pembaca lainnya.",
      starterComments: [],
    },
  },
  {
    slug: "kebangkitan-klub-baca-sunyi-di-taman-dan-kedai-kecil",
    title:
      "Trend Silent Reading Club: Ketika Orang Asing Berkumpul Hanya untuk Diam Bersama",
    excerpt:
      "Tanpa kewajiban mengulas bab dengan teori berat, komunitas baca senyap ini justru ramai karena menawarkan keakraban yang ringan dan tanpa tekanan sosial.",
    category: "society-culture",
    date: "22 Des 2026",
    publishedAt: "2026-12-22T08:45:00+08:00",
    readTime: "5 menit baca",
    isFeatured: true,
    imageUrl:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Komunitas pembaca berkumpul santai di ruang terbuka",
    imageCaption:
      "Tidak ada kewajiban tampil pintar—cukup bawa buku apa saja yang ingin dibaca dan nikmati sejam tanpa gangguan layar.",
    credits: {
      reporter: "Muhammad Radi",
      editor: "Adela Sintia Rahmayanti",
      visual: "Regita Nur Agustina",
    },
    tags: ["Society & Culture", "Literasi", "Komunitas", "Silent Reading"],
    blocks: [
      {
        type: "paragraph",
        content:
          "Bagi banyak introvert, ikut klub buku tradisional kadang terasa seperti ujian dadakan: takut buku belum selesai dibaca, khawatir analisisnya terdengar dangkal, atau canggung saat tiba giliran bicara. Klub baca senyap mematahkan semua kegugupan itu dengan satu aturan ajaib—tidak ada buku wajib, dan selama satu jam pertama, semua orang cukup membaca dalam diam.",
      },
      {
        type: "heading",
        content: "Hangatnya Kebersamaan Tanpa Basa-Basi Panjang",
      },
      {
        type: "paragraph",
        content:
          "Pesertanya beragam. Ada yang membawa novel tebal klasik, ada yang membaca komik tipis, bahkan ada yang cuma ingin menuntaskan bab terakhir buku yang sudah enam bulan tergeletak di nakas. Ketika waktu diam berakhir, siapa pun bebas pulang begitu saja atau ikut ngobrol santai soal buku masing-masing.",
      },
      {
        type: "quote",
        content:
          "Ternyata yang membuat kita kangen berkumpul bukan selalu obrolan yang ramai, melainkan rasa ditemani tanpa harus sibuk memikirkan topik pembicaraan.",
        attribution: "Penggagas Komunitas Baca Taman Kota",
      },
      {
        type: "takeaway",
        content:
          "Di tengah dunia yang selalu menuntut kita tampil dan bersuara, duduk tenang bersama orang asing sambil membalik halaman kertas ternyata terasa sangat memulihkan.",
      },
    ],
    ruangTafsir: {
      question:
        "Kalau akhir pekan ini ada acara baca bareng tanpa wajib ngobrol di taman dekat rumahmu, buku apa yang bakal kamu bawa?",
      context:
        "Boleh novel, komik, majalah lama, atau buku yang sudah lama banget cuma jadi hiasan rak!",
      starterComments: [
        {
          id: "c6",
          name: "Bima Pratama",
          role: "Pembaca KOMEDIA",
          body: "Pengen banget bawa buku kumpulan cerpen lama yang belum tamat sejak tahun lalu. Kalau ramai-ramai gitu rasanya lebih niat nggak nyentuh HP.",
          createdAt: "3 hari lalu",
        },
      ],
    },
  },
  {
    slug: "taman-kota-dan-pohon-besar-yang-diam-diam-menjaga-emosi-kita",
    title:
      "Kenapa Duduk Dua Puluh Menit di Bawah Pohon Bisa Mengubah Suasana Hati yang Semula Kusut?",
    excerpt:
      "Ruang hijau kota bukan sekadar penghias peta atau lokasi foto pagi hari. Ia adalah penyejuk suhu sekaligus peredam letih emosional yang paling murah bagi warga.",
    category: "environment-public-spaces",
    date: "20 Des 2026",
    publishedAt: "2026-12-20T17:20:00+08:00",
    readTime: "4 menit baca",
    imageUrl:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Cahaya matahari menembus pepohonan rindang di ruang hijau",
    imageCaption:
      "Kehadiran pepohonan tua dan taman sederhana di tengah permukiman terbukti membantu menurunkan suhu sekaligus tekanan psikologis harian.",
    youtubeUrl: "https://www.youtube.com/embed/VXhLmkrN0-I",
    youtubeTitle: "Pengaruh & Persuasi Media: Crash Course Media Literacy #6",
    credits: {
      reporter: "Muhammad Radi",
      editor: "Nindy Charlote Fitria",
      visual: "Gestri Maharani Nurapiati",
    },
    tags: ["Environment & Public Spaces", "Taman Kota", "Ruang Hijau", "Psikologi Kota"],
    blocks: [
      {
        type: "paragraph",
        content:
          "Ada sensasi aneh yang nyaris selalu berhasil setiap kali kepala mulai penuh: keluar sebentar dari ruangan ber-AC dan duduk di bawah pohon rindang. Bahkan tanpa musik di telinga, suara daun yang bergesekan dan semilir angin sore seperti memencet tombol reset kecil di dalam dada.",
      },
      {
        type: "quote",
        content:
          "Setiap kali sepetak ruang hijau diganti hamparan beton, kota tidak cuma kehilangan penyerap air hujan—ia juga kehilangan salah satu obat tenang paling murahnya.",
        attribution: "Redaksi KOMEDIA, Environment & Public Spaces",
      },
      {
        type: "paragraph",
        content:
          "Sayangnya, dalam hitungan anggaran jangka pendek, manfaat emosional ruang hijau hampir tidak pernah masuk kolom keuntungan. Akibatnya, taman lingkungan sering menjadi pihak pertama yang mengalah ketika ada proyek jalan atau bangunan baru.",
      },
      {
        type: "takeaway",
        content:
          "Merawat ruang hijau bukan romantisme belaka; ia adalah cara paling masuk akal memastikan warga kota tetap punya tempat berteduh—baik dari teriknya matahari maupun hiruk pikuk pikiran sendiri.",
      },
    ],
    ruangTafsir: {
      question:
        "Sudut hijau atau taman kecil mana yang paling sering jadi penyelamat suasana hatimu waktu kepala mulai terasa penat?",
      context:
        "Bagikan cerita singkat tentang ruang terbuka yang ingin kamu lihat tetap terjaga sampai bertahun-tahun nanti.",
      starterComments: [],
    },
  },
  {
    slug: "surat-terbuka-untuk-bangku-belakang-angkot-dan-krl-pagi",
    title:
      "Dari Bangku KRL Jam Enam Pagi: Pelajaran Empati yang Tak Diajarkan di Ruang Kuliah",
    excerpt:
      "Di gerbong yang padat dan wajah-wajah yang masih mengantuk, selalu ada tangan yang rela menggeser tas, menyerahkan kursi, dan berbagi senyum tipis tanpa pamrih.",
    category: "human-interest",
    date: "19 Des 2026",
    publishedAt: "2026-12-19T13:10:00+08:00",
    readTime: "5 menit baca",
    imageUrl:
      "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Kereta komuter melintasi suasana pagi kota",
    imageCaption:
      "Perjalanan komuter kerap melelahkan, namun di sanalah wajah gotong royong kecil warga kota masih paling mudah ditemui.",
    credits: {
      reporter: "Rahma Ranjani",
      editor: "Muhammad Arya Putra",
      visual: "Mohamad Ramdhan",
    },
    tags: ["Human Interest", "Komuter", "Empati", "Kehidupan Kota"],
    blocks: [
      {
        type: "paragraph",
        content:
          "Siapa pun yang pernah mengejar kereta komuter pukul enam pagi pasti hafal betul koreografinya: langkah setengah berlari melewati gerbang kartu, menghela napas lega saat pintu belum berbunyi, lalu mencari pegangan terdekat di antara ransel yang menempel di dada. Di atas kertas, perjalanan ini terdengar melelahkan dan penuh ketegangan.",
      },
      {
        type: "paragraph",
        content:
          "Tetapi jika kita mau sedikit menurunkan layar ponsel dan memperhatikan sekeliling, selalu ada kehangatan kecil yang lewat begitu saja. Seorang ibu yang dengan cekatan menyimpan kantong belanja di pangkuan agar penumpang lain mendapat ruang berdiri; anak muda yang buru-buru bangkit memberi kursi meski matanya masih setengah terpejam; atau seseorang yang langsung memungut botol jatuh tanpa menunggu diminta.",
      },
      {
        type: "quote",
        content:
          "Di gerbong yang sama-sama berjuang sampai tujuan, kita belajar satu hal sederhana: lelahmu memang nyata, tetapi memberi sedikit ruang bagi orang lain tidak pernah benar-benar membuatmu merugi.",
        attribution: "Catatan Perjalanan Redaksi KOMEDIA",
      },
      {
        type: "takeaway",
        content:
          "Kehidupan kota mungkin membuat kita tergesa-gesa, tetapi empati kecil di jam sibuk membuktikan bahwa kehangatan antarwarga tidak pernah benar-benar hilang.",
      },
    ],
    ruangTafsir: {
      question:
        "Momen baik apa yang pernah kamu lihat atau alami sendiri di kendaraan umum dan masih kamu ingat sampai sekarang?",
      context:
        "Cerita kecil tentang kebaikan orang asing selalu menyenangkan untuk dibaca sebelum kembali beraktivitas.",
      starterComments: [],
    },
  },
  {
    slug: "warung-makan-langganan-dan-memori-rasa-yang-tak-bisa-di-review",
    title:
      "Kenapa Kita Tetap Balik ke Warung Langganan Padahal Ada Tempat Baru yang Lebih Viral?",
    excerpt:
      "Karena ada rasa pulang yang tidak bisa diukur bintang lima: ketika penjual sudah hafal takaran sambal dan langsung menyapa 'biasanya, ya?' sebelum kita sempat memesan.",
    category: "lifestyle",
    date: "17 Des 2026",
    publishedAt: "2026-12-17T10:00:00+08:00",
    readTime: "6 menit baca",
    imageUrl:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Hidangan hangat sederhana di atas meja makan",
    imageCaption:
      "Sebagian tempat makan bertahan puluhan tahun bukan karena strategi viral, melainkan karena konsistensi rasa dan ingatan yang menempel bersama pembelinya.",
    credits: {
      reporter: "Rahma Ranjani",
      editor: "Adzka Ghaziyah",
      visual: "Refin Saeful Hakim",
    },
    tags: ["Lifestyle", "Kuliner", "Nostalgia", "Keseharian"],
    blocks: [
      {
        type: "paragraph",
        content:
          "Setiap minggu selalu muncul restoran baru lengkap dengan antrean mengular, interior serba netral, dan ulasan singkat yang seragam berbunyi 'hidden gem wajib coba'. Kita mungkin datang sekali, mengambil dua foto, lalu pelan-pelan lupa rasanya dua bulan kemudian. Anehnya, saat perut benar-benar lapar atau hari sedang terasa berat, kaki justru otomatis belok ke warung tenda langganan di tikungan jalan.",
      },
      {
        type: "quote",
        content:
          "Makanan viral mengajak kita datang demi penasaran; warung langganan mengajak kita pulang demi merasa dikenali.",
        attribution: "Rahma Ranjani, Rubrik Lifestyle KOMEDIA",
      },
      {
        type: "paragraph",
        content:
          "Di warung itu, tidak ada lampu sorot khusus untuk memotret piring. Yang ada hanya kipas angin dinding yang berputar setia, ibu penjual yang ingat kita tidak suka terlalu manis, dan percakapan pendek yang membuat makan malam sendirian tidak terasa terlalu sunyi.",
      },
      {
        type: "takeaway",
        content:
          "Dalam budaya serba instan, kesetiaan pada warung lama mungkin adalah bentuk penghargaan paling sederhana atas konsistensi dan kehangatan manusia.",
      },
    ],
    ruangTafsir: {
      question:
        "Warung atau makanan langganan apa yang langsung muncul di kepalamu setiap kali dengar kalimat 'makan yang pasti-pasti aja deh'?",
      context:
        "Boleh banget tulis ceritanya—tanpa menyebut rating bintang lima pun kita sudah percaya rasanya bikin kangen.",
      starterComments: [],
    },
  },
  {
    slug: "ritual-bersih-sungai-akhir-pekan-oleh-anak-muda-setempat",
    title:
      "Bukan Cuma Foto Kampanye: Anak Muda yang Bangun Pagi Demi Membersihkan Parit dan Sungai Kampung",
    excerpt:
      "Bermodal sarung tangan karet, karung bekas, dan sarapan bubur ayam bareng, gerakan kecil akhir pekan ini pelan-pelan mengubah cara warga memandang aliran air di belakang rumah.",
    category: "environment-public-spaces",
    date: "15 Des 2026",
    publishedAt: "2026-12-15T15:40:00+08:00",
    readTime: "5 menit baca",
    imageUrl:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Relawan muda bergotong royong merawat lingkungan sekitar",
    imageCaption:
      "Perubahan budaya membuang sampah kerap dimulai bukan dari baliho raksasa, melainkan dari rasa malu ketika melihat orang lain ikut memungutnya.",
    credits: {
      reporter: "Muhammad Radi",
      editor: "Adela Sintia Rahmayanti",
      visual: "Regita Nur Agustina",
    },
    tags: ["Environment & Public Spaces", "Gerakan Warga", "Sungai", "Gotong Royong"],
    blocks: [
      {
        type: "paragraph",
        content:
          "Awalnya hanya empat orang yang kesal melihat selokan belakang rumah selalu mampet setiap hujan turun deras. Tanpa panggung seremonial dan tanpa spanduk panjang, mereka sepakat berkumpul tiap Minggu pukul setengah tujuh pagi untuk mengangkat plastik yang tersangkut, lalu menutupnya dengan makan bubur ayam bersama di tepi jembatan.",
      },
      {
        type: "quote",
        content:
          "Kami nggak pernah menceramahi warga soal sampah. Anehnya, setelah melihat kami turun ke parit tiga minggu berturut-turut, orang-orang ikut keluar rumah bawa sapu sendiri.",
        attribution: "Koordinator Relawan Akhir Pekan",
      },
      {
        type: "paragraph",
        content:
          "Kini, dua bulan berselang, air parit memang belum langsung sebening mata air pegunungan. Tetapi satu hal sudah berubah nyata: bantaran yang dulu penuh kantong plastik kini mulai ditanami cabai dan serai oleh warga sekitar, dan anak-anak kembali punya sudut kecil untuk bermain tanpa takut tersandung sampah tajam.",
      },
      {
        type: "takeaway",
        content:
          "Kepedulian lingkungan tidak selalu harus menunggu kebijakan besar turun dari atas. Kadang ia cukup dimulai dari empat pasang sarung tangan karet dan sarapan hangat di Minggu pagi.",
      },
    ],
    ruangTafsir: {
      question:
        "Menurutmu, apa yang paling bikin gerakan bersih-bersih lingkungan gampang bertahan lama di kampung atau lingkungan tempat tinggal kita?",
      context:
        "Bagikan pengalaman komunitas atau ide kecil yang menurutmu realistis dimulai bersama tetangga.",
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
