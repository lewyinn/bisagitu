import React from "react";

interface CornerBracketsProps {
  color?: "obsidian" | "cobalt";
}

/**
 * Architectural 28x28px L-shaped corner brackets from Figma nodes:
 * - 383:4799 (Section Masalah - #141418 / subtle)
 * - 383:4969 (Section Pendekatan - #2E35F3 / subtle)
 * - 383:5119 (Section Cara Kerja - #2E35F3 / subtle)
 */
export function CornerBrackets({ color = "obsidian" }: CornerBracketsProps) {
  const borderColor =
    color === "cobalt" ? "border-[#2E35F3]/25" : "border-[#141418]/20";

  return (
    <div
      className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px] hidden md:block"
      aria-hidden="true"
    >
      {/* Top Left */}
      <span
        className={`absolute top-6 left-7 w-7 h-7 border-t-2 border-l-2 ${borderColor}`}
      />
      {/* Top Right */}
      <span
        className={`absolute top-6 right-7 w-7 h-7 border-t-2 border-r-2 ${borderColor}`}
      />
      {/* Bottom Left */}
      <span
        className={`absolute bottom-6 left-7 w-7 h-7 border-b-2 border-l-2 ${borderColor}`}
      />
      {/* Bottom Right */}
      <span
        className={`absolute bottom-6 right-7 w-7 h-7 border-b-2 border-r-2 ${borderColor}`}
      />
    </div>
  );
}
