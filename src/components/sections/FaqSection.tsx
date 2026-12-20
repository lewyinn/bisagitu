import React from "react";
import Image from "next/image";
import { JsonLd } from "@/components/seo/JsonLd";
import gituThink from "@/assets/gitu/gitu-think.svg";

const FAQ_ITEMS = [
  {
    question: "Jasa pembuatan apa saja yang tersedia di BisaGitu?",
    answer:
      "BisaGitu melayani jasa pembuatan website (company profile, toko online, landing page), aplikasi web dan sistem informasi, aplikasi Android dan iOS, sampai integrasi WhatsApp, payment gateway, dan AI. Kalau belum yakin bentuknya, ceritakan saja idenya dan kita tentukan bareng.",
  },
  {
    question: "Berapa lama proses pembuatan website atau aplikasi?",
    answer:
      "Tergantung ukuran proyeknya. Pembuatan website sederhana sekitar 1–2 minggu, sedangkan aplikasi web atau aplikasi mobile biasanya beberapa minggu sampai beberapa bulan. Estimasi waktunya disampaikan bersama rancangan fitur.",
  },
  {
    question: "Berapa biaya jasa pembuatan website dan aplikasi?",
    answer:
      "Biaya dihitung dari fitur dan tingkat kerumitannya, bukan paket kaku. Setelah konsultasi gratis, Anda menerima rincian biaya sebelum proyek dimulai. Pembayaran bisa bertahap sesuai progres yang disepakati, tidak harus lunas di awal.",
  },
  {
    question: "Saya awam soal IT, apakah tetap bisa membuat aplikasi?",
    answer:
      "Bisa. Ceritakan apa yang ingin dicapai, kami yang menerjemahkannya menjadi fitur dan solusi paling sederhana, tanpa istilah teknis.",
  },
  {
    question: "Siapa pemilik sistem dan data website atau aplikasinya?",
    answer: "Milik Anda sepenuhnya. Akses sistem dan seluruh data diserahkan penuh ke Anda.",
  },
  {
    question: "Apakah ada garansi setelah website atau aplikasi selesai?",
    answer:
      "Setiap proyek termasuk pelatihan pemakaian. Garansi penuh berlaku selama langganan tahunan (hosting dan domain) aktif, atau 3 bulan untuk jasa pembuatan saja. Setelah itu, perbaikan dikenai biaya yang kami sampaikan sebelum dikerjakan.",
  },
];

export function FaqSection() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ_ITEMS.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <section id="faq" aria-labelledby="faq-title" className="scroll-mt-28 border-y border-[#E2DFD5] bg-white">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-start gap-12 px-5 py-20 md:px-6 md:py-[100px]">
          <div className="flex flex-[1_1_340px] flex-col gap-4">
            <span className="self-start rounded-full border border-[#E2DFD5] bg-[#FAF9F5] px-3.5 py-1.5 font-sans text-[13px] text-[#3F3F46]">Tanya jawab</span>
            <h2 id="faq-title" className="m-0 font-display text-[clamp(32px,4.4vw,52px)] font-bold leading-[1.05] tracking-[-0.035em]">
              FAQ jasa pembuatan website &amp; aplikasi.
            </h2>
            <div className="relative mt-4 flex items-center gap-3 overflow-hidden rounded-[22px] bg-[#F4F4F2] p-[22px]">
              <div className="flex flex-1 flex-col gap-2">
                <h3 className="m-0 font-display text-[19px] font-bold">Masih ada pertanyaan?</h3>
                <p className="m-0 font-sans text-[14px] leading-[1.55] text-[#52525B]">Tanya langsung saja, tanpa harus paham istilah teknis.</p>
                <a
                  href="#kontak"
                  className="mt-1 inline-flex min-h-[44px] items-center self-start rounded-full bg-[#141418] px-[18px] font-sans text-[14px] font-semibold text-white transition-colors hover:bg-[#2E35F3]"
                >
                  Tanya langsung
                </a>
              </div>
              <Image src={gituThink} alt="" width={600} height={720} className="block h-auto w-[110px] flex-none sm:w-[132px]" />
            </div>
          </div>

          <div className="flex flex-[2_1_560px] flex-col gap-2.5">
            {FAQ_ITEMS.map((item, i) => (
              <details key={item.question} className="faq-details rounded-[18px] bg-[#FAF9F5] px-[22px]">
                <summary className="flex min-h-[44px] items-center gap-[18px] py-[18px] font-sans text-[16px] font-semibold">
                  <span className="font-mono text-[13px] text-[#64646D]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1">{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="faq-plus flex h-[30px] w-[30px] flex-none items-center justify-center rounded-full border border-[#E2DFD5] bg-white"
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12">
                      <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </span>
                </summary>
                <p className="m-0 pb-5 pl-0 pr-2 font-sans text-[15px] leading-[1.65] text-[#52525B] sm:px-12">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
