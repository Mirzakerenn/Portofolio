import type { Award, Profile, Project, Skill, Trait } from "@/types/portfolio";

/*
  Sumber tunggal data portofolio.
  Aturan: jangan tampilkan NIM, akun demo, dokumen surat hak cipta, tiket DevFest,
  maupun screenshot yang memuat hash (responder_hash.png).
*/

export const profile: Profile = {
  name: "Mirza Suria Sahir",
  username: "Mirzakerenn",
  role: "Mahasiswa Teknik Informatika & vibe coder",
  tagline: "Belajar sambil membangun.",
  university: "Teknik Informatika, Universitas Pamulang",
  github: "https://github.com/Mirzakerenn",
  email: "mirzasuriasahir00@gmail.com",
  linkedin: "",
  location: "",
  portrait: "/portrait.png",
  interests:
    "Teknologi informasi (pengembangan web, data & AI, keamanan siber). Di luar komputer: musik dan gaming.",
  courses: [
    "Basis data",
    "Cloud computing",
    "Data mining",
    "Metode numerik",
    "Interaksi manusia & komputer",
    "Arsitektur perangkat lunak",
    "Jaringan & keamanan siber",
  ],
  hero: {
    headline: "Membangun ide jadi aplikasi.",
    subtext: "Mahasiswa Teknik Informatika & vibe coder — web, data, dan AI.",
    outlineText: "MIRZA SURIA SAHIR",
    primaryCta: { label: "Lihat Karya", href: "/work" },
    secondaryCta: { label: "Hubungi Saya" },
  },
};

export const skills: Skill[] = [
  {
    number: "01",
    title: "Vibe Coding",
    description: "Membangun aplikasi dengan bantuan AI, dari ide sampai deploy.",
  },
  {
    number: "02",
    title: "Pengembangan Web",
    description: "Next.js, React, Tailwind CSS.",
  },
  {
    number: "03",
    title: "Data & Machine Learning",
    description: "Python, scikit-learn, EDA, sistem rekomendasi.",
  },
  {
    number: "04",
    title: "Computer Vision",
    description: "Python & OpenCV.",
  },
  {
    number: "05",
    title: "Basis Data",
    description: "MySQL, SQL, perancangan ERD.",
  },
  {
    number: "06",
    title: "Jaringan & Keamanan (dasar)",
    description: "BIND9, Apache, lab pentest pribadi.",
  },
];

export const traits: Trait[] = [
  {
    title: "Vibe Coder",
    description: "Mengubah ide jadi aplikasi yang jalan, dengan AI sebagai rekan kerja.",
  },
  {
    title: "Pembelajar Mandiri",
    description: "Belajar lewat proyek nyata: dari lab keamanan sampai aplikasi sekolah.",
  },
  {
    title: "Musisi",
    description: "Bermain instrumen dan membuat cover vocal-and-guitar.",
  },
];

/** Tools yang benar-benar dipakai di proyek di atas. */
export const toolbox = [
  "Next.js",
  "React",
  "Preact",
  "Tailwind CSS",
  "Vite",
  "Python",
  "scikit-learn",
  "Streamlit",
  "OpenCV",
  "MySQL",
  "Firebase",
  "Kali Linux",
  "Nmap",
  "Hashcat",
  "BIND9",
  "Apache",
  "CapCut",
];

export const focusAreas = ["Web", "Data & AI", "Keamanan"];

export const projects: Project[] = [
  {
    slug: "oncoscan",
    title: "OncoScan",
    category: "technical",
    summary:
      "Aplikasi Streamlit untuk memprediksi tumor payudara ganas atau jinak.",
    description:
      "Aplikasi web interaktif yang memprediksi tumor payudara ganas (malignant) atau jinak (benign) dari 10 fitur hasil pengukuran inti sel, dilatih pada dataset Breast Cancer Wisconsin (Diagnostic). Mencakup EDA, PCA, evaluasi model (confusion matrix dan kurva ROC), serta unggah hasil lab (CSV/JSON) yang mengisi parameter secara otomatis. Akurasi 93,86% dan ROC-AUC 0,988.",
    tech: ["Python", "Streamlit", "scikit-learn", "Random Forest", "RobustScaler", "EDA", "PCA"],
    repo: "https://github.com/Mirzakerenn/oncoscan-streamlit",
    demo: "https://oncoscan-mirza.streamlit.app/",
    note: "Untuk tujuan edukasi, bukan alat diagnosis medis.",
    images: [
      { src: "/images/projects/oncoscan/beranda.webp", alt: "Beranda OncoScan: judul Deteksi Kanker Payudara dan kurva ROC", width: 1034, height: 655 },
      { src: "/images/projects/oncoscan/parameter.webp", alt: "Form parameter klinis dengan unggah hasil lab CSV dan slider 10 fitur", width: 1600, height: 792 },
      { src: "/images/projects/oncoscan/hasil-prediksi.webp", alt: "Hasil prediksi Jinak dengan probabilitas ganas 22,0%", width: 1600, height: 786 },
      { src: "/images/projects/oncoscan/performa-model.webp", alt: "Halaman performa model: metrik, confusion matrix, dan kurva ROC", width: 1600, height: 797 },
    ],
  },
  {
    slug: "deteksi-ekstraksi-fitur-koin",
    title: "Deteksi & Ekstraksi Fitur Koin",
    category: "technical",
    summary: "Web app deteksi, penghitungan, dan ekstraksi fitur koin dengan Python, Flask & OpenCV.",
    description:
      "KOIN.px: web app bertema pixel-art untuk mendeteksi dan menghitung koin dari foto. Alurnya enam tahap OpenCV: resize 600×600, grayscale dan Gaussian blur, Otsu thresholding, morfologi opening/closing, deteksi kontur, lalu ekstraksi fitur per koin (mean RGB, area, perimeter, aspect ratio, circularity). Hasil tampil per tahap dengan zoom, tabel yang bisa difilter dan diurutkan, serta ekspor CSV dan JSON.",
    tech: ["Python", "Flask", "OpenCV", "Otsu thresholding", "Morfologi", "Kontur", "HTML/CSS/JS"],
    repo: "https://github.com/Mirzakerenn/coin-detection",
    images: [
      { src: "/images/projects/deteksi-ekstraksi-fitur-koin/beranda.webp", alt: "KOIN.px: halaman unggah gambar untuk deteksi dan penghitungan koin", width: 1600, height: 802 },
      { src: "/images/projects/deteksi-ekstraksi-fitur-koin/pipeline.webp", alt: "Enam tahap pipeline OpenCV: RGB asli, preprocessing, Otsu, morfologi, koin terdeteksi, ringkasan fitur", width: 1600, height: 805 },
      { src: "/images/projects/deteksi-ekstraksi-fitur-koin/tabel.webp", alt: "Tabel rincian fitur per koin: area, perimeter, aspect ratio, circularity, mean RGB", width: 1600, height: 798 },
    ],
  },
  {
    slug: "lab-jaringan-keamanan",
    title: "Lab Jaringan & Keamanan",
    category: "technical",
    badge: "Learning Project",
    summary:
      "Lab pentest pribadi yang terisolasi, plus konfigurasi BIND9 DNS & Apache HTTP.",
    description:
      "Laporan pentest di lab pribadi: Kali Linux (VM) terhadap komputer Windows 10 milik sendiri di jaringan terisolasi. Alurnya mencakup fingerprinting SMB (NetExec), pemindaian port (Nmap), LLMNR/NBT-NS poisoning (Responder), dan percobaan cracking hash (Hashcat), disertai analisis dan rekomendasi perbaikan. Dilengkapi konfigurasi BIND9 DNS dan Apache HTTP.",
    tech: ["Kali Linux", "NetExec", "Nmap", "Responder", "Hashcat", "BIND9", "Apache"],
    repo: "https://github.com/Mirzakerenn/pentest-home-lab",
    note: "Seluruh aktivitas dilakukan di lab pribadi yang terisolasi untuk edukasi. Tidak ada sistem pihak ketiga yang terlibat.",
    images: [
      {
        src: "/images/projects/lab-jaringan-keamanan/enum4linux.webp",
        alt: "Terminal Kali Linux menampilkan hasil enumerasi enum4linux terhadap komputer target di lab",
        width: 1600,
        height: 900,
        group: "Dokumentasi lab",
      },
      {
        src: "/images/projects/lab-jaringan-keamanan/ntlmrelayx.webp",
        alt: "Terminal Kali Linux menjalankan ntlmrelayx; percobaan relay gagal karena target tidak rentan",
        width: 1600,
        height: 900,
        group: "Dokumentasi lab",
      },
    ],
  },
  {
    slug: "moodtune-ai",
    title: "MoodTune AI",
    category: "technical",
    summary: "Web app rekomendasi lagu berbasis mood.",
    description:
      "Asisten rekomendasi lagu: pilih preset atau ketik suasana yang diinginkan, lalu MoodTune merekomendasikan lagu dari 24 lagu beserta penjelasan skornya. Memakai dua metode, Weighted Scoring dan Cosine Similarity, dengan tabel perbandingan peringkat sebelum dan sesudah ganti metode.",
    tech: ["React", "Vite", "Tailwind CSS", "GSAP", "Weighted Scoring", "Cosine Similarity"],
    repo: "https://github.com/Mirzakerenn/moodtune-ai",
    images: [
      { src: "/images/projects/moodtune-ai/rekomendasi.webp", alt: "MoodTune AI: asisten rekomendasi, pengaturan Weighted Scoring, dan Top 5 rekomendasi lagu", width: 1600, height: 791 },
    ],
  },
  {
    slug: "sik-kharisma",
    title: "SIK-Kharisma",
    category: "technical",
    summary:
      "Sistem informasi pencatatan pelanggaran siswa untuk SMKS Kharisma Panongan.",
    description:
      "Aplikasi web untuk mendigitalkan pencatatan dan penelusuran data pelanggaran siswa di SMKS Kharisma Panongan, Kabupaten Tangerang: poin dihitung otomatis, ada peringatan ambang Surat Peringatan, dan surat dapat dicetak langsung dari aplikasi. Dikembangkan tim 11 orang lewat program Pengabdian kepada Masyarakat Prodi Teknik Informatika S-1 Universitas Pamulang, diumumkan pertama kali pada 8 Oktober 2026. Hak Cipta terdaftar sebagai Program Komputer, No. Pencatatan 001608884.",
    tech: ["Preact", "Vite", "Tailwind CSS", "Firebase Auth", "Cloud Firestore", "Firebase Hosting"],
    repo: "https://github.com/Mirzakerenn/sikesiswaan",
    demo: "https://sik-kharisma-demo.web.app",
    note: "Demo memakai data fiktif.",
    images: [
      {
        src: "/images/projects/sik-kharisma/dashboard.webp",
        alt: "Dashboard SIK-Kharisma: ringkasan kasus bulan ini, status SP, dan siswa dengan poin tertinggi",
        width: 1600,
        height: 788,
        group: "Tampilan aplikasi (data demo fiktif)",
      },
      {
        src: "/images/projects/sik-kharisma/kasus.webp",
        alt: "Halaman Data Kasus dengan pencarian, filter, dan daftar pelanggaran beserta poinnya",
        width: 1600,
        height: 790,
        group: "Tampilan aplikasi (data demo fiktif)",
      },
      {
        src: "/images/projects/sik-kharisma/siswa.webp",
        alt: "Direktori data siswa dengan status Surat Peringatan dan akumulasi poin",
        width: 1600,
        height: 785,
        group: "Tampilan aplikasi (data demo fiktif)",
      },
      {
        src: "/images/projects/sik-kharisma/pkm-tim.webp",
        alt: "Tim pengembang di depan layar judul kegiatan Pengabdian kepada Masyarakat di SMKS Kharisma Panongan",
        width: 1600,
        height: 1200,
        group: "Dokumentasi PKM",
      },
      {
        src: "/images/projects/sik-kharisma/pkm-penyuluhan.webp",
        alt: "Presentasi sistem informasi pencatatan pelanggaran siswa di hadapan guru dan siswa",
        width: 1600,
        height: 1200,
        group: "Dokumentasi PKM",
      },
      {
        src: "/images/projects/sik-kharisma/pkm-peserta.webp",
        alt: "Foto bersama tim, guru, dan siswa peserta kegiatan di SMKS Kharisma Panongan",
        width: 1600,
        height: 1200,
        group: "Dokumentasi PKM",
      },
    ],
  },
  {
    slug: "video-audio-cover",
    title: "Video & Audio Cover",
    category: "digital",
    summary: "Cover vocal-and-guitar yang diedit di CapCut.",
    description:
      "Rekaman cover vocal-and-guitar, dari perekaman sampai penyuntingan video dan audio di CapCut.",
    tech: ["CapCut", "Editing video", "Editing audio"],
    link: "https://www.threads.com/@mrzsrhr",
    linkLabel: "Lihat di Threads",
    images: [
      { src: "/images/projects/video-audio-cover/penampilan.webp", alt: "Penampilan membawakan cover lagu dengan gitar akustik", width: 666, height: 374 },
    ],
  },
];

export const awards: Award[] = [
  // Sertifikasi
  {
    id: "cisco-cybersecurity",
    group: "sertifikasi",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "19 Juli 2026",
    url: "https://drive.google.com/file/d/1Ep8SkZSSsUDr7mZaIJGYPAmZtB8Tjt5Z/view",
    images: [],
  },
  {
    id: "ibm-da0101en",
    group: "sertifikasi",
    title: "Data Analysis with Python (DA0101EN)",
    issuer: "IBM Cognitive Class",
    date: "17 Juli 2026",
    url: "https://drive.google.com/file/d/1wTGlROu29YCZTMcs317XNa5VtBC157kg/view",
    verifyUrl:
      "https://courses.cognitiveclass.ai/certificates/6a67f3b827064db18d40fb1c280932bc",
    images: [],
  },
  // Kekayaan intelektual
  {
    id: "hak-cipta-sik-kharisma",
    group: "kekayaan-intelektual",
    title: "Surat Pencatatan Ciptaan (Hak Cipta) — Program Komputer",
    issuer: "Kementerian Hukum RI",
    date: "Permohonan 10 November 2026",
    note: "No. Pencatatan 001608884 (SIK-Kharisma).",
    images: [],
  },
  // Seminar & workshop
  {
    id: "seminar-nasional-ethical-ai",
    group: "seminar",
    title:
      "Seminar Nasional — Empowering 21st Century Digital Talents: Professional Discipline for Ethical Artificial Intelligence and Critical Thinking in Informatics",
    issuer: "Prodi Teknik Informatika S1, Universitas Pamulang",
    date: "11 Juni 2026",
    url: "https://drive.google.com/file/d/1PezVkaEE4TvK1_hvpBpIEpNAw4TbHovw/view",
    images: [],
  },
  {
    id: "seminar-beyond-technical-skills",
    group: "seminar",
    title:
      "Seminar — Beyond Technical Skills: Leadership, Creativity, and Digital Personal Branding in the Era of Artificial Intelligence",
    issuer: "Prodi Teknik Informatika S1, Universitas Pamulang",
    date: "18 Desember 2025",
    url: "https://drive.google.com/file/d/1ljqFTz4ucACJrpFv_h8Die1mt1u_Qbv5/view",
    images: [],
  },
  {
    id: "devfest-jakarta-2025",
    group: "seminar",
    title: "Peserta — DevFest Jakarta 2025",
    issuer: "Google Developer Groups Jakarta, BRIN Thamrin (Gedung BJ Habibie)",
    date: "30 November 2025",
    note: "Konferensi komunitas developer Google di Jakarta, bersama teman-teman satu kampus.",
    images: [
      {
        src: "/images/awards/devfest-jakarta-2025/grup.webp",
        alt: "Foto bersama peserta di depan latar DevFest Jakarta 2025",
        width: 1280,
        height: 960,
      },
      {
        src: "/images/awards/devfest-jakarta-2025/photobooth.webp",
        alt: "Hasil photobooth DevFest Jakarta 2025, 30 November 2025",
        width: 1600,
        height: 1066,
      },
    ],
  },
  {
    id: "seminar-web-development",
    group: "seminar",
    title: "Seminar Web Development dan Pengembangan Karier Programmer",
    issuer: "Universitas Pamulang",
    date: "2025",
    url: "https://drive.google.com/file/d/1ufY7KQXzJJzVfowflC3Gs6Kk4RlRQoY_/view",
    images: [],
  },
  {
    id: "workshop-kompetensi-ai",
    group: "seminar",
    title: "Workshop Peningkatan Kompetensi Penggunaan Artificial Intelligence",
    issuer: "Universitas Pamulang",
    date: "2024",
    url: "https://drive.google.com/file/d/1uVg9388a2qpjbeKXr3R-k-soVtEo5DH8/view",
    images: [],
  },
  {
    id: "seminar-ai-smart-solution",
    group: "seminar",
    title: "Seminar Artificial Intelligence as Smart Solution for Indonesia's Future",
    issuer: "Universitas Pamulang",
    date: "2024",
    url: "https://drive.google.com/file/d/1ugLlcTRr6lroD0hSuqSMeucGlQ1_XlKq/view",
    images: [],
  },
  {
    id: "workshop-fuzzy-logic",
    group: "seminar",
    title: "Workshop Fuzzy Logic dalam Pengembangan AI (Java & Python)",
    url: "https://drive.google.com/file/d/1uTTdWgNbsfSmQxFUkAEAxElo-QgSs91_/view",
    images: [],
  },
  {
    id: "pkm-smks-kharisma",
    group: "pengabdian",
    title: "PKM — Sistem Informasi Pencatatan Pelanggaran Siswa Berbasis Web",
    issuer: "SMKS Kharisma Panongan",
    date: "8 Oktober 2026",
    note: "Penyuluhan dan pengenalan aplikasi SIK-Kharisma kepada guru dan siswa.",
    images: [
      { src: "/images/projects/sik-kharisma/pkm-tim.webp", alt: "Tim pengembang di depan layar judul kegiatan Pengabdian kepada Masyarakat di SMKS Kharisma Panongan", width: 1600, height: 1200 },
      { src: "/images/projects/sik-kharisma/pkm-penyuluhan.webp", alt: "Presentasi sistem informasi pencatatan pelanggaran siswa di hadapan guru dan siswa", width: 1600, height: 1200 },
      { src: "/images/projects/sik-kharisma/pkm-peserta.webp", alt: "Foto bersama tim, guru, dan siswa peserta kegiatan", width: 1600, height: 1200 },
    ],
  },
];

export const awardGroupLabels: Record<Award["group"], string> = {
  sertifikasi: "Sertifikasi",
  "kekayaan-intelektual": "Kekayaan Intelektual",
  seminar: "Seminar & Workshop",
  pengabdian: "Pengabdian Masyarakat",
};

/** Metrik dihitung dari data agar selalu konsisten (8 proyek, 10 sertifikat/seminar/pelatihan). */
export const metrics = [
  { value: projects.length, label: "Proyek" },
  { value: awards.filter((a) => a.group !== "pengabdian").length, label: "Sertifikat, seminar & pelatihan" },
  { value: focusAreas.length, label: "Fokus (Web, Data & AI, Keamanan)" },
];
