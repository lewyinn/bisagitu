import React from "react";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { UntukSiapaSection } from "@/components/sections/UntukSiapaSection";
import { LayananSection } from "@/components/sections/LayananSection";
import { CaraKerjaSection } from "@/components/sections/CaraKerjaSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { KontakSection } from "@/components/sections/KontakSection";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F5] text-[#141418]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:inline-flex focus:items-center focus:rounded-full focus:border-2 focus:border-[#C7EC56] focus:bg-[#141418] focus:px-5 focus:py-3 focus:font-sans focus:text-sm focus:font-bold focus:text-[#C7EC56]"
      >
        Lewati ke konten utama
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <HeroSection />
        <UntukSiapaSection />
        <LayananSection />
        <CaraKerjaSection />
        <FaqSection />
        <KontakSection />
      </main>
      <Footer />
    </div>
  );
}
