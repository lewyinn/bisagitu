import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/lib/portfolio";

export function PortofolioSection() {
  return (
    <section
      id="portofolio"
      aria-labelledby="porto-title"
      className="mx-auto flex max-w-[1240px] scroll-mt-28 flex-col gap-11 px-5 pt-20 md:px-6 md:pt-[110px]"
    >
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div className="flex flex-col gap-3.5">
          <span className="self-start rounded-full border border-[#E2DFD5] bg-white px-3.5 py-1.5 font-sans text-[13px] text-[#3F3F46]">Portofolio</span>
          <h2 id="porto-title" className="m-0 max-w-[640px] font-display text-[clamp(32px,4.4vw,52px)] font-bold leading-[1.05] tracking-[-0.035em]">
            Website &amp; aplikasi yang sudah kami bangun.
          </h2>
        </div>
        <p className="m-0 max-w-[380px] font-sans text-[16px] leading-[1.6] text-[#52525B]">
          Contoh hasil jasa pembuatan website dan aplikasi BisaGitu untuk klien dari berbagai bidang usaha.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 min-[900px]:grid-cols-2">
        {PROJECTS.map((project) => (
          <article key={project.slug} className="flex flex-col gap-5 rounded-[28px] border border-[#E2DFD5] bg-white p-3.5">
            <Image
              src={project.cover}
              alt={project.coverAlt}
              sizes="(min-width: 900px) 580px, 100vw"
              className={`block aspect-[16/10] w-full rounded-[20px] object-cover object-left-top ${project.coverBg}`}
            />
            <div className="flex flex-col gap-3 px-3 pb-3">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-[8px] bg-[#F4F4F2] px-2.5 py-1 font-sans text-[12px] font-semibold">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="m-0 font-display text-[26px] font-bold tracking-[-0.02em]">{project.name}</h3>
              <p className="m-0 font-sans text-[15px] leading-[1.55] text-[#52525B]">{project.cardDescription}</p>
              <Link
                href={`/portofolio/${project.slug}`}
                className="inline-flex min-h-[44px] items-center gap-2 self-start font-sans text-[15px] font-semibold text-[#2E35F3] hover:text-[#1B21B8]"
              >
                Lihat detail proyek
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
