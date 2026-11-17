"use client";

import React from "react";
import { motion } from "framer-motion";
import { CornerBrackets } from "@/components/ui/CornerBrackets";
import { PROBLEM_CARDS } from "@/data/landing-content";
import {
  fadeUpItem,
  scaleUpCard,
  staggerContainer,
} from "@/components/ui/MotionWrapper";

/**
 * Section - Masalah di Lapangan
 * Matches Figma Desktop Node 383:4753 & Mobile Node 383:5327
 */
export function MasalahSection() {
  return (
    <section
      id="masalah"
      aria-labelledby="masalah-heading"
      className="relative w-full bg-[#FFFFFF] py-8 px-5 md:py-[72px] xl:px-[72px] overflow-hidden"
    >
      <CornerBrackets color="obsidian" />

      {/* Ornament - Geometric Accent (383:4796) */}
      <div
        className="pointer-events-none select-none hidden xl:block mx-auto max-w-[1440px] relative"
        aria-hidden="true"
      >
        <div className="absolute right-0 -top-11 w-[140px] h-[28px] rounded-[8px] bg-[#EEF0FF]" />
        <div className="absolute right-[-18px] -top-2 w-[90px] h-[28px] rounded-[8px] bg-[#C7EC56]/60" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1296px] flex flex-col gap-6 md:gap-8">
        {/* Section Header (383:4754) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-10"
        >
          <motion.div
            variants={fadeUpItem}
            className="flex flex-col gap-1.5 max-w-[755px]"
          >
            <span className="font-mono font-medium text-[10.5px] md:text-[11.5px] leading-[15px] tracking-[0.05em] text-[#2E35F3] uppercase">
              <span className="hidden sm:inline">AKAR MASALAH DI LAPANGAN</span>
              <span className="sm:hidden">AKAR MASALAH</span>
            </span>
            <h2
              id="masalah-heading"
              className="font-display font-bold text-[24px] leading-[1.2] sm:text-[30px] lg:text-[34px] lg:leading-[42px] tracking-[-0.015em] text-[#141418]"
            >
              Kendala Apa yang Sedang Menghambat Usaha?
            </h2>
          </motion.div>

          <motion.p
            variants={fadeUpItem}
            className="max-w-[410px] font-sans font-normal text-[13.5px] md:text-[14.5px] leading-[21px] text-[#52525B]"
          >
            Kami selalu memulai dari masalah nyata Anda, bukan sekadar menjual
            fitur yang tidak terpakai.
          </motion.p>
        </motion.div>

        {/* Problem Comparison Grid (383:4759) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-3.5 md:gap-6"
        >
          {PROBLEM_CARDS.map((card) => (
            <motion.article
              key={card.id}
              variants={scaleUpCard}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className={`rounded-[20px] ${card.cardBg} border-[1.3px] border-[#141418] p-5 md:p-6 flex flex-col justify-between gap-3.5`}
            >
              {/* Top Pill + Accent Bar (383:4761) */}
              <div className="flex items-center justify-between gap-2.5">
                <span className="inline-flex items-center rounded-full bg-[#141418] px-3 py-1 font-mono font-medium text-[10px] md:text-[10.5px] leading-[14px] tracking-[0.03em] text-[#C7EC56]">
                  {card.segmentTag}
                </span>
                <span
                  className={`w-9 h-2 rounded-[4px] ${card.accentBarColor} shrink-0`}
                  aria-hidden="true"
                />
              </div>

              {/* Kendala Block (383:4765) */}
              <div className="flex flex-col gap-1">
                <span className="font-mono font-medium text-[10px] leading-[13px] tracking-[0.04em] text-[#DC2626] uppercase">
                  HAMBATAN YANG SERING TERJADI
                </span>
                <p className="font-sans font-normal text-[13px] leading-[19px] text-[#52525B]">
                  {card.problemText}
                </p>
              </div>

              {/* Divider (383:4768) */}
              <div className="w-full h-[1px] bg-[#D8D5CA]" aria-hidden="true" />

              {/* Solusi Block (383:4769) */}
              <div className="flex flex-col gap-1">
                <span className="font-mono font-medium text-[10px] leading-[13px] tracking-[0.04em] text-[#2E35F3] uppercase">
                  PENDEKATAN BISAGITU
                </span>
                <p className="font-sans font-bold text-[13.5px] leading-[19px] text-[#141418]">
                  {card.solutionText}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
