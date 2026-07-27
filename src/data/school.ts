export const schoolInfo = {
  name: "SD Negeri Seruni",
  shortName: "SDN Seruni",
  tagline: "Menumbuhkan Cita-Cita Generasi Emas",
  description:
    "Sekolah dasar negeri terakreditasi A yang menyediakan lingkungan belajar aman, modern, dan berkarakter untuk membentuk siswa cerdas, berintegritas, dan siap masa depan.",
  founded: 1985,
  address: "Jl. Raya Seruni No. 123, Kecamatan Seruni, Kabupaten Hijau, Provinsi Berkah 12345",
  phone: "(021) 1234-5678",
  whatsapp: "+62 812-3456-7890",
  email: "info@sdnseruni.sch.id",
  hours: {
    weekday: "Senin – Jumat: 07.00 – 14.00 WIB",
    saturday: "Sabtu: 07.00 – 12.00 WIB",
  },
  accreditation: "A",
  social: {
    facebook: "#",
    instagram: "#",
    youtube: "#",
    whatsapp: "https://wa.me/6281234567890",
  },
};

export const navLinks = [
  { href: "#tentang", label: "Tentang" },
  { href: "#program", label: "Program" },
  { href: "#fasilitas", label: "Fasilitas" },
  { href: "#galeri", label: "Galeri" },
  { href: "#prestasi", label: "Prestasi" },
  { href: "#ppdb", label: "PPDB" },
  { href: "#kontak", label: "Kontak" },
] as const;

export const heroStats = [
  { value: 500, suffix: "+", label: "Siswa Aktif" },
  { value: 45, suffix: "+", label: "Guru" },
  { value: 98, suffix: "%", label: "Kelulusan" },
  { value: 25, suffix: "+", label: "Prestasi" },
] as const;

export const heroFloatCards = [
  { icon: "award" as const, label: "Akreditasi A", sub: "BAN-S/M" },
  { icon: "users" as const, label: "Guru Profesional", sub: "Bersertifikat" },
  { icon: "graduation" as const, label: "Kurikulum Merdeka", sub: "Nasional" },
  { icon: "trophy" as const, label: "Prestasi Nasional", sub: "2020–2025" },
] as const;

export const trustPartners = [
  { name: "Dinas Pendidikan", abbr: "Disdik" },
  { name: "Kurikulum Merdeka", abbr: "KM" },
  { name: "Akreditasi A", abbr: "BAN" },
  { name: "Merdeka Mengajar", abbr: "MM" },
  { name: "Pusat Prestasi", abbr: "Puspres" },
  { name: "Kampus Merdeka", abbr: "KMB" },
] as const;

export const aboutChecklist = [
  "Visi: Mencetak generasi cerdas, berkarakter, dan berdaya saing global",
  "Misi: Pembelajaran holistik berbasis Kurikulum Merdeka",
  "Karakter: Integritas, empati, tanggung jawab, dan kolaborasi",
  "Nilai: Keamanan, inklusivitas, dan keunggulan akademik",
] as const;

export const whyChooseUs = [
  {
    title: "Kurikulum Merdeka",
    description:
      "Pembelajaran mendalam yang menyesuaikan minat dan potensi setiap anak dengan asesmen formatif yang bermakna.",
    icon: "bookOpen" as const,
  },
  {
    title: "Guru Bersertifikat",
    description:
      "Tim pendidik profesional dengan sertifikasi nasional dan pelatihan berkelanjutan di bidang pedagogi modern.",
    icon: "userCheck" as const,
  },
  {
    title: "Lingkungan Aman",
    description:
      "Area sekolah terpantau, protokol keselamatan ketat, dan budaya peduli antar warga sekolah.",
    icon: "shield" as const,
  },
  {
    title: "Digital Learning",
    description:
      "Integrasi teknologi di kelas: lab komputer, platform digital, dan literasi media sejak dini.",
    icon: "monitor" as const,
  },
  {
    title: "Pengembangan Karakter",
    description:
      "Program karakter terstruktur: ibadah, gotong royong, kepemimpinan, dan kepedulian sosial.",
    icon: "heart" as const,
  },
  {
    title: "Komunikasi Orangtua",
    description:
      "Laporan perkembangan transparan, pertemuan rutin, dan kanal komunikasi yang mudah diakses.",
    icon: "messageCircle" as const,
  },
] as const;

export const bigStats = [
  { value: 850, suffix: "+", label: "Alumni" },
  { value: 45, suffix: "+", label: "Guru" },
  { value: 30, suffix: "+", label: "Prestasi" },
  { value: 15, suffix: "", label: "Ruang Kelas" },
  { value: 100, suffix: "%", label: "Internet" },
] as const;

export const programs = [
  {
    title: "Kurikulum Merdeka",
    description:
      "Proyek penguatan profil pelajar Pancasila, pembelajaran diferensiasi, dan asesmen autentik.",
    icon: "sparkles" as const,
    href: "#ppdb",
  },
  {
    title: "English Class",
    description:
      "Kelas bahasa Inggris komunikatif dengan native content dan aktivitas speaking harian.",
    icon: "languages" as const,
    href: "#ppdb",
  },
  {
    title: "Digital Learning",
    description:
      "Coding dasar, literasi digital, dan penggunaan tools kolaboratif untuk generasi digital.",
    icon: "cpu" as const,
    href: "#ppdb",
  },
  {
    title: "Tahfidz & Keagamaan",
    description:
      "Program tahfidz, pembiasaan ibadah, dan pendidikan akhlak yang menyentuh hati.",
    icon: "bookMarked" as const,
    href: "#ppdb",
  },
  {
    title: "Ekstrakurikuler",
    description:
      "Olahraga, seni, pramuka, sains club, dan robotik untuk mengembangkan bakat anak.",
    icon: "palette" as const,
    href: "#ppdb",
  },
  {
    title: "Pendidikan Karakter",
    description:
      "Pembiasaan nilai, leadership camp, dan program mentoring antar jenjang kelas.",
    icon: "star" as const,
    href: "#ppdb",
  },
] as const;

export const facilities = [
  {
    title: "Ruang Kelas Modern",
    description: "Kelas ber-AC, papan interaktif, dan layout fleksibel untuk pembelajaran aktif.",
    image:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80",
  },
  {
    title: "Perpustakaan",
    description: "Koleksi ribuan buku, sudut baca nyaman, dan program literasi mingguan.",
    image:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&q=80",
  },
  {
    title: "Laboratorium Sains",
    description: "Eksperimen sains aman dan menyenangkan untuk menumbuhkan rasa ingin tahu.",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80",
  },
  {
    title: "Lapangan Olahraga",
    description: "Fasilitas olahraga multifungsi untuk sepak bola, basket, dan senam.",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba6851?w=800&q=80",
  },
  {
    title: "Lab Komputer",
    description: "Perangkat modern dengan akses internet cepat untuk digital literacy.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80",
  },
  {
    title: "Ruang Seni & Musik",
    description: "Studio seni dan musik untuk mengekspresikan kreativitas siswa.",
    image:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&q=80",
  },
] as const;

export const galleryItems = [
  {
    id: 1,
    title: "Upacara Bendera",
    category: "Kegiatan",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80",
  },
  {
    id: 2,
    title: "Kelas Interaktif",
    category: "Classroom",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80",
  },
  {
    id: 3,
    title: "Festival Seni",
    category: "Event",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80",
  },
  {
    id: 4,
    title: "Juara Olimpiade",
    category: "Prestasi",
    image:
      "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=800&q=80",
  },
  {
    id: 5,
    title: "Praktikum Sains",
    category: "Classroom",
    image:
      "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=800&q=80",
  },
  {
    id: 6,
    title: "Outing Class",
    category: "Kegiatan",
    image:
      "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=800&q=80",
  },
  {
    id: 7,
    title: "Hari Anak Nasional",
    category: "Event",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80",
  },
  {
    id: 8,
    title: "Medali Emas Catur",
    category: "Prestasi",
    image:
      "https://images.unsplash.com/photo-1578269174936-2709b6aeb913?w=800&q=80",
  },
] as const;

export const galleryCategories = [
  "Semua",
  "Kegiatan",
  "Classroom",
  "Event",
  "Prestasi",
] as const;

export const testimonials = [
  {
    name: "Ibu Sari Wulandari",
    role: "Orang Tua Kelas 4",
    rating: 5,
    quote:
      "Anak saya jadi lebih percaya diri dan senang belajar. Komunikasi guru dengan orang tua sangat terbuka dan profesional.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    name: "Bapak Andi Pratama",
    role: "Orang Tua Kelas 2",
    rating: 5,
    quote:
      "Fasilitas lengkap, lingkungan aman, dan program karakter yang benar-benar terasa. Kami sangat merekomendasikan SDN Seruni.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  {
    name: "Ibu Maya Kusuma",
    role: "Orang Tua Kelas 6",
    rating: 5,
    quote:
      "Persiapan ke jenjang SMP sangat matang. Anak lulus dengan prestasi bagus dan kebiasaan belajar yang mandiri.",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
  },
  {
    name: "Bapak Rudi Hermawan",
    role: "Orang Tua Kelas 3",
    rating: 5,
    quote:
      "English class dan digital learning-nya modern tapi tetap ramah anak. Anak antusias berangkat sekolah setiap hari.",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
  },
] as const;

export const teachers = [
  {
    name: "Dra. Lestari Handayani, M.Pd.",
    role: "Kepala Sekolah",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
  },
  {
    name: "Ahmad Fauzi, S.Pd.",
    role: "Guru Kelas & Koordinator Kurikulum",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
  },
  {
    name: "Rina Melati, S.Pd.",
    role: "Guru Bahasa Inggris",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
  },
  {
    name: "Budi Santoso, S.Pd.",
    role: "Guru Olahraga & Ekskul",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
  },
] as const;

export const achievements = [
  {
    year: "2025",
    title: "Juara 1 Olimpiade Sains Kabupaten",
    description: "Tim sains SDN Seruni meraih medali emas tingkat kabupaten.",
  },
  {
    year: "2024",
    title: "Akreditasi A BAN-S/M",
    description: "Mempertahankan status akreditasi A dengan skor unggul.",
  },
  {
    year: "2024",
    title: "Juara 2 Festival Seni Provinsi",
    description: "Paduan suara dan tari tradisional meraih prestasi provinsi.",
  },
  {
    year: "2023",
    title: "Sekolah Penggerak",
    description: "Terpilih sebagai Sekolah Penggerak Kurikulum Merdeka.",
  },
  {
    year: "2022",
    title: "Adiwiyata Mandiri",
    description: "Penghargaan sekolah peduli dan berbudaya lingkungan.",
  },
] as const;

export const ppdbTimeline = [
  { step: "01", title: "Pendaftaran Online", desc: "Isi formulir PPDB melalui website atau datang ke sekolah." },
  { step: "02", title: "Verifikasi Berkas", desc: "Upload akta, KK, dan dokumen pendukung untuk diverifikasi." },
  { step: "03", title: "Observasi & Wawancara", desc: "Observasi kesiapan anak dan sesi kenalan dengan orang tua." },
  { step: "04", title: "Pengumuman & Daftar Ulang", desc: "Hasil seleksi diumumkan dan proses daftar ulang." },
] as const;

export const ppdbRequirements = [
  "Usia sesuai ketentuan PPDB tahun berjalan",
  "Fotokopi Akta Kelahiran",
  "Fotokopi Kartu Keluarga",
  "Pas foto berwarna 3×4 (2 lembar)",
  "Surat keterangan domisili (jika diperlukan)",
] as const;

export const faqs = [
  {
    q: "Kapan pendaftaran PPDB dibuka?",
    a: "PPDB dibuka setiap tahun ajaran baru, biasanya mulai bulan Januari–Juni. Informasi resmi akan diumumkan di website dan media sosial sekolah.",
  },
  {
    q: "Apakah ada biaya pendaftaran?",
    a: "Sebagai sekolah negeri, biaya mengikuti kebijakan pemerintah daerah. Rincian transparan disampaikan saat masa PPDB.",
  },
  {
    q: "Apakah sekolah menerima siswa pindahan?",
    a: "Ya, selama kuota tersedia dan dokumen pindahan lengkap. Silakan hubungi administrasi sekolah untuk prosesnya.",
  },
  {
    q: "Bagaimana sistem pembelajaran di SDN Seruni?",
    a: "Kami menerapkan Kurikulum Merdeka dengan pendekatan diferensiasi, proyek, dan asesmen autentik yang menumbuhkan profil pelajar Pancasila.",
  },
  {
    q: "Apakah ada program English dan digital?",
    a: "Ya. English Class dan Digital Learning adalah program unggulan yang terintegrasi dalam jadwal reguler dan ekstrakurikuler.",
  },
  {
    q: "Bagaimana komunikasi dengan orang tua?",
    a: "Melalui grup resmi, laporan berkala, meeting orang tua, dan kanal WhatsApp administrasi untuk keperluan mendesak.",
  },
  {
    q: "Apakah tersedia antar-jemput atau kantin?",
    a: "Kantin sehat beroperasi di area sekolah. Untuk transportasi, orang tua dapat berkoordinasi dengan komunitas orang tua setempat.",
  },
  {
    q: "Bagaimana keamanan lingkungan sekolah?",
    a: "Area terpantau, akses terkontrol, protokol darurat, dan budaya peduli keselamatan yang diajarkan kepada seluruh warga sekolah.",
  },
] as const;
