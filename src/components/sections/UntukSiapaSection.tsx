import React from "react";
import Image from "next/image";
import { Sparkle } from "@/components/ui/Sparkle";

const tagClass = "self-start rounded-[8px] border px-2.5 py-1 font-sans text-[12px]";
const titleClass = "m-0 font-display text-[26px] font-bold tracking-[-0.02em] md:text-[30px]";

export function UntukSiapaSection() {
  return (
    <section
      id="untuk-siapa"
      aria-labelledby="siapa-title"
      className="mx-auto flex max-w-[1240px] scroll-mt-28 flex-col gap-11 px-5 pb-20 pt-20 md:px-6 md:pb-[90px] md:pt-[110px]"
    >
      <div className="flex flex-col items-center gap-3.5 text-center">
        <span className="rounded-full border border-[#E2DFD5] bg-white px-3.5 py-1.5 font-sans text-[13px] text-[#3F3F46]">Untuk siapa</span>
        <h2 id="siapa-title" className="m-0 max-w-[720px] font-display text-[clamp(32px,4.4vw,56px)] font-bold leading-[1.04] tracking-[-0.035em]">
          Siapa pun yang butuh software, dari usaha kecil sampai instansi.
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <article className="relative flex min-h-[460px] flex-col gap-3 overflow-hidden rounded-[28px] bg-[#141418] p-7 text-white">
          <span className={`${tagClass} border-white`}>Usaha &amp; UMKM</span>
          <h3 className={titleClass}>Usaha jalan lebih rapi</h3>
          <p className="m-0 font-sans text-[15px] leading-[1.55] text-[#D4D4DC]">
            Website, toko online, atau aplikasi internal yang dibuat mengikuti cara kerja usaha Anda.
          </p>
          <Image
            src="/photos/umkm.jpg"
            alt="Pemilik usaha online memeriksa paket pesanan"
            width={700}
            height={440}
            className="absolute -bottom-5 left-7 right-7 h-[220px] w-[calc(100%-56px)] rounded-[20px] object-cover"
          />
        </article>

        <article className="relative flex min-h-[460px] flex-col gap-3 overflow-hidden rounded-[28px] bg-[#ECECEA] p-7">
          <span className={`${tagClass} border-[#141418]`}>Perusahaan &amp; instansi</span>
          <h3 className={titleClass}>Software sesuai proses kerja</h3>
          <p className="m-0 font-sans text-[15px] leading-[1.55] text-[#52525B]">
            Sistem internal, dashboard, portal layanan, dan integrasi yang menyambungkan data antar bagian.
          </p>
          <Image
            src="/photos/kolaborasi.jpg"
            alt="Dua rekan kerja berdiskusi di depan laptop di kantor"
            width={700}
            height={440}
            className="absolute -bottom-5 left-7 right-7 h-[220px] w-[calc(100%-56px)] rounded-[20px] object-cover"
          />
        </article>

        <article className="relative flex min-h-[460px] flex-col gap-3 overflow-hidden rounded-[28px] bg-[#C7EC56] p-7">
          <span className={`${tagClass} border-[#141418]`}>Startup &amp; ide baru</span>
          <h3 className={titleClass}>Dari ide jadi produk</h3>
          <p className="m-0 font-sans text-[15px] leading-[1.55]">
            Versi pertama aplikasi web atau mobile untuk diuji ke pengguna, lalu dikembangkan bertahap.
          </p>
          <div
            aria-hidden="true"
            className="absolute bottom-7 right-6 flex w-[210px] -rotate-[4deg] flex-col gap-2.5 rounded-[18px] bg-white p-4 shadow-[0_14px_30px_rgba(20,20,24,0.12)]"
          >
            <div className="font-sans text-[12px] text-[#52525B]">Rilis versi 1.0</div>
            {["Desain", "Pengembangan"].map((label) => (
              <div key={label} className="flex items-center gap-2 font-sans text-[13px] font-semibold">
                <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 9.5l3.2 3L14 5.5" stroke="#2E35F3" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
                {label}
              </div>
            ))}
            <div className="pl-6 font-sans text-[13px] text-[#64646D]">
              Rilis
            </div>
          </div>
          <Sparkle size={44} className="absolute bottom-10 left-[30px]" />
        </article>
      </div>
    </section>
  );
}
