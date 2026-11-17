import React from "react";

interface BisaGituLogoProps {
  variant?: "light" | "dark";
  markOnly?: boolean;
  size?: "sm" | "md" | "lg";
  cutoutColor?: string;
  className?: string;
}

/**
 * Official BisaGitu Brand Logo — Opsi 1A: B-Node Modular
 * Extracted directly from Figma Node 383:3445 (Light) & 383:3455 (Dark)
 *
 * Elements:
 * 01. Pilar Cobalt Kiri (#2E35F3): Fondasi arsitektur sistem yang stabil dan aman.
 * 02. Dua Modul Lengkung Terpisah: Fleksibilitas layanan untuk skala kecil hingga besar.
 * 03. Celah Pemisah Bersih: Alur kerja cepat tanpa proses yang berbelit.
 * 04. Node Lingkaran Acid Lime (#C7EC56): Titik temu ide kreatif yang langsung bisa dijalankan.
 */
export function BisaGituLogo({
  variant = "light",
  markOnly = false,
  size = "md",
  cutoutColor,
  className = "",
}: BisaGituLogoProps) {
  const isDark = variant === "dark";
  const resolvedCutout = cutoutColor ?? (isDark ? "#141418" : "#FFFFFF");
  const bottomLoopColor = isDark ? "#F6F4EC" : "#141418";
  const nodeStrokeColor = isDark ? "#F6F4EC" : "#141418";
  const wordmarkColor = isDark ? "text-white" : "text-[#141418]";

  const sizeConfig = {
    sm: {
      markWidth: 30,
      markHeight: 31,
      gap: "gap-2",
      textClass: "text-[18px] leading-none",
    },
    md: {
      markWidth: 35,
      markHeight: 37,
      gap: "gap-2.5",
      textClass: "text-[20px] leading-[26px]",
    },
    lg: {
      markWidth: 76,
      markHeight: 79,
      gap: "gap-[18px]",
      textClass: "text-[40px] leading-[51px]",
    },
  }[size];

  return (
    <span
      className={`inline-flex items-center select-none ${sizeConfig.gap} ${className}`}
    >
      <svg
        width={sizeConfig.markWidth}
        height={sizeConfig.markHeight}
        viewBox="0 0 78 79"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* 01. Pilar Cobalt Kiri */}
        <path
          d="M0 9C0 4.02944 4.02944 0 9 0H18C19.9882 0 21.6 1.61178 21.6 3.6V75.6C21.6 77.5882 19.9882 79.2 18 79.2H9.00001C4.02944 79.2 0 75.1706 0 70.2V9Z"
          fill="#2E35F3"
        />
        {/* 02a. Modul Lengkung Atas */}
        <path
          d="M25.2 5.4C25.2 2.41766 27.6177 0 30.6 0H51.3C60.7441 0 68.4 7.65593 68.4 17.1C68.4 26.5441 60.7441 34.2 51.3 34.2H30.6C27.6177 34.2 25.2 31.7823 25.2 28.8V5.4Z"
          fill="#2E35F3"
        />
        <rect
          x="36"
          y="10.8"
          width="18"
          height="12.6"
          rx="6.3"
          fill={resolvedCutout}
        />
        {/* 02b. Modul Lengkung Bawah */}
        <path
          d="M25.2 45C25.2 42.0176 27.6177 39.6 30.6 39.6H54C64.9352 39.6 73.8 48.4647 73.8 59.4C73.8 70.3352 64.9353 79.2 54 79.2H30.6C27.6177 79.2 25.2 76.7823 25.2 73.8V45Z"
          fill={bottomLoopColor}
        />
        <rect
          x="36"
          y="51.3"
          width="21.6"
          height="16.2"
          rx="8.1"
          fill={resolvedCutout}
        />
        {/* 04. Node Lingkaran Acid Lime */}
        <circle
          cx="67.5"
          cy="6.30002"
          r="9"
          fill="#C7EC56"
          stroke={nodeStrokeColor}
          strokeWidth="1.8"
        />
      </svg>

      {!markOnly && (
        <span
          className={`font-display font-bold tracking-[-0.02em] ${sizeConfig.textClass} ${wordmarkColor}`}
        >
          BisaGitu
        </span>
      )}
    </span>
  );
}
