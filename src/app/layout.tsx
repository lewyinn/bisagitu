import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BisaGitu Studio | Partner Solusi Teknologi Modern untuk Usaha & Instansi",
  description:
    "Apapun hambatan operasional atau kebutuhan digital Anda, kami bantu merancang solusi teknologi modern yang praktis, rapi, dan langsung mudah dipakai tim.",
  keywords: [
    "BisaGitu",
    "BisaGitu Studio",
    "Solusi Teknologi UMKM",
    "Sistem Operasional",
    "Pembuatan Website",
    "Aplikasi Mobile",
    "Otomasi Kerja",
    "Bogor",
  ],
  authors: [{ name: "Moch. Ridho Kurniawan - BisaGitu Studio" }],
  openGraph: {
    title: "BisaGitu Studio | Partner Solusi Teknologi Modern",
    description:
      "Ada Masalah di Usaha Anda? Kami Bereskan dengan Teknologi Tepat. Melayani UMKM, Perusahaan Korporat, hingga Instansi.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#F6F4EC] text-[#141418] antialiased selection:bg-[#C7EC56] selection:text-[#141418]">
        {children}
      </body>
    </html>
  );
}
