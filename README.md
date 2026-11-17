# BisaGitu.com — Frontend Application

Aplikasi website resmi **BisaGitu Studio** menggunakan **Next.js 15 (App Router)**, **React 19**, **TypeScript**, dan **Tailwind CSS v4**.

## Dokumentasi & Aturan Proyek
- **[../AGENTS.md](../AGENTS.md)** — Aturan proyek: brand, palet warna *Vibrant Solutif*, tone of voice, skill, dan rencana motion.
- **[AGENTS.md](./AGENTS.md)** — Aturan khusus frontend Next.js: struktur, konvensi, dan validasi.
- **[../docs/DESIGN_SYSTEM.md](../docs/DESIGN_SYSTEM.md)** — Spesifikasi token warna, geometri SVG *Logo Opsi 1A: B-Node Modular*, dan tipografi.
- **[../docs/CONTENT_SPEC.md](../docs/CONTENT_SPEC.md)** — Dokumentasi konten per section (`Desktop 1440px` & `Mobile 390px`).
- **[../docs/SKILLS.md](../docs/SKILLS.md)** — Daftar skill agent, sumber, dan cara update.

## Menjalankan Proyek

```bash
# Jalankan development server
npm run dev

# Cek TypeScript & buat build produksi
npx tsc --noEmit
npm run build
```

## Konfigurasi Environment (Opsional)
Buat file `.env.local` di dalam folder `frontend/` untuk mengatur nomor WhatsApp tujuan:

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=6281234567890
```
