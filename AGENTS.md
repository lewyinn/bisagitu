# BisaGitu.com — Aturan Frontend

> Baca dulu [`../AGENTS.md`](../AGENTS.md) untuk identitas brand, palet warna, tipografi, tone of voice, dan aturan konten. File ini hanya mengatur aplikasi Next.js di folder `frontend/`.

## 1. Stack

- Next.js 15 App Router, React 19, TypeScript strict
- Tailwind CSS v4 (`@theme inline` di `src/app/globals.css`)
- Framer Motion untuk animasi; lucide-react untuk ikon

## 2. Struktur

```text
src/
├─ app/                  layout.tsx, page.tsx, globals.css
├─ components/
│  ├─ brand/             BisaGituLogo.tsx
│  ├─ sections/          satu file per section landing page
│  └─ ui/                MotionWrapper.tsx, CornerBrackets.tsx
└─ data/                 landing-content.ts
```

- Semua kode aplikasi berada di `frontend/`.
- Teks statis (eyebrow, judul `H1`/`H2`, lead) ditulis langsung di komponen section.
- `src/data/landing-content.ts` hanya untuk koleksi berulang: kartu, langkah, FAQ, chip, helper WhatsApp.
- Gunakan named export dan import alias `@/*`.

## 3. Konvensi Kode

- Tambahkan `"use client"` hanya pada komponen yang memakai state, effect, event handler, atau Framer Motion.
- Animasi memakai varian dari `src/components/ui/MotionWrapper.tsx` (`staggerContainer`, `fadeUpItem`, `scaleUpCard`) agar ritme konsisten.
- Hormati `MotionConfig reducedMotion="user"` yang sudah dipasang di `page.tsx`.
- Semua section wajib punya `id`, `aria-labelledby`, dan heading yang sesuai.
- Form wajib punya label, `aria-invalid`, `aria-describedby`, pesan error, dan status yang terbaca screen reader.
- Jangan memakai `shadow-lg` generik. Gunakan kontras permukaan atau offset solid card sesuai desain.
- Jangan mengubah palet, font, atau border taktil tanpa memperbarui `docs/DESIGN_SYSTEM.md` lebih dulu.

## 4. Perintah

```bash
npm run dev
npx tsc --noEmit
npm run build
```

## 5. Skill & Referensi

- `bisagitu-ui` — checklist UI wajib sebelum mengubah komponen.
- `impeccable` — critique/audit/polish desain.
- `antislop-ui`, `antislop-human`, `antislop-layoutmobile`, `antislop-copywriting` — filter kualitas UI, aksesibilitas, responsif, dan copy.
- [`../docs/SKILLS.md`](../docs/SKILLS.md) — daftar lengkap skill dan cara update.
- [`../docs/DESIGN_SYSTEM.md`](../docs/DESIGN_SYSTEM.md) — token, logo, tipografi, layout.
- [`../docs/CONTENT_SPEC.md`](../docs/CONTENT_SPEC.md) — teks per section.
