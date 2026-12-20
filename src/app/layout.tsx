import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono, Rammetto_One } from "next/font/google";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/site";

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

const TITLE = "Jasa Pembuatan Website & Aplikasi | BisaGitu Studio";
const DESCRIPTION =
  "BisaGitu Studio adalah jasa pembuatan website & aplikasi sesuai kebutuhan, mulai dari company profile, toko online, aplikasi web, sampai aplikasi Android dan iOS. Konsultasi gratis.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "jasa pembuatan website",
    "jasa pembuatan aplikasi",
    "jasa pembuatan aplikasi android",
    "jasa pembuatan aplikasi ios",
    "jasa pembuatan website UMKM",
    "jasa pembuatan toko online",
    "jasa pembuatan sistem informasi",
    "BisaGitu",
    "BisaGitu Studio",
  ],
  authors: [{ name: "Moch. Ridho Kurniawan", url: SITE_URL }],
  creator: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: SITE_NAME,
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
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
