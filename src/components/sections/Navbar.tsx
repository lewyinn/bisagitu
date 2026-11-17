"use client";

import React, { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, m } from "framer-motion";
import { BisaGituLogo } from "@/components/brand/BisaGituLogo";
import { NAV_ITEMS } from "@/data/landing-content";
import { EASE_OUT_EXPO } from "@/components/ui/MotionWrapper";

/**
 * Floating Capsule Navbar matching Figma:
 * - Desktop Node 383:4661 / 383:4662 (1296x61, rounded-full, bg #FFFFFF, border #E2DFD5 1.2px)
 * - Mobile Node 383:5276 (358x48, rounded-full, Konsultasi pill + hamburger)
 */
export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#beranda");

  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sectionIds = [...NAV_ITEMS.map((item) => item.href.slice(1)), "kontak"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top)
          );

        if (visibleEntries.length > 0) {
          const topId = visibleEntries[0].target.id;
          const matchingNav = NAV_ITEMS.find(
            (item) => item.href === `#${topId}`
          );
          if (matchingNav) {
            setActiveHref(matchingNav.href);
          } else if (topId === "kontak") {
            setActiveHref("");
          }
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.25],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        event.target instanceof Node &&
        !headerRef.current.contains(event.target)
      ) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      ref={headerRef}
      className="fixed top-0 inset-x-0 z-50 w-full pointer-events-none pt-3.5 px-4 md:pt-6 xl:px-[72px]"
    >
      <div className="mx-auto max-w-[1296px]">
        <m.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          aria-label="Navigasi Utama"
          className="pointer-events-auto flex items-center justify-between rounded-full bg-[#FFFFFF]/95 backdrop-blur-md border-[1.2px] border-[#E2DFD5] px-4 py-2 md:pl-[22px] md:pr-3 md:py-2.5 shadow-[0_6px_24px_rgba(20,20,24,0.06)]"
        >
          {/* Logo 1A - BisaGitu */}
          <a
            href="#beranda"
            onClick={() => setActiveHref("#beranda")}
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E35F3] rounded-full"
            aria-label="BisaGitu Beranda"
          >
            <BisaGituLogo variant="light" size="md" cutoutColor="#FFFFFF" />
          </a>

          {/* Desktop Navigation Menu (383:4672) */}
          <ul className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setActiveHref(item.href)}
                    className={`relative py-2 text-[14px] leading-[18px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E35F3] rounded-sm ${
                      isActive
                        ? "font-bold text-[#141418]"
                        : "font-medium text-[#52525B] hover:text-[#141418]"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <m.span
                        layoutId="navbar-active-dot"
                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#2E35F3]"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-2">
            {/* Desktop CTA (383:4679) */}
            <m.a
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              href="#kontak"
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#141418] hover:bg-[#2E35F3] text-[#FFFFFF] font-bold text-[13.5px] leading-[17px] px-[22px] py-[11px] min-h-[44px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E35F3]"
            >
              Konsultasi Gratis
            </m.a>

            {/* Mobile CTA Pill */}
            <a
              href="#kontak"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex sm:hidden items-center justify-center rounded-full bg-[#141418] hover:bg-[#2E35F3] text-[#FFFFFF] font-bold text-[12px] leading-none px-4 min-h-[44px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E35F3]"
            >
              Konsultasi
            </a>

            {/* Mobile Menu Button */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
              }
              className="inline-flex lg:hidden items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-[#F6F4EC] border border-[#E2DFD5] text-[#141418] hover:bg-[#ECEAE2] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E35F3]"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </m.nav>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <m.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="pointer-events-auto lg:hidden mt-2 rounded-[20px] bg-[#FFFFFF] border-[1.5px] border-[#141418] p-3"
            >
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeHref === item.href;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => {
                          setActiveHref(item.href);
                          setMobileMenuOpen(false);
                        }}
                        className={`flex items-center min-h-[44px] rounded-xl px-4 py-2.5 text-[14px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E35F3] ${
                          isActive
                            ? "bg-[#EEF0FF] font-bold text-[#2E35F3]"
                            : "font-medium text-[#141418] hover:bg-[#F6F4EC]"
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
