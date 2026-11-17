"use client";

import React from "react";
import { motion } from "framer-motion";
import { CornerBrackets } from "@/components/ui/CornerBrackets";
import { CARA_KERJA_STEPS } from "@/data/landing-content";
import {
  fadeUpItem,
  scaleUpCard,
  staggerContainer,
} from "@/components/ui/MotionWrapper";

/**
 * Section - Tentang dan Cara Kerja
 * Matches Figma Desktop Node 383:5065
 */
export function CaraKerjaSection() {
  return (
    <section
      id="cara-kerja"
      aria-labelledby="cara-kerja-heading"
      className="relative w-full bg-[#F6F4EC] bg-architectural-grid-light py-8 px-5 md:py-[72px] xl:px-[72px] overflow-hidden"
    >
      <CornerBrackets color="cobalt" />

      <div className="relative z-10 mx-auto max-w-[1296px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Founder Foto Card (383:5066 - 440px / ~5 cols) */}
        <motion.div
          variants={scaleUpCard}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="lg:col-span-5 relative"
        >
          {/* Offset Lavender Backing Card */}
          <div
            className="hidden sm:block absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[24px] bg-[#2E35F3]/12 pointer-events-none"
            aria-hidden="true"
          />

          <article className="relative rounded-[24px] bg-[#FFFFFF] border-[1.5px] border-[#141418] p-4 pb-5 flex flex-col gap-3.5">
            {/* SLOT FOTO 02 (383:5067) */}
            <div className="w-full min-h-[260px] sm:min-h-[360px] lg:min-h-[404px] rounded-[14px] bg-[#ECEAE2] border-[1.5px] border-dashed border-[#B8B3A4] px-5 py-6 flex flex-col items-center justify-center text-center gap-2">
              <span className="inline-flex items-center rounded-full bg-[#FFFFFF] border border-[#D4D0C4] px-3 py-1 font-mono font-medium text-[10.5px] leading-[14px] text-[#141418]">
                <span className="hidden sm:inline">
                  SLOT FOTO 02 (Rasio 4:5)
                </span>
                <span className="sm:hidden">SLOT FOTO 02 (4:5)</span>
              </span>
              <p className="font-display font-bold text-[13.5px] leading-[17px] text-[#141418]">
                Area Kosong untuk Foto
              </p>
              <p className="max-w-[340px] font-sans font-normal text-[12px] leading-[17px] text-[#52525B]">
                Masukkan foto potret Founder atau tim BisaGitu Studio di ruang
                kerja dengan ekspresi ramah dan profesional.
              </p>
            </div>

            {/* Founder Meta (383:5072) */}
            <div className="flex flex-col gap-0.5 px-1">
              <h3 className="font-display font-bold text-[17px] md:text-[18px] leading-[23px] text-[#141418]">
                Moch. Ridho Kurniawan
              </h3>
              <p className="font-sans font-medium text-[12.5px] leading-[16px] text-[#64646D]">
                Founder BisaGitu Studio - Bogor, Indonesia
              </p>
            </div>
          </article>
        </motion.div>

        {/* Right Column: Cara Kerja Column (383:5075 - 808px / ~7 cols) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="lg:col-span-7 flex flex-col gap-5 md:gap-[26px]"
        >
          {/* Header (383:5076) */}
          <motion.div
            variants={fadeUpItem}
            className="flex flex-col gap-2.5 max-w-[800px]"
          >
            <span className="font-mono font-medium text-[10.5px] md:text-[11.5px] leading-[15px] tracking-[0.05em] text-[#2E35F3] uppercase">
              CARA KERJA SEDERHANA
            </span>
            <h2
              id="cara-kerja-heading"
              className="font-display font-bold text-[24px] leading-[1.22] sm:text-[28px] lg:text-[32px] lg:leading-[40px] tracking-[-0.015em] text-[#141418]"
            >
              Kami Dengarkan Masalah Anda Dulu, Baru Susun Solusinya.
            </h2>
            <p className="max-w-[760px] font-sans font-normal text-[14px] md:text-[15px] leading-[23px] text-[#52525B]">
              Tidak ada paksaan memakai teknologi yang tidak Anda butuhkan.
              Semua dimulai dari diskusi santai dan transparan.
            </p>
          </motion.div>

          {/* 3 Step Cards (383:5080, 383:5086, 383:5092) */}
          <ol className="flex flex-col gap-3.5 md:gap-4">
            {CARA_KERJA_STEPS.map((item) => (
              <motion.li
                key={item.step}
                variants={fadeUpItem}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
                className="rounded-[16px] bg-[#FFFFFF] border-[1.2px] border-[#141418] px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-[18px]"
              >
                <span className="inline-flex items-center justify-center self-start sm:self-center rounded-[10px] bg-[#C7EC56] border-[1.2px] border-[#141418] px-3 py-2 font-mono font-medium text-[11.5px] leading-[15px] text-[#141418] shrink-0">
                  {item.step}
                </span>

                <div className="flex flex-col gap-1">
                  <h3 className="font-display font-bold text-[15.5px] md:text-[16px] leading-[20px] text-[#141418]">
                    {item.title}
                  </h3>
                  <p className="font-sans font-normal text-[13px] leading-[18px] text-[#52525B]">
                    {item.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}
