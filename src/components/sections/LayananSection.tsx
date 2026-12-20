import React from "react";
import Image from "next/image";
import bimbelDashboard from "@/assets/portfolio/bimbel-dashboard.png";
import bimbelWebsite from "@/assets/portfolio/bimbel-website.webp";
import sereinMobile from "@/assets/portfolio/serein-mobile.webp";

const cardBase = "flex flex-col gap-[22px] rounded-[28px] p-6 md:p-7";
const tagBase = "self-start rounded-[8px] border px-2.5 py-1 font-sans text-[12px]";
const cardTitle = "m-0 font-display text-[22px] font-bold md:text-[24px]";
const cardDesc = "m-0 font-sans text-[15px] leading-[1.55]";
const previewBox = "mt-auto h-[280px] overflow-hidden rounded-[20px]";

function BrowserDots() {
  return (
    <div aria-hidden="true" className="flex flex-none gap-1.5 border-b border-[#ECECEA] px-3.5 py-2.5">
      {[0, 1, 2].map((i) => (
        <span key={i} className="h-[9px] w-[9px] rounded-full bg-[#E2DFD5]" />
      ))}
    </div>
  );
}

function CardHeader({ tag, title, description, dark = false }: { tag: string; title: string; description: string; dark?: boolean }) {
  return (
    <div className="flex flex-col gap-2.5">
      <span className={`${tagBase} ${dark ? "border-white" : "border-[#141418]"}`}>{tag}</span>
      <h3 className={cardTitle}>{title}</h3>
      <p className={`${cardDesc} ${dark ? "text-[#DDE0FF]" : "text-[#52525B]"}`}>{description}</p>
    </div>
  );
}

function ChatPreview() {
  return (
    <div aria-hidden="true" className={`${previewBox} flex flex-col bg-[#EFEAE2]`}>
      <div className="flex flex-none items-center gap-2.5 bg-[#008069] px-3.5 py-2.5 text-white">
        <span className="flex h-[34px] w-[34px] flex-none items-center justify-center rounded-full bg-[#C7EC56] font-display text-[13px] font-bold text-[#141418]">
          AI
        </span>
        <div className="flex flex-col gap-px">
          <span className="font-sans text-[14px] font-semibold">Kedai Kopi Nusa</span>
          <span className="font-sans text-[11px] text-[#D9F2EC]">Asisten AI · online</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3.5 font-sans">
        <div className="max-w-[78%] self-end rounded-[10px_10px_2px_10px] bg-[#D9FDD3] px-2.5 pb-1.5 pt-2 text-[13px] leading-[1.4] shadow-[0_1px_1px_rgba(20,20,24,0.08)]">
          Kak, kopi susu gula aren masih ada? Mau pesan 2.
          <div className="text-right text-[10px] text-[#64646D]">10.12</div>
        </div>
        <div className="max-w-[82%] self-start rounded-[10px_10px_10px_2px] bg-white px-2.5 pb-1.5 pt-2 text-[13px] leading-[1.4] shadow-[0_1px_1px_rgba(20,20,24,0.08)]">
          Masih ada, Kak! 2 Kopi Susu Gula Aren totalnya Rp36.000. Mau diantar atau ambil di kedai?
          <div className="text-right text-[10px] text-[#64646D]">10.12</div>
        </div>
        <div className="flex gap-1.5">
          {["Diantar", "Ambil di kedai"].map((label) => (
            <span key={label} className="rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-[#00704F]">
              {label}
            </span>
          ))}
        </div>
        <span className="mt-auto self-center rounded-[6px] bg-[#FFF3C4] px-2.5 py-[3px] text-[11px] text-[#3F3F46]">Dibalas otomatis oleh AI</span>
      </div>
    </div>
  );
}

export function LayananSection() {
  return (
    <section id="layanan" aria-labelledby="layanan-title" className="scroll-mt-28 border-y border-[#E2DFD5] bg-white">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-11 px-5 py-20 md:px-6 md:py-[100px]">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="flex flex-col gap-3.5">
            <span className="self-start rounded-full border border-[#E2DFD5] bg-[#FAF9F5] px-3.5 py-1.5 font-sans text-[13px] text-[#3F3F46]">
              Layanan
            </span>
            <h2 id="layanan-title" className="m-0 max-w-[600px] font-display text-[clamp(32px,4.4vw,52px)] font-bold leading-[1.05] tracking-[-0.035em]">
              Website atau aplikasi, dibangun dari nol.
            </h2>
          </div>
          <p className="m-0 max-w-[360px] font-sans text-[16px] leading-[1.6] text-[#52525B]">
            Tidak ada paket kaku. Fitur, teknologi, dan ukurannya mengikuti kebutuhan Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 min-[900px]:grid-cols-2">
          <article className={`${cardBase} bg-[#F4F4F2]`}>
            <CardHeader
              tag="Aplikasi web"
              title="Sistem informasi & dashboard bisnis"
              description="Jasa pembuatan aplikasi web untuk dashboard, kasir, stok, booking, CRM, hingga sistem ujian online. Dirancang untuk alur kerja yang tidak bisa ditangani aplikasi jadi."
            />
            <div className={`${previewBox} flex flex-col border border-[#E2DFD5] bg-white`}>
              <BrowserDots />
              <div className="relative min-h-0 flex-1">
                <Image
                  src={bimbelDashboard}
                  alt="Dashboard admin bimbel buatan BisaGitu dengan statistik siswa, grafik partisipasi ujian, dan rata-rata nilai per mapel"
                  fill
                  sizes="(min-width: 900px) 560px, 100vw"
                  className="object-cover object-left-top"
                />
              </div>
            </div>
          </article>

          <article className={`${cardBase} bg-[#2E35F3] text-white`}>
            <CardHeader
              dark
              tag="Website"
              title="Website profesional yang mudah ditemukan"
              description="Jasa pembuatan website company profile, toko online, landing page, dan portal dengan sistem login. Responsif di HP maupun laptop dan SEO-friendly sejak awal."
            />
            <div className={`${previewBox} relative flex flex-col bg-white`}>
              <BrowserDots />
              <div className="relative min-h-0 flex-1">
                <Image
                  src={bimbelWebsite}
                  alt="Website bimbingan belajar buatan BisaGitu dengan hero foto siswa dan tombol daftar"
                  fill
                  sizes="(min-width: 900px) 560px, 100vw"
                  className="object-cover object-left-top"
                />
              </div>
              <span className="absolute bottom-3.5 left-3.5 rounded-full bg-white px-3 py-2 font-sans text-[12px] font-bold text-[#141418]">
                Rapi di HP maupun laptop
              </span>
            </div>
          </article>

          <article className={`${cardBase} bg-[#F4F4F2]`}>
            <CardHeader
              tag="Aplikasi mobile"
              title="Aplikasi Android & iOS"
              description="Jasa pembuatan aplikasi Android dan iOS untuk pelanggan, tim lapangan, atau produk digital Anda sendiri, dari desain tampilan sampai rilis di Play Store dan App Store."
            />
            <div className={`${previewBox} flex justify-center bg-white pt-6`}>
              <div className="h-[380px] w-[196px] flex-none rounded-t-[34px] bg-[#141418] px-2 pt-2">
                <Image
                  src={sereinMobile}
                  alt="Aplikasi mobile pencatat keuangan buatan BisaGitu dengan kartu saldo, pemasukan, pengeluaran, dan transaksi terbaru"
                  sizes="180px"
                  className="block h-auto w-full rounded-t-[26px]"
                />
              </div>
            </div>
          </article>

          <article className={`${cardBase} bg-[#F4F4F2]`}>
            <CardHeader
              tag="Integrasi & otomasi"
              title="Chatbot WhatsApp & integrasi AI"
              description="Hubungkan WhatsApp, payment gateway, API pihak ketiga, dan AI ke sistem Anda. Pertanyaan pelanggan dijawab otomatis 24 jam, pesanan tercatat tanpa input manual."
            />
            <ChatPreview />
          </article>
        </div>

        <p className="m-0 text-center font-sans text-[16px] text-[#3F3F46]">
          Butuh yang lain? Selama bisa dibuat dengan kode,{" "}
          <a href="#kontak" className="font-semibold text-[#2E35F3] underline underline-offset-4">
            ceritakan saja idenya
          </a>
          .
        </p>
      </div>
    </section>
  );
}
