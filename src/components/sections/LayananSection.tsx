"use client";

import React from "react";
import { motion } from "framer-motion";
import { SERVICE_CARDS } from "@/data/landing-content";
import {
  fadeUpItem,
  scaleUpCard,
  staggerContainer,
} from "@/components/ui/MotionWrapper";

/**
 * Section - Layanan Kami (Bento Solusi)
 * Matches Figma Desktop Node 383:4808 & Mobile Node 383:5339
 */
export function LayananSection() {
  const row1Cards = SERVICE_CARDS.slice(0, 2);
  const row2Cards = SERVICE_CARDS.slice(2, 4);

  return (
    <section
      id="layanan"
      aria-labelledby="layanan-heading"
      className="relative w-full bg-[#F6F4EC] bg-architectural-grid-light py-8 px-5 md:py-[72px] xl:px-[72px] overflow-hidden"
    >
      {/* Ornament - Geometric Accent (383:4891) */}
      <div
        className="pointer-events-none select-none hidden xl:block"
        aria-hidden="true"
      >
        <div className="absolute right-7 top-7 w-[90px] h-[90px] rounded-[20px] bg-[#2E35F3]/10" />
        <div className="absolute left-6 bottom-10 w-[110px] h-[110px] rounded-[22px] bg-[#C7EC56]/40" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1296px] flex flex-col gap-6 md:gap-8">
        {/* Layanan Header (383:4809) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-10"
        >
          <motion.div
            variants={fadeUpItem}
            className="flex flex-col gap-1.5 max-w-[777px]"
          >
            <span className="font-mono font-medium text-[10.5px] md:text-[11.5px] leading-[15px] tracking-[0.05em] text-[#2E35F3] uppercase">
              LAYANAN KAMI
            </span>
            <h2
              id="layanan-heading"
              className="font-display font-bold text-[24px] leading-[1.2] sm:text-[32px] lg:text-[36px] lg:leading-[42px] tracking-[-0.015em] text-[#141418]"
            >
              Bagaimana Kami Menyelesaikan Masalah Anda
            </h2>
          </motion.div>

          <motion.p
            variants={fadeUpItem}
            className="max-w-[430px] font-sans font-normal text-[13.5px] md:text-[14.5px] leading-[21px] text-[#64646D]"
          >
            Jenis teknologi menyesuaikan kebutuhan di lapangan. Nama sistem di
            bawah hanyalah beberapa contoh yang paling sering kami rancang.
          </motion.p>
        </motion.div>

        {/* Layanan Bento Row 1 (740px + 536px on 1296px stage) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch"
        >
          {row1Cards.map((card, idx) => (
            <motion.article
              key={card.id}
              variants={scaleUpCard}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className={`${
                idx === 0 ? "lg:col-span-7" : "lg:col-span-5"
              } rounded-[24px] ${card.cardBg} border-[1.5px] border-[#141418] p-6 md:p-7 flex flex-col justify-between gap-6`}
            >
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2.5">
                  <span
                    className={`inline-flex items-center rounded-full ${card.tagStyle} px-3 py-1 font-mono font-medium text-[10.5px] leading-[14px] tracking-[0.04em]`}
                  >
                    {card.tag}
                  </span>
                  <span
                    className={`font-mono font-medium text-[14px] leading-[18px] ${card.numberColor}`}
                  >
                    {card.number}
                  </span>
                </div>

                <h3
                  className={`font-display font-bold text-[20px] ${
                    idx === 0
                      ? "md:text-[24px] leading-[30px]"
                      : "md:text-[22px] leading-[28px]"
                  } ${card.titleColor}`}
                >
                  {card.title}
                </h3>

                <p
                  className={`font-sans font-normal text-[13.5px] leading-[20px] ${card.descColor}`}
                >
                  {card.description}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {card.comparison && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-[568px]">
                    <div className="rounded-[12px] bg-[#1B21B8] px-3.5 py-3 flex flex-col gap-1">
                      <span className="font-display font-bold text-[12.5px] leading-[16px] text-[#C7EC56]">
                        {card.comparison.beforeTitle}
                      </span>
                      <span className="font-sans font-medium text-[12px] leading-[16px] text-[#DBEAFE]">
                        {card.comparison.beforeDesc}
                      </span>
                    </div>

                    <div className="rounded-[12px] bg-[#FFFFFF] px-3.5 py-3 flex flex-col gap-1">
                      <span className="font-display font-bold text-[12.5px] leading-[16px] text-[#2E35F3]">
                        {card.comparison.afterTitle}
                      </span>
                      <span className="font-sans font-medium text-[12px] leading-[16px] text-[#141418]">
                        {card.comparison.afterDesc}
                      </span>
                    </div>
                  </div>
                )}

                {card.chips && (
                  <div className="flex flex-wrap items-center gap-2">
                    {card.chips.map((chip) => (
                      <span
                        key={chip}
                        className="inline-flex items-center rounded-[10px] bg-[#FFFFFF] border border-[#C7CEFF] px-3 py-[7px] font-sans font-bold text-[11.5px] leading-[14px] text-[#141418]"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                )}

                <p
                  className={`font-mono font-normal text-[11.5px] md:text-[12px] leading-[16px] ${card.exampleColor}`}
                >
                  {card.examples}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Layanan Bento Row 2 (638px + 638px on 1296px stage) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5 items-stretch"
        >
          {row2Cards.map((card) => (
            <motion.article
              key={card.id}
              variants={scaleUpCard}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className={`rounded-[24px] ${card.cardBg} border-[1.5px] border-[#141418] p-6 md:p-7 flex flex-col justify-between gap-6 min-h-[230px] md:min-h-[250px]`}
            >
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2.5">
                  <span
                    className={`inline-flex items-center rounded-full ${card.tagStyle} px-3 py-1 font-mono font-medium text-[10.5px] leading-[14px] tracking-[0.04em]`}
                  >
                    {card.tag}
                  </span>
                  <span
                    className={`font-mono font-medium text-[14px] leading-[18px] ${card.numberColor}`}
                  >
                    {card.number}
                  </span>
                </div>

                <h3
                  className={`font-display font-bold text-[20px] md:text-[22px] leading-[28px] ${card.titleColor}`}
                >
                  {card.title}
                </h3>

                <p
                  className={`font-sans font-normal text-[13.5px] leading-[20px] ${card.descColor}`}
                >
                  {card.description}
                </p>
              </div>

              <p
                className={`font-mono font-normal text-[11.5px] md:text-[12px] leading-[16px] ${card.exampleColor}`}
              >
                {card.examples}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
