# BisaGitu.com — Aturan Proyek

Dokumen ini adalah sumber aturan satu-satunya untuk brand, desain, konten, dan kode website BisaGitu.com (aplikasi Next.js di folder ini).

## 1. Identitas Brand

- **Brand**: BisaGitu Studio (`BisaGitu.com`)
- **Positioning**: Studio software developer yang membangun website dan aplikasi (web, Android, iOS) secara custom, untuk usaha, instansi, maupun ide produk. Jangan membatasi layanan pada daftar tertentu; contoh seperti company profile atau absensi hanya ilustrasi.
- **Bentuk usaha**: Studio perorangan yang dipimpin founder, belum berbadan hukum. Sebut diri sebagai "BisaGitu Studio" atau "kami", bukan "perusahaan", "tim kami", atau "Tim BisaGitu". Jangan mencantumkan PT/CV, NIB, kantor, atau jumlah staf sampai benar-benar ada.
- **Istilah segmen**: "Usaha & UMKM", "Perusahaan & instansi", dan "Startup & ide baru".
- **Maskot**: Gitu, axolotl emas (`public/gitu/gitu-*.svg`: wave, standing, think, wow, laptop).
- **Tone of voice**: Solutif, ramah, jujur, transparan, langsung ke inti masalah, dan bebas istilah teknis rumit.
- **Founder**: Moch. Ridho Kurniawan (Bogor, Indonesia)
- **Kontak resmi**: `hello@bisagitu.id`

## 2. Palet Warna Wajib (Vibrant Solutif)

Jangan memakai warna Tailwind di luar token ini tanpa alasan yang terdokumentasi. Token terpasang di `src/app/globals.css` (`@theme inline`).

| Token | Hex | Pemakaian |
| :--- | :--- | :--- |
| Warm Cream | `#F6F4EC` | Kanvas utama, chip pasif, latar section |
| Warm Sub-Surface | `#FAF9F5` | Kartu sekunder, FAQ tertutup, input |
| Pure Surface | `#FFFFFF` | Kartu utama, navbar, form, section putih |
| Obsidian Slate | `#141418` | Teks utama, border taktil, papan gelap, footer |
| Obsidian Card | `#1A1A20` | Kartu di dalam papan gelap |
| Obsidian Deep | `#121216` | Sub-box di papan gelap |
| Electric Cobalt | `#2E35F3` | Warna utama brand, CTA primer, kartu highlight |
| Cobalt Deep | `#1B21B8` | Sub-box di kartu cobalt |
| Acid Lime | `#C7EC56` | Sorotan headline, badge langkah, CTA sekunder |
| Soft Lavender | `#EEF0FF` | Kartu layanan 02, masalah korporat, FAQ terbuka |
| Warm Butter | `#FEF3C7` | Kartu layanan 03, masalah instansi, hero kanan atas |
| Muted Slate | `#64646D` / `#52525B` | Teks sekunder, caption, navigasi pasif, placeholder form (`#64646D` lulus WCAG AA di `#FAF9F5`) |
| Neutral Stroke | `#E2DFD5` / `#D8D5CA` | Border navbar, input, divider |
| Danger Accent | `#B91C1C` | Label hambatan dan pesan error di atas latar terang/pastel (`>= 5.7:1` WCAG AA) |

## 3. Tipografi & Gaya Visual

- **Heading / Display**: `Space Grotesk` Bold 700
- **Body & UI**: `Plus Jakarta Sans` 400/500/600/700
- **Technical / Eyebrow / Badge**: `JetBrains Mono` 400/500
- **Kartu & tombol**: kartu memakai sudut `rounded-[20px]`–`rounded-[28px]` dengan latar warna palet (tanpa border tebal); tombol berbentuk pil (`rounded-full`), utama hitam `#141418`, sekunder putih dengan border `#141418`.
- **Ornamen**: bintang empat sudut (`src/components/ui/Sparkle.tsx`), kartu melayang di hero (`.animate-bob`), dan teks berjalan (`.animate-marquee`). Semua animasi berhenti saat `prefers-reduced-motion`.
- **Navbar**: kapsul putih mengambang (`sticky`), tanpa email.
- **Logo**: wordmark "bisaGitu!" (huruf `Rammetto One` yang miring per huruf, tiga titik di atas huruf a, senyum di bawah G), dirender oleh `src/components/brand/BisaGituLogo.tsx`. Warna utama: huruf `#1B21B8` dengan aksen `#2E35F3` di latar terang; huruf `#F6F4EC` dengan aksen `#C7EC56` di latar gelap. Font logo hanya untuk logo.
- **Ikon situs**: huruf G dengan tiga titik dan senyum (`src/app/icon.png`, `apple-icon.png`).
- **Warna maskot**: emas `#FFD66B` dan oranye `#FF8A3D` khusus untuk Gitu dan ilustrasi, bukan untuk tombol atau teks.

## 4. Stack

- Next.js 15 App Router, React 19, TypeScript strict
- Tailwind CSS v4 (`@theme inline` di `src/app/globals.css`)
- Animasi CSS di `globals.css`; lucide-react untuk ikon (framer-motion masih terpasang tetapi tidak dipakai)

## 5. Struktur

```text
src/
├─ app/                  layout.tsx, page.tsx, globals.css
├─ components/
│  ├─ brand/             BisaGituLogo.tsx
│  ├─ sections/          satu file per section landing page
│  └─ ui/                Sparkle.tsx
└─ data/                 landing-content.ts
```

- Teks statis (eyebrow, judul `H1`/`H2`, lead) ditulis langsung di komponen section.
- `src/data/landing-content.ts` hanya untuk koleksi berulang: kartu, langkah, FAQ, chip, helper WhatsApp.
- Gunakan named export dan import alias `@/*`.

## 6. Aturan Konten

- Jangan mengarang angka, klaim, atau testimoni. Semua klaim harus bisa dipertanggungjawabkan.
- Dilarang menampilkan placeholder wireframe literal (seperti `SLOT FOTO` atau `Area Kosong`) di halaman live; gunakan preview UI buatan sendiri atau ilustrasi Gitu bila foto asli belum tersedia.
- Rahasia dan nomor kontak produksi masuk `.env.local`, bukan hardcode di repo. Dilarang memakai nomor dummy (seperti `6281234567890`) sebagai fallback; saat `NEXT_PUBLIC_WHATSAPP_NUMBER` kosong, arahkan fallback ke `mailto:hello@bisagitu.id`.
- Jangan menambah dependency baru tanpa alasan yang jelas dan tanpa menjalankan validasi.

## 7. Konvensi Kode

- Tambahkan `"use client"` hanya pada komponen yang memakai state, effect, atau event handler.
- Animasi memakai kelas CSS di `globals.css` (`animate-bob`, `animate-bob-slow`, `animate-marquee`) yang sudah menghormati `prefers-reduced-motion`.
- Semua section wajib punya `id`, `aria-labelledby`, dan heading yang sesuai.
- Form wajib punya label, `aria-invalid`, `aria-describedby`, pesan error, dan status yang terbaca screen reader.
- Jangan memakai `shadow-lg` generik. Bayangan hanya yang halus dan sudah dipakai (kartu melayang hero, navbar, kutipan).
- Jangan mengubah palet, font, atau border taktil tanpa memperbarui bagian 2–3 dokumen ini lebih dulu.

## 8. Skill Agent

Skill ada di `../.agents/skills/`. Gunakan yang relevan sebelum mengerjakan tugas terkait.

| Skill | Pakai untuk |
| :--- | :--- |
| `bisagitu-ui` | Checklist wajib setiap perubahan UI (palet, logo, layout) |
| `impeccable` | Critique, audit, polish, dan iterasi desain |
| `antislop` + `antislop-ui`, `-copywriting`, `-human`, `-layoutmobile`, `-code` | Filter UI, teks, aksesibilitas, responsif, dan komentar kode generik |
| `copywriting` | Menulis atau merevisi copy halaman |
| `seo-audit` | Audit SEO |
| `security-audit` | Audit keamanan atau review kerentanan |
| `webapp-testing` | Uji halaman lokal dengan Playwright |

## 9. Validasi

```bash
npm run dev
npx tsc --noEmit
npm run build
```

Untuk perubahan UI, jalankan minimal satu review tambahan (`impeccable` critique/audit atau `antislop`) sebelum menyatakan selesai.
