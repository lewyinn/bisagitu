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
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:inline-flex focus:items-center focus:rounded-full focus:bg-[#141418] focus:px-5 focus:py-3 focus:font-sans focus:text-sm focus:font-bold focus:text-[#C7EC56] focus:border-2 focus:border-[#C7EC56]"
        >
          Lewati ke konten utama
        </a>
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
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
