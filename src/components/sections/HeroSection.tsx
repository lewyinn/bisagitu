"use client";

import React from "react";
import { ArrowRight, CheckCircle2, Layers, Smartphone } from "lucide-react";
import { m } from "framer-motion";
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
      className="relative w-full scroll-mt-24 md:scroll-mt-28 bg-[#F6F4EC] bg-architectural-grid-light overflow-hidden pt-[100px] pb-9 px-5 md:pt-[145px] md:pb-[72px] xl:px-[72px]"
    >
      {/* Ornament - Geometric Accents (383:4748) */}
      <div
        className="pointer-events-none select-none hidden xl:block"
        aria-hidden="true"
      >
        <m.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE_OUT_EXPO }}
          className="absolute -left-8 top-[192px] w-[180px] h-[44px] rounded-[12px] bg-[#2E35F3]/10"
        />
        <m.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: EASE_OUT_EXPO }}
          className="absolute left-9 top-[256px] w-[110px] h-[44px] rounded-[12px] bg-[#C7EC56]/55 border border-[#141418]/25"
        />
        <m.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: EASE_OUT_EXPO }}
          className="absolute -right-8 top-[168px] w-[180px] h-[44px] rounded-[12px] bg-[#C7EC56]/55"
        />
        <m.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: EASE_OUT_EXPO }}
          className="absolute -right-2 top-[232px] w-[120px] h-[44px] rounded-[12px] bg-[#2E35F3]/12"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1296px] flex flex-col items-center gap-6 md:gap-11">
        {/* Hero Text Block (383:4682) */}
        <m.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="w-full max-w-[1032px] flex flex-col items-center text-center gap-4 md:gap-5"
        >
          {/* Eyebrow Pill (383:4683) */}
          <m.div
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
          </m.div>

          {/* Headline Stack (383:4685) */}
          <m.h1
            variants={fadeUpItem}
            id="hero-heading"
            className="font-display font-bold text-[#141418] tracking-[-0.02em] flex flex-col items-center gap-2 md:gap-2.5"
          >
            <span className="text-[32px] leading-[1.12] sm:text-[46px] lg:text-[60px] lg:leading-[66px]">
              Ada Masalah di Usaha Anda?
            </span>
            <span className="flex flex-wrap items-center justify-center gap-2.5 md:gap-3.5 text-[28px] leading-[1.15] sm:text-[42px] lg:text-[56px] lg:leading-[64px]">
              <span>Kami Bereskan dengan</span>
              <m.span
                whileHover={{ rotate: -1, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 350, damping: 20 }}
                className="inline-flex items-center justify-center rounded-[12px] md:rounded-[16px] bg-[#C7EC56] border-[1.5px] md:border-2 border-[#141418] px-3.5 py-1 md:px-[22px] md:pt-1 md:pb-1.5 text-[26px] sm:text-[40px] lg:text-[54px] lg:leading-[62px] text-[#141418]"
              >
                Teknologi Tepat
              </m.span>
            </span>
          </m.h1>

          {/* Subheadline (383:4691) */}
          <m.p
            variants={fadeUpItem}
            className="max-w-[780px] font-sans font-normal text-[14px] leading-[22px] md:text-[17.5px] md:leading-[28px] text-[#52525B]"
          >
            Apapun hambatan operasional atau kebutuhan digital Anda, kami bantu
            merancang solusi teknologi modern yang praktis, rapi, dan langsung
            mudah dipakai tim.
          </m.p>

          {/* Hero Buttons (383:4692) */}
          <m.div
            variants={fadeUpItem}
            className="w-full sm:w-auto flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-3.5 pt-1"
          >
            <m.a
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              href="#kontak"
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] rounded-full bg-[#2E35F3] hover:bg-[#2329d6] text-[#FFFFFF] border-[1.5px] border-[#141418] font-sans font-bold text-[14px] md:text-[15px] leading-[19px] px-7 py-3.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E35F3]"
            >
              Ceritakan Masalah Anda Gratis
            </m.a>
            <m.a
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              href="#layanan"
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] rounded-full bg-[#FFFFFF] hover:bg-[#FAF9F5] text-[#141418] border-[1.5px] border-[#141418] font-sans font-bold text-[14px] md:text-[15px] leading-[19px] px-7 py-3.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E35F3]"
            >
              Pelajari Layanan Kami
            </m.a>
          </m.div>
        </m.div>

        {/* Hero 3-Column Bento Stage (383:4697) */}
        <m.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="w-full grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch"
        >
          {/* Left Column: Hero Bento - Pendekatan (383:4698) */}
          <m.article
            variants={scaleUpCard}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="order-1 lg:col-span-3 rounded-[22px] bg-[#2E35F3] border-[1.5px] border-[#141418] p-[22px] md:p-[26px] flex flex-col justify-between gap-5"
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

            <div className="rounded-[14px] bg-[#1B21B8] px-4 py-3.5 flex flex-col gap-1">
              <span className="font-sans font-medium text-[11.5px] leading-[14px] text-[#DBEAFE]">
                Respon Konsultasi
              </span>
              <span className="font-display font-bold text-[18px] leading-[23px] text-[#C7EC56]">
                Di Bawah 2 Jam
              </span>
            </div>
          </m.article>

          {/* Center Column: Hero Bento - Authored B-Node System Flow Preview */}
          <m.article
            variants={scaleUpCard}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="order-2 lg:col-span-6 rounded-[22px] bg-[#FFFFFF] border-[1.5px] border-[#141418] p-3.5 md:p-4 md:pb-[18px] flex flex-col justify-between gap-3.5"
          >
            <div className="w-full min-h-[240px] md:min-h-[276px] flex-1 rounded-[14px] bg-[#F6F4EC] border-[1.3px] border-[#141418] p-4 md:p-5 flex flex-col justify-between gap-4">
              {/* Top Mini Window Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2DFD5]">
                <span className="font-mono font-medium text-[10.5px] leading-[14px] tracking-[0.04em] text-[#141418] uppercase">
                  ALUR SISTEM BISAGITU
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C7EC56] border border-[#141418] px-2.5 py-0.5 font-mono font-medium text-[10px] leading-[14px] text-[#141418]">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#141418]"
                    aria-hidden="true"
                  />
                  TERHUBUNG OTOMATIS
                </span>
              </div>

              {/* 2-Stage Connected Flow */}
              <div className="grid grid-cols-1 sm:grid-cols-11 items-center gap-2.5">
                <div className="sm:col-span-5 rounded-[12px] bg-[#FEF3C7] border-[1.2px] border-[#141418] p-3.5 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-medium text-[10px] leading-[13px] text-[#141418]">
                      01 · TIM LAPANGAN
                    </span>
                    <Smartphone
                      className="w-3.5 h-3.5 text-[#141418]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="font-display font-bold text-[14px] leading-[18px] text-[#141418]">
                    Catat Sekali dari HP
                  </p>
                  <p className="font-sans font-normal text-[11.5px] leading-[16px] text-[#3F3F46]">
                    Pesanan, stok gudang, atau layanan langsung masuk tanpa ketik ulang.
                  </p>
                </div>

                <div
                  className="hidden sm:flex sm:col-span-1 items-center justify-center"
                  aria-hidden="true"
                >
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#2E35F3] border border-[#141418] text-[#FFFFFF]">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div className="sm:col-span-5 rounded-[12px] bg-[#EEF0FF] border-[1.2px] border-[#141418] p-3.5 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-medium text-[10px] leading-[13px] text-[#2E35F3]">
                      02 · RINGKASAN PUSAT
                    </span>
                    <Layers
                      className="w-3.5 h-3.5 text-[#2E35F3]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="font-display font-bold text-[14px] leading-[18px] text-[#141418]">
                    Laporan Langsung Rapi
                  </p>
                  <p className="font-sans font-normal text-[11.5px] leading-[16px] text-[#3F3F46]">
                    Semua cabang dan divisi melihat angka yang sama dalam hitungan detik.
                  </p>
                </div>
              </div>

              {/* Outcome Strip */}
              <div className="rounded-[10px] bg-[#141418] px-3.5 py-2.5 flex items-center gap-2.5 text-[#FFFFFF]">
                <CheckCircle2
                  className="w-4 h-4 text-[#C7EC56] shrink-0"
                  aria-hidden="true"
                />
                <p className="font-sans font-medium text-[12px] leading-[16px] text-[#E4E4E7]">
                  Dirancang mengikuti kebiasaan kerja tim Anda, bukan sebaliknya.
                </p>
              </div>
            </div>

            {/* Caption Row (383:4713) */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-1.5">
              <span className="font-sans font-bold text-[12.5px] md:text-[13.5px] leading-[17px] text-[#141418]">
                <span className="hidden sm:inline">
                  BisaGitu Studio: Partner Teknologi Usaha Anda
                </span>
                <span className="sm:hidden">
                  BisaGitu Studio: Respon Di Bawah 2 Jam
                </span>
              </span>
              <span className="hidden sm:inline font-mono font-normal text-[12px] leading-[16px] text-[#64646D]">
                Melayani Seluruh Indonesia
              </span>
            </div>
          </m.article>

          {/* Right Column: Hero Bento - Keunggulan Ringkas (383:4716) */}
          <div className="order-3 lg:col-span-3 flex flex-col gap-4 lg:gap-5">
            <m.article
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
            </m.article>

            <m.article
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
            </m.article>
          </div>
        </m.div>
      </div>
    </section>
  );
}
