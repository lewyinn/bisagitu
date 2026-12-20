import React from "react";
import Image from "next/image";
import { Sparkle } from "@/components/ui/Sparkle";
import gituWave from "@/assets/gitu/gitu-wave.svg";
import fotoUmkm from "@/assets/photos/umkm.jpg";

const MARQUEE_ITEMS = ["Jasa Pembuatan Website", "Jasa Pembuatan Aplikasi"];

const PLATFORM_ICONS = [
  {
    bg: "bg-[#141418]",
    path: (
      <>
        <rect x="3" y="4" width="18" height="13" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </>
    ),
  },
  {
    bg: "bg-[#141418]",
    path: (
      <>
        <rect x="6" y="2" width="12" height="20" rx="2.5" />
        <path d="M11 18h2" />
      </>
    ),
  },
  {
    bg: "bg-[#2E35F3]",
    path: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  },
];

export function HeroSection() {
  const marquee = Array.from({ length: 3 },() => MARQUEE_ITEMS).flat();

  return (
    <>
      <section id="beranda" aria-labelledby="hero-h1" className="relative scroll-mt-28 px-5 pt-10 text-center md:px-6 md:pt-12">
        <Sparkle size={26} color="#B9B9C2" className="absolute left-[14%] top-[90px] hidden lg:block" />
        <Sparkle size={18} color="#B9B9C2" className="absolute right-[16%] top-[70px] hidden lg:block" />
        <div aria-hidden="true" className="animate-bob absolute left-[9%] top-[170px] hidden h-10 w-10 rotate-[18deg] rounded-[10px] bg-[#141418] lg:block" />
        <div aria-hidden="true" className="animate-bob-slow absolute right-[10%] top-[190px] hidden h-[46px] w-[46px] rounded-full border-[1.5px] border-[#141418] bg-[#C7EC56] lg:block" />

        <div className="relative mx-auto flex max-w-[900px] flex-col items-center gap-5 md:gap-[22px]">
          <h1
            id="hero-h1"
            className="m-0 inline-flex items-center rounded-full border border-[#E2DFD5] bg-white px-3.5 py-[7px] font-sans text-[13px] font-medium leading-[1.4] text-[#3F3F46]"
          >
            Jasa Pembuatan Website &amp; Aplikasi
          </h1>
          <p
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
          </p>
          <p className="mt-1.5 max-w-[780px] font-sans text-[16px] leading-[1.6] text-[#52525B] md:text-[18px]">
            BisaGitu Studio adalah jasa pembuatan website &amp; aplikasi sesuai kebutuhan, mulai dari company profile, toko
            online, aplikasi web, sampai aplikasi Android dan iOS. Dibangun dari nol, bukan template, untuk UMKM, perusahaan,
            instansi, dan startup.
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
              src={gituWave}
              alt="Gitu, maskot axolotl emas BisaGitu, melambaikan tangan"
              width={600}
              height={720}
              priority
              className="block h-auto w-full"
            />
          </div>

          <figure className="animate-bob-slow absolute left-[6%] top-2.5 m-0 hidden w-[206px] rounded-[22px] bg-white p-2 text-left shadow-[0_18px_40px_rgba(20,20,24,0.10)] lg:block">
            <Image
              src={fotoUmkm}
              alt="Pemilik usaha online memotret paket pesanan dengan ponsel"
              width={380}
              height={280}
              className="block h-[140px] w-full rounded-[16px] object-cover"
            />
            <figcaption className="px-1.5 pb-1 pt-2 font-sans text-[12.5px] font-semibold">Aplikasi untuk usaha</figcaption>
          </figure>
          <div className="animate-bob absolute left-[2%] top-[300px] hidden w-[246px] flex-col gap-3 rounded-[22px] bg-[#FEF3C7] p-[18px] text-left lg:flex">
            <div aria-hidden="true" className="flex gap-2">
              {PLATFORM_ICONS.map((icon, i) => (
                <span key={i} className={`flex h-9 w-9 items-center justify-center rounded-[10px] ${icon.bg}`}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {icon.path}
                  </svg>
                </span>
              ))}
            </div>
            <div>
              <div className="font-sans text-[12px] text-[#52525B]">Satu tim untuk</div>
              <div className="font-display text-[20px] font-bold leading-[1.2]">Web, Android &amp; iOS</div>
            </div>
          </div>
          <div className="animate-bob absolute right-[4%] top-[30px] hidden w-[266px] flex-col gap-2.5 rounded-[22px] bg-[#C7EC56] p-[18px] text-left lg:flex">
            <div className="font-display text-[36px] font-bold leading-none">&lt; 2 jam</div>
            <div className="font-sans text-[13px]">Waktu balas pesan Anda</div>
            <span className="self-start rounded-full bg-white px-2.5 py-1 font-sans text-[12px] font-semibold">Diskusi gratis</span>
          </div>
          <div className="animate-bob-slow absolute right-[3%] top-[270px] hidden w-[288px] flex-col gap-2 rounded-[22px] bg-white p-3.5 text-left shadow-[0_18px_40px_rgba(20,20,24,0.10)] lg:flex">
            <div className="max-w-[224px] self-start rounded-[14px_14px_14px_4px] bg-[#F4F4F2] px-3 py-[9px] font-sans text-[13px]">
              Ide saya bisa dibikin jadi aplikasi, nggak?
            </div>
            <div className="max-w-[224px] self-end rounded-[14px_14px_4px_14px] bg-[#2E35F3] px-3 py-[9px] font-sans text-[13px] font-semibold text-white">
              Bisa gitu! Kita bangun bareng.
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-[#E2DFD5] bg-white">
        <p className="sr-only">Jasa pembuatan website dan aplikasi.</p>
        <div aria-hidden="true" className="animate-marquee flex w-max gap-14 whitespace-nowrap py-[26px] font-display text-[20px] font-bold text-[#3F3F46] md:text-[22px]">
          {[...marquee, ...marquee].map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
      </div>
    </>
  );
}
