"use client";

import React, { useState } from "react";
import { m } from "framer-motion";
import {
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  FaqCategory,
  HAS_WHATSAPP_CONFIG,
  buildContactTarget,
} from "@/data/landing-content";
import {
  fadeUpItem,
  scaleUpCard,
  staggerContainer,
} from "@/components/ui/MotionWrapper";

/**
 * Section - FAQ (Accordion)
 * Matches Figma Desktop Node 385:2 & Mobile Node 385:56
 */
export function FaqSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<FaqCategory>("Semua Pertanyaan");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    "faq-1": true,
  });

  const filteredItems =
    selectedCategory === "Semua Pertanyaan"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCategory);

  const handleToggle = (id: string, isOpen: boolean) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: isOpen,
    }));
  };

  const contactTarget = buildContactTarget(
    "Halo Tim BisaGitu, saya ingin bertanya seputar pembuatan solusi teknologi untuk usaha/instansi saya."
  );

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full scroll-mt-24 md:scroll-mt-28 bg-[#FFFFFF] py-8 px-5 md:py-[72px] xl:px-[72px]"
    >
      <m.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mx-auto max-w-[960px] flex flex-col items-center gap-6 md:gap-8"
      >
        {/* FAQ Header (385:3) */}
        <m.div
          variants={fadeUpItem}
          className="flex flex-col items-start md:items-center text-left md:text-center gap-2.5 w-full"
        >
          <span className="inline-flex items-center rounded-full bg-[#EEF0FF] border border-[#2E35F3] px-3.5 py-[5px] font-mono font-medium text-[11px] leading-[15px] tracking-[0.04em] text-[#2E35F3] uppercase">
            FAQ PERTANYAAN UMUM
          </span>
          <h2
            id="faq-heading"
            className="font-display font-bold text-[24px] leading-[1.2] sm:text-[32px] lg:text-[36px] lg:leading-[42px] tracking-[-0.015em] text-[#141418]"
          >
            Pertanyaan yang Sering Diajukan?
          </h2>
          <p className="max-w-[620px] font-sans font-normal text-[13.5px] md:text-[15px] leading-[23px] text-[#52525B]">
            Jawaban singkat dan jujur seputar biaya, waktu pengerjaan, dan cara
            kerja tim BisaGitu.
          </p>
        </m.div>

        {/* FAQ Filter Pills + Accordion Stack (385:13) */}
        <m.div
          variants={fadeUpItem}
          className="w-full flex flex-col items-center gap-4 md:gap-[18px]"
        >
          {/* Filter Pills (385:14) */}
          <div
            role="group"
            aria-label="Filter kategori pertanyaan"
            className="inline-flex flex-wrap items-center justify-center rounded-2xl sm:rounded-full bg-[#F6F4EC] border border-[#E2DFD5] p-1.5 gap-1.5"
          >
            {FAQ_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isSelected}
                  className={`relative inline-flex items-center justify-center min-h-[44px] sm:min-h-[36px] rounded-full px-4 py-2 font-sans font-bold text-[12px] leading-[15px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E35F3] ${
                    isSelected
                      ? "text-[#FFFFFF]"
                      : "text-[#52525B] hover:text-[#141418]"
                  }`}
                >
                  {isSelected && (
                    <m.span
                      layoutId="faq-filter-pill"
                      className="absolute inset-0 rounded-full bg-[#141418]"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          {/* Accordion Stack (385:23) */}
          <div className="w-full flex flex-col gap-2.5">
            {filteredItems.length === 0 ? (
              <div className="rounded-[16px] bg-[#FAF9F5] border-[1.2px] border-[#E2DFD5] p-6 text-center flex flex-col items-center gap-3">
                <p className="font-sans text-[13.5px] text-[#52525B]">
                  Belum ada pertanyaan pada kategori ini.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedCategory("Semua Pertanyaan")}
                  className="inline-flex items-center justify-center min-h-[44px] rounded-full bg-[#141418] px-5 py-2 font-sans font-bold text-[12.5px] text-[#FFFFFF] cursor-pointer"
                >
                  Tampilkan Semua Pertanyaan
                </button>
              </div>
            ) : (
              filteredItems.map((item) => {
                const isOpen = !!openIds[item.id];
                const answerId = `${item.id}-answer`;
                return (
                  <details
                    key={item.id}
                    open={isOpen}
                    onToggle={(e) =>
                      handleToggle(item.id, e.currentTarget.open)
                    }
                    className={`faq-details group rounded-[16px] transition-colors ${
                      isOpen
                        ? "bg-[#EEF0FF] border-[1.8px] border-[#2E35F3]"
                        : "bg-[#FAF9F5] border-[1.2px] border-[#E2DFD5] hover:border-[#141418]/40"
                    }`}
                  >
                    <summary
                      aria-controls={answerId}
                      className="cursor-pointer select-none px-5 py-4 md:px-6 md:py-[18px] min-h-[56px] flex items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E35F3] rounded-[16px]"
                    >
                      <span className="font-display font-bold text-[14.5px] md:text-[16px] leading-[20px] text-[#141418]">
                        {item.question}
                      </span>

                      <span
                        aria-hidden="true"
                        className={`inline-flex items-center justify-center rounded-full px-3.5 py-1 font-sans font-bold text-[11px] leading-[14px] shrink-0 transition-colors ${
                          isOpen
                            ? "bg-[#C7EC56] border-[1.2px] border-[#141418] text-[#141418]"
                            : "bg-[#FFFFFF] border-[1.2px] border-[#D8D5CA] text-[#141418]"
                        }`}
                      >
                        {isOpen ? "Tutup" : "Lihat"}
                      </span>
                    </summary>

                    <div
                      id={answerId}
                      className="px-5 pb-5 md:px-6 md:pb-[22px] flex flex-col gap-3"
                    >
                      <div
                        className="w-full h-[1px] bg-[#C7CEFF]"
                        aria-hidden="true"
                      />
                      <p className="font-sans font-normal text-[13px] md:text-[13.5px] leading-[21px] text-[#27272A]">
                        {item.answer}
                      </p>
                    </div>
                  </details>
                );
              })
            )}
          </div>
        </m.div>

        {/* FAQ Direct Help Card (385:8) */}
        <m.div
          variants={scaleUpCard}
          className="w-full rounded-[18px] bg-[#FAF9F5] border-[1.2px] border-[#E2DFD5] p-5 md:px-6 md:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex flex-col gap-1 max-w-[650px]">
            <h3 className="font-display font-bold text-[15.5px] leading-[20px] text-[#141418]">
              Masih ada hal yang ingin ditanyakan?
            </h3>
            <p className="font-sans font-normal text-[13px] leading-[19px] text-[#52525B]">
              Ceritakan langsung kendala usaha atau instansi Anda, kami bantu
              jelaskan tanpa istilah teknis yang rumit.
            </p>
          </div>

          <m.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href={contactTarget.url}
            target={HAS_WHATSAPP_CONFIG ? "_blank" : undefined}
            rel={HAS_WHATSAPP_CONFIG ? "noopener noreferrer" : undefined}
            className="inline-flex items-center justify-center min-h-[44px] rounded-full bg-[#C7EC56] hover:bg-[#d3f46f] border-[1.4px] border-[#141418] px-5 py-2.5 font-sans font-bold text-[13px] leading-[16px] text-[#141418] shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E35F3]"
          >
            {HAS_WHATSAPP_CONFIG
              ? "Tanya Tim Kami via WhatsApp"
              : "Tanya Tim Kami via Email"}
          </m.a>
        </m.div>
      </m.div>
    </section>
  );
}
