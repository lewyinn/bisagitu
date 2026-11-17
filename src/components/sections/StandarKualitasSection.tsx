"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
      aria-labelledby="standar-heading"
      className="w-full bg-[#FFFFFF] pb-8 px-0 md:pb-[72px] md:px-6 xl:px-[72px]"
    >
      {/* Obsidian Quality Board (383:4979) */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
        className="relative mx-auto max-w-[1296px] md:rounded-[28px] bg-[#141418] bg-architectural-grid-dark border-y md:border-[1.5px] border-[#27272E] px-5 py-8 md:p-11 overflow-hidden"
      >
        {/* Ornament - Geometric Glow Accents (383:5062) */}
        <div className="pointer-events-none select-none" aria-hidden="true">
          <div className="absolute -right-12 -top-12 w-[320px] h-[160px] rounded-full bg-[#2E35F3]/20 blur-3xl" />
          <div className="absolute -left-12 -bottom-12 w-[260px] h-[130px] rounded-full bg-[#C7EC56]/10 blur-3xl" />
        </div>

        <div className="relative z-10 flex flex-col gap-6 md:gap-8">
          {/* Header (383:4980) */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-10"
          >
            <motion.div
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
            </motion.div>

            <motion.p
              variants={fadeUpItem}
              className="max-w-[420px] font-sans font-normal text-[13.5px] md:text-[14px] leading-[21px] text-[#A1A1AA]"
            >
              Meski perusahaan kami masih baru, standar pengerjaan kami
              mengikuti praktik terbaik industri agar sistem Anda aman dan mudah
              dikembangkan.
            </motion.p>
          </motion.div>

          {/* 3 Tactile Dark Cards (383:4985) */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5 items-start"
          >
            {/* Card 1: Card Kecepatan (383:4986) */}
            <motion.article
              variants={scaleUpCard}
              whileHover={{ y: -3 }}
              className="w-full rounded-[20px] bg-[#1A1A20] border border-[#2B2B34] p-6 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono font-medium text-[10.5px] leading-[14px] tracking-[0.04em] text-[#A1A1AA]">
                  KENYAMANAN PAKAI
                </span>

                {/* Segmented Toggle (383:4989) */}
                <div
                  role="group"
                  aria-label="Pilih simulasi perangkat"
                  className="inline-flex items-center rounded-[8px] bg-[#121216] p-[3px] gap-0.5"
                >
                  {(["hp", "laptop"] as const).map((mode) => {
                    const isActive = deviceView === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setDeviceView(mode)}
                        aria-pressed={isActive}
                        className={`relative rounded-[6px] px-2.5 py-[3px] text-[10px] leading-[13px] transition-colors cursor-pointer ${
                          isActive
                            ? "font-bold text-[#FFFFFF]"
                            : "font-medium text-[#8C8C98] hover:text-[#FFFFFF]"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="device-toggle-pill"
                            className="absolute inset-0 rounded-[6px] bg-[#2E35F3]"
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
                <motion.dl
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
                      <dd className="font-sans font-bold text-[12px] leading-[15px] text-[#FFFFFF]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </motion.dl>
              </AnimatePresence>
            </motion.article>

            {/* Card 2: Card Bertahap (383:5005) */}
            <motion.article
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
            </motion.article>

            {/* Card 3: Card Jaminan (383:5020) */}
            <motion.article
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
                      <h4 className="font-display font-bold text-[13px] leading-[17px] text-[#FFFFFF]">
                        {item.title}
                      </h4>
                      <p className="font-sans font-normal text-[11px] leading-[14px] text-[#A1A1AA]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.article>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
