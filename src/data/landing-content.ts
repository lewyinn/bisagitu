export interface NavItem {
  label: string;
  href: string;
}

export interface ProblemCardItem {
  id: string;
  segmentTag: string;
  cardBg: string;
  accentBarColor: string;
  problemText: string;
  solutionText: string;
}

export interface ServiceCardItem {
  id: string;
  number: string;
  tag: string;
  tagStyle: string;
  numberColor: string;
  cardBg: string;
  titleColor: string;
  descColor: string;
  exampleColor: string;
  title: string;
  description: string;
  examples: string;
  comparison?: {
    beforeTitle: string;
    beforeDesc: string;
    afterTitle: string;
    afterDesc: string;
  };
  chips?: string[];
}

export interface ApproachCardItem {
  id: string;
  badge: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder?: string;
  audience: string;
  audienceColor: string;
  title: string;
  description: string;
  cardBg: string;
  titleColor: string;
  descColor: string;
  infoBoxBg: string;
  infoBoxBorder: string;
  dividerColor: string;
  labelColor: string;
  valueColor: string;
  rows: {
    label: string;
    value: string;
  }[];
  ctaLabel: string;
  ctaBg: string;
  ctaText: string;
  focusPreset: ProblemFocusOption;
}

export interface QualityGuaranteeItem {
  num: string;
  title: string;
  desc: string;
}

export interface QualityStageItem {
  label: string;
  badge: string;
  active: boolean;
}

export interface CaraKerjaStepItem {
  step: string;
  title: string;
  description: string;
}

export type FaqCategory =
  | "Semua Pertanyaan"
  | "Biaya dan Pembayaran"
  | "Waktu Pengerjaan"
  | "Garansi";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: Exclude<FaqCategory, "Semua Pertanyaan">;
  defaultOpen?: boolean;
}

export const PROBLEM_FOCUS_OPTIONS = [
  "Otomasi Kerja",
  "Kepercayaan Digital",
  "Aplikasi Tim",
  "Integrasi Khusus",
  "Belum Tahu",
] as const;

export type ProblemFocusOption = (typeof PROBLEM_FOCUS_OPTIONS)[number];

export interface BriefPresetDetail {
  focus: ProblemFocusOption;
  stageLabel: string;
}

export const SELECT_BRIEF_PRESET_EVENT = "bisagitu:select-brief-preset";

export const OFFICIAL_EMAIL = "hello@bisagitu.id";

const RAW_WHATSAPP_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? ""
).replace(/[^0-9]/g, "");

export const HAS_WHATSAPP_CONFIG = RAW_WHATSAPP_NUMBER.length >= 10;

export type ContactChannel = "whatsapp" | "email";

export interface ContactTarget {
  url: string;
  channel: ContactChannel;
  channelLabel: string;
}

export function buildContactTarget(
  message: string,
  subject = "Konsultasi Solusi Teknologi - BisaGitu Studio"
): ContactTarget {
  if (HAS_WHATSAPP_CONFIG) {
    return {
      url: `https://wa.me/${RAW_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      channel: "whatsapp",
      channelLabel: "WhatsApp",
    };
  }
  return {
    url: `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`,
    channel: "email",
    channelLabel: "Email Resmi",
  };
}

export function buildWhatsAppUrl(message: string): string {
  return buildContactTarget(message).url;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Beranda", href: "#beranda" },
  { label: "Masalah", href: "#masalah" },
  { label: "Layanan Kami", href: "#layanan" },
  { label: "Pendekatan", href: "#pendekatan" },
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "FAQ", href: "#faq" },
];

export const PROBLEM_CARDS: ProblemCardItem[] = [
  {
    id: "umkm",
    segmentTag: "PEBISNIS DAN UMKM",
    cardBg: "bg-[#FAF9F5]",
    accentBarColor: "bg-[#2E35F3]",
    problemText:
      "Kerja harian masih mengandalkan catatan kertas, rekap chat menumpuk, dan sulit memantau kondisi usaha secara cepat.",
    solutionText:
      "Kami rapikan alur pencatatan, hadirkan tampilan digital yang profesional, dan buat laporan usaha bisa dicek dalam hitungan detik.",
  },
  {
    id: "korporat",
    segmentTag: "PERUSAHAAN DAN KORPORAT",
    cardBg: "bg-[#EEF0FF]",
    accentBarColor: "bg-[#C7EC56]",
    problemText:
      "Data antar bagian terpisah di banyak file berbeda sehingga pimpinan lambat mengambil keputusan dan rawan selisih.",
    solutionText:
      "Kami satukan alur kerja antar divisi lewat teknologi modern yang saling terhubung, misalnya sistem operasional internal atau pengelola pelanggan.",
  },
  {
    id: "instansi",
    segmentTag: "INSTANSI DAN LAYANAN PUBLIK",
    cardBg: "bg-[#FEF3C7]",
    accentBarColor: "bg-[#141418]",
    problemText:
      "Alur pelayanan dan pengarsipan masih memakan waktu lama sehingga masyarakat atau anggota kesulitan memantau prosesnya.",
    solutionText:
      "Kami bangun portal layanan yang transparan, aman, dan ramah digunakan oleh berbagai kalangan usia.",
  },
];

export const SERVICE_CARDS: ServiceCardItem[] = [
  {
    id: "layanan-01",
    number: "01",
    tag: "SOLUSI OPERASIONAL",
    tagStyle: "bg-[#C7EC56] text-[#141418]",
    numberColor: "text-[#DBEAFE]",
    cardBg: "bg-[#2E35F3]",
    titleColor: "text-[#FFFFFF]",
    descColor: "text-[#E0E7FF]",
    exampleColor: "text-[#DBEAFE]",
    title: "Merapikan dan Mengotomasi Pekerjaan Harian",
    description:
      "Mengubah pekerjaan berulang yang lambat dan rawan salah hitung menjadi satu alur kerja digital yang berjalan otomatis dan mudah dipantau pimpinan.",
    comparison: {
      beforeTitle: "Tadinya Manual",
      beforeDesc: "Catat ulang berkali-kali dan rawan selisih.",
      afterTitle: "Jadi Otomatis",
      afterDesc: "Sekali input, seluruh laporan langsung ikut rapi.",
    },
    examples:
      "Contoh solusi yang bisa dibangun: Sistem Stok & Keuangan Terpadu, Kasir dan Gudang, Pencatatan Pelanggan, hingga Laporan Otomatis.",
  },
  {
    id: "layanan-02",
    number: "02",
    tag: "KEPERCAYAAN KLIEN",
    tagStyle: "bg-[#FFFFFF] border border-[#141418] text-[#141418]",
    numberColor: "text-[#2E35F3]",
    cardBg: "bg-[#EEF0FF]",
    titleColor: "text-[#141418]",
    descColor: "text-[#3F3F46]",
    exampleColor: "text-[#2E35F3]",
    title: "Membangun Wajah Digital yang Kredibel",
    description:
      "Membantu bisnis, organisasi, atau instansi tampil resmi dan meyakinkan agar calon klien maupun masyarakat mudah menemukan informasi Anda.",
    chips: [
      "Cepat Dibuka di HP",
      "Mudah Dicari di Google",
      "Edit Konten Mandiri",
    ],
    examples:
      "Contoh: Website Company Profile, Katalog Online, dan Portal Informasi.",
  },
  {
    id: "layanan-03",
    number: "03",
    tag: "AKSES DARI MANA SAJA",
    tagStyle: "bg-[#141418] text-[#C7EC56]",
    numberColor: "text-[#141418]",
    cardBg: "bg-[#FEF3C7]",
    titleColor: "text-[#141418]",
    descColor: "text-[#3F3F46]",
    exampleColor: "text-[#141418]",
    title: "Menghubungkan Tim Lapangan dan Pelanggan",
    description:
      "Solusi teknologi modern yang bisa dipakai langsung dari smartphone agar koordinasi di luar kantor tetap berjalan lancar dan data masuk seketika.",
    examples:
      "Contoh: Aplikasi Mobile Android dan iOS, Absensi Lapangan, dan Aplikasi Layanan.",
  },
  {
    id: "layanan-04",
    number: "04",
    tag: "RANCANGAN KHUSUS",
    tagStyle: "bg-[#C7EC56] border border-[#141418] text-[#141418]",
    numberColor: "text-[#2E35F3]",
    cardBg: "bg-[#FFFFFF]",
    titleColor: "text-[#141418]",
    descColor: "text-[#52525B]",
    exampleColor: "text-[#2E35F3]",
    title: "Menyatukan Sistem Lama dengan Teknologi Baru",
    description:
      "Punya alur kerja unik atau ingin menggabungkan sistem yang sudah ada dengan teknologi pintar terbaru? Semua bisa kami rancang sesuai kebutuhan spesifik Anda.",
    examples:
      "Contoh: Integrasi WhatsApp Otomatis, Sistem Antrean, dan Pemanfaatan AI Praktis.",
  },
];

export const APPROACH_CARDS: ApproachCardItem[] = [
  {
    id: "tahap-awal",
    badge: "TAHAP AWAL",
    badgeBg: "bg-[#EEF0FF]",
    badgeText: "text-[#2E35F3]",
    badgeBorder: "border border-[#2E35F3]",
    audience: "Untuk: Pebisnis Baru dan UMKM",
    audienceColor: "text-[#64646D]",
    title: "Solusi Cepat dan Tepat Sasaran",
    description:
      "Mengatasi 1 atau 2 kendala harian yang paling menyita waktu agar kerja langsung terasa ringan.",
    cardBg: "bg-[#FAF9F5]",
    titleColor: "text-[#141418]",
    descColor: "text-[#52525B]",
    infoBoxBg: "bg-[#FFFFFF]",
    infoBoxBorder: "border-[#E2DFD5]",
    dividerColor: "bg-[#ECEAE2]",
    labelColor: "text-[#2E35F3]",
    valueColor: "text-[#141418]",
    rows: [
      { label: "Fokus Utama", value: "Rapikan alur paling mendesak" },
      { label: "Kecepatan Rilis", value: "Bisa dipakai dalam hitungan minggu" },
      { label: "Kelebihan", value: "Ringan, praktis, dan ramah budget" },
    ],
    ctaLabel: "Diskusikan Masalah Awal",
    ctaBg: "bg-[#FFFFFF] hover:bg-[#F6F4EC]",
    ctaText: "text-[#141418]",
    focusPreset: "Otomasi Kerja",
  },
  {
    id: "tahap-bertumbuh",
    badge: "TAHAP BERTUMBUH",
    badgeBg: "bg-[#C7EC56]",
    badgeText: "text-[#141418]",
    audience: "Untuk: Perusahaan Berkembang dan Korporat",
    audienceColor: "text-[#DBEAFE]",
    title: "Menyatukan Kerja Antar Tim",
    description:
      "Menghubungkan data operasional lintas divisi atau cabang agar tidak ada lagi selisih informasi.",
    cardBg: "bg-[#2E35F3]",
    titleColor: "text-[#FFFFFF]",
    descColor: "text-[#E0E7FF]",
    infoBoxBg: "bg-[#1B21B8]",
    infoBoxBorder: "border-[#3F3F52]",
    dividerColor: "bg-[#38384A]",
    labelColor: "text-[#C7EC56]",
    valueColor: "text-[#FFFFFF]",
    rows: [
      { label: "Fokus Utama", value: "Semua tim bekerja di satu sistem" },
      { label: "Kontrol Akses", value: "Pembagian peran per jabatan jelas" },
      { label: "Kelebihan", value: "Siap bertambah fitur seiring ekspansi" },
    ],
    ctaLabel: "Rancang Sistem Terhubung",
    ctaBg: "bg-[#C7EC56] hover:bg-[#d3f46f]",
    ctaText: "text-[#141418]",
    focusPreset: "Integrasi Khusus",
  },
  {
    id: "skala-khusus",
    badge: "SKALA KHUSUS",
    badgeBg: "bg-[#C7EC56]",
    badgeText: "text-[#141418]",
    audience: "Untuk: Korporat Besar dan Instansi",
    audienceColor: "text-[#DBEAFE]",
    title: "Arsitektur Khusus dan Jangka Panjang",
    description:
      "Menjawab tantangan alur kompleks, integrasi dengan sistem lama, hingga layanan masyarakat luas.",
    cardBg: "bg-[#141418]",
    titleColor: "text-[#FFFFFF]",
    descColor: "text-[#E0E7FF]",
    infoBoxBg: "bg-[#1E1E26]",
    infoBoxBorder: "border-[#3F3F52]",
    dividerColor: "bg-[#38384A]",
    labelColor: "text-[#C7EC56]",
    valueColor: "text-[#FFFFFF]",
    rows: [
      { label: "Fokus Utama", value: "Dirancang khusus sesuai SOP resmi" },
      { label: "Keamanan", value: "Standar perlindungan data ketat" },
      { label: "Kelebihan", value: "Pendampingan penuh dan pemeliharaan" },
    ],
    ctaLabel: "Jadwalkan Diskusi Strategis",
    ctaBg: "bg-[#FFFFFF] hover:bg-[#F6F4EC]",
    ctaText: "text-[#141418]",
    focusPreset: "Integrasi Khusus",
  },
];

export const QUALITY_DEVICE_SPECS = {
  hp: [
    { label: "Navigasi Lapangan", value: "Nyaman Satu Tangan" },
    { label: "Input Data Cepat", value: "Foto & Scan Seketika" },
    { label: "Koneksi Hemat Kuota", value: "Ringan di Sinyal 4G" },
  ],
  laptop: [
    { label: "Tampilan Layar Lebar", value: "Tabel Multi-Kolom Rapi" },
    { label: "Rekap & Ekspor Data", value: "Unduh Excel & PDF 1 Klik" },
    { label: "Kontrol Akses Tim", value: "Terkunci Per Jabatan" },
  ],
};

export const QUALITY_STAGES: QualityStageItem[] = [
  { label: "Tahap 1: Masalah Utama Beres", badge: "AKTIF", active: true },
  { label: "Tahap 2: Tambah Otomasi Kerja", badge: "SIAP", active: true },
  { label: "Tahap 3: Sambung Banyak Tim", badge: "OPSIONAL", active: false },
];

export const QUALITY_GUARANTEES: QualityGuaranteeItem[] = [
  {
    num: "01",
    title: "Hak Milik Penuh di Tangan Anda",
    desc: "Sistem dan seluruh data jadi milik Anda.",
  },
  {
    num: "02",
    title: "Tanpa Biaya Tersembunyi",
    desc: "Semua rincian biaya disepakati di awal.",
  },
  {
    num: "03",
    title: "Garansi Bantuan Setelah Rilis",
    desc: "Tim kami siap bantu jika ada kendala.",
  },
];

export const CARA_KERJA_STEPS: CaraKerjaStepItem[] = [
  {
    step: "Langkah 01",
    title: "Ceritakan Kendala Usaha Apa Adanya",
    description:
      "Hubungi kami lewat WhatsApp atau form di bawah. Ceritakan alur kerja dan kendala yang paling sering bikin pusing.",
  },
  {
    step: "Langkah 02",
    title: "Terima Rancangan Solusi dan Biaya yang Jelas",
    description:
      "Kami buatkan gambaran alur solusi, perkiraan waktu selesai, dan rincian biaya yang jujur sebelum pengerjaan dimulai.",
  },
  {
    step: "Langkah 03",
    title: "Kami Bangun dan Dampingi Sampai Jalan",
    description:
      "Anda bisa memantau hasil kerja tiap minggu, lalu tim kami ajari cara pakainya sampai semua berjalan lancar.",
  },
];

export const FAQ_CATEGORIES: FaqCategory[] = [
  "Semua Pertanyaan",
  "Biaya dan Pembayaran",
  "Waktu Pengerjaan",
  "Garansi",
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Berapa lama proses pembuatan sebuah solusi digital?",
    answer:
      "Tergantung kompleksitas masalahnya. Untuk website profil rata-rata 1 sampai 2 minggu, sedangkan sistem operasional khusus (stok, kasir, pelanggan) atau aplikasi HP berkisar 3 sampai 8 minggu.",
    category: "Waktu Pengerjaan",
    defaultOpen: true,
  },
  {
    id: "faq-2",
    question: "Apakah harus langsung membayar penuh di awal proyek?",
    answer:
      "Tidak perlu. Pembayaran dilakukan bertahap sesuai progres pengerjaan (termin) yang disepakati di awal, sehingga arus kas usaha Anda tetap aman dan Anda bisa melihat hasilnya di setiap tahap.",
    category: "Biaya dan Pembayaran",
  },
  {
    id: "faq-3",
    question: "Bagaimana jika usaha saya masih UMKM dan awam soal IT?",
    answer:
      "Justru di situlah peran kami. Anda tidak perlu pusing memikirkan istilah teknis, server, atau koding. Cukup ceritakan alur kerja sehari-hari, dan kami yang menyusun solusi paling sederhana serta ramah budget untuk tim Anda.",
    category: "Biaya dan Pembayaran",
  },
  {
    id: "faq-4",
    question: "Bisakah teknologinya ikut cara kerja kantor kami sekarang?",
    answer:
      "Sangat bisa. Kami merancang sistem yang menyesuaikan kebiasaan dan SOP tim Anda di lapangan, bukan memaksa tim Anda mengubah seluruh cara kerja demi mengikuti aplikasi kaku.",
    category: "Waktu Pengerjaan",
  },
  {
    id: "faq-5",
    question: "Apakah sistem dan datanya jadi milik kami sepenuhnya?",
    answer:
      "Ya, 100% menjadi hak milik usaha atau instansi Anda. Seluruh data pelanggan, laporan operasional, dan akses penuh sistem diserahkan secara transparan tanpa biaya kunci tersembunyi.",
    category: "Garansi",
  },
  {
    id: "faq-6",
    question: "Apakah ada pendampingan dan garansi setelah sistem selesai?",
    answer:
      "Pasti ada. Setiap proyek dilengkapi sesi pelatihan pemakaian untuk tim Anda serta masa garansi penuh pasca-rilis untuk memastikan sistem berjalan stabil dan langsung membantu pekerjaan harian.",
    category: "Garansi",
  },
];
