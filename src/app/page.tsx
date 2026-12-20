import React from "react";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroSection } from "@/components/sections/HeroSection";
import { UntukSiapaSection } from "@/components/sections/UntukSiapaSection";
import { LayananSection } from "@/components/sections/LayananSection";
import { PortofolioSection } from "@/components/sections/PortofolioSection";
import { CaraKerjaSection } from "@/components/sections/CaraKerjaSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { KontakSection } from "@/components/sections/KontakSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { OFFICIAL_EMAIL, SITE_NAME, SITE_URL, WHATSAPP_NUMBER } from "@/lib/site";

const BUSINESS = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  image: `${SITE_URL}/opengraph-image`,
  description:
    "Jasa pembuatan website & aplikasi sesuai kebutuhan: company profile, toko online, aplikasi web, sampai aplikasi Android dan iOS.",
  email: OFFICIAL_EMAIL,
  telephone: `+${WHATSAPP_NUMBER}`,
  areaServed: { "@type": "Country", name: "Indonesia" },
  founder: { "@type": "Person", name: "Moch. Ridho Kurniawan" },
  knowsAbout: ["Pembuatan website", "Aplikasi web", "Aplikasi Android", "Aplikasi iOS", "Sistem informasi"],
};

export default function HomePage() {
  return (
    <SiteShell>
      <JsonLd data={BUSINESS} />
      <HeroSection />
      <UntukSiapaSection />
      <LayananSection />
      <PortofolioSection />
      <CaraKerjaSection />
      <FaqSection />
      <KontakSection />
    </SiteShell>
  );
}
