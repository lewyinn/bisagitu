import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono, Rammetto_One } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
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

const rammettoOne = Rammetto_One({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-rammetto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BisaGitu Studio | Studio Software untuk Website & Aplikasi Custom",
  description:
    "BisaGitu Studio membangun software dari nol: website, aplikasi web, sampai aplikasi Android dan iOS. Untuk usaha, instansi, atau ide produk Anda sendiri.",
  keywords: [
    "BisaGitu",
    "BisaGitu Studio",
    "Software House Bogor",
    "Jasa Pembuatan Website",
    "Jasa Pembuatan Aplikasi",
    "Aplikasi Android dan iOS",
    "Aplikasi Web",
    "Bogor",
  ],
  authors: [{ name: "Moch. Ridho Kurniawan - BisaGitu Studio" }],
  openGraph: {
    title: "BisaGitu Studio | Website & Aplikasi, Sesuai Kebutuhan",
    description:
      "Studio software untuk website, aplikasi web, dan aplikasi mobile custom. Diskusi pertama gratis.",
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
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} ${rammettoOne.variable}`}
    >
      <body className="min-h-screen bg-[#FAF9F5] text-[#141418] antialiased selection:bg-[#C7EC56] selection:text-[#141418]">
        {children}
      </body>
    </html>
  );
}
