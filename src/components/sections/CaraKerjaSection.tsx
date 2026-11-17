"use client";

import React from "react";
import { m } from "framer-motion";
import { CornerBrackets } from "@/components/ui/CornerBrackets";
import { BisaGituLogo } from "@/components/brand/BisaGituLogo";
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
      className="relative w-full scroll-mt-24 md:scroll-mt-28 bg-[#F6F4EC] bg-architectural-grid-light py-8 px-5 md:py-[72px] xl:px-[72px] overflow-hidden"
    >
      <CornerBrackets color="cobalt" />

      <div className="relative z-10 mx-auto max-w-[1296px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Founder Studio Card */}
        <m.div
          variants={scaleUpCard}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="lg:col-span-5 relative"
        >
          {/* Offset Lavender Solid Backing Card */}
          <div
            className="hidden sm:block absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[24px] bg-[#EEF0FF] border-[1.3px] border-[#141418] pointer-events-none"
            aria-hidden="true"
          />

          <article className="relative rounded-[24px] bg-[#FFFFFF] border-[1.5px] border-[#141418] p-4 pb-5 flex flex-col gap-3.5">
            {/* Authored Studio Identity Panel */}
            <div className="w-full min-h-[260px] sm:min-h-[340px] lg:min-h-[380px] rounded-[14px] bg-[#141418] bg-architectural-grid-dark border border-[#2B2B34] p-6 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between gap-2">
                <BisaGituLogo variant="dark" size="sm" cutoutColor="#141418" />
                <span className="inline-flex items-center rounded-full bg-[#1A1A20] border border-[#2B2B34] px-3 py-1 font-mono font-medium text-[10px] leading-[13px] text-[#C7EC56]">
                  STUDIO BISAGITU
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <span className="font-mono font-medium text-[10.5px] leading-[14px] tracking-[0.04em] text-[#C7EC56] uppercase">
                  PRINSIP PENGERJAAN
                </span>
                <p className="font-display font-bold text-[19px] sm:text-[22px] leading-[1.35] text-[#FFFFFF]">
                  &ldquo;Teknologi yang baik langsung membantu kerja tim sejak
                  hari pertama, bukan membuat rapat makin panjang.&rdquo;
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center rounded-[8px] bg-[#1A1A20] border border-[#2B2B34] px-3 py-1.5 font-sans font-semibold text-[11.5px] leading-[15px] text-[#E4E4E7]">
                  Diskusi Langsung Tanpa Jargon
                </span>
                <span className="inline-flex items-center rounded-[8px] bg-[#1A1A20] border border-[#2E35F3] px-3 py-1.5 font-sans font-semibold text-[11.5px] leading-[15px] text-[#C7EC56]">
                  Pendampingan Sampai Jalan
                </span>
              </div>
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
        </m.div>

        {/* Right Column: Cara Kerja Column (383:5075) */}
        <m.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="lg:col-span-7 flex flex-col gap-5 md:gap-[26px]"
        >
          {/* Header (383:5076) */}
          <m.div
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
          </m.div>

          {/* 3 Step Cards (383:5080, 383:5086, 383:5092) */}
          <ol className="flex flex-col gap-3.5 md:gap-4">
            {CARA_KERJA_STEPS.map((item) => (
              <m.li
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
              </m.li>
            ))}
          </ol>
        </m.div>
      </div>
    </section>
  );
}
