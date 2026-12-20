import React from "react";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { DOTS, LETTERS } from "@/components/brand/BisaGituLogo";

export const alt = "BisaGitu Studio, jasa pembuatan website dan aplikasi sesuai kebutuhan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TEXT = {
  pill: "Jasa Pembuatan Website & Aplikasi",
  line1: "Website & aplikasi,",
  line2: "sesuai kebutuhan.",
  sub: "Web, Android & iOS. Dibangun dari nol, bukan template.",
  domain: "bisagitu.com",
  cta: "Konsultasi gratis",
  ask: "Ide saya bisa dibikin jadi aplikasi, nggak?",
  answer: "Bisa gitu! Kita bangun bareng.",
  fast: "< 2 jam",
  fastLabel: "Waktu balas pesan Anda",
};

async function loadFont(family: string, weight: number, text: string) {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`,
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

function Sparkle({ size, color, left, top }: { size: number; color: string; left: number; top: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ position: "absolute", left, top }}>
      <path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z" fill={color} />
    </svg>
  );
}

function Logo({ px }: { px: number }) {
  return (
    <div style={{ display: "flex", fontFamily: "Rammetto One", fontSize: px, lineHeight: 1, color: "#1B21B8" }}>
      {LETTERS.map(([ch, rotate, y, ml], i) => (
        <div
          key={i}
          style={{
            display: "flex",
            position: "relative",
            marginLeft: ml * px,
            transform: `translateY(${y * px}px) rotate(${rotate}deg)`,
          }}
        >
          {ch}
          {i === 3 &&
            DOTS.map(([x, top, r]) => (
              <div
                key={x}
                style={{
                  position: "absolute",
                  left: "50%",
                  marginLeft: (x - 0.07) * px,
                  top: top * px,
                  width: 0.14 * px,
                  height: 0.19 * px,
                  borderRadius: 999,
                  background: "#2E35F3",
                  transform: `rotate(${r}deg)`,
                }}
              />
            ))}
          {i === 4 && (
            <svg
              viewBox="0 0 300 70"
              width={1.75 * px}
              height={0.4 * px}
              style={{ position: "absolute", left: "50%", marginLeft: -0.875 * px, top: 1.02 * px, transform: "rotate(9deg)" }}
            >
              <path d="M14 14Q150 92 286 14" fill="none" stroke="#2E35F3" strokeWidth="30" strokeLinecap="round" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}

export default async function OpengraphImage() {
  const all = Object.values(TEXT).join("");
  const [gitu, grotesk, jakarta, jakartaBold, rammetto] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/gitu/gitu-wave.svg")),
    loadFont("Space+Grotesk", 700, all),
    loadFont("Plus+Jakarta+Sans", 500, all),
    loadFont("Plus+Jakarta+Sans", 700, all),
    loadFont("Rammetto+One", 400, "bisaGitu!"),
  ]);
  const gituSrc = `data:image/svg+xml;base64,${gitu.toString("base64")}`;

  const fonts = [
    grotesk && { name: "Space Grotesk", data: grotesk, weight: 700 as const, style: "normal" as const },
    jakarta && { name: "Plus Jakarta Sans", data: jakarta, weight: 500 as const, style: "normal" as const },
    jakartaBold && { name: "Plus Jakarta Sans", data: jakartaBold, weight: 700 as const, style: "normal" as const },
    rammetto && { name: "Rammetto One", data: rammetto, weight: 400 as const, style: "normal" as const },
  ].filter((f): f is NonNullable<typeof f> => Boolean(f));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#FAF9F5",
          color: "#141418",
          fontFamily: "Plus Jakarta Sans",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 600,
            top: 250,
            width: 640,
            height: 640,
            borderRadius: 999,
            background: "radial-gradient(circle, #EEF8C8 0%, #F4F8E2 45%, rgba(250,249,245,0) 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 640,
            top: 330,
            width: 560,
            height: 560,
            borderRadius: 999,
            border: "2px solid #E2DFD5",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 720,
            top: 410,
            width: 400,
            height: 400,
            borderRadius: 999,
            border: "2px dashed #D8D5CA",
          }}
        />

        <Sparkle size={30} color="#B9B9C2" left={650} top={300} />
        <Sparkle size={22} color="#B9B9C2" left={1130} top={180} />
        <div style={{ position: "absolute", left: 1110, top: 520, width: 44, height: 44, borderRadius: 999, background: "#C7EC56", border: "2px solid #141418" }} />
        <div style={{ position: "absolute", left: 670, top: 520, width: 36, height: 36, borderRadius: 9, background: "#141418", transform: "rotate(18deg)" }} />

        <img src={gituSrc} width={290} height={348} alt="" style={{ position: "absolute", left: 775, top: 292 }} />

        <div
          style={{
            position: "absolute",
            left: 700,
            top: 60,
            width: 270,
            display: "flex",
            flexDirection: "column",
            gap: 8,
            padding: 14,
            background: "#FFFFFF",
            borderRadius: 22,
            boxShadow: "0 18px 40px rgba(20,20,24,0.10)",
            transform: "rotate(-3deg)",
            fontSize: 15,
          }}
        >
          <div style={{ display: "flex", alignSelf: "flex-start", maxWidth: 220, padding: "9px 12px", background: "#F4F4F2", borderRadius: "14px 14px 14px 4px" }}>
            {TEXT.ask}
          </div>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-end",
              maxWidth: 220,
              padding: "9px 12px",
              background: "#2E35F3",
              color: "#FFFFFF",
              fontWeight: 700,
              borderRadius: "14px 14px 4px 14px",
            }}
          >
            {TEXT.answer}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 990,
            top: 250,
            width: 170,
            display: "flex",
            flexDirection: "column",
            gap: 6,
            padding: 18,
            background: "#C7EC56",
            borderRadius: 22,
            transform: "rotate(4deg)",
          }}
        >
          <div style={{ display: "flex", fontFamily: "Space Grotesk", fontSize: 38, fontWeight: 700, lineHeight: 1 }}>{TEXT.fast}</div>
          <div style={{ display: "flex", fontSize: 14 }}>{TEXT.fastLabel}</div>
        </div>

        <div style={{ position: "absolute", left: 72, top: 60, width: 600, display: "flex", flexDirection: "column" }}>
          <Logo px={40} />
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              marginTop: 44,
              padding: "8px 18px",
              background: "#FFFFFF",
              border: "1.5px solid #E2DFD5",
              borderRadius: 999,
              fontSize: 20,
              color: "#3F3F46",
            }}
          >
            {TEXT.pill}
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 22,
              fontFamily: "Space Grotesk",
              fontWeight: 700,
              fontSize: 64,
              lineHeight: 1.02,
              letterSpacing: -2.5,
            }}
          >
            <div style={{ display: "flex" }}>{TEXT.line1}</div>
            <div style={{ display: "flex", position: "relative", alignSelf: "flex-start" }}>
              <svg viewBox="0 0 300 20" width={560} height={18} preserveAspectRatio="none" style={{ position: "absolute", left: 0, bottom: -8 }}>
                <path d="M4 14C70 4 160 2 296 10" stroke="#C7EC56" strokeWidth="9" fill="none" strokeLinecap="round" />
              </svg>
              <div style={{ display: "flex" }}>{TEXT.line2}</div>
            </div>
          </div>
          <div style={{ display: "flex", marginTop: 34, fontSize: 22, lineHeight: 1.5, color: "#52525B" }}>{TEXT.sub}</div>
          <div style={{ display: "flex", gap: 12, marginTop: 34 }}>
            <div style={{ display: "flex", padding: "14px 26px", borderRadius: 999, background: "#141418", color: "#FFFFFF", fontSize: 22, fontWeight: 700 }}>
              {TEXT.domain}
            </div>
            <div
              style={{
                display: "flex",
                padding: "14px 26px",
                borderRadius: 999,
                background: "#FFFFFF",
                border: "1.5px solid #141418",
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              {TEXT.cta}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
