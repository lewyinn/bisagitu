import React from "react";
import { BisaGituLogo } from "@/components/brand/BisaGituLogo";
import { NAV_ITEMS, OFFICIAL_EMAIL } from "@/data/landing-content";

const linkClass = "inline-flex min-h-[44px] items-center no-underline";

export function Footer() {
  return (
    <footer className="bg-[#141418] text-[#D4D4DC]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-9 px-5 pb-7 pt-12 md:px-6">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <a href="#beranda" aria-label="BisaGitu Studio, ke beranda" className={linkClass}>
            <BisaGituLogo size={30} color="#F6F4EC" accent="#C7EC56" />
          </a>
          <nav aria-label="Navigasi footer" className="flex flex-wrap items-center gap-x-7 gap-y-1 font-sans text-[15px]">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className={`${linkClass} text-[#D4D4DC] hover:text-white`}>
                {item.label}
              </a>
            ))}
            <a href={`mailto:${OFFICIAL_EMAIL}`} className={`${linkClass} text-[#C7EC56] hover:text-white`}>
              {OFFICIAL_EMAIL}
            </a>
          </nav>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-[#2B2B34] pt-5 font-sans text-[13px] text-[#A1A1AA]">
          <span>© {new Date().getFullYear()} BisaGitu Studio. Dari Bogor untuk seluruh Indonesia.</span>
          <span>Foto ilustrasi: Unsplash</span>
        </div>
      </div>
    </footer>
  );
}
