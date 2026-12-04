import React from "react";

/**
 * Wordmark "bisaGitu!": huruf Rammetto One yang dimiringkan per huruf,
 * tiga titik di atas huruf a, dan senyum di bawah huruf G.
 */

// [rotasi (deg), geser vertikal (em), margin kiri (em)] untuk tiap huruf "bisaGitu!"
const LETTERS: [string, number, number, number][] = [
  ["b", -5, 0.02, 0],
  ["i", 4, -0.04, -0.005],
  ["s", -3, 0.04, -0.01],
  ["a", 4, -0.02, -0.01],
  ["G", -6, -0.06, 0.03],
  ["i", 4, 0.02, 0.03],
  ["t", -4, -0.03, -0.01],
  ["u", 5, 0.03, -0.01],
  ["!", 9, -0.06, 0.01],
];

const DOTS: [number, number, number][] = [
  [-0.2, -0.12, -18],
  [0, -0.2, 0],
  [0.2, -0.12, 18],
];

interface BisaGituLogoProps {
  /** Tinggi huruf dalam piksel. */
  size?: number;
  /** Warna huruf. */
  color?: string;
  /** Warna tiga titik dan senyum. */
  accent?: string;
  className?: string;
}

export function BisaGituLogo({
  size = 25,
  color = "#1B21B8",
  accent = "#2E35F3",
  className = "",
}: BisaGituLogoProps) {
  return (
    <span
      role="img"
      aria-label="BisaGitu"
      className={`relative inline-block whitespace-nowrap font-logo leading-none ${className}`}
      style={{ fontSize: size, color }}
    >
      {LETTERS.map(([ch, rotate, y, ml], i) => (
        <span
          key={i}
          aria-hidden="true"
          className="relative inline-block"
          style={{ marginLeft: `${ml}em`, transform: `translateY(${y}em) rotate(${rotate}deg)` }}
        >
          {ch}
          {i === 3 &&
            DOTS.map(([x, top, r]) => (
              <span
                key={x}
                className="absolute rounded-full"
                style={{
                  left: `calc(50% + ${x}em)`,
                  top: `${top}em`,
                  width: "0.14em",
                  height: "0.19em",
                  background: accent,
                  transform: `translateX(-50%) rotate(${r}deg)`,
                }}
              />
            ))}
          {i === 4 && (
            <svg
              viewBox="0 0 300 70"
              className="absolute overflow-visible"
              style={{
                left: "50%",
                top: "1.02em",
                width: "1.75em",
                height: "0.4em",
                transform: "translateX(-50%) rotate(9deg)",
              }}
            >
              <path d="M14 14Q150 92 286 14" fill="none" stroke={accent} strokeWidth="30" strokeLinecap="round" />
            </svg>
          )}
        </span>
      ))}
    </span>
  );
}
