import type { StaticImageData } from "next/image";
import bimbelCover from "@/assets/portfolio/bimbel-cover.png";
import bimbelDashboard from "@/assets/portfolio/bimbel-dashboard.png";
import bimbelTentang from "@/assets/portfolio/bimbel-tentang.png";
import bimbelMobile from "@/assets/portfolio/bimbel-mobile.png";
import sereinCover from "@/assets/portfolio/serein-cover.png";
import sereinMobile from "@/assets/portfolio/serein-mobile.webp";
import sereinWebMobile from "@/assets/portfolio/serein-web-mobile.png";
import sereinLandingMobile from "@/assets/portfolio/serein-landing-mobile.png";

export interface Shot {
  image: StaticImageData;
  alt: string;
  caption: string;
  position?: string;
}

export interface Project {
  slug: string;
  name: string;
  metaTitle: string;
  tags: string[];
  cover: StaticImageData;
  coverAlt: string;
  coverBg: string;
  cardDescription: string;
  heading: string;
  intro: string;
  liveUrl: string;
  liveLabel: string;
  summary: [string, string][];
  tech: string[];
  heroAlt: string;
  challenge: { title: string; text: string };
  solution: { title: string; text: string };
  featuresTitle: string;
  features: { title: string; text: string }[];
  galleryTitle: string;
  gallery:
    | { kind: "web"; shots: Shot[]; mobile: { title: string; text: string; image: StaticImageData; alt: string } }
    | { kind: "mobile"; shots: Shot[] };
  statsTitle: string;
  stats: { value: string; label: string }[];
  ctaTitle: string;
  next: string;
}

export const PROJECTS: Project[] = [
  {
    slug: "bimbel-cendekia",
    name: "Bimbel Cendekia",
    metaTitle: "Bimbel Cendekia: Website Bimbel & Ujian CBT Online | Portofolio BisaGitu",
    tags: ["Website", "Aplikasi web", "Ujian CBT"],
    cover: bimbelCover,
    coverAlt: "Website Bimbel Cendekia, platform bimbel dan ujian CBT online buatan BisaGitu",
    coverBg: "bg-[#E6E7FD]",
    cardDescription:
      "Website bimbel dan aplikasi ujian CBT online dengan bank soal, ujian anti-curang, peringkat siswa, dan laporan nilai. Situs demo dari platform Taktika.",
    heading: "Bimbel Cendekia, website bimbel & ujian CBT online",
    intro:
      "Website dan aplikasi web untuk bimbingan belajar: landing page yang kontennya diatur sendiri, bank soal, ujian berbasis komputer (CBT) dengan anti-curang, sampai peringkat dan laporan nilai siswa. Bimbel Cendekia adalah situs demo dari Taktika, platform bimbel buatan BisaGitu.",
    liveUrl: "https://bimbel-cendikia.bisagitu.com",
    liveLabel: "Kunjungi website",
    summary: [
      ["Proyek", "Taktika (situs demo)"],
      ["Bidang", "Pendidikan & bimbel"],
      ["Platform", "Website & aplikasi web"],
      ["Tahun", "2026"],
    ],
    tech: ["Go", "React", "TypeScript", "PostgreSQL", "Redis", "Tailwind CSS"],
    heroAlt: "Halaman beranda website Bimbel Cendekia dengan judul Belajar Terarah, Siap Hadapi Ujian",
    challenge: {
      title: "Ujian bimbel butuh sistem yang adil dan mudah dipantau",
      text: "Bimbel perlu menyiapkan siswa menghadapi TKA dengan latihan rutin. Tanpa sistem, soal tersebar di banyak berkas, ujian mudah dicurangi, dan nilai siswa harus direkap manual oleh pemilik dan guru.",
    },
    solution: {
      title: "Satu platform dari landing page sampai rapor siswa",
      text: "BisaGitu membangun Taktika: landing page dengan CMS, bank soal empat tipe lengkap dengan rumus dan gambar, ujian CBT bertoken dengan mode layar penuh anti-curang, peringkat mingguan dan bulanan, serta ekspor laporan ke Excel dan PDF.",
    },
    featuresTitle: "Fitur aplikasi bimbel dan ujian online yang kami bangun.",
    features: [
      {
        title: "Ujian CBT anti-curang",
        text: "Timer mengikuti server, jawaban tersimpan otomatis, dan pindah tab atau keluar layar penuh dihitung sebagai pelanggaran.",
      },
      {
        title: "Bank soal 4 tipe",
        text: "Pilihan ganda, pilihan ganda kompleks, benar/salah, dan benar/salah kompleks, dengan rumus, gambar, dan import dari Word.",
      },
      {
        title: "Peringkat & laporan nilai",
        text: "Analisis butir soal, perbandingan antarkelas, peringkat mingguan dan bulanan, serta ekspor rapor ke Excel atau PDF.",
      },
    ],
    galleryTitle: "Tampilan website & dashboard",
    gallery: {
      kind: "web",
      shots: [
        {
          image: bimbelDashboard,
          alt: "Dashboard pemilik bimbel dengan statistik siswa, grafik partisipasi ujian, dan rata-rata nilai per mapel",
          caption: "Dashboard pemilik bimbel",
          position: "object-left-top",
        },
        {
          image: bimbelTentang,
          alt: "Bagian Tentang Bimbel Cendekia dengan foto pengajar dan daftar keunggulan",
          caption: "Halaman Tentang di website",
          position: "object-top",
        },
      ],
      mobile: {
        title: "Rapi di HP",
        text: "Website bimbel tampil responsif di layar HP, karena sebagian besar orang tua dan siswa membukanya dari ponsel.",
        image: bimbelMobile,
        alt: "Website Bimbel Cendekia di layar HP",
      },
    },
    statsTitle: "Sorotan platform Taktika.",
    stats: [
      { value: "4 peran", label: "Super Admin, Owner, Guru, dan Siswa dengan hak akses masing-masing" },
      { value: "4 tipe soal", label: "termasuk pilihan ganda kompleks sesuai format TKA" },
      { value: "2 format", label: "ekspor Excel dan PDF untuk peringkat, analisis soal, dan rapor" },
    ],
    ctaTitle: "Butuh website bimbel atau aplikasi ujian online?",
    next: "serein",
  },
  {
    slug: "serein",
    name: "Serein",
    metaTitle: "Serein: Aplikasi Keuangan & Invoice Android dan Web | Portofolio BisaGitu",
    tags: ["Aplikasi mobile", "Aplikasi web", "Android"],
    cover: sereinCover,
    coverAlt: "Dashboard aplikasi keuangan Serein buatan BisaGitu",
    coverBg: "bg-[#EEF8C8]",
    cardDescription:
      "Aplikasi keuangan dan invoice untuk web dan Android: catat transaksi, pantau saldo semua rekening, proyeksi arus kas, dan tagih klien lewat invoice PDF.",
    heading: "Serein, aplikasi keuangan & invoice",
    intro:
      "Aplikasi web dan Android untuk mencatat keuangan personal dan bisnis di satu tempat: saldo semua rekening, proyeksi arus kas, invoice klien, langganan, sampai to-do harian. Aplikasi Android-nya dipakai untuk catat transaksi cepat dan menerima pengingat tagihan.",
    liveUrl: "https://serein.bisagitu.com",
    liveLabel: "Coba demo Serein",
    summary: [
      ["Proyek", "Produk BisaGitu"],
      ["Bidang", "Keuangan & produktivitas"],
      ["Platform", "Web & Android"],
      ["Tahun", "2026"],
    ],
    tech: ["Flutter", "Go", "Vue 3", "PostgreSQL", "Firebase"],
    heroAlt: "Dashboard keuangan Serein dengan kartu saldo, pemasukan, pengeluaran, dan grafik proyeksi arus kas",
    challenge: {
      title: "Uang pribadi, bisnis, dan tagihan klien tercecer",
      text: "Freelancer dan pemilik usaha jasa sering mencatat uang pribadi dan bisnis di spreadsheet terpisah, lalu lupa menagih invoice yang jatuh tempo. Akibatnya, kondisi keuangan tidak pernah benar-benar jelas.",
    },
    solution: {
      title: "Satu aplikasi untuk uang, invoice, dan pekerjaan",
      text: "Serein menggabungkan buku keuangan personal dan bisnis, invoice yang terhubung ke project dan tercatat sebagai pemasukan, proyeksi arus kas 30, 60, dan 90 hari, serta to-do harian. Aplikasi Android mengirim push notification untuk tagihan dan transaksi yang perlu dikonfirmasi.",
    },
    featuresTitle: "Fitur aplikasi keuangan yang kami bangun.",
    features: [
      {
        title: "Catat cepat dari HP",
        text: "Catat pemasukan, pengeluaran, atau transfer beserta foto struk dalam hitungan detik langsung dari aplikasi Android.",
      },
      {
        title: "Invoice & pajak otomatis",
        text: "Buat quotation dan invoice dengan pajak dinamis, unduh PDF, lalu bagikan lewat WhatsApp atau link publik.",
      },
      {
        title: "Proyeksi arus kas",
        text: "Lihat perkiraan saldo 30, 60, dan 90 hari ke depan dari jadwal transaksi rutin dan tagihan yang akan datang.",
      },
    ],
    galleryTitle: "Tampilan aplikasi di HP",
    gallery: {
      kind: "mobile",
      shots: [
        {
          image: sereinMobile,
          alt: "Beranda aplikasi Android Serein dengan kartu saldo, pemasukan, pengeluaran, dan transaksi terbaru",
          caption: "Beranda aplikasi Android",
        },
        {
          image: sereinWebMobile,
          alt: "Dashboard web Serein di layar HP dengan saldo semua akun",
          caption: "Dashboard web di HP",
        },
        {
          image: sereinLandingMobile,
          alt: "Halaman depan Serein di layar HP",
          caption: "Halaman depan Serein",
        },
      ],
    },
    statsTitle: "Sorotan aplikasi Serein.",
    stats: [
      { value: "3 dashboard", label: "Overview, Personal, dan Bisnis dalam satu akun" },
      { value: "90 hari", label: "proyeksi arus kas ke depan dari jadwal transaksi" },
      { value: "2 platform", label: "aplikasi web dan Android yang memakai data yang sama" },
    ],
    ctaTitle: "Butuh aplikasi Android dan web seperti ini?",
    next: "bimbel-cendekia",
  },
];

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}
