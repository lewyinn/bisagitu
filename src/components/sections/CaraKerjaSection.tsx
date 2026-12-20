import React from "react";
import Image from "next/image";
import fotoKolaborasi from "@/assets/photos/kolaborasi.jpg";

const CARA_KERJA_STEPS = [
  {
    title: "Konsultasi gratis kebutuhan Anda",
    description:
      "Ceritakan ide atau kebutuhan website dan aplikasi Anda lewat WhatsApp atau telepon. Gratis dan tanpa istilah teknis.",
  },
  {
    title: "Rancangan fitur & rincian biaya",
    description:
      "Anda menerima rancangan fitur, alur aplikasi, estimasi waktu pengerjaan, dan rincian biaya pembuatan sebelum proyek dimulai.",
  },
  {
    title: "Pengembangan, uji coba & rilis",
    description:
      "Pantau progres pengembangan tiap minggu dan coba versi demonya. Setelah lolos uji, kami bantu rilis ke server, Play Store, atau App Store dan ajari tim Anda cara memakainya.",
  },
];

const PROMISES = [
  {
    title: "Hak milik penuh",
    description: "Sistem dan seluruh datanya jadi milik Anda.",
    iconBg: "bg-[#C7EC56]",
    iconColor: "#141418",
  },
  {
    title: "Tanpa biaya tersembunyi",
    description: "Rincian biaya disepakati di awal.",
    iconBg: "bg-[#2E35F3]",
    iconColor: "#FFFFFF",
  },
  {
    title: "Garansi jelas",
    description: "3 bulan untuk jasa pembuatan, atau penuh selama langganan tahunan aktif.",
    iconBg: "bg-[#141418]",
    iconColor: "#C7EC56",
  },
];

export function CaraKerjaSection() {
  return (
    <>
      <section
        id="cara-kerja"
        aria-labelledby="kerja-title"
        className="mx-auto flex max-w-[1240px] scroll-mt-28 flex-wrap items-center gap-12 px-5 py-20 md:px-6 md:py-[110px]"
      >
        <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-7">
          <span className="self-start rounded-full border border-[#E2DFD5] bg-white px-3.5 py-1.5 font-sans text-[13px] text-[#3F3F46]">Cara kerja</span>
          <h2 id="kerja-title" className="m-0 font-display text-[clamp(32px,4.4vw,52px)] font-bold leading-[1.05] tracking-[-0.035em]">
            Proses pembuatan website &amp; aplikasi dalam 3 langkah.
          </h2>
          <ol className="m-0 flex list-none flex-col gap-2.5 p-0">
            {CARA_KERJA_STEPS.map((step, i) => {
              const first = i === 0;
              return (
                <li
                  key={step.title}
                  className={`flex items-start gap-4 rounded-[20px] p-5 ${
                    first ? "bg-[#141418] text-white" : "border border-[#E2DFD5] bg-white"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 flex-none items-center justify-center rounded-[10px] font-display font-bold ${
                      first ? "bg-[#C7EC56] text-[#141418]" : "bg-[#F4F4F2]"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="m-0 mb-1 font-display text-[19px] font-bold">{step.title}</h3>
                    <p className={`m-0 font-sans text-[14.5px] leading-[1.55] ${first ? "text-[#D4D4DC]" : "text-[#52525B]"}`}>
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="relative h-[440px] min-w-0 flex-[1_1_460px] md:h-[520px]">
          <Image
            src={fotoKolaborasi}
            alt="Dua rekan kerja membahas pekerjaan di depan laptop"
            fill
            sizes="(min-width: 1024px) 590px, 100vw"
            className="rounded-[28px] object-cover"
          />
          <figure className="absolute bottom-5 left-5 right-5 m-0 flex max-w-[380px] flex-col gap-2.5 rounded-[22px] bg-white p-5 shadow-[0_18px_40px_rgba(20,20,24,0.14)]">
            <blockquote className="m-0 font-display text-[18px] font-medium leading-[1.35]">
              “Software yang baik terasa sederhana bagi orang yang memakainya.”
            </blockquote>
            <figcaption className="font-sans text-[13px] text-[#52525B]">
              <strong className="text-[#141418]">Moch. Ridho Kurniawan</strong>, Founder
            </figcaption>
          </figure>
          <span className="absolute right-5 top-5 rounded-full bg-[#C7EC56] px-3.5 py-2 font-sans text-[13px] font-bold">Progres tiap minggu</span>
        </div>
      </section>

      <section aria-labelledby="jaminan-title" className="mx-auto max-w-[1240px] px-5 pb-20 md:px-6 md:pb-[100px]">
        <h2 id="jaminan-title" className="sr-only">
          Jaminan
        </h2>
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4 p-0">
          {PROMISES.map((p) => (
            <li key={p.title} className="flex items-start gap-4 rounded-[22px] border border-[#E2DFD5] bg-white p-6">
              <span className={`flex h-11 w-11 flex-none items-center justify-center rounded-[14px] ${p.iconBg}`}>
                <svg width="20" height="20" viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M4 9.5l3.2 3L14 5.5" stroke={p.iconColor} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <h3 className="m-0 mb-1 font-display text-[18px] font-bold">{p.title}</h3>
                <p className="m-0 font-sans text-[14.5px] leading-[1.55] text-[#52525B]">{p.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
