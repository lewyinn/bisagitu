import React from "react";
import { MotionProvider } from "@/components/ui/MotionWrapper";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { MasalahSection } from "@/components/sections/MasalahSection";
import { LayananSection } from "@/components/sections/LayananSection";
import { PendekatanSection } from "@/components/sections/PendekatanSection";
import { StandarKualitasSection } from "@/components/sections/StandarKualitasSection";
import { CaraKerjaSection } from "@/components/sections/CaraKerjaSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { KontakSection } from "@/components/sections/KontakSection";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <MotionProvider>
      <div className="min-h-screen flex flex-col bg-[#F6F4EC] text-[#141418]">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <MasalahSection />
          <LayananSection />
          <PendekatanSection />
          <StandarKualitasSection />
          <CaraKerjaSection />
          <FaqSection />
          <KontakSection />
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}
