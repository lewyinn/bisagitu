"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BisaGituLogo } from "@/components/brand/BisaGituLogo";
import { NAV_ITEMS } from "@/lib/site";

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-3 md:top-4 z-50 mx-auto mt-3 md:mt-4 w-full max-w-[1240px] px-4 md:px-6">
      <div className="rounded-[28px] border border-[#141418]/[0.08] bg-white/[0.85] shadow-[0_12px_32px_rgba(20,20,24,0.08)] backdrop-blur-[14px]">
        <div className="flex items-center justify-between gap-4 py-2.5 pl-5 pr-2.5 md:pl-7">
          <Link href="/" aria-label="BisaGitu Studio, ke beranda" className="inline-flex min-h-[44px] items-center">
            <BisaGituLogo size={25} />
          </Link>

          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-[30px] font-sans text-[14px] font-medium">
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} className="text-[#3F3F46] transition-colors hover:text-[#2E35F3]">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/#kontak"
              className="hidden sm:inline-flex min-h-[44px] items-center rounded-full bg-[#141418] px-5 font-sans text-[14px] font-semibold text-white transition-colors hover:bg-[#2E35F3]"
            >
              Konsultasi Gratis
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Tutup menu" : "Buka menu"}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#141418] text-white"
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {open && (
          <nav id="menu-mobile" aria-label="Navigasi mobile" className="md:hidden border-t border-[#E2DFD5] px-3 pb-3 pt-2">
            <ul className="flex flex-col">
              {[...NAV_ITEMS, { label: "Konsultasi Gratis", href: "/#kontak" }].map((item) => (
                <li key={item.href + item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-[48px] items-center rounded-[16px] px-4 font-sans text-[16px] font-semibold text-[#141418] hover:bg-[#F6F4EC]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
