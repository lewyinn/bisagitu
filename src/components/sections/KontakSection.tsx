"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  PROBLEM_FOCUS_OPTIONS,
  buildWhatsAppUrl,
} from "@/data/landing-content";
import {
  fadeUpItem,
  scaleUpCard,
  staggerContainer,
} from "@/components/ui/MotionWrapper";

/**
 * Section - Kontak dan Form Brief
 * Matches Figma Desktop Node 383:5199 & Mobile Node 383:5400
 */
export function KontakSection() {
  const [nameAndOrg, setNameAndOrg] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [selectedFocus, setSelectedFocus] = useState<string>(
    PROBLEM_FOCUS_OPTIONS[0]
  );
  const [details, setDetails] = useState("");

  const [touched, setTouched] = useState<{
    nameAndOrg?: boolean;
    whatsapp?: boolean;
    details?: boolean;
  }>({});
  const [errors, setErrors] = useState<{
    nameAndOrg?: string;
    whatsapp?: string;
    details?: string;
  }>({});
  const [submittedStatus, setSubmittedStatus] = useState<string | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const waInputRef = useRef<HTMLInputElement>(null);
  const detailsInputRef = useRef<HTMLTextAreaElement>(null);

  const validateField = (
    field: "nameAndOrg" | "whatsapp" | "details",
    value: string
  ): string | undefined => {
    const trimmed = value.trim();
    if (field === "nameAndOrg") {
      if (!trimmed) return "Mohon isi nama dan nama usaha/instansi Anda.";
    }
    if (field === "whatsapp") {
      if (!trimmed) return "Mohon isi nomor WhatsApp aktif Anda.";
      if (!/^[0-9+\-\s()]{8,20}$/.test(trimmed)) {
        return "Masukkan nomor WhatsApp yang valid (contoh: 0812-3456-7890).";
      }
    }
    if (field === "details") {
      if (!trimmed) return "Ceritakan sedikit kendala atau target Anda.";
    }
    return undefined;
  };

  const handleBlur = (
    field: "nameAndOrg" | "whatsapp" | "details",
    value: string
  ) => {
    if (!touched[field]) return;
    const errorMsg = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: errorMsg }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nameErr = validateField("nameAndOrg", nameAndOrg);
    const waErr = validateField("whatsapp", whatsapp);
    const detailsErr = validateField("details", details);

    setErrors({
      nameAndOrg: nameErr,
      whatsapp: waErr,
      details: detailsErr,
    });

    if (nameErr) {
      nameInputRef.current?.focus();
      return;
    }
    if (waErr) {
      waInputRef.current?.focus();
      return;
    }
    if (detailsErr) {
      detailsInputRef.current?.focus();
      return;
    }

    const briefMessage = [
      "Halo Tim BisaGitu Studio! Saya ingin menjadwalkan diskusi gratis.",
      "",
      `*Nama & Usaha/Instansi*: ${nameAndOrg.trim()}`,
      `*Nomor WhatsApp*: ${whatsapp.trim()}`,
      `*Fokus Masalah Utama*: ${selectedFocus}`,
      `*Kendala / Target*: ${details.trim()}`,
    ].join("\n");

    setSubmittedStatus(
      "Brief Anda siap dikirim. Membuka WhatsApp untuk terhubung langsung dengan tim BisaGitu..."
    );

    const url = buildWhatsAppUrl(briefMessage);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const directWaUrl = buildWhatsAppUrl(
    "Halo Tim BisaGitu Studio, saya ingin konsultasi gratis mengenai kendala usaha/instansi saya."
  );

  return (
    <section
      id="kontak"
      aria-labelledby="kontak-heading"
      className="relative w-full bg-[#F6F4EC] bg-architectural-grid-light py-8 px-5 md:py-[72px] xl:px-[72px] overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-[1296px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Column (383:5200 - 560px / ~5 cols) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="lg:col-span-5 flex flex-col items-start gap-4"
        >
          <motion.span
            variants={fadeUpItem}
            className="inline-flex items-center rounded-full bg-[#141418] px-3.5 py-[5px] font-mono font-medium text-[11px] leading-[15px] tracking-[0.04em] text-[#C7EC56] uppercase"
          >
            KONSULTASI GRATIS
          </motion.span>

          <motion.h2
            variants={fadeUpItem}
            id="kontak-heading"
            className="font-display font-bold text-[28px] leading-[1.18] sm:text-[34px] lg:text-[38px] lg:leading-[44px] tracking-[-0.015em] text-[#141418]"
          >
            Siap Membereskan Kendala Usaha Anda?
          </motion.h2>

          <motion.p
            variants={fadeUpItem}
            className="max-w-[520px] font-sans font-normal text-[14px] md:text-[15px] leading-[23px] text-[#52525B]"
          >
            Ceritakan masalah Anda lewat form di samping atau chat langsung via
            WhatsApp. Diskusi awal 100 persen gratis tanpa komitmen.
          </motion.p>

          <motion.a
            variants={fadeUpItem}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href={directWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center justify-center rounded-full bg-[#2E35F3] hover:bg-[#2329d6] text-[#FFFFFF] border-[1.5px] border-[#141418] px-6 py-3.5 font-sans font-bold text-[14.5px] leading-[18px] transition-colors"
          >
            Chat WhatsApp Langsung
          </motion.a>
        </motion.div>

        {/* Right Column: Form Brief Card (383:5207 - 656px / ~7 cols) */}
        <motion.div
          variants={scaleUpCard}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="lg:col-span-7 relative"
        >
          {/* Offset Acid Lime Shadow Card matching Figma screenshot */}
          <div
            className="hidden sm:block absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[22px] bg-[#C7EC56] pointer-events-none"
            aria-hidden="true"
          />

          <form
            aria-labelledby="form-brief-title"
            onSubmit={handleSubmit}
            noValidate
            className="relative rounded-[22px] bg-[#FFFFFF] border-[1.5px] border-[#141418] p-5 sm:p-7 flex flex-col gap-4"
          >
            <h3
              id="form-brief-title"
              className="font-display font-bold text-[18px] md:text-[20px] leading-[26px] text-[#141418]"
            >
              <span className="hidden sm:inline">
                Ceritakan Masalah atau Target Anda
              </span>
              <span className="sm:hidden">Ceritakan Masalah Anda</span>
            </h3>

            {/* Row 1: Nama & Nomor WhatsApp (383:5209) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* Nama dan Usaha atau Instansi */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="brief-name"
                  className="font-sans font-bold text-[12px] leading-[15px] text-[#141418]"
                >
                  Nama dan Usaha atau Instansi{" "}
                  <span aria-hidden="true" className="text-[#DC2626]">
                    *
                  </span>
                </label>
                <input
                  ref={nameInputRef}
                  id="brief-name"
                  name="nameAndOrg"
                  type="text"
                  required
                  autoComplete="name"
                  enterKeyHint="next"
                  placeholder="Contoh: Budi dari Toko Maju"
                  value={nameAndOrg}
                  aria-invalid={errors.nameAndOrg ? "true" : undefined}
                  aria-describedby={
                    errors.nameAndOrg ? "brief-name-error" : undefined
                  }
                  onChange={(e) => {
                    setNameAndOrg(e.target.value);
                    setTouched((prev) => ({ ...prev, nameAndOrg: true }));
                    if (errors.nameAndOrg) {
                      setErrors((prev) => ({ ...prev, nameAndOrg: undefined }));
                    }
                  }}
                  onBlur={(e) => handleBlur("nameAndOrg", e.target.value)}
                  className="w-full rounded-[10px] bg-[#FAF9F5] border border-[#D8D5CA] px-3.5 py-2.5 font-sans text-[13px] md:text-[12.5px] leading-[16px] text-[#141418] placeholder:text-[#8C8C98] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2E35F3]"
                />
                {errors.nameAndOrg && (
                  <span
                    id="brief-name-error"
                    className="font-sans text-[11.5px] text-[#DC2626]"
                  >
                    {errors.nameAndOrg}
                  </span>
                )}
              </div>

              {/* Nomor WhatsApp Aktif */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="brief-whatsapp"
                  className="font-sans font-bold text-[12px] leading-[15px] text-[#141418]"
                >
                  Nomor WhatsApp Aktif{" "}
                  <span aria-hidden="true" className="text-[#DC2626]">
                    *
                  </span>
                </label>
                <input
                  ref={waInputRef}
                  id="brief-whatsapp"
                  name="whatsapp"
                  type="tel"
                  inputMode="tel"
                  required
                  autoComplete="tel"
                  enterKeyHint="next"
                  placeholder="0812-xxxx-xxxx"
                  value={whatsapp}
                  aria-invalid={errors.whatsapp ? "true" : undefined}
                  aria-describedby={
                    errors.whatsapp ? "brief-wa-error" : undefined
                  }
                  onChange={(e) => {
                    setWhatsapp(e.target.value);
                    setTouched((prev) => ({ ...prev, whatsapp: true }));
                    if (errors.whatsapp) {
                      setErrors((prev) => ({ ...prev, whatsapp: undefined }));
                    }
                  }}
                  onBlur={(e) => handleBlur("whatsapp", e.target.value)}
                  className="w-full rounded-[10px] bg-[#FAF9F5] border border-[#D8D5CA] px-3.5 py-2.5 font-sans text-[13px] md:text-[12.5px] leading-[16px] text-[#141418] placeholder:text-[#8C8C98] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2E35F3]"
                />
                {errors.whatsapp && (
                  <span
                    id="brief-wa-error"
                    className="font-sans text-[11.5px] text-[#DC2626]"
                  >
                    {errors.whatsapp}
                  </span>
                )}
              </div>
            </div>

            {/* Fokus Masalah Utama Radio Chips (383:5218) */}
            <fieldset className="flex flex-col gap-1.5 border-0 p-0 m-0">
              <legend className="font-sans font-bold text-[12px] leading-[15px] text-[#141418] mb-1.5">
                Fokus Masalah Utama
              </legend>
              <div className="flex flex-wrap items-center gap-2">
                {PROBLEM_FOCUS_OPTIONS.map((option) => {
                  const id = `focus-${option.toLowerCase().replace(/\s+/g, "-")}`;
                  const isChecked = selectedFocus === option;
                  return (
                    <div key={option} className="inline-flex">
                      <input
                        type="radio"
                        id={id}
                        name="problemFocus"
                        value={option}
                        checked={isChecked}
                        onChange={() => setSelectedFocus(option)}
                        className="visually-hidden peer"
                      />
                      <label
                        htmlFor={id}
                        className={`relative cursor-pointer select-none inline-flex items-center whitespace-nowrap rounded-full border border-[#141418] px-3 py-1.5 font-sans font-semibold text-[11.5px] leading-[15px] transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#2E35F3] ${
                          isChecked
                            ? "text-[#FFFFFF]"
                            : "bg-[#F6F4EC] text-[#141418] hover:bg-[#ECEAE2]"
                        }`}
                      >
                        {isChecked && (
                          <motion.span
                            layoutId="brief-focus-chip"
                            className="absolute inset-0 rounded-full bg-[#2E35F3]"
                            transition={{
                              type: "spring",
                              stiffness: 400,
                              damping: 30,
                            }}
                          />
                        )}
                        <span className="relative z-10">{option}</span>
                      </label>
                    </div>
                  );
                })}
              </div>
            </fieldset>

            {/* Textarea Kendala (383:5231) */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="brief-details" className="visually-hidden">
                Ceritakan kendala harian yang paling ingin segera diselesaikan
              </label>
              <textarea
                ref={detailsInputRef}
                id="brief-details"
                name="details"
                rows={3}
                required
                placeholder="Ceritakan kendala harian yang paling ingin segera diselesaikan..."
                value={details}
                aria-invalid={errors.details ? "true" : undefined}
                aria-describedby={
                  errors.details ? "brief-details-error" : undefined
                }
                onChange={(e) => {
                  setDetails(e.target.value);
                  setTouched((prev) => ({ ...prev, details: true }));
                  if (errors.details) {
                    setErrors((prev) => ({ ...prev, details: undefined }));
                  }
                }}
                onBlur={(e) => handleBlur("details", e.target.value)}
                className="w-full rounded-[10px] bg-[#FAF9F5] border border-[#D8D5CA] px-3.5 py-3 font-sans text-[13px] md:text-[12.5px] leading-[18px] text-[#141418] placeholder:text-[#8C8C98] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2E35F3]"
              />
              {errors.details && (
                <span
                  id="brief-details-error"
                  className="font-sans text-[11.5px] text-[#DC2626]"
                >
                  {errors.details}
                </span>
              )}
            </div>

            {/* Submit Button (383:5233) */}
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              className="w-full inline-flex items-center justify-center rounded-full bg-[#C7EC56] hover:bg-[#d3f46f] border-[1.5px] border-[#141418] px-6 py-[13px] font-sans font-bold text-[14px] leading-[18px] text-[#141418] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E35F3]"
            >
              <span className="hidden sm:inline">
                Kirim Brief dan Jadwalkan Diskusi Gratis
              </span>
              <span className="sm:hidden">Kirim dan Diskusi Gratis</span>
            </motion.button>

            {submittedStatus && (
              <p
                role="status"
                aria-live="polite"
                className="font-sans text-[12px] font-medium text-[#2E35F3] text-center"
              >
                {submittedStatus}
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
