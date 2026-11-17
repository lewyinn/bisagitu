import React from "react";
import { BisaGituLogo } from "@/components/brand/BisaGituLogo";

/**
 * Footer Desktop & Mobile Simple
 * Matches Figma Desktop Node 383:5255 & Mobile Node 383:5418
 */
export function Footer() {
  return (
    <footer className="w-full bg-[#141418] text-[#FFFFFF] py-7 px-5 md:py-[34px] xl:px-[72px]">
      <div className="mx-auto max-w-[1296px] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Left: Logo 1A Dark + Tagline (383:5256) */}
        <div className="flex flex-col items-start gap-1.5">
          <a
            href="#beranda"
            aria-label="BisaGitu Beranda"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7EC56] rounded-md"
          >
            <BisaGituLogo variant="dark" size="md" cutoutColor="#141418" />
          </a>
          <p className="font-sans font-normal text-[12px] leading-[15px] text-[#A1A1AA]">
            Penyelesaian Masalah Bisnis dengan Solusi Teknologi Modern
          </p>
        </div>

        {/* Center: Links + Email (383:5267) */}
        <ul className="flex flex-wrap items-center gap-5 md:gap-7">
          <li>
            <a
              href="#beranda"
              className="font-sans font-medium text-[13px] leading-[16px] text-[#D4D4DC] hover:text-[#C7EC56] transition-colors"
            >
              Beranda
            </a>
          </li>
          <li>
            <a
              href="#masalah"
              className="font-sans font-medium text-[13px] leading-[16px] text-[#D4D4DC] hover:text-[#C7EC56] transition-colors"
            >
              Masalah
            </a>
          </li>
          <li>
            <a
              href="#layanan"
              className="font-sans font-medium text-[13px] leading-[16px] text-[#D4D4DC] hover:text-[#C7EC56] transition-colors"
            >
              Layanan Kami
            </a>
          </li>
          <li>
            <a
              href="#faq"
              className="font-sans font-medium text-[13px] leading-[16px] text-[#D4D4DC] hover:text-[#C7EC56] transition-colors"
            >
              FAQ
            </a>
          </li>
          <li>
            <a
              href="mailto:hello@bisagitu.id"
              className="font-sans font-medium text-[13px] leading-[16px] text-[#D4D4DC] hover:text-[#C7EC56] transition-colors"
            >
              hello@bisagitu.id
            </a>
          </li>
        </ul>

        {/* Right: Copyright (383:5273) */}
        <p className="font-mono font-normal text-[12px] leading-[16px] text-[#8C8C98]">
          Hak Cipta 2026 BisaGitu Studio
        </p>
      </div>
    </footer>
  );
}
