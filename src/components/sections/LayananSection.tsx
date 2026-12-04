import React from "react";
import Image from "next/image";

const cardTitle = "m-0 font-display text-[22px] font-bold md:text-[24px]";
const cardDesc = "m-0 font-sans text-[15px] leading-[1.55]";

function StockPreview() {
  const rows: [string, string, string][] = [
    ["Kopi Arabika 250g", "Aman", "bg-[#C7EC56]"],
    ["Gula Aren 1kg", "Hampir habis", "bg-[#FEF3C7]"],
    ["Cup 16oz", "Aman", "bg-[#C7EC56]"],
  ];
  return (
    <div aria-hidden="true" className="flex flex-col gap-3 rounded-[20px] bg-white p-5">
      <div className="flex justify-between font-sans text-[13px] font-semibold">
        <span>Stok Gudang</span>
        <span className="text-[#2E35F3]">Hari ini</span>
      </div>
      {rows.map(([name, status, bg]) => (
        <div key={name} className="flex items-center justify-between rounded-[12px] bg-[#FAF9F5] px-3 py-2.5 font-sans text-[13px]">
          <span>{name}</span>
          <span className={`rounded-full px-2 py-[3px] text-[11px] font-bold ${bg}`}>{status}</span>
        </div>
      ))}
    </div>
  );
}

function PhonePreview() {
  return (
    <div aria-hidden="true" className="flex justify-center pt-1.5">
      <div className="flex h-[220px] w-[170px] flex-col gap-2 rounded-[28px] bg-[#141418] px-3 py-3.5">
        <div className="mx-auto mb-1.5 h-1.5 w-[50px] rounded-full bg-[#3B3B46]" />
        <div className="rounded-[12px] bg-[#1A1A20] p-2.5 font-sans text-[11px] text-white">
          Absen masuk
          <div className="font-display text-[20px] font-bold text-[#C7EC56]">08.02</div>
        </div>
        <div className="rounded-[12px] bg-[#1A1A20] p-2.5 font-sans text-[11px] text-[#D4D4DC]">Lokasi: Gudang Bogor</div>
        <div className="mt-auto rounded-full bg-[#C7EC56] p-2.5 text-center font-sans text-[11px] font-bold">Kirim laporan</div>
      </div>
    </div>
  );
}

function ChatPreview() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-2.5 rounded-[20px] bg-white p-5">
      <div className="max-w-[260px] self-start rounded-[14px_14px_14px_4px] bg-[#F4F4F2] px-3 py-2.5 font-sans text-[13px]">
        Pesanan saya sudah dikirim?
      </div>
      <div className="max-w-[280px] self-end rounded-[14px_14px_4px_14px] bg-[#DCF8C6] px-3 py-2.5 font-sans text-[13px]">
        Sudah, Kak. Nomor resi dikirim otomatis ke chat ini.
      </div>
      <div className="self-end font-sans text-[11px] text-[#64646D]">
        Balasan otomatis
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

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <article className="flex flex-col gap-[22px] rounded-[28px] bg-[#F4F4F2] p-6 md:p-7">
            <div className="flex flex-col gap-2">
              <h3 className={cardTitle}>Aplikasi web &amp; sistem internal</h3>
              <p className={`${cardDesc} text-[#52525B]`}>
                Dashboard, kasir, stok, booking, CRM, atau alur kerja khusus yang tidak ada di aplikasi jadi.
              </p>
            </div>
            <StockPreview />
          </article>

          <article className="flex flex-col gap-[22px] rounded-[28px] bg-[#2E35F3] p-6 text-white md:p-7">
            <div className="flex flex-col gap-2">
              <h3 className={cardTitle}>Website</h3>
              <p className={`${cardDesc} text-[#DDE0FF]`}>
                Company profile, toko online, landing page, portal, sampai website dengan sistem login.
              </p>
            </div>
            <div className="relative h-[230px] overflow-hidden rounded-[20px]">
              <Image
                src="/photos/tim.jpg"
                alt="Tim kecil tersenyum melihat layar laptop"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
                style={{ objectPosition: "50% 51%" }}
              />
              <span className="absolute bottom-3.5 left-3.5 rounded-full bg-white px-3 py-2 font-sans text-[12px] font-bold text-[#141418]">
                Rapi di HP maupun laptop
              </span>
            </div>
          </article>

          <article className="flex flex-col gap-[22px] rounded-[28px] bg-[#F4F4F2] p-6 md:p-7">
            <div className="flex flex-col gap-2">
              <h3 className={cardTitle}>Aplikasi mobile</h3>
              <p className={`${cardDesc} text-[#52525B]`}>Android dan iOS, untuk pelanggan, tim lapangan, atau produk Anda sendiri.</p>
            </div>
            <PhonePreview />
          </article>

          <article className="flex flex-col gap-[22px] rounded-[28px] bg-[#F4F4F2] p-6 md:p-7">
            <div className="flex flex-col gap-2">
              <h3 className={cardTitle}>Integrasi &amp; otomasi</h3>
              <p className={`${cardDesc} text-[#52525B]`}>
                Sambungkan WhatsApp, payment gateway, API pihak lain, atau AI ke sistem yang sudah ada.
              </p>
            </div>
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
