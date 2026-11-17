"use client";

import React from "react";
import { m } from "framer-motion";
import { CornerBrackets } from "@/components/ui/CornerBrackets";
import {
  APPROACH_CARDS,
  BriefPresetDetail,
  SELECT_BRIEF_PRESET_EVENT,
} from "@/data/landing-content";
import {
  fadeUpItem,
  scaleUpCard,
  staggerContainer,
} from "@/components/ui/MotionWrapper";

/**
 * Section - Pendekatan Skala Masalah
 * Matches Figma Desktop Node 383:4894 & Mobile Node 383:5358
 */
export function PendekatanSection() {
  const handleSelectStage = (detail: BriefPresetDetail) => {
    window.dispatchEvent(
      new CustomEvent<BriefPresetDetail>(SELECT_BRIEF_PRESET_EVENT, {
        detail,
      })
    );
  };

  return (
    <section
      id="pendekatan"
      aria-labelledby="pendekatan-heading"
      className="relative w-full scroll-mt-24 md:scroll-mt-28 bg-[#FFFFFF] py-8 px-5 md:py-[72px] xl:px-[72px] overflow-hidden"
    >
      <CornerBrackets color="cobalt" />

      {/* Ornament - Geometric Accent (383:4966) */}
      <div
        className="pointer-events-none select-none hidden xl:block mx-auto max-w-[1440px] relative"
        aria-hidden="true"
      >
        <div className="absolute right-0 -top-11 w-[140px] h-[28px] rounded-[8px] bg-[#EEF0FF]" />
        <div className="absolute right-[-18px] -top-2 w-[90px] h-[28px] rounded-[8px] bg-[#C7EC56]/60" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1296px] flex flex-col items-center gap-6 md:gap-8">
        {/* Section Header (383:4895) */}
        <m.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="flex flex-col items-start md:items-center text-left md:text-center gap-2 max-w-[853px]"
        >
          <m.span
            variants={fadeUpItem}
            className="font-mono font-medium text-[10.5px] md:text-[11.5px] leading-[15px] tracking-[0.05em] text-[#2E35F3] uppercase"
          >
            <span className="hidden sm:inline">
              PENDEKATAN SESUAI SKALA MASALAH
            </span>
            <span className="sm:hidden">PENDEKATAN SKALA</span>
          </m.span>
          <m.h2
            variants={fadeUpItem}
            id="pendekatan-heading"
            className="font-display font-bold text-[24px] leading-[1.2] sm:text-[30px] lg:text-[34px] lg:leading-[42px] tracking-[-0.015em] text-[#141418]"
          >
            <span className="hidden sm:inline">
              Solusi Menyesuaikan Tahap Pertumbuhan Usaha Anda
            </span>
            <span className="sm:hidden">Sesuai Tahap Usaha Anda</span>
          </m.h2>
          <m.p
            variants={fadeUpItem}
            className="max-w-[740px] font-sans font-normal text-[13.5px] md:text-[15px] leading-[22px] text-[#52525B]"
          >
            Kami tidak menyamaratakan solusi. Tiap masalah ditangani dengan
            pendekatan yang paling masuk akal dari sisi hasil dan biaya.
          </m.p>
        </m.div>

        {/* 3 Approach Cards (383:4899) */}
        <m.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="w-full grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 items-stretch"
        >
          {APPROACH_CARDS.map((card) => (
            <m.article
              key={card.id}
              variants={scaleUpCard}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25 }}
              className={`rounded-[22px] ${card.cardBg} border-[1.5px] border-[#141418] p-5 md:p-[26px] flex flex-col justify-between gap-5`}
            >
              <div className="flex flex-col gap-3">
                {/* Header Badge + Audience (383:4902) */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full ${card.badgeBg} ${card.badgeText} ${
                      card.badgeBorder ?? ""
                    } px-3 py-1 font-mono font-medium text-[10.5px] leading-[14px] tracking-[0.04em]`}
                  >
                    {card.badge}
                  </span>
                  <span
                    className={`font-sans font-bold text-[11.5px] leading-[15px] ${card.audienceColor}`}
                  >
                    {card.audience}
                  </span>
                </div>

                {/* Title (383:4906) */}
                <h3
                  className={`font-display font-bold text-[20px] md:text-[21px] leading-[27px] ${card.titleColor}`}
                >
                  {card.title}
                </h3>

                {/* Description (383:4907) */}
                <p
                  className={`font-sans font-normal text-[13.5px] leading-[20px] ${card.descColor}`}
                >
                  {card.description}
                </p>

                {/* Info Rows Box (383:4908) */}
                <div
                  className={`rounded-[14px] ${card.infoBoxBg} border ${card.infoBoxBorder} px-4 py-3.5 flex flex-col gap-2.5 mt-1`}
                >
                  {card.rows.map((row, idx) => (
                    <React.Fragment key={row.label}>
                      {idx > 0 && (
                        <div
                          className={`w-full h-[1px] ${card.dividerColor}`}
                          aria-hidden="true"
                        />
                      )}
                      <div className="flex flex-col gap-0.5">
                        <span
                          className={`font-mono font-medium text-[10px] leading-[13px] ${card.labelColor}`}
                        >
                          {row.label}
                        </span>
                        <span
                          className={`font-sans font-semibold text-[12.5px] leading-[16px] ${card.valueColor}`}
                        >
                          {row.value}
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Card CTA Button (383:4920) */}
              <m.a
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                href="#kontak"
                onClick={() =>
                  handleSelectStage({
                    focus: card.focusPreset,
                    stageLabel: `${card.badge}: ${card.title}`,
                  })
                }
                className={`w-full inline-flex items-center justify-center min-h-[44px] rounded-full ${card.ctaBg} ${card.ctaText} border-[1.3px] border-[#141418] font-sans font-bold text-[13.5px] leading-[17px] px-5 py-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E35F3]`}
              >
                {card.ctaLabel}
              </m.a>
            </m.article>
          ))}
        </m.div>
      </div>
    </section>
  );
}
