import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { PROJECTS, getProject, type Project } from "@/lib/portfolio";
import { SITE_NAME, SITE_URL, WHATSAPP_URL } from "@/lib/site";

type Params = Promise<{ slug: string }>;

const pill = "self-start rounded-full border border-[#E2DFD5] bg-white px-3.5 py-1.5 font-sans text-[13px] text-[#3F3F46]";
const h2Class = "m-0 font-display text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.08] tracking-[-0.03em]";
const section = "mx-auto max-w-[1240px] px-5 pt-20 md:px-6 md:pt-[100px]";

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={back ? "M19 12H5M11 6l-6 6 6 6" : "M5 12h14M13 6l6 6-6 6"} />
    </svg>
  );
}

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const url = `/portofolio/${project.slug}`;
  const images = [{ url: project.cover.src, width: project.cover.width, height: project.cover.height, alt: project.coverAlt }];
  return {
    title: project.metaTitle,
    description: project.intro,
    alternates: { canonical: url },
    openGraph: { title: project.metaTitle, description: project.intro, url, type: "article", locale: "id_ID", siteName: SITE_NAME, images },
    twitter: { card: "summary_large_image", title: project.metaTitle, description: project.intro, images },
  };
}

function Gallery({ project }: { project: Project }) {
  const { gallery } = project;

  if (gallery.kind === "mobile") {
    return (
      <div className="grid grid-cols-1 gap-5 min-[900px]:grid-cols-3">
        {gallery.shots.map((shot) => (
          <figure key={shot.caption} className="m-0 flex flex-col items-center gap-3">
            <div className="relative aspect-[9/19] w-full max-w-[290px] overflow-hidden rounded-[38px] bg-[#141418] p-2">
              <div className="relative h-full w-full overflow-hidden rounded-[30px]">
                <Image src={shot.image} alt={shot.alt} fill sizes="290px" className="object-cover object-top" />
              </div>
            </div>
            <figcaption className="font-sans text-[14px] text-[#52525B]">{shot.caption}</figcaption>
          </figure>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 min-[900px]:grid-cols-2">
      {gallery.shots.map((shot) => (
        <figure key={shot.caption} className="m-0 flex flex-col gap-2.5">
          <Image
            src={shot.image}
            alt={shot.alt}
            sizes="(min-width: 900px) 600px, 100vw"
            className={`block aspect-[16/10] w-full rounded-[24px] border border-[#E2DFD5] bg-white object-cover ${shot.position ?? "object-top"}`}
          />
          <figcaption className="font-sans text-[14px] text-[#52525B]">{shot.caption}</figcaption>
        </figure>
      ))}
      <div className="col-span-full flex flex-wrap items-center justify-center gap-12 overflow-hidden rounded-[28px] bg-[#E6E7FD] px-6 pt-12 md:px-8">
        <div className="flex max-w-[420px] flex-[1_1_280px] flex-col gap-3 pb-12">
          <h3 className="m-0 font-display text-[28px] font-bold tracking-[-0.02em]">{gallery.mobile.title}</h3>
          <p className="m-0 font-sans text-[16px] leading-[1.6] text-[#3F3F46]">{gallery.mobile.text}</p>
        </div>
        <div className="h-[440px] w-[300px] flex-none overflow-hidden rounded-t-[40px] bg-[#141418] px-[9px] pt-[9px]">
          <Image src={gallery.mobile.image} alt={gallery.mobile.alt} sizes="282px" className="block h-auto w-full rounded-t-[32px]" />
        </div>
      </div>
    </div>
  );
}

export default async function PortofolioDetailPage({ params }: { params: Params }) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const next = getProject(project.next) ?? project;

  return (
    <SiteShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Beranda", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Portofolio", item: `${SITE_URL}/#portofolio` },
            { "@type": "ListItem", position: 3, name: project.name, item: `${SITE_URL}/portofolio/${project.slug}` },
          ],
        }}
      />
      <section aria-labelledby="case-title" className="mx-auto flex max-w-[1240px] flex-col gap-7 px-5 pt-10 md:px-6 md:pt-12">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-sans text-[14px] text-[#64646D]">
          <Link href="/" className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-[#3F3F46] hover:text-[#2E35F3]">
            <Arrow back />
            Beranda
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/#portofolio" className="inline-flex min-h-[44px] items-center text-[#3F3F46] hover:text-[#2E35F3]">
            Portofolio
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{project.name}</span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-8 min-[900px]:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] min-[900px]:gap-12">
          <div className="flex min-w-0 flex-col gap-5">
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="rounded-[8px] border border-[#E2DFD5] bg-white px-3 py-[5px] font-sans text-[13px] font-semibold">
                  {tag}
                </span>
              ))}
            </div>
            <h1 id="case-title" className="m-0 font-display text-[clamp(36px,5.4vw,68px)] font-bold leading-[1.02] tracking-[-0.04em]">
              {project.heading}
            </h1>
            <p className="m-0 max-w-[720px] font-sans text-[16px] leading-[1.6] text-[#52525B] md:text-[18px]">{project.intro}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#141418] px-[26px] font-sans text-[15px] font-semibold text-white transition-colors hover:bg-[#2E35F3]"
              >
                {project.liveLabel}
                <Arrow />
              </a>
              <Link
                href={`/portofolio/${next.slug}`}
                className="inline-flex min-h-[52px] items-center rounded-full border-[1.5px] border-[#141418] bg-white px-[26px] font-sans text-[15px] font-semibold text-[#141418] transition-colors hover:bg-[#F6F4EC]"
              >
                Lihat portofolio lain
              </Link>
            </div>
          </div>

          <aside
            aria-labelledby="ringkasan-title"
            className="flex flex-col gap-1.5 rounded-[28px] border border-[#E2DFD5] bg-white p-7 shadow-[0_18px_40px_rgba(20,20,24,0.06)]"
          >
            <h2 id="ringkasan-title" className="m-0 mb-1 font-display text-[20px] font-bold tracking-[-0.01em]">
              Ringkasan proyek
            </h2>
            <dl className="m-0 flex flex-col">
              {project.summary.map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-4 border-b border-[#ECECEA] py-3">
                  <dt className="flex-none font-sans text-[14px] text-[#64646D]">{label}</dt>
                  <dd className="m-0 text-right font-sans text-[15px] font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-col gap-2.5 pt-3.5">
              <span className="font-sans text-[14px] text-[#64646D]">Teknologi</span>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="rounded-[8px] bg-[#F4F4F2] px-3 py-[5px] font-sans text-[13px] font-semibold">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <Image
          src={project.cover}
          alt={project.heroAlt}
          priority
          sizes="(min-width: 1240px) 1192px, 100vw"
          className="block aspect-video w-full rounded-[28px] border border-[#E2DFD5] bg-white object-cover object-top shadow-[0_24px_60px_rgba(20,20,24,0.08)]"
        />
      </section>

      <section aria-label="Tantangan dan solusi" className={section}>
        <div className="grid grid-cols-1 gap-5 min-[900px]:grid-cols-2">
          <article className="flex flex-col gap-4 rounded-[28px] border border-[#E2DFD5] bg-white p-7 md:p-9">
            <span className={pill}>Tantangan</span>
            <h2 className={h2Class}>{project.challenge.title}</h2>
            <p className="m-0 font-sans text-[16px] leading-[1.65] text-[#52525B]">{project.challenge.text}</p>
          </article>
          <article className="flex flex-col gap-4 rounded-[28px] bg-[#C7EC56] p-7 md:p-9">
            <span className="self-start rounded-full bg-white px-3.5 py-1.5 font-sans text-[13px] text-[#141418]">Solusi BisaGitu</span>
            <h2 className={h2Class}>{project.solution.title}</h2>
            <p className="m-0 font-sans text-[16px] leading-[1.65] text-[#2B2B34]">{project.solution.text}</p>
          </article>
        </div>
      </section>

      <section aria-labelledby="fitur-title" className={`${section} flex flex-col gap-9`}>
        <div className="flex flex-col gap-3.5">
          <span className={pill}>Fitur utama</span>
          <h2 id="fitur-title" className={`${h2Class} max-w-[720px]`}>
            {project.featuresTitle}
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-5 min-[900px]:grid-cols-3">
          {project.features.map((f, i) => {
            const first = i === 0;
            return (
              <article
                key={f.title}
                className={`flex flex-col gap-3.5 rounded-[24px] p-[26px] ${first ? "bg-[#141418] text-white" : "border border-[#E2DFD5] bg-white"}`}
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-[12px] font-display font-bold text-[#141418] ${first ? "bg-[#C7EC56]" : "bg-[#F4F4F2]"}`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="m-0 font-display text-[22px] font-bold tracking-[-0.01em]">{f.title}</h3>
                <p className={`m-0 font-sans text-[15px] leading-[1.6] ${first ? "text-[#D4D4DC]" : "text-[#52525B]"}`}>{f.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="galeri-title" className={`${section} flex flex-col gap-9`}>
        <div className="flex flex-col gap-3.5">
          <span className={pill}>Galeri</span>
          <h2 id="galeri-title" className={h2Class}>
            {project.galleryTitle}
          </h2>
        </div>
        <Gallery project={project} />
      </section>

      <section aria-labelledby="angka-title" className={`${section} flex flex-col gap-[18px]`}>
        <span className={pill}>Dalam angka</span>
        <h2 id="angka-title" className={h2Class}>
          {project.statsTitle}
        </h2>
        <div className="grid grid-cols-1 gap-5 min-[900px]:grid-cols-3">
          {project.stats.map((s, i) => {
            const first = i === 0;
            return (
              <div
                key={s.value}
                className={`flex flex-col gap-2 rounded-[22px] p-6 ${first ? "bg-[#2E35F3] text-white" : "border border-[#E2DFD5] bg-white"}`}
              >
                <span className="font-display text-[40px] font-bold leading-none tracking-[-0.03em]">{s.value}</span>
                <span className={`font-sans text-[14px] leading-[1.5] ${first ? "text-[#DDE0FF]" : "text-[#52525B]"}`}>{s.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="cta-title" className="mx-auto max-w-[1240px] px-5 py-20 md:px-6 md:py-[100px]">
        <div className="flex flex-wrap items-center justify-between gap-7 rounded-[32px] bg-[#141418] p-8 text-white md:p-12">
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3">
            <h2 id="cta-title" className={h2Class}>
              {project.ctaTitle}
            </h2>
            <p className="m-0 font-sans text-[16px] leading-[1.6] text-[#D4D4DC]">Ceritakan kebutuhan Anda. Diskusi pertama gratis.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {WHATSAPP_URL ? (
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center rounded-full bg-[#C7EC56] px-6 font-sans text-[15px] font-semibold text-[#141418] transition-colors hover:bg-white"
              >
                Chat via WhatsApp
              </a>
            ) : (
              <Link
                href="/#kontak"
                className="inline-flex min-h-[52px] items-center rounded-full bg-[#C7EC56] px-6 font-sans text-[15px] font-semibold text-[#141418] transition-colors hover:bg-white"
              >
                Konsultasi Gratis
              </Link>
            )}
            <Link
              href={`/portofolio/${next.slug}`}
              className="inline-flex min-h-[52px] items-center gap-2 rounded-full border-[1.5px] border-white px-6 font-sans text-[15px] font-semibold text-white transition-colors hover:bg-white hover:text-[#141418]"
            >
              Proyek berikutnya
              <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
