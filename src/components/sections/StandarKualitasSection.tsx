"use client";

import React, { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  QUALITY_DEVICE_SPECS,
  QUALITY_GUARANTEES,
  QUALITY_STAGES,
} from "@/data/landing-content";
import {
  EASE_OUT_EXPO,
  fadeUpItem,
  scaleUpCard,
  staggerContainer,
} from "@/components/ui/MotionWrapper";

/**
 * Section - Standar Kualitas (Obsidian Quality Board)
 * Matches Figma Desktop Node 383:4978 & Mobile Node 383:5370
 */
export function StandarKualitasSection() {
  const [deviceView, setDeviceView] = useState<"hp" | "laptop">("hp");
  const deviceSpecs = QUALITY_DEVICE_SPECS[deviceView];

  return (
    <section
      id="standar"
      aria-labelledby="standar-heading"
      className="w-full scroll-mt-24 md:scroll-mt-28 bg-[#FFFFFF] pb-8 px-0 md:pb-[72px] md:px-6 xl:px-[72px]"
    >
      {/* Obsidian Quality Board (383:4979) */}
      <m.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
        className="relative mx-auto max-w-[1296px] md:rounded-[28px] bg-[#141418] bg-architectural-grid-dark border-y md:border-[1.5px] border-[#27272E] px-5 py-8 md:p-11 overflow-hidden"
      >
        <div className="relative z-10 flex flex-col gap-6 md:gap-8">
          {/* Header (383:4980) */}
          <m.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-10"
          >
            <m.div
              variants={fadeUpItem}
              className="flex flex-col gap-2 max-w-[728px]"
            >
              <span className="font-mono font-medium text-[10.5px] md:text-[11.5px] leading-[15px] tracking-[0.05em] text-[#C7EC56] uppercase">
                <span className="hidden sm:inline">
                  KEUNGGULAN DAN STANDAR KERJA
                </span>
                <span className="sm:hidden">STANDAR KUALITAS</span>
              </span>
              <h2
                id="standar-heading"
                className="font-display font-bold text-[24px] leading-[1.2] sm:text-[30px] lg:text-[34px] lg:leading-[40px] tracking-[-0.015em] text-[#FFFFFF]"
              >
                <span className="hidden sm:inline">
                  Teknologi Modern yang Rapi dan Awet Dipakai
                </span>
                <span className="sm:hidden">
                  Teknologi Rapi dan Awet Dipakai
                </span>
              </h2>
            </m.div>

            <m.p
              variants={fadeUpItem}
              className="max-w-[420px] font-sans font-normal text-[13.5px] md:text-[14px] leading-[21px] text-[#A1A1AA]"
            >
              Setiap sistem dibangun mengikuti standar praktik industri agar
              aman, cepat beradaptasi dengan pertumbuhan tim, dan mudah dirawat
              jangka panjang.
            </m.p>
          </m.div>

          {/* 3 Tactile Dark Cards (383:4985) */}
          <m.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5 items-start"
          >
            {/* Card 1: Card Kecepatan (383:4986) */}
            <m.article
              variants={scaleUpCard}
              whileHover={{ y: -3 }}
              className="w-full rounded-[20px] bg-[#1A1A20] border border-[#2B2B34] p-6 flex flex-col gap-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono font-medium text-[10.5px] leading-[14px] tracking-[0.04em] text-[#A1A1AA]">
                  KENYAMANAN PAKAI
                </span>

                {/* Segmented Toggle */}
                <div
                  role="group"
                  aria-label="Pilih simulasi perangkat"
                  className="inline-flex items-center rounded-[10px] bg-[#121216] border border-[#2B2B34] p-1 gap-1"
                >
                  {(["hp", "laptop"] as const).map((mode) => {
                    const isActive = deviceView === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setDeviceView(mode)}
                        aria-pressed={isActive}
                        className={`relative inline-flex items-center justify-center min-h-[44px] sm:min-h-[34px] rounded-[7px] px-3 py-1.5 font-sans text-[11px] leading-[14px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7EC56] ${
                          isActive
                            ? "font-bold text-[#FFFFFF]"
                            : "font-medium text-[#A1A1AA] hover:text-[#FFFFFF]"
                        }`}
                      >
                        {isActive && (
                          <m.span
                            layoutId="device-toggle-pill"
                            className="absolute inset-0 rounded-[7px] bg-[#2E35F3]"
                            transition={{
                              type: "spring",
                              stiffness: 400,
                              damping: 30,
                            }}
                          />
                        )}
                        <span className="relative z-10">
                          {mode === "hp" ? "Layar HP" : "Laptop"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <h3 className="font-display font-bold text-[26px] md:text-[28px] leading-[34px] text-[#C7EC56]">
                Cepat dan Ringan
              </h3>

              <div className="w-full h-[1px] bg-[#2B2B34]" aria-hidden="true" />

              <AnimatePresence mode="wait">
                <m.dl
                  key={deviceView}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-3"
                >
                  {deviceSpecs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between gap-2"
                    >
                      <dt className="font-sans font-normal text-[12.5px] leading-[16px] text-[#A1A1AA]">
                        {spec.label}
                      </dt>
                      <dd className="font-sans font-bold text-[12px] leading-[15px] text-[#FFFFFF] text-right">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </m.dl>
              </AnimatePresence>
            </m.article>

            {/* Card 2: Card Bertahap (383:5005) */}
            <m.article
              variants={scaleUpCard}
              whileHover={{ y: -3 }}
              className="w-full rounded-[20px] bg-[#1A1A20] border border-[#2B2B34] p-6 flex flex-col gap-3.5"
            >
              <span className="font-mono font-medium text-[10.5px] leading-[14px] tracking-[0.04em] text-[#A1A1AA]">
                BANGUN BERTAHAP SESUAI BUDGET
              </span>

              <p className="font-sans font-medium text-[13.5px] leading-[20px] text-[#FFFFFF]">
                Tidak harus langsung besar. Mulai dari solusi paling mendesak
                lebih dulu.
              </p>

              <div className="flex flex-col gap-2.5 pt-0.5">
                {QUALITY_STAGES.map((stage) => (
                  <div
                    key={stage.label}
                    className={`rounded-[10px] bg-[#121216] border ${
                      stage.active ? "border-[#2E35F3]" : "border-[#2B2B34]"
                    } px-3 py-[9px] flex items-center justify-between gap-2`}
                  >
                    <span className="font-sans font-medium text-[12px] leading-[15px] text-[#E4E4E7]">
                      {stage.label}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-[6px] px-[9px] py-[3px] font-mono font-medium text-[10px] leading-[13px] ${
                        stage.active
                          ? "bg-[#2E35F3] text-[#C7EC56]"
                          : "bg-[#24242E] text-[#A1A1AA]"
                      }`}
                    >
                      {stage.badge}
                    </span>
                  </div>
                ))}
              </div>
            </m.article>

            {/* Card 3: Card Jaminan (383:5020) */}
            <m.article
              variants={scaleUpCard}
              whileHover={{ y: -3 }}
              className="w-full rounded-[20px] bg-[#1A1A20] border border-[#2B2B34] p-6 flex flex-col gap-3.5"
            >
              <span className="font-mono font-medium text-[10.5px] leading-[14px] tracking-[0.04em] text-[#A1A1AA]">
                JAMINAN TRANSPARANSI
              </span>

              <div className="flex flex-col gap-3">
                {QUALITY_GUARANTEES.map((item) => (
                  <div
                    key={item.num}
                    className="rounded-[12px] bg-[#121216] border border-[#2B2B34] px-3 py-2.5 flex items-center gap-3"
                  >
                    <span className="inline-flex items-center justify-center rounded-[6px] bg-[#C7EC56] px-2 py-1 font-mono font-medium text-[11px] leading-[15px] text-[#141418] shrink-0">
                      {item.num}
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <h3 className="font-display font-bold text-[13px] leading-[17px] text-[#FFFFFF]">
                        {item.title}
                      </h3>
                      <p className="font-sans font-normal text-[11px] leading-[14px] text-[#A1A1AA]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </m.article>
          </m.div>
        </div>
      </m.div>
    </section>
  );
}
