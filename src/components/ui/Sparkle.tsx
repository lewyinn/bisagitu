import React from "react";

/** Bintang empat sudut dekoratif. */
export function Sparkle({ size = 24, color = "#141418", className = "" }: { size?: number; color?: string; className?: string }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" className={className}>
      <path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z" fill={color} />
    </svg>
  );
}
