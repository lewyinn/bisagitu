"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  EASE_OUT_EXPO,
  fadeUpItem,
  scaleUpCard,
  staggerContainer,
} from "@/components/ui/MotionWrapper";

/**
 * Section - Hero Editorial Bento
 * Matches Figma Desktop Node 383:4681 & Mobile Node 383:5293
 */
export function HeroSection() {
  return (
    <section
      id="beranda"
      aria-labelledby="hero-heading"
      className="relative w-full bg-[#F6F4EC] bg-architectural-grid-light overflow-hidden pt-[92px] pb-9 px-5 md:pt-[145px] md:pb-[72px] xl:px-[72px]"
    >
      {/* Ornament - Geometric Accents (383:4748) */}
      <div
        className="pointer-events-none select-none hidden xl:block"
        aria-hidden="true"
      >
        {/* Left Lavender Pill */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE_OUT_EXPO }}
          className="absolute -left-8 top-[192px] w-[180px] h-[44px] rounded-[12px] bg-[#2E35F3]/10"
        />
        {/* Left Acid Lime Pill */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: EASE_OUT_EXPO }}
          className="absolute left-9 top-[256px] w-[110px] h-[44px] rounded-[12px] bg-[#C7EC56]/55 border border-[#141418]/25"
        />
        {/* Right Acid Lime Pill */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: EASE_OUT_EXPO }}
          className="absolute -right-8 top-[168px] w-[180px] h-[44px] rounded-[12px] bg-[#C7EC56]/55"
        />
        {/* Right Lavender Pill */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: EASE_OUT_EXPO }}
          className="absolute -right-2 top-[232px] w-[120px] h-[44px] rounded-[12px] bg-[#2E35F3]/12"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1296px] flex flex-col items-center gap-6 md:gap-11">
        {/* Hero Text Block (383:4682) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="w-full max-w-[1032px] flex flex-col items-center text-center gap-4 md:gap-5"
        >
          {/* Eyebrow Pill (383:4683) */}
          <motion.div
            variants={fadeUpItem}
            className="inline-flex items-center justify-center rounded-full bg-[#EEF0FF] border border-[#2E35F3] px-4 py-1.5 md:px-[18px] md:py-[7px]"
          >
            <span className="font-sans font-bold text-[11px] md:text-[12px] leading-[15px] text-[#2E35F3]">
              <span className="hidden sm:inline">
                Partner Solusi Teknologi Modern untuk Bisnis, UMKM, Corporate,
                dan Pemerintah
              </span>
              <span className="sm:hidden">Partner Solusi Teknologi Modern</span>
            </span>
          </motion.div>

          {/* Headline Stack (383:4685) */}
          <motion.h1
            variants={fadeUpItem}
            id="hero-heading"
            className="font-display font-bold text-[#141418] tracking-[-0.02em] flex flex-col items-center gap-2 md:gap-2.5"
          >
            <span className="text-[32px] leading-[1.12] sm:text-[46px] lg:text-[60px] lg:leading-[66px]">
              Ada Masalah di Usaha Anda?
            </span>
            <span className="flex flex-wrap items-center justify-center gap-2.5 md:gap-3.5 text-[28px] leading-[1.15] sm:text-[42px] lg:text-[56px] lg:leading-[64px]">
              <span>Kami Bereskan dengan</span>
              <motion.span
                whileHover={{ rotate: -1, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 350, damping: 20 }}
                className="inline-flex items-center justify-center rounded-[12px] md:rounded-[16px] bg-[#C7EC56] border-[1.5px] md:border-2 border-[#141418] px-3.5 py-1 md:px-[22px] md:pt-1 md:pb-1.5 text-[26px] sm:text-[40px] lg:text-[54px] lg:leading-[62px] text-[#141418]"
              >
                Teknologi Tepat
              </motion.span>
            </span>
          </motion.h1>

          {/* Subheadline (383:4691) */}
          <motion.p
            variants={fadeUpItem}
            className="max-w-[780px] font-sans font-normal text-[14px] leading-[22px] md:text-[17.5px] md:leading-[28px] text-[#52525B]"
          >
            Apapun hambatan operasional atau kebutuhan digital Anda, kami bantu
            merancang solusi teknologi modern yang praktis, rapi, dan langsung
            mudah dipakai tim.
          </motion.p>

          {/* Hero Buttons (383:4692) */}
          <motion.div
            variants={fadeUpItem}
            className="w-full sm:w-auto flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-3.5 pt-1"
          >
            <motion.a
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              href="#kontak"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-[#2E35F3] hover:bg-[#2329d6] text-[#FFFFFF] border-[1.5px] border-[#141418] font-sans font-bold text-[14px] md:text-[15px] leading-[19px] px-7 py-3.5 transition-colors"
            >
              Ceritakan Masalah Anda Gratis
            </motion.a>
            <motion.a
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              href="#layanan"
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#FFFFFF] hover:bg-[#FAF9F5] text-[#141418] border-[1.5px] border-[#141418] font-sans font-bold text-[15px] leading-[19px] px-7 py-3.5 transition-colors"
            >
              Pelajari Layanan Kami
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Hero 3-Column Bento Stage (383:4697) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="w-full grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch"
        >
          {/* Left Column: Hero Bento - Pendekatan (383:4698 - 316px / ~3 cols) */}
          <motion.article
            variants={scaleUpCard}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="order-2 lg:order-1 lg:col-span-3 rounded-[22px] bg-[#2E35F3] border-[1.5px] border-[#141418] p-[22px] md:p-[26px] flex flex-col justify-between gap-5"
          >
            <div className="flex flex-col items-start gap-3">
              <span className="inline-flex items-center rounded-full bg-[#C7EC56] px-3 py-[5px] font-mono font-medium text-[10.5px] leading-[14px] tracking-[0.04em] text-[#141418]">
                FOKUS PADA SOLUSI
              </span>
              <h2 className="font-display font-bold text-[20px] md:text-[22px] leading-[28px] text-[#FFFFFF]">
                Tidak Perlu Paham Istilah Teknis
              </h2>
              <p className="font-sans font-normal text-[13.5px] leading-[20px] text-[#E0E7FF]">
                Cukup jelaskan kendala yang bikin kerja lambat. Tim kami yang
                menerjemahkannya menjadi solusi teknologi yang pas.
              </p>
            </div>

            {/* Respon Konsultasi Foot Box (383:4704) */}
            <div className="rounded-[14px] bg-[#1B21B8] px-4 py-3.5 flex flex-col gap-1">
              <span className="font-sans font-medium text-[11.5px] leading-[14px] text-[#DBEAFE]">
                Respon Konsultasi
              </span>
              <span className="font-display font-bold text-[18px] leading-[23px] text-[#C7EC56]">
                Di Bawah 2 Jam
              </span>
            </div>
          </motion.article>

          {/* Center Column: Hero Bento - Slot Foto Utama (383:4707 - 620px / ~6 cols) */}
          <motion.article
            variants={scaleUpCard}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="order-1 lg:order-2 lg:col-span-6 rounded-[22px] bg-[#FFFFFF] border-[1.5px] border-[#141418] p-3.5 md:p-4 md:pb-[18px] flex flex-col justify-between gap-3.5"
          >
            {/* SLOT FOTO 01 (383:4708) */}
            <div className="w-full min-h-[200px] md:min-h-[276px] flex-1 rounded-[14px] bg-[#ECEAE2] border-[1.5px] border-dashed border-[#B8B3A4] px-5 py-6 flex flex-col items-center justify-center text-center gap-2">
              <span className="inline-flex items-center rounded-full bg-[#FFFFFF] border border-[#D4D0C4] px-3 py-1 font-mono font-medium text-[10.5px] leading-[14px] text-[#141418]">
                <span className="hidden sm:inline">
                  SLOT FOTO 01 (Rasio 16:9)
                </span>
                <span className="sm:hidden">SLOT FOTO 01 (16:9)</span>
              </span>
              <p className="font-display font-bold text-[13.5px] leading-[17px] text-[#141418]">
                Area Kosong untuk Foto
              </p>
              <p className="max-w-[460px] font-sans font-normal text-[12px] leading-[17px] text-[#52525B]">
                <span className="hidden sm:inline">
                  Masukkan foto tim sedang berdiskusi santai di meja kerja
                  modern dengan laptop, pencahayaan hangat.
                </span>
                <span className="sm:hidden">
                  Foto tim sedang diskusi proyek di meja kerja.
                </span>
              </p>
            </div>

            {/* Caption Row (383:4713) */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-1.5">
              <span className="font-sans font-bold text-[12.5px] md:text-[13.5px] leading-[17px] text-[#141418]">
                <span className="hidden sm:inline">
                  BisaGitu Studio – Partner Teknologi Usaha Anda
                </span>
                <span className="sm:hidden">
                  BisaGitu Studio – Respon Di Bawah 2 Jam
                </span>
              </span>
              <span className="hidden sm:inline font-mono font-normal text-[12px] leading-[16px] text-[#64646D]">
                Melayani Seluruh Indonesia
              </span>
            </div>
          </motion.article>

          {/* Right Column: Hero Bento - Keunggulan Ringkas (383:4716 - 320px / ~3 cols) */}
          <div className="order-3 lg:col-span-3 flex flex-col gap-4 lg:gap-5">
            {/* Card Top (383:4717) */}
            <motion.article
              variants={scaleUpCard}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25 }}
              className="flex-1 rounded-[22px] bg-[#FEF3C7] border-[1.5px] border-[#141418] p-[22px] flex flex-col justify-center gap-2"
            >
              <span className="font-mono font-medium text-[10.5px] leading-[14px] tracking-[0.04em] text-[#141418]">
                TEKNOLOGI TEPAT GUNA
              </span>
              <h2 className="font-display font-bold text-[18px] leading-[24px] text-[#141418]">
                Dirancang Sesuai Cara Kerja Tim
              </h2>
              <p className="font-sans font-normal text-[12.5px] leading-[18px] text-[#3F3F46]">
                Mulai dari website, sistem internal, hingga aplikasi khusus yang
                langsung nyambung dengan rutinitas Anda.
              </p>
            </motion.article>

            {/* Card Bottom (383:4721) */}
            <motion.article
              variants={scaleUpCard}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25 }}
              className="flex-1 rounded-[22px] bg-[#EEF0FF] border-[1.5px] border-[#141418] p-[22px] flex flex-col justify-center gap-2"
            >
              <span className="font-mono font-medium text-[10.5px] leading-[14px] tracking-[0.04em] text-[#2E35F3]">
                SKALA FLEKSIBEL
              </span>
              <h2 className="font-display font-bold text-[18px] leading-[24px] text-[#141418]">
                Dari UMKM hingga Instansi
              </h2>
              <p className="font-sans font-normal text-[12.5px] leading-[18px] text-[#3F3F46]">
                Setiap solusi dihitung adil sesuai masalahnya, bisa mulai kecil
                lalu tumbuh bersama bisnis.
              </p>
            </motion.article>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
