"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy, ExternalLink, RotateCcw, X } from "lucide-react";
import { m } from "framer-motion";
import {
  BriefPresetDetail,
  ContactTarget,
  HAS_WHATSAPP_CONFIG,
  OFFICIAL_EMAIL,
  PROBLEM_FOCUS_OPTIONS,
  ProblemFocusOption,
  SELECT_BRIEF_PRESET_EVENT,
  buildContactTarget,
} from "@/data/landing-content";
import {
  fadeUpItem,
  scaleUpCard,
  staggerContainer,
} from "@/components/ui/MotionWrapper";

interface SubmittedState {
  target: ContactTarget;
  briefMessage: string;
  popupBlocked: boolean;
}

/**
 * Section - Kontak dan Form Brief
 * Matches Figma Desktop Node 383:5199 & Mobile Node 383:5400
 */
export function KontakSection() {
  const [nameAndOrg, setNameAndOrg] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [selectedFocus, setSelectedFocus] =
    useState<ProblemFocusOption>("Belum Tahu");
  const [stageContext, setStageContext] = useState<string | null>(null);
  const [details, setDetails] = useState("");

  const [errors, setErrors] = useState<{
    nameAndOrg?: string;
    whatsapp?: string;
    details?: string;
  }>({});
  const [submittedState, setSubmittedState] = useState<SubmittedState | null>(
    null
  );
  const [copiedBrief, setCopiedBrief] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const waInputRef = useRef<HTMLInputElement>(null);
  const detailsInputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const handlePreset = (event: Event) => {
      const customEvent = event as CustomEvent<BriefPresetDetail>;
      if (!customEvent.detail) return;
      setSelectedFocus(customEvent.detail.focus);
      setStageContext(customEvent.detail.stageLabel);
      setSubmittedState(null);
    };

    window.addEventListener(SELECT_BRIEF_PRESET_EVENT, handlePreset);
    return () =>
      window.removeEventListener(SELECT_BRIEF_PRESET_EVENT, handlePreset);
  }, []);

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
      if (!/^[0-9+\-\s()]{8,24}$/.test(trimmed)) {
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
    const errorMsg = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: errorMsg }));
  };

  const clearSubmittedOnEdit = () => {
    if (submittedState) {
      setSubmittedState(null);
      setCopiedBrief(false);
    }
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

    const lines = [
      "Halo Tim BisaGitu Studio! Saya ingin menjadwalkan diskusi gratis.",
      "",
      `*Nama & Usaha/Instansi*: ${nameAndOrg.trim()}`,
      `*Nomor WhatsApp*: ${whatsapp.trim()}`,
      `*Fokus Masalah Utama*: ${selectedFocus}`,
    ];
    if (stageContext) {
      lines.push(`*Tahap Usaha*: ${stageContext}`);
    }
    lines.push(`*Kendala / Target*: ${details.trim()}`);

    const briefMessage = lines.join("\n");
    const target = buildContactTarget(
      briefMessage,
      `Brief Konsultasi - ${nameAndOrg.trim()}`
    );

    let popupBlocked = false;
    if (target.channel === "whatsapp") {
      const opened = window.open(target.url, "_blank", "noopener,noreferrer");
      popupBlocked = !opened;
    } else {
      window.location.href = target.url;
    }

    setCopiedBrief(false);
    setSubmittedState({
      target,
      briefMessage,
      popupBlocked,
    });
  };

  const handleCopyBrief = async () => {
    if (!submittedState || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(submittedState.briefMessage);
      setCopiedBrief(true);
    } catch {
      setCopiedBrief(false);
    }
  };

  const handleResetForm = () => {
    setNameAndOrg("");
    setWhatsapp("");
    setSelectedFocus("Belum Tahu");
    setStageContext(null);
    setDetails("");
    setErrors({});
    setSubmittedState(null);
    setCopiedBrief(false);
    nameInputRef.current?.focus();
  };

  const directContactTarget = buildContactTarget(
    "Halo Tim BisaGitu Studio, saya ingin konsultasi gratis mengenai kendala usaha/instansi saya."
  );

  return (
    <section
      id="kontak"
      aria-labelledby="kontak-heading"
      className="relative w-full scroll-mt-24 md:scroll-mt-28 bg-[#F6F4EC] bg-architectural-grid-light py-8 px-5 md:py-[72px] xl:px-[72px] overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-[1296px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Column */}
        <m.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="lg:col-span-5 flex flex-col items-start gap-4"
        >
          <m.span
            variants={fadeUpItem}
            className="inline-flex items-center rounded-full bg-[#141418] px-3.5 py-[5px] font-mono font-medium text-[11px] leading-[15px] tracking-[0.04em] text-[#C7EC56] uppercase"
          >
            KONSULTASI GRATIS
          </m.span>

          <m.h2
            variants={fadeUpItem}
            id="kontak-heading"
            className="font-display font-bold text-[28px] leading-[1.18] sm:text-[34px] lg:text-[38px] lg:leading-[44px] tracking-[-0.015em] text-[#141418]"
          >
            Siap Membereskan Kendala Usaha Anda?
          </m.h2>

          <m.p
            variants={fadeUpItem}
            className="max-w-[520px] font-sans font-normal text-[14px] md:text-[15px] leading-[23px] text-[#52525B]"
          >
            {HAS_WHATSAPP_CONFIG
              ? "Ceritakan masalah Anda lewat form di samping atau chat langsung via WhatsApp. Diskusi awal 100 persen gratis tanpa komitmen."
              : `Ceritakan masalah Anda lewat form di samping atau kirim langsung ke ${OFFICIAL_EMAIL}. Diskusi awal 100 persen gratis tanpa komitmen.`}
          </m.p>

          <m.a
            variants={fadeUpItem}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href={directContactTarget.url}
            target={HAS_WHATSAPP_CONFIG ? "_blank" : undefined}
            rel={HAS_WHATSAPP_CONFIG ? "noopener noreferrer" : undefined}
            className="mt-1 inline-flex items-center justify-center min-h-[48px] rounded-full bg-[#2E35F3] hover:bg-[#2329d6] text-[#FFFFFF] border-[1.5px] border-[#141418] px-6 py-3.5 font-sans font-bold text-[14.5px] leading-[18px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E35F3]"
          >
            {HAS_WHATSAPP_CONFIG
              ? "Chat WhatsApp Langsung"
              : `Email ke ${OFFICIAL_EMAIL}`}
          </m.a>
        </m.div>

        {/* Right Column: Form Brief Card */}
        <m.div
          variants={scaleUpCard}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="lg:col-span-7 relative"
        >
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
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3
                id="form-brief-title"
                className="font-display font-bold text-[18px] md:text-[20px] leading-[26px] text-[#141418]"
              >
                <span className="hidden sm:inline">
                  Ceritakan Masalah atau Target Anda
                </span>
                <span className="sm:hidden">Ceritakan Masalah Anda</span>
              </h3>

              {stageContext && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF0FF] border border-[#2E35F3] pl-3 pr-2 py-1 font-sans font-semibold text-[11px] leading-[14px] text-[#2E35F3]">
                  <span>{stageContext}</span>
                  <button
                    type="button"
                    onClick={() => setStageContext(null)}
                    aria-label="Hapus konteks tahap usaha"
                    className="inline-flex items-center justify-center w-5 h-5 rounded-full hover:bg-[#2E35F3]/10 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="brief-name"
                  className="font-sans font-bold text-[12px] leading-[15px] text-[#141418]"
                >
                  Nama dan Usaha atau Instansi{" "}
                  <span aria-hidden="true" className="text-[#B91C1C]">
                    *
                  </span>
                </label>
                <input
                  ref={nameInputRef}
                  id="brief-name"
                  name="nameAndOrg"
                  type="text"
                  required
                  maxLength={80}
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
                    clearSubmittedOnEdit();
                    if (errors.nameAndOrg) {
                      setErrors((prev) => ({ ...prev, nameAndOrg: undefined }));
                    }
                  }}
                  onBlur={(e) => handleBlur("nameAndOrg", e.target.value)}
                  className="w-full min-h-[44px] rounded-[10px] bg-[#FAF9F5] border border-[#D8D5CA] px-3.5 py-2.5 font-sans text-[16px] md:text-[13px] leading-[18px] text-[#141418] placeholder:text-[#64646D] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2E35F3]"
                />
                {errors.nameAndOrg && (
                  <span
                    id="brief-name-error"
                    role="alert"
                    className="font-sans text-[11.5px] font-medium text-[#B91C1C]"
                  >
                    {errors.nameAndOrg}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="brief-whatsapp"
                  className="font-sans font-bold text-[12px] leading-[15px] text-[#141418]"
                >
                  Nomor WhatsApp Aktif{" "}
                  <span aria-hidden="true" className="text-[#B91C1C]">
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
                  maxLength={24}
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
                    clearSubmittedOnEdit();
                    if (errors.whatsapp) {
                      setErrors((prev) => ({ ...prev, whatsapp: undefined }));
                    }
                  }}
                  onBlur={(e) => handleBlur("whatsapp", e.target.value)}
                  className="w-full min-h-[44px] rounded-[10px] bg-[#FAF9F5] border border-[#D8D5CA] px-3.5 py-2.5 font-sans text-[16px] md:text-[13px] leading-[18px] text-[#141418] placeholder:text-[#64646D] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2E35F3]"
                />
                {errors.whatsapp && (
                  <span
                    id="brief-wa-error"
                    role="alert"
                    className="font-sans text-[11.5px] font-medium text-[#B91C1C]"
                  >
                    {errors.whatsapp}
                  </span>
                )}
              </div>
            </div>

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
                        onChange={() => {
                          setSelectedFocus(option);
                          clearSubmittedOnEdit();
                        }}
                        className="visually-hidden peer"
                      />
                      <label
                        htmlFor={id}
                        className={`relative cursor-pointer select-none inline-flex items-center justify-center min-h-[44px] sm:min-h-[36px] whitespace-nowrap rounded-full border border-[#141418] px-3.5 py-2 sm:py-1.5 font-sans font-semibold text-[12px] leading-[15px] transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#2E35F3] ${
                          isChecked
                            ? "text-[#FFFFFF]"
                            : "bg-[#F6F4EC] text-[#141418] hover:bg-[#ECEAE2]"
                        }`}
                      >
                        {isChecked && (
                          <m.span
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

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="brief-details"
                className="font-sans font-bold text-[12px] leading-[15px] text-[#141418]"
              >
                Ceritakan Kendala atau Target Anda{" "}
                <span aria-hidden="true" className="text-[#B91C1C]">
                  *
                </span>
              </label>
              <textarea
                ref={detailsInputRef}
                id="brief-details"
                name="details"
                rows={3}
                required
                maxLength={800}
                placeholder="Ceritakan kendala harian yang paling ingin segera diselesaikan..."
                value={details}
                aria-invalid={errors.details ? "true" : undefined}
                aria-describedby={
                  errors.details ? "brief-details-error" : undefined
                }
                onChange={(e) => {
                  setDetails(e.target.value);
                  clearSubmittedOnEdit();
                  if (errors.details) {
                    setErrors((prev) => ({ ...prev, details: undefined }));
                  }
                }}
                onBlur={(e) => handleBlur("details", e.target.value)}
                className="w-full rounded-[10px] bg-[#FAF9F5] border border-[#D8D5CA] px-3.5 py-3 font-sans text-[16px] md:text-[13px] leading-[20px] text-[#141418] placeholder:text-[#64646D] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2E35F3]"
              />
              {errors.details && (
                <span
                  id="brief-details-error"
                  role="alert"
                  className="font-sans text-[11.5px] font-medium text-[#B91C1C]"
                >
                  {errors.details}
                </span>
              )}
            </div>

            <m.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              className="w-full inline-flex items-center justify-center min-h-[48px] rounded-full bg-[#C7EC56] hover:bg-[#d3f46f] border-[1.5px] border-[#141418] px-6 py-[13px] font-sans font-bold text-[14px] leading-[18px] text-[#141418] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E35F3]"
            >
              <span className="hidden sm:inline">
                Kirim Brief dan Jadwalkan Diskusi Gratis
              </span>
              <span className="sm:hidden">Kirim dan Diskusi Gratis</span>
            </m.button>

            {submittedState && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-[14px] bg-[#EEF0FF] border-[1.3px] border-[#2E35F3] p-4 flex flex-col gap-3"
              >
                <p className="font-sans font-semibold text-[12.5px] leading-[18px] text-[#141418]">
                  {submittedState.target.channel === "whatsapp"
                    ? submittedState.popupBlocked
                      ? "Pop-up WhatsApp ditahan oleh browser. Klik tombol di bawah untuk melanjutkan atau salin isi brief Anda."
                      : "Brief siap dikirim! Jika halaman WhatsApp belum terbuka otomatis, gunakan tombol di bawah ini."
                    : `Brief siap dikirim melalui email resmi (${OFFICIAL_EMAIL}). Jika aplikasi email tidak terbuka otomatis, gunakan tombol atau salin isi brief di bawah.`}
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={submittedState.target.url}
                    target={
                      submittedState.target.channel === "whatsapp"
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      submittedState.target.channel === "whatsapp"
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full bg-[#2E35F3] hover:bg-[#2329d6] border border-[#141418] px-4 py-2 font-sans font-bold text-[12.5px] text-[#FFFFFF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E35F3]"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {submittedState.target.channel === "whatsapp"
                        ? "Buka WhatsApp Sekarang"
                        : `Buka Email (${OFFICIAL_EMAIL})`}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full bg-[#FFFFFF] hover:bg-[#FAF9F5] border border-[#141418] px-4 py-2 font-sans font-bold text-[12.5px] text-[#141418] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E35F3]"
                  >
                    {copiedBrief ? (
                      <Check className="w-3.5 h-3.5 text-[#2E35F3]" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {copiedBrief ? "Brief Tersalin!" : "Salin Isi Brief"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full bg-transparent hover:bg-[#FFFFFF]/70 px-3 py-2 font-sans font-semibold text-[12px] text-[#52525B] hover:text-[#141418] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E35F3]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset Form</span>
                  </button>
                </div>
              </div>
            )}
          </form>
        </m.div>
      </div>
    </section>
  );
}
