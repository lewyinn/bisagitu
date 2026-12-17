# BisaGitu.com — Frontend Application

Aplikasi website resmi **BisaGitu Studio** menggunakan **Next.js 15 (App Router)**, **React 19**, **TypeScript**, dan **Tailwind CSS v4**.

## Dokumentasi & Aturan Proyek
- **[AGENTS.md](./AGENTS.md)** — Aturan proyek: brand, palet warna *Vibrant Solutif*, tipografi, aturan konten, konvensi kode, skill agent, dan validasi.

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
NEXT_PUBLIC_WHATSAPP_NUMBER=
```

Isi dengan nomor WhatsApp produksi berformat internasional tanpa `+` (contoh pola: `62xxxxxxxxxx`). Jika dibiarkan kosong, tombol kontak otomatis beralih ke `mailto:hello@bisagitu.com`.
