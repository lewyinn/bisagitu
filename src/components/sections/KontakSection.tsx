import React from "react";
import Image from "next/image";
import { Sparkle } from "@/components/ui/Sparkle";
import { HAS_WHATSAPP_CONFIG, OFFICIAL_EMAIL, buildContactTarget } from "@/data/landing-content";

export function KontakSection() {
  const chat = buildContactTarget("Halo BisaGitu Studio, saya ingin diskusi soal proyek website atau aplikasi.");

  return (
    <section id="kontak" aria-labelledby="kontak-title" className="mx-auto max-w-[1240px] scroll-mt-28 px-5 py-20 md:px-6 md:py-[100px]">
      <div className="relative flex flex-wrap items-end gap-6 overflow-hidden rounded-[28px] bg-[#C7EC56] px-6 pt-10 md:rounded-[36px] md:px-14 md:pt-14">
        <Sparkle size={30} className="absolute right-[38%] top-12 hidden lg:block" />
        <div aria-hidden="true" className="absolute -bottom-[120px] -right-20 hidden h-[460px] w-[460px] rounded-full bg-[#B6DC45] md:block" />

        <div className="relative flex min-w-0 flex-[1_1_480px] flex-col gap-[18px] pb-10 md:pb-14">
          <span className="self-start rounded-[8px] border border-[#141418] px-2.5 py-1 font-sans text-[12px]">Mulai dari sini</span>
          <h2 id="kontak-title" className="m-0 font-display text-[clamp(34px,5vw,64px)] font-bold leading-none tracking-[-0.04em]">
            Ceritakan ide Anda. Diskusi pertama gratis.
          </h2>
          <p className="m-0 max-w-[460px] font-sans text-[16px] leading-[1.6] text-[#2B2B34] md:text-[17px]">
            Belum tahu butuh website atau aplikasi? Tidak apa-apa, kita tentukan bareng. Kami balas dalam 2 jam.
          </p>
          <div className="flex flex-wrap gap-3 pt-1.5">
            {HAS_WHATSAPP_CONFIG && (
              <a
                href={chat.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] items-center rounded-full bg-[#141418] px-[26px] font-sans text-[16px] font-semibold text-white transition-colors hover:bg-[#2E35F3]"
              >
                Chat via WhatsApp
              </a>
            )}
            <a
              href={`mailto:${OFFICIAL_EMAIL}`}
              className={`inline-flex min-h-[54px] items-center rounded-full px-6 font-sans text-[16px] font-semibold transition-colors ${
                HAS_WHATSAPP_CONFIG ? "bg-white text-[#141418] hover:bg-[#FAF9F5]" : "bg-[#141418] text-white hover:bg-[#2E35F3]"
              }`}
            >
              {OFFICIAL_EMAIL}
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-[240px] flex-none sm:w-[320px]">
          <Image
            src="/gitu/gitu-laptop.svg"
            alt="Gitu, maskot axolotl emas BisaGitu, memegang laptop"
            width={600}
            height={720}
            className="block h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}
