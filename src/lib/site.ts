export const SITE_URL = "https://bisagitu.com";

export const SITE_NAME = "BisaGitu Studio";

export const OFFICIAL_EMAIL = "hello@bisagitu.com";

export const WHATSAPP_NUMBER = "6285841980449";

const WHATSAPP_MESSAGE = "Halo BisaGitu Studio, saya ingin diskusi soal proyek website atau aplikasi.";

export const WHATSAPP_URL = WHATSAPP_NUMBER
  ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
  : null;

export const NAV_ITEMS = [
  { label: "Untuk Siapa", href: "/#untuk-siapa" },
  { label: "Layanan", href: "/#layanan" },
  { label: "Portofolio", href: "/#portofolio" },
  { label: "Cara Kerja", href: "/#cara-kerja" },
  { label: "FAQ", href: "/#faq" },
];
