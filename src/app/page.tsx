import React from "react";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroSection } from "@/components/sections/HeroSection";
import { UntukSiapaSection } from "@/components/sections/UntukSiapaSection";
import { LayananSection } from "@/components/sections/LayananSection";
import { PortofolioSection } from "@/components/sections/PortofolioSection";
import { CaraKerjaSection } from "@/components/sections/CaraKerjaSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { KontakSection } from "@/components/sections/KontakSection";

export default function HomePage() {
  return (
    <SiteShell>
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
