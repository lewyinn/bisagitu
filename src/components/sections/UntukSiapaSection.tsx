import React from "react";
import Image, { type StaticImageData } from "next/image";
import fotoUmkm from "@/assets/photos/umkm.jpg";
import fotoKolaborasi from "@/assets/photos/kolaborasi.jpg";
import fotoStartup from "@/assets/photos/startup.jpg";

interface Segment {
  tag: string;
  title: string;
  description: string;
  image: StaticImageData;
  alt: string;
  cardClass: string;
  tagClass: string;
  descClass: string;
  imageClass?: string;
}

const SEGMENTS: Segment[] = [
  {
    tag: "UMKM & toko online",
    title: "Website UMKM yang siap jualan",
    description:
      "Website UMKM, toko online, hingga aplikasi kasir dan stok yang mengikuti cara kerja usaha Anda, dibuat agar mudah ditemukan pelanggan di Google.",
    image: fotoUmkm,
    alt: "Pemilik usaha online memeriksa paket pesanan",
    cardClass: "bg-[#141418] text-white",
    tagClass: "border-white",
    descClass: "text-[#D4D4DC]",
  },
  {
    tag: "Perusahaan & instansi",
    title: "Sistem informasi sesuai alur kerja",
    description:
      "Pembuatan sistem informasi, dashboard, portal layanan publik, dan integrasi data antar divisi, dirancang mengikuti SOP perusahaan atau instansi Anda.",
    image: fotoKolaborasi,
    alt: "Dua rekan kerja berdiskusi di depan laptop di kantor",
    cardClass: "bg-[#ECECEA]",
    tagClass: "border-[#141418]",
    descClass: "text-[#52525B]",
  },
  {
    tag: "Startup & ide produk",
    title: "Dari ide jadi aplikasi",
    description:
      "Jasa pembuatan MVP aplikasi web, Android, dan iOS untuk diuji ke pengguna nyata, lalu dikembangkan bertahap sesuai masukan mereka.",
    image: fotoStartup,
    alt: "Tim startup menyusun journey map pengguna dengan sticky notes di atas meja",
    cardClass: "bg-[#C7EC56]",
    tagClass: "border-[#141418]",
    descClass: "",
    imageClass: "object-[50%_35%]",
  },
];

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
        {SEGMENTS.map((s) => (
          <article key={s.tag} className={`relative flex min-h-[516px] flex-col gap-3 overflow-hidden rounded-[28px] p-7 ${s.cardClass}`}>
            <span className={`self-start rounded-[8px] border px-2.5 py-1 font-sans text-[12px] ${s.tagClass}`}>{s.tag}</span>
            <h3 className="m-0 font-display text-[26px] font-bold tracking-[-0.02em] md:text-[30px]">{s.title}</h3>
            <p className={`m-0 font-sans text-[15px] leading-[1.55] ${s.descClass}`}>{s.description}</p>
            <Image
              src={s.image}
              alt={s.alt}
              width={700}
              height={440}
              className={`absolute -bottom-5 left-7 right-7 h-[220px] w-[calc(100%-56px)] rounded-[20px] object-cover ${s.imageClass ?? ""}`}
            />
          </article>
        ))}
      </div>
    </section>
  );
}
