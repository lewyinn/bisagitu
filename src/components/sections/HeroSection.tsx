import React from "react";
import Image from "next/image";
import { Sparkle } from "@/components/ui/Sparkle";
import { BUILD_TYPES } from "@/data/landing-content";

export function HeroSection() {
  return (
    <>
      <section id="beranda" aria-labelledby="hero-title" className="relative scroll-mt-28 px-5 pt-10 text-center md:px-6 md:pt-12">
        {/* ornamen */}
        <Sparkle size={26} color="#B9B9C2" className="absolute left-[14%] top-[90px] hidden lg:block" />
        <Sparkle size={18} color="#B9B9C2" className="absolute right-[16%] top-[70px] hidden lg:block" />
        <div aria-hidden="true" className="animate-bob absolute left-[9%] top-[170px] hidden h-10 w-10 rotate-[18deg] rounded-[10px] bg-[#141418] lg:block" />
        <div aria-hidden="true" className="animate-bob-slow absolute right-[10%] top-[190px] hidden h-[46px] w-[46px] rounded-full border-[1.5px] border-[#141418] bg-[#C7EC56] lg:block" />

        <div className="relative mx-auto flex max-w-[900px] flex-col items-center gap-5 md:gap-[22px]">
          <span className="inline-flex items-center rounded-full border border-[#E2DFD5] bg-white px-3.5 py-[7px] font-sans text-[13px] text-[#3F3F46]">
            Studio software untuk website &amp; aplikasi custom
          </span>
          <h1
            id="hero-title"
            className="m-0 font-display text-[clamp(40px,7vw,88px)] font-bold leading-[0.98] tracking-[-0.045em]"
          >
            Website &amp; aplikasi,
            <br />
            <span className="relative inline-block">
              sesuai kebutuhan.
              <svg aria-hidden="true" viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute -bottom-2.5 left-0 h-4 w-full">
                <path d="M4 14C70 4 160 2 296 10" stroke="#C7EC56" strokeWidth="9" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-1.5 max-w-[560px] font-sans text-[16px] leading-[1.6] text-[#52525B] md:text-[18px]">
            BisaGitu Studio membangun software dari nol: website, aplikasi web, sampai aplikasi Android dan iOS. Untuk usaha,
            instansi, atau ide produk Anda sendiri.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <a
              href="#kontak"
              className="inline-flex min-h-[52px] items-center rounded-full bg-[#141418] px-[26px] font-sans text-[15px] font-semibold text-white transition-colors hover:bg-[#2E35F3]"
            >
              Ceritakan Proyek Anda
            </a>
            <a
              href="#cara-kerja"
              className="inline-flex min-h-[52px] items-center rounded-full border-[1.5px] border-[#141418] bg-white px-[26px] font-sans text-[15px] font-semibold text-[#141418] transition-colors hover:bg-[#F6F4EC]"
            >
              Lihat Cara Kerja
            </a>
          </div>
        </div>

        {/* panggung maskot */}
        <div className="relative mx-auto mt-9 h-[340px] max-w-[1180px] sm:h-[440px] lg:h-[560px]">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 h-[250px] w-[120%] max-w-[820px] -translate-x-1/2 rounded-t-[820px] sm:h-[410px]"
            style={{ background: "radial-gradient(ellipse at 50% 100%, #EEF8C8 0%, #F4F8E2 45%, rgba(250,249,245,0) 72%)" }}
          />
          <div aria-hidden="true" className="absolute bottom-0 left-1/2 h-[220px] w-[110%] max-w-[720px] -translate-x-1/2 rounded-t-[720px] border-[1.5px] border-b-0 border-[#E2DFD5] sm:h-[360px]" />
          <div aria-hidden="true" className="absolute bottom-0 left-1/2 h-[160px] w-[90%] max-w-[520px] -translate-x-1/2 rounded-t-[520px] border-[1.5px] border-b-0 border-dashed border-[#D8D5CA] sm:h-[260px]" />

          <div className="absolute -bottom-3.5 left-1/2 w-[280px] max-w-[86%] -translate-x-1/2 sm:w-[340px] lg:w-[430px]">
            <Image
              src="/gitu/gitu-wave.svg"
              alt="Gitu, maskot axolotl emas BisaGitu, melambaikan tangan"
              width={600}
              height={720}
              priority
              className="block h-auto w-full"
            />
          </div>

          {/* kartu melayang */}
          <figure className="animate-bob-slow absolute left-[6%] top-2.5 m-0 hidden w-[190px] rounded-[22px] bg-white p-2 text-left shadow-[0_18px_40px_rgba(20,20,24,0.10)] lg:block">
            <Image
              src="/photos/umkm.jpg"
              alt="Pemilik usaha online memotret paket pesanan dengan ponsel"
              width={380}
              height={280}
              className="block h-[140px] w-full rounded-[16px] object-cover"
            />
            <figcaption className="px-1.5 pb-1 pt-2 font-sans text-[12.5px] font-semibold">Aplikasi untuk usaha</figcaption>
          </figure>
          <div className="animate-bob absolute left-[2%] top-[300px] hidden w-[210px] items-end justify-between gap-3 rounded-[22px] bg-[#FEF3C7] p-[18px] text-left lg:flex">
            <svg width="64" height="48" viewBox="0 0 64 48" aria-hidden="true">
              <rect x="2" y="26" width="10" height="20" rx="3" fill="#141418" />
              <rect x="18" y="14" width="10" height="32" rx="3" fill="#141418" />
              <rect x="34" y="20" width="10" height="26" rx="3" fill="#141418" />
              <rect x="50" y="4" width="10" height="42" rx="3" fill="#2E35F3" />
            </svg>
            <div>
              <div className="font-sans text-[12px] text-[#52525B]">Dashboard</div>
              <div className="font-display text-[20px] font-bold">Real-time</div>
            </div>
          </div>
          <div className="animate-bob absolute right-[4%] top-[30px] hidden w-[230px] flex-col gap-2.5 rounded-[22px] bg-[#C7EC56] p-[18px] text-left lg:flex">
            <div className="font-display text-[36px] font-bold leading-none">&lt; 2 jam</div>
            <div className="font-sans text-[13px]">Waktu balas pesan Anda</div>
            <span className="self-start rounded-full bg-white px-2.5 py-1 font-sans text-[12px] font-semibold">Diskusi gratis</span>
          </div>
          <div className="animate-bob-slow absolute right-[3%] top-[270px] hidden w-[260px] flex-col gap-2 rounded-[22px] bg-white p-3.5 text-left shadow-[0_18px_40px_rgba(20,20,24,0.10)] lg:flex">
            <div className="max-w-[200px] self-start rounded-[14px_14px_14px_4px] bg-[#F4F4F2] px-3 py-[9px] font-sans text-[13px]">
              Ide saya bisa dibikin jadi aplikasi, nggak?
            </div>
            <div className="max-w-[200px] self-end rounded-[14px_14px_4px_14px] bg-[#2E35F3] px-3 py-[9px] font-sans text-[13px] font-semibold text-white">
              Bisa gitu! Kita bangun bareng.
            </div>
          </div>
          <span
            aria-hidden="true"
            className="absolute left-[30%] top-[250px] hidden -rotate-6 rounded-full bg-[#F9A8D4] px-3 py-1.5 font-sans text-[12px] font-bold lg:block"
          >
            tanpa istilah ribet
          </span>
        </div>
      </section>

      {/* teks berjalan */}
      <div className="overflow-hidden border-y border-[#E2DFD5] bg-white">
        <p className="sr-only">Yang bisa dibangun: {BUILD_TYPES.join(", ")}.</p>
        <div aria-hidden="true" className="animate-marquee flex w-max gap-14 whitespace-nowrap py-[26px] font-display text-[20px] font-bold text-[#3F3F46] md:text-[22px]">
          {[...BUILD_TYPES, ...BUILD_TYPES].map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
      </div>
    </>
  );
}
