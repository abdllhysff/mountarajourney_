/* ==========================================================================
   MOUNTARA JOURNEY - KONFIGURASI BRAND & DATA DESTINASI LENGKAP
   ========================================================================== */

const SITE_CONFIG = {
  brandName: "MOUNTARA JOURNEY",
  slogan: "EXPLORE MORE, LIVE DEEPER",
  // Ganti nomor WhatsApp Admin di bawah ini (gunakan format kode negara tanpa +)
  whatsappNumber: "6281234567890",
  whatsappDisplay: "+62 812-3456-7890 (Placeholder Admin)",
  instagramHandle: "@mountarajourney",
  instagramUrl: "https://instagram.com/",
  email: "halo@mountarajourney.id",
  operationalHours: "Senin – Minggu, 08.00 – 21.00 WIB"
};

const TRIPS_DATA = [
  // ================= OPEN TRIP PENDAKIAN REGULER =================
  {
    id: "prau",
    name: "Gunung Prau",
    category: "Pendakian Reguler",
    location: "Dataran Tinggi Dieng, Wonosobo – Batang – Kendal, Jawa Tengah",
    trail: "Jalur Patak Banteng",
    elevation: "2.590 MDPL",
    difficulty: "Pemula – Menengah",
    schedule: "Jadwal Segera Dibuka",
    duration: "2 Hari 1 Malam (2H1M)",
    price: "Rp675 ribu – 1,1 juta",
    slotStatus: "Jadwal Segera Dibuka",
    isOpen: false,
    featured: true,
    image: "assets/images/prau.jpeg",
    meetingPoint: "Stasiun Purwokerto / Terminal Mendolo Wonosobo / Basecamp Patak Banteng",
    description: "Menyusuri jalur pendakian menuju padang sabana luas di atas awan dengan panorama golden sunrise berlatar deretan gunung Jawa Tengah (Sindoro, Sumbing, Merbabu, Merapi, hingga Slamet). Cocok untuk pendaki pemula maupun menengah.",
    included: [
      "Transportasi PP dari meeting point yang dipilih menuju Basecamp Patak Banteng (BBM, tol, parkir, driver)",
      "Tiket masuk kawasan wisata & simaksi pendakian Gunung Prau",
      "Tour leader Mountara Journey & guide lokal bersertifikat",
      "Porter tim (tenda, peralatan masak, dan logistik kelompok)",
      "Tenda kapasitas 3–4 orang & perlengkapan masak bersama",
      "Makan selama di gunung (makan malam & sarapan hangat) serta air mineral",
      "Dokumentasi foto kelompok & P3K standar pendakian"
    ],
    excluded: [
      "Transportasi dari kota asal menuju meeting point",
      "Perlengkapan pribadi (carrier/daypack, jaket dingin, sepatu trekking, sleeping bag, matras, headlamp, jas hujan)",
      "Obat-obatan pribadi & surat keterangan sehat (jika dipersyaratkan)",
      "Makan di luar jadwal program & camilan pribadi",
      "Porter pribadi & sewa perlengkapan pribadi"
    ],
    itinerary: [
      { day: "Hari 1 — 07.00–13.30 WIB", detail: "Berkumpul di Meeting Point (Stasiun Purwokerto / Terminal Wonosobo), perjalanan darat ke Basecamp Patak Banteng, registrasi simaksi, makan siang mandiri, dan briefing keselamatan." },
      { day: "Hari 1 — 13.30–21.00 WIB", detail: "Pendakian menuju area camp Bukit Teletubbies / Sabana Prau dengan jeda istirahat di Pos 1–3, mendirikan tenda, menikmati senja, makan malam bersama, dan istirahat." },
      { day: "Hari 2 — 04.30–08.30 WIB", detail: "Bangun pagi menikmati golden sunrise dan panorama deretan gunung, sarapan hangat, sesi foto bersama, dan berkemas." },
      { day: "Hari 2 — 08.30–16.30 WIB", detail: "Turun kembali ke Basecamp Patak Banteng, bersih-bersih, makan siang mandiri, dan perjalanan kembali ke meeting point." }
    ],
    requirements: [
      "Sehat jasmani dan rohani serta siap mengikuti briefing keselamatan.",
      "Berusia minimal 15 tahun (di bawah 17 tahun wajib didampingi wali).",
      "Menjaga kebersihan kawasan dan mengikuti prinsip Leave No Trace."
    ],
    gear: [
      "Carrier / Daypack 35–50L beserta rain cover",
      "Jaket dingin tahan angin, kupluk, sarung tangan, dan kaos kaki cadangan",
      "Sepatu trekking dengan grip yang baik, headlamp, jas hujan",
      "Sleeping bag, matras, botol minum, dan obat-obatan pribadi"
    ]
  },
  {
    id: "merbabu",
    name: "Gunung Merbabu",
    category: "Pendakian Reguler",
    location: "Boyolali – Magelang – Semarang, Jawa Tengah",
    trail: "Jalur Selo / Suwanting",
    elevation: "3.145 MDPL",
    difficulty: "Menengah",
    schedule: "Jadwal Segera Dibuka",
    duration: "2 Hari 1 Malam (2H1M)",
    price: "Rp785 ribu",
    slotStatus: "Jadwal Segera Dibuka",
    isOpen: false,
    featured: true,
    image: "assets/images/merbabu.jpeg",
    meetingPoint: "Stasiun Solo Balapan / Terminal Boyolali / Basecamp Selo",
    description: "Melintasi hamparan Sabana 1 dan Sabana 2 yang luas dengan pemandangan megah Gunung Merapi tepat di seberang punggungan, menuju Puncak Kenteng Songo dan Triangulasi.",
    included: [
      "Transportasi lokal PP dari meeting point Boyolali/Solo menuju Basecamp Selo (BBM, parkir, driver)",
      "Booking kuota & tiket masuk Taman Nasional Gunung Merbabu (TNGMb)",
      "Tour leader & guide lokal berpengalaman",
      "Porter tim untuk tenda dan peralatan masak kelompok",
      "Tenda kapasitas 3–4 orang & peralatan masak tim",
      "Logistik makan selama pendakian (makan malam, sarapan, snack/minuman hangat) & air mineral",
      "P3K kelompok & dokumentasi perjalanan"
    ],
    excluded: [
      "Transportasi dari kota asal menuju meeting point",
      "Surat keterangan sehat resmi dari fasilitas kesehatan",
      "Perlengkapan pribadi (sleeping bag suhu dingin, matras, jaket windproof, sepatu gunung, trekking pole, headlamp)",
      "Obat-obatan pribadi, porter pribadi, dan konsumsi di luar jadwal gunung"
    ],
    itinerary: [
      { day: "Hari 1 — 07.30–12.30 WIB", detail: "Berkumpul di Meeting Point (Solo / Boyolali), perjalanan menuju Basecamp Selo, registrasi ulang TNGMb, pemeriksaan kelengkapan surat sehat, makan siang mandiri, dan briefing." },
      { day: "Hari 1 — 12.30–21.00 WIB", detail: "Pendakian melewati Pos 1, Pos 2, Pos 3 (Batu Tulis) hingga area camp Sabana 1 / Sabana 2 dengan jeda istirahat, mendirikan tenda, makan malam, dan istirahat." },
      { day: "Hari 2 — 03.00–07.00 WIB", detail: "Bangun dini hari, minum hangat, summit attack menuju Puncak Kenteng Songo (3.142 MDPL) dan Puncak Triangulasi (3.145 MDPL), lalu menikmati sunrise." },
      { day: "Hari 2 — 07.00–17.00 WIB", detail: "Turun ke area camp Sabana, sarapan dan berkemas, turun menuju Basecamp Selo, bersih-bersih, dan kembali ke meeting point." }
    ],
    requirements: [
      "Wajib membawa surat keterangan sehat resmi dari fasilitas kesehatan.",
      "Melakukan latihan fisik ringan sebelum keberangkatan.",
      "Mematuhi aturan konservasi Taman Nasional Gunung Merbabu."
    ],
    gear: [
      "Carrier minimal 45L, sleeping bag suhu dingin, dan matras",
      "Jaket windproof/waterproof, sarung tangan, kupluk, kaos kaki cadangan",
      "Sepatu trekking, trekking pole, headlamp, dan botol air minum",
      "Obat-obatan pribadi dan camilan berenergi"
    ]
  },
  {
    id: "lawu",
    name: "Gunung Lawu",
    category: "Pendakian Reguler",
    location: "Karanganyar (Jawa Tengah) – Magetan (Jawa Timur)",
    trail: "Jalur Cemoro Sewu / Cemoro Kandang",
    elevation: "3.265 MDPL",
    difficulty: "Menengah",
    schedule: "Jadwal Segera Dibuka",
    duration: "2 Hari 1 Malam (2H1M)",
    price: "Rp795 ribu",
    slotStatus: "Jadwal Segera Dibuka",
    isOpen: false,
    featured: true,
    image: "assets/images/lawu.jpeg",
    meetingPoint: "Stasiun Solo Balapan / Terminal Tirtonadi / Basecamp Cemoro Sewu",
    description: "Perpaduan wisata alam dan nuansa sejarah-budaya Nusantara, melewati hutan cemara, punggungan terbuka, kawasan Pasar Dieng, hingga Puncak Hargo Dumilah.",
    included: [
      "Transportasi PP dari meeting point Solo menuju Basecamp Cemoro Sewu (BBM, parkir, driver)",
      "Tiket masuk pendakian & asuransi dasar kawasan wisata",
      "Tour leader & guide lokal berpengalaman",
      "Porter tim untuk tenda, alat masak, dan logistik kelompok",
      "Tenda kapasitas 3–4 orang & perlengkapan masak bersama",
      "Konsumsi selama pendakian (makan malam, sarapan pagi, minuman hangat) & air mineral",
      "Dokumentasi foto & P3K standar kelompok"
    ],
    excluded: [
      "Transportasi dari kota asal menuju meeting point",
      "Perlengkapan pribadi pendakian & obat-obatan pribadi",
      "Jajan/makan pribadi di warung area pos/puncak",
      "Porter pribadi & pengeluaran pribadi lainnya"
    ],
    itinerary: [
      { day: "Hari 1 — 08.00–13.30 WIB", detail: "Berkumpul di Meeting Point Stasiun Solo Balapan, perjalanan menuju Basecamp Cemoro Sewu, registrasi simaksi, makan siang mandiri, dan briefing." },
      { day: "Hari 1 — 13.30–21.00 WIB", detail: "Pendakian melewati Pos 1–3 hingga area camp Pos 4 / Gupakan Menjangan dengan jeda istirahat, mendirikan tenda, makan malam bersama, dan istirahat." },
      { day: "Hari 2 — 03.30–07.00 WIB", detail: "Persiapan summit attack, pendakian melewati Pos 5, Sendang Drajat, Pasar Dieng menuju Puncak Hargo Dumilah (3.265 MDPL), dan menikmati panorama pagi." },
      { day: "Hari 2 — 07.00–17.00 WIB", detail: "Turun ke camp, sarapan dan berkemas, turun menuju Basecamp Cemoro Sewu, bersih-bersih, dan kembali ke Solo." }
    ],
    requirements: [
      "Kondisi fisik sehat dan siap menghadapi jalur tangga batu menanjak.",
      "Menghormati adat, budaya, dan etika lokal di sepanjang jalur.",
      "Membawa turun seluruh sampah pribadi hingga ke basecamp."
    ],
    gear: [
      "Jaket tebal, penutup kepala, sarung tangan, pakaian ganti kering",
      "Sepatu trekking dengan sol kuat untuk jalur berbatu",
      "Headlamp, jas hujan, sleeping bag, matras, dan obat pribadi"
    ]
  },
  {
    id: "sumbing-sindoro",
    name: "Gunung Sumbing + Sindoro (Paket Gabungan)",
    category: "Pendakian Reguler",
    location: "Wonosobo – Temanggung – Magelang, Jawa Tengah",
    trail: "Sindoro via Kledung / Alang-Alang Sewu & Sumbing via Garung / Kaliangkrik",
    elevation: "3.153 MDPL (Sindoro) & 3.371 MDPL (Sumbing)",
    difficulty: "Menengah – Sulit",
    schedule: "Jadwal Segera Dibuka",
    duration: "3 Hari 2 Malam (3H2M)",
    price: "Rp725 ribu (paket gabungan)",
    slotStatus: "Jadwal Segera Dibuka",
    isOpen: false,
    featured: false,
    image: "assets/images/sindoro.jpg",
    meetingPoint: "Terminal Mendolo Wonosobo / Basecamp Kledung",
    description: "Paket gabungan lintas dua gunung kembar Jawa Tengah dalam satu rangkaian perjalanan—menikmati padang edelweis Sindoro dan bibir kawah megah Sumbing.",
    included: [
      "Transportasi lokal antar-meeting point dan basecamp Sindoro – Sumbing (BBM, parkir, driver)",
      "Simaksi pendakian Gunung Sindoro dan Gunung Sumbing",
      "Tour leader & guide lokal berpengalaman",
      "Porter tim untuk tenda, alat masak, dan logistik kelompok",
      "Tenda kapasitas 3–4 orang & perlengkapan masak bersama",
      "Logistik makan selama pendakian di kedua gunung & air mineral",
      "Rumah singgah / istirahat transisi di basecamp antar-pendakian",
      "P3K tim & dokumentasi perjalanan"
    ],
    excluded: [
      "Transportasi dari kota asal menuju meeting point",
      "Ojek jalur awal dari basecamp ke Pos 1 (opsional)",
      "Surat keterangan sehat & perlengkapan pribadi pendaki",
      "Konsumsi masa transisi di basecamp, obat pribadi, dan porter pribadi"
    ],
    itinerary: [
      { day: "Hari 1 — Sindoro", detail: "07.30 WIB kumpul di Wonosobo/Kledung, registrasi simaksi Sindoro, pendakian menuju area camp Pos 3 / Sunrise Camp, mendirikan tenda, makan malam, dan istirahat." },
      { day: "Hari 2 — Summit Sindoro & Camp Sumbing", detail: "03.00 WIB summit attack Puncak Sindoro (3.153 MDPL), turun ke basecamp, istirahat transisi & makan siang mandiri, lalu lanjut registrasi dan camp di Gunung Sumbing." },
      { day: "Hari 3 — Summit Sumbing & Kepulangan", detail: "02.30 WIB summit attack Puncak Rajawali/Sejati Gunung Sumbing (3.371 MDPL), turun ke camp untuk sarapan, turun ke Basecamp Sumbing, dan kembali ke meeting point." }
    ],
    requirements: [
      "Memiliki stamina dan ketahanan fisik yang memadai untuk dua puncak berurutan.",
      "Membawa surat keterangan sehat dan perlengkapan dingin yang memadai.",
      "Mematuhi aturan keselamatan jalur masing-masing basecamp."
    ],
    gear: [
      "Carrier 45–60L, sleeping bag hangat, matras, jaket windproof, lapisan thermal",
      "Sepatu trekking dengan grip kuat, trekking pole, headlamp, jas hujan",
      "Sarung tangan, kupluk, masker/buff, dan obat-obatan pribadi"
    ]
  },
  {
    id: "slamet",
    name: "Gunung Slamet",
    category: "Pendakian Reguler",
    location: "Purbalingga / Pemalang / Banyumas, Jawa Tengah",
    trail: "Jalur Bambangan, Purbalingga",
    elevation: "3.428 MDPL",
    difficulty: "Menengah – Sulit",
    schedule: "Jadwal Segera Dibuka",
    duration: "2 Hari 1 Malam / 3H2M",
    price: "Hubungi Admin",
    slotStatus: "Jadwal Segera Dibuka",
    isOpen: false,
    featured: false,
    image: "assets/images/slamet.jpg",
    meetingPoint: "Basecamp Bambangan, Purbalingga",
    description: "Atap Jawa Tengah yang megah dengan hutan hujan tropis lebat serta jalur puncak berpasir dan bebatuan vulkanik yang menguji ketahanan fisik dan mental pendaki.",
    included: [
      "Simaksi pendakian Gunung Slamet",
      "Tour leader & guide berpengalaman",
      "Porter tim perlengkapan kelompok, tenda, dan alat masak",
      "Logistik makan selama pendakian & air mineral",
      "P3K kelompok & dokumentasi"
    ],
    excluded: [
      "Transportasi dari kota asal menuju meeting point",
      "Perlengkapan pribadi & surat keterangan sehat",
      "Porter pribadi, obat pribadi, dan konsumsi di luar jadwal gunung"
    ],
    itinerary: [
      { day: "Hari 1", detail: "Registrasi di Basecamp Bambangan, pemeriksaan logistik & surat sehat, pendakian menuju area camp Pos 5 / Pos 7, makan malam, dan istirahat." },
      { day: "Hari 2", detail: "Dini hari summit attack menuju Puncak Surono (3.428 MDPL), menikmati sunrise di atas awan, turun ke camp untuk sarapan, dan turun ke basecamp." }
    ],
    requirements: [
      "Wajib membawa surat keterangan sehat dan memiliki kondisi fisik prima.",
      "Mematuhi batas aman area kawah aktif dan arahan guide."
    ],
    gear: [
      "Gaiter pelindung pasir/kerikil puncak, masker/buff, jaket tahan angin",
      "Carrier 50L+, sleeping bag, matras, sepatu trekking, headlamp, jas hujan"
    ]
  },
  {
    id: "gede",
    name: "Gunung Gede",
    category: "Pendakian Reguler",
    location: "Cianjur / Sukabumi / Bogor, Jawa Barat",
    trail: "Jalur Putri / Cibodas",
    elevation: "2.958 MDPL",
    difficulty: "Menengah",
    schedule: "Jadwal Segera Dibuka",
    duration: "2 Hari 1 Malam (2H1M)",
    price: "Hubungi Admin",
    slotStatus: "Jadwal Segera Dibuka",
    isOpen: false,
    featured: false,
    image: "assets/images/gede.jpeg",
    meetingPoint: "Basecamp Putri / Cibodas",
    description: "Menyajikan pesona Alun-Alun Surya Kencana dengan hamparan edelweis, sumber air panas alami, dan hutan pegunungan Jawa Barat yang asri.",
    included: [
      "Simaksi resmi Taman Nasional Gunung Gede Pangrango (TNGGP)",
      "Tour leader & guide pendamping",
      "Porter tim perlengkapan kelompok, tenda & alat masak",
      "Logistik makan selama pendakian, air mineral & P3K"
    ],
    excluded: [
      "Transportasi dari kota asal menuju meeting point",
      "Surat keterangan sehat & perlengkapan pribadi pendaki",
      "Porter pribadi, obat pribadi, dan konsumsi di luar program"
    ],
    itinerary: [
      { day: "Hari 1", detail: "Pengecekan berkas simaksi di pintu masuk, pendakian menuju Alun-Alun Surya Kencana / Kandang Badak, mendirikan tenda, makan malam, dan istirahat." },
      { day: "Hari 2", detail: "Summit attack Puncak Gunung Gede (2.958 MDPL), menikmati panorama kawah dan Surya Kencana, berkemas, dan turun ke basecamp." }
    ],
    requirements: [
      "Menyerahkan data identitas untuk pendaftaran kuota TNGGP dan membawa surat keterangan sehat.",
      "Menjaga kelestarian Surya Kencana dan membawa turun sampah pribadi."
    ],
    gear: [
      "Jaket dingin, jas hujan (cuaca cenderung lembap), sepatu trekking",
      "Sleeping bag, matras, headlamp, pakaian ganti kering, dan obat pribadi"
    ]
  },

  // ================= ONE DAY TRIP =================
  {
    id: "papandayan",
    name: "Gunung Papandayan",
    category: "One Day Trip",
    location: "Cisurupan, Kabupaten Garut, Jawa Barat",
    trail: "Camp David – Kawah – Pondok Saladah – Hutan Mati – Tegal Alun",
    elevation: "2.665 MDPL",
    difficulty: "Pemula",
    schedule: "Jadwal Segera Dibuka",
    duration: "1 Hari / Tek-Tok (One Day Trip)",
    price: "Rp275 – 400 ribu",
    slotStatus: "Jadwal Segera Dibuka",
    isOpen: false,
    featured: false,
    image: "assets/images/papandayan.jpg",
    meetingPoint: "Terminal Guntur Garut / Alun-Alun Cisurupan / Area Parkir Camp David (atau Bandung)",
    description: "Perjalanan satu hari menjelajahi kawah belerang aktif yang dramatis, lanskap ikonik Hutan Mati, hingga hamparan bunga edelweis di Tegal Alun tanpa perlu menginap di tenda.",
    included: [
      "Transportasi PP dari meeting point Garut/Bandung menuju TWA Gunung Papandayan (BBM, tol, parkir, driver)",
      "Tiket masuk Taman Wisata Alam (TWA) Gunung Papandayan",
      "Tour leader & pemandu lokal",
      "Air mineral & P3K standar perjalanan",
      "Dokumentasi foto selama perjalanan"
    ],
    excluded: [
      "Transportasi dari kota asal menuju meeting point",
      "Makan pagi/siang & camilan pribadi",
      "Masker khusus belerang, daypack, jas hujan, sepatu trekking, dan obat pribadi",
      "Ojek wisata di area kawah"
    ],
    itinerary: [
      { day: "05.30 – 08.30 WIB", detail: "Berkumpul di Meeting Point (Bandung / Garut), absensi, briefing singkat, dan perjalanan menuju pintu masuk TWA Gunung Papandayan (Camp David)." },
      { day: "08.30 – 11.30 WIB", detail: "Registrasi tiket masuk, pemanasan, dan trekking melewati Kawah Baru, Pos Gober Hoet, hingga Pondok Saladah." },
      { day: "11.30 – 13.30 WIB", detail: "Eksplorasi Hutan Mati dan padang edelweis Tegal Alun, serta istirahat makan siang mandiri." },
      { day: "13.30 – 18.00 WIB", detail: "Turun kembali ke area parkir Camp David, bersih-bersih, perjalanan pulang menuju meeting point awal, dan trip selesai." }
    ],
    requirements: [
      "Sehat jasmani dan siap berjalan kaki selama beberapa jam pulang-pergi.",
      "Disarankan membawa masker untuk area kawah belerang."
    ],
    gear: [
      "Daypack 15–25L, jaket ringan tahan angin, jas hujan/ponco",
      "Sepatu nyaman untuk trekking, masker, air minum, dan obat pribadi"
    ]
  },
  {
    id: "luhur",
    name: "Gunung Luhur",
    category: "One Day Trip",
    location: "Lebak, Banten",
    trail: "Jalur Wisata Bukit / Negeri di Atas Awan Gunung Luhur",
    elevation: "± 900 MDPL",
    difficulty: "Pemula",
    schedule: "Jadwal Segera Dibuka",
    duration: "1 Hari / Sunrise Trip",
    price: "Hubungi Admin",
    slotStatus: "Jadwal Segera Dibuka",
    isOpen: false,
    featured: false,
    image: "assets/images/luhur.jpg",
    meetingPoint: "Titik Kumpul Citorek / Jabodetabek",
    description: "Dikenal sebagai Negeri di Atas Awan Banten, Gunung Luhur menawarkan pemandangan hamparan awan pagi yang memukau dengan ritme perjalanan yang santai.",
    included: [
      "Tiket masuk kawasan wisata Gunung Luhur",
      "Tour leader & dokumentasi perjalanan",
      "Air mineral & P3K dasar perjalanan"
    ],
    excluded: [
      "Transportasi dari kota asal menuju meeting point (kecuali disepakati)",
      "Konsumsi pribadi, obat pribadi, dan pengeluaran di lokasi"
    ],
    itinerary: [
      { day: "Dini Hari – Pagi", detail: "Tiba di kawasan Gunung Luhur sebelum fajar, menikmati matahari terbit dan lautan awan, serta sarapan ringan mandiri." },
      { day: "Menjelang Siang", detail: "Sesi dokumentasi panorama perbukitan Citorek, istirahat, dan perjalanan kembali menuju titik awal." }
    ],
    requirements: [
      "Terbuka untuk pemula dan semua kalangan dalam kondisi sehat.",
      "Menjaga kebersihan dan ketertiban area wisata."
    ],
    gear: [
      "Jaket hangat untuk udara pagi pegunungan",
      "Alas kaki nyaman tidak licin, air minum, dan obat-obatan pribadi"
    ]
  },

  // ================= OVERLAND TRIP =================
  {
    id: "rinjani",
    name: "Gunung Rinjani",
    category: "Overland Trip",
    location: "Pulau Lombok, Nusa Tenggara Barat",
    trail: "Naik via Sembalun – Turun via Torean / Senaru",
    elevation: "3.726 MDPL",
    difficulty: "Sulit",
    schedule: "Jadwal Segera Dibuka",
    duration: "3 Hari 2 Malam (3H2M)",
    price: "Rp1,85 – 2,95 juta dari Lombok",
    slotStatus: "Jadwal Segera Dibuka",
    isOpen: false,
    featured: true,
    image: "assets/images/rinjani.jpg",
    meetingPoint: "Bandara Internasional Lombok (LOP) / Kota Mataram / Sembalun",
    description: "Salah satu trek gunung berapi terbaik di Asia Tenggara—melintasi sabana luas Sembalun, berkemah di bibir kaldera Pelawangan, menatap Danau Segara Anak dan Gunung Barujari, hingga berdiri di atap Lombok.",
    included: [
      "Penjemputan & pengantaran transportasi lokal PP di Lombok (Bandara/Mataram – Sembalun – Senaru/Torean)",
      "Tiket masuk resmi Taman Nasional Gunung Rinjani (e-Rinjani) & asuransi pendakian resmi TNGR",
      "Guide gunung lokal berlisensi & porter tim (tenda, matras, alat masak, dan logistik)",
      "Tenda camping, matras spon/tebal, serta toilet tent kelompok",
      "Makan penuh selama di gunung (sarapan, makan siang, makan malam hangat, buah/minuman hangat) & air mineral",
      "Rumah singgah / penginapan sesuai opsi paket & P3K standar ekspedisi + dokumentasi"
    ],
    excluded: [
      "Tiket pesawat menuju dan dari Lombok",
      "Perlengkapan pribadi (sepatu trekking, jaket gunung suhu ekstrem, gaiter, trekking pole, headlamp, sarung tangan)",
      "Porter pribadi & tip sukarela kru lokal",
      "Makan di luar jadwal pendakian gunung, obat pribadi, dan pengeluaran pribadi"
    ],
    itinerary: [
      { day: "Hari 1 — Sembalun ke Pelawangan", detail: "06.30 WITA penjemputan di Mataram/Sembalun & registrasi e-Rinjani, pendakian melewati Pos 1–3 dan Bukit Penyesalan menuju Pelawangan Sembalun (2.639 MDPL), makan malam & istirahat." },
      { day: "Hari 2 — Summit Rinjani & Danau Segara Anak", detail: "02.00 WITA summit attack Puncak Gunung Rinjani (3.726 MDPL), menikmati sunrise, turun ke Pelawangan untuk sarapan, lalu melanjutkan ke Danau Segara Anak (2.000 MDPL) atau area camp Torean/Senaru." },
      { day: "Hari 3 — Turun & Kepulangan", detail: "07.00 WITA sarapan & berkemas, perjalanan turun melalui jalur Torean atau Senaru menuju pintu keluar, lalu pengantaran kembali ke Mataram / Bandara Lombok." }
    ],
    requirements: [
      "Memiliki persiapan fisik yang matang serta surat keterangan sehat.",
      "Mengikuti aturan kuota e-Rinjani dan standar keselamatan TNGR."
    ],
    gear: [
      "Sepatu trekking tangguh, gaiter, trekking pole, sarung tangan",
      "Jaket tahan angin & dingin ekstrem, lapisan thermal, sleeping bag hangat",
      "Headlamp, sunblock, kacamata UV, dan obat-obatan pribadi"
    ]
  },
  {
    id: "raung",
    name: "Gunung Raung",
    category: "Overland Trip",
    location: "Banyuwangi – Bondowoso – Jember, Jawa Timur",
    trail: "Jalur Kalibaru (Banyuwangi)",
    elevation: "3.344 MDPL",
    difficulty: "Sulit / Teknis",
    schedule: "Jadwal Segera Dibuka",
    duration: "3 Hari 2 Malam (3H2M)",
    price: "Mulai Rp2,65 juta",
    slotStatus: "Jadwal Segera Dibuka",
    isOpen: false,
    featured: false,
    image: "assets/images/raung.jpg",
    meetingPoint: "Stasiun Kalibaru / Banyuwangi / Basecamp Wonorejo Kalibaru",
    description: "Ekspedisi ikonik melintasi hutan tropis lebat menuju kaldera kering raksasa Gunung Raung, melewati Puncak Bendera, Tusuk Gigi, dan Jembatan Shiratal Mustaqim dengan pengaman tali menuju Puncak Sejati.",
    included: [
      "Transportasi lokal PP dari Stasiun Kalibaru menuju Basecamp Wonorejo & ojek basecamp ke Pos 1 PP (BBM, driver)",
      "Simaksi & perizinan pendakian resmi Gunung Raung jalur Kalibaru",
      "Guide spesialis jalur Raung & tim pengaman teknis",
      "Peralatan keselamatan panjat kelompok (tali kernmantel, seat harness, carabiner, figure of eight, helm standar)",
      "Porter tim untuk tenda, alat masak, dan logistik kelompok",
      "Tenda kapasitas 3–4 orang & perlengkapan masak tim",
      "Konsumsi penuh selama pendakian & air mineral",
      "Rumah singgah di basecamp sebelum/sesudah pendakian & P3K ekspedisi"
    ],
    excluded: [
      "Tiket kereta/pesawat dari kota asal menuju Kalibaru / Banyuwangi",
      "Perlengkapan pribadi (sepatu trekking grip kuat, sarung tangan tahan gesek, headlamp terang + baterai cadangan, jaket windproof, sleeping bag, matras)",
      "Porter pribadi, obat-obatan pribadi, dan makan di luar jadwal pendakian"
    ],
    itinerary: [
      { day: "Hari 1 — Kalibaru ke Camp Pos 7", detail: "07.00 WIB kumpul di Basecamp Kalibaru, briefing teknis penggunaan harness & pengecekan gear, ojek ke Pos 1, pendakian menuju area camp Pos 7, makan malam & istirahat." },
      { day: "Hari 2 — Summit Attack Puncak Sejati", detail: "01.30 WIB bangun & pasang harness, summit attack melewati Pos 8–9, Puncak Bendera, jalur tali Tusuk Gigi, dan Jembatan Shiratal Mustaqim menuju Puncak Sejati (3.344 MDPL), lalu turun kembali ke camp Pos 7." },
      { day: "Hari 3 — Turun ke Basecamp & Kepulangan", detail: "07.00 WIB sarapan & berkemas, turun ke Pos 1 dan ojek ke Basecamp Kalibaru, bersih-bersih, lalu pengantaran ke Stasiun Kalibaru." }
    ],
    requirements: [
      "Berpengalaman mendaki gunung, tidak memiliki fobia ketinggian ekstrem, dan membawa surat keterangan sehat.",
      "Wajib mengikuti seluruh instruksi teknis penggunaan pengaman tali dari tim pemandu."
    ],
    gear: [
      "Sarung tangan tahan gesek untuk jalur tali, sepatu trekking grip kuat",
      "Headlamp terang + baterai cadangan, jaket windproof, sleeping bag, matras",
      "Obat-obatan pribadi dan logistik air/camilan sesuai arahan tim"
    ]
  },
  {
    id: "argopuro",
    name: "Gunung Argopuro",
    category: "Overland Trip",
    location: "Probolinggo – Situbondo – Bondowoso – Jember, Jawa Timur",
    trail: "Lintas Jalur: Naik via Bremi (Probolinggo) – Turun via Baderan (Situbondo)",
    elevation: "3.088 MDPL",
    difficulty: "Sulit",
    schedule: "Jadwal Segera Dibuka",
    duration: "4 Hari 3 Malam (4H3M)",
    price: "Mulai Rp2,6 juta",
    slotStatus: "Jadwal Segera Dibuka",
    isOpen: false,
    featured: false,
    image: "assets/images/argopuro1/jpg",
    meetingPoint: "Stasiun Probolinggo / Terminal Bayuangga / Basecamp Bremi",
    description: "Petualangan lintas alam legendaris melintasi Suaka Margasatwa Dataran Tinggi Yang—menyusuri ketenangan Danau Taman Hidup, sabana luas Cikasur, Rawa Embik, hingga Puncak Rengganis dan Argopuro.",
    included: [
      "Transportasi penjemputan dari meeting point Probolinggo ke Basecamp Bremi dan pengantaran pulang dari Basecamp Baderan (BBM, driver)",
      "Simaksi lintas jalur Suaka Margasatwa Dataran Tinggi Yang (BKSDA)",
      "Guide ekspedisi berpengalaman & porter tim (tenda, peralatan masak, dan logistik kelompok)",
      "Tenda kapasitas 3–4 orang & peralatan masak ekspedisi",
      "Logistik makan penuh selama 4 hari pendakian & air mineral",
      "Rumah singgah di basecamp sebelum/sesudah pendakian & P3K lengkap"
    ],
    excluded: [
      "Transportasi dari kota asal menuju Probolinggo dan kepulangan dari Situbondo/Probolinggo",
      "Ojek jalur awal Bremi / jalur akhir Baderan (opsional jika tersedia)",
      "Perlengkapan pribadi (carrier 50–65L, sepatu trekking, pelindung pacet/gaiter, sleeping bag hangat, matras, jas hujan, headlamp)",
      "Porter pribadi & obat-obatan pribadi"
    ],
    itinerary: [
      { day: "Hari 1 — Bremi ke Danau Taman Hidup", detail: "07.30 WIB penjemputan di Probolinggo menuju Basecamp Bremi, registrasi simaksi & briefing, pendakian menuju Danau Taman Hidup (1.980 MDPL), camp & makan malam." },
      { day: "Hari 2 — Danau Taman Hidup ke Sabana Cikasur", detail: "07.00 WIB sarapan & berkemas, perjalanan lintas punggungan melewati Hutan Lumut dan Cemoro Lima menuju Sabana Cikasur (2.200 MDPL), camp & istirahat." },
      { day: "Hari 3 — Cikasur ke Rawa Embik & Summit", detail: "06.30 WIB menuju Rawa Embik (2.600 MDPL) untuk mendirikan camp, dilanjutkan summit attack sore ke Puncak Rengganis dan Puncak Argopuro (3.088 MDPL), lalu kembali ke camp Rawa Embik." },
      { day: "Hari 4 — Rawa Embik ke Baderan & Kepulangan", detail: "06.30 WIB sarapan & berkemas, perjalanan turun panjang menyusuri Sabana Lonjengan dan Mata Air menuju Basecamp Baderan, Situbondo, lalu pengantaran kepulangan." }
    ],
    requirements: [
      "Memiliki ketahanan fisik dan mental untuk perjalanan lintas alam multi-hari.",
      "Membawa surat keterangan sehat serta menjaga kelestarian satwa dan flora kawasan konservasi."
    ],
    gear: [
      "Carrier 50–65L, sepatu trekking teruji, pelindung pacet/gaiter",
      "Sleeping bag hangat, matras, jas hujan, headlamp, dan obat-obatan pribadi"
    ]
  },
  {
    id: "kerinci",
    name: "Gunung Kerinci",
    category: "Overland Trip",
    location: "Kabupaten Kerinci (Jambi) – Solok Selatan (Sumatera Barat)",
    trail: "Jalur Kersik Tuo (Kayu Aro, Kerinci, Jambi)",
    elevation: "3.805 MDPL",
    difficulty: "Sulit",
    schedule: "Jadwal Segera Dibuka",
    duration: "3 Hari 2 Malam (3H2M)",
    price: "Mulai Rp2,7 juta",
    slotStatus: "Jadwal Segera Dibuka",
    isOpen: false,
    featured: false,
    image: "assets/images/kerinci.jpg",
    meetingPoint: "Bandara Depati Parbo (Kerinci) / Basecamp Kersik Tuo (atau penyesuaian Padang)",
    description: "Menaklukkan gunung berapi tertinggi di Indonesia sekaligus atap Pulau Sumatera—menembus rimba Taman Nasional Kerinci Seblat hingga Puncak Indrapura.",
    included: [
      "Transportasi lokal dari meeting point Kerinci menuju Basecamp & Pintu Rimba Kersik Tuo PP (BBM, driver)",
      "Simaksi resmi Taman Nasional Kerinci Seblat (TNKS) & asuransi kawasan",
      "Guide lokal Kersik Tuo berpengalaman & porter tim (tenda, alat masak, dan logistik kelompok)",
      "Tenda kapasitas 3–4 orang & perlengkapan masak tim",
      "Konsumsi penuh selama di gunung & air mineral",
      "Homestay / basecamp istirahat sebelum dan sesudah pendakian di Kersik Tuo",
      "P3K standar ekspedisi & dokumentasi perjalanan"
    ],
    excluded: [
      "Tiket pesawat menuju Padang / Kerinci dan transportasi antarkota ke Kersik Tuo (kecuali disepakati)",
      "Perlengkapan pribadi (jaket tahan air & dingin, sepatu trekking anti-slip, gaiter, trekking pole, sleeping bag suhu dingin, matras, dry bag pakaian)",
      "Porter pribadi, obat-obatan pribadi, dan makan di luar program pendakian gunung"
    ],
    itinerary: [
      { day: "Hari 1 — Kersik Tuo ke Shelter 2 / Shelter 3", detail: "07.00 WIB sarapan di homestay Kersik Tuo, registrasi TNKS & briefing, menuju Pintu Rimba (1.800 MDPL), pendakian menembus hutan hujan tropis ke Shelter 2 / Shelter 3, camp & makan malam." },
      { day: "Hari 2 — Summit Attack Puncak Indrapura", detail: "03.30 WIB bangun & sarapan ringan, summit attack melewati jalur berbatu/pasir vulkanik menuju Puncak Indrapura (3.805 MDPL), menikmati panorama Sumatera, lalu turun kembali ke camp." },
      { day: "Hari 3 — Turun ke Kersik Tuo & Kepulangan", detail: "07.00 WIB sarapan & berkemas, perjalanan turun menuju Pintu Rimba dan dijemput ke homestay Kersik Tuo, bersih-bersih, makan siang, dan pengantaran kepulangan." }
    ],
    requirements: [
      "Kondisi fisik prima, berpengalaman mendaki gunung, dan membawa surat keterangan sehat.",
      "Mematuhi protokol keselamatan jalur hutan hujan tropis dan puncak aktif."
    ],
    gear: [
      "Jaket tahan air & angin, lapisan hangat, sepatu trekking anti-slip, gaiter, trekking pole",
      "Sleeping bag suhu dingin, matras, dry bag pakaian, headlamp, dan obat pribadi"
    ]
  }
];