export interface NavItem {
  label: string;
  href: string;
}

export interface PromiseItem {
  title: string;
  description: string;
  iconBg: string;
  iconColor: string;
}

export interface CaraKerjaStepItem {
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const OFFICIAL_EMAIL = "hello@bisagitu.com";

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

/** WhatsApp bila nomor tersedia di env, selain itu email resmi. */
export function buildContactTarget(
  message: string,
  subject = "Konsultasi Proyek - BisaGitu Studio"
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
    channelLabel: "Email",
  };
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Untuk Siapa", href: "#untuk-siapa" },
  { label: "Layanan", href: "#layanan" },
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "FAQ", href: "#faq" },
];

export const BUILD_TYPES: string[] = [
  "Website",
  "Aplikasi Web",
  "Aplikasi Android",
  "Aplikasi iOS",
  "Toko Online",
  "Dashboard",
  "Sistem Internal",
  "API & Integrasi",
  "MVP Startup",
  "Ide Anda berikutnya",
];

export const CARA_KERJA_STEPS: CaraKerjaStepItem[] = [
  {
    title: "Ceritakan ide atau kebutuhannya",
    description: "Lewat chat atau telepon, gratis dan tanpa istilah teknis.",
  },
  {
    title: "Terima rancangan dan biaya",
    description: "Fitur, alur, waktu, dan biaya jelas sebelum mulai.",
  },
  {
    title: "Dibangun, diuji, lalu dirilis",
    description:
      "Pantau progres tiap minggu dan coba versi demonya, lalu kami bantu rilis dan ajari cara pakainya.",
  },
];

export const PROMISES: PromiseItem[] = [
  {
    title: "Hak milik penuh",
    description: "Sistem dan seluruh datanya jadi milik Anda.",
    iconBg: "bg-[#C7EC56]",
    iconColor: "#141418",
  },
  {
    title: "Tanpa biaya tersembunyi",
    description: "Rincian biaya disepakati di awal.",
    iconBg: "bg-[#2E35F3]",
    iconColor: "#FFFFFF",
  },
  {
    title: "Garansi jelas",
    description:
      "3 bulan untuk jasa pembuatan, atau penuh selama langganan tahunan aktif.",
    iconBg: "bg-[#141418]",
    iconColor: "#C7EC56",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Software seperti apa yang bisa dibuat?",
    answer:
      "Website, aplikasi web, aplikasi Android dan iOS, sistem internal, sampai integrasi antar sistem. Kalau belum yakin bentuknya, ceritakan saja idenya dan kita tentukan bareng.",
  },
  {
    id: "faq-2",
    question: "Berapa lama pengerjaannya?",
    answer:
      "Tergantung ukuran proyeknya. Website sederhana sekitar 1–2 minggu, aplikasi web atau mobile biasanya beberapa minggu sampai beberapa bulan. Perkiraannya disampaikan bersama rancangan.",
  },
  {
    id: "faq-3",
    question: "Harus bayar penuh di awal?",
    answer:
      "Tidak. Pembayaran bertahap sesuai progres yang disepakati di awal.",
  },
  {
    id: "faq-4",
    question: "Saya awam soal IT. Tetap bisa?",
    answer:
      "Bisa. Ceritakan apa yang ingin dicapai, kami yang menerjemahkannya jadi fitur dan solusi paling sederhana.",
  },
  {
    id: "faq-5",
    question: "Sistem dan datanya milik siapa?",
    answer:
      "Milik Anda sepenuhnya. Akses dan seluruh data diserahkan penuh ke Anda.",
  },
  {
    id: "faq-6",
    question: "Bagaimana garansinya?",
    answer:
      "Setiap proyek termasuk pelatihan pemakaian. Garansi penuh berlaku selama langganan tahunan (hosting dan domain) aktif, atau 3 bulan untuk jasa pembuatan saja. Setelah itu, perbaikan dikenai biaya yang kami sampaikan sebelum dikerjakan.",
  },
];
