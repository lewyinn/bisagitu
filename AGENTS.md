# BisaGitu.com — Aturan Proyek & Desain

## 1. Identitas Brand & Filosofi
- **Brand**: BisaGitu Studio (`BisaGitu.com`)
- **Positioning**: Partner Solusi Teknologi Modern untuk Bisnis, UMKM, Corporate, dan Pemerintah.
- **Filosofi**: Melambangkan ketegasan fondasi teknologi yang tetap luwes mencari celah solusi (*'Bisa'*) untuk berbagai skala bisnis, dari UMKM hingga instansi pemerintah.
- **Gaya Bahasa (Tone of Voice)**: Solutif, ramah, jujur, transparan, langsung ke inti masalah, dan **bebas istilah teknis yang rumit** bagi klien awam.
- **Founder**: Moch. Ridho Kurniawan (Bogor, Indonesia)
- **Kontak Resmi**: `hello@bisagitu.id`

## 2. Palet Warna Wajib (Opsi A: Vibrant Solutif)
Wajib menggunakan token warna resmi berikut (dilarang memakai warna standar Tailwind yang melenceng):
- **Warm Cream (`#F6F4EC`)**: Kanvas utama halaman, chip pasif, alternatif latar section.
- **Warm Sub-Surface (`#FAF9F5`)**: Kartu sekunder (Masalah UMKM, Pendekatan Tahap Awal, FAQ tertutup, Input box).
- **Pure Surface (`#FFFFFF`)**: Kartu utama, Floating Navbar, Form Brief, section putih.
- **Obsidian Slate (`#141418`)**: Teks utama, border tegas kartu (`1.2px`–`2px`), papan gelap Standar Kualitas (`#1A1A20` untuk kartu dalam, `#121216` sub-box), dan Footer.
- **Electric Cobalt (`#2E35F3`)**: Warna utama brand, kartu highlight utama, tombol CTA primer, badge aktif (sub-box: `#1B21B8`).
- **Acid Lime (`#C7EC56`)**: Aksen sorotan headline ("Teknologi Tepat"), badge nomor langkah, tombol submit & CTA sekunder.
- **Soft Lavender (`#EEF0FF`)**: Kartu Layanan 02, Kartu Masalah Korporat, Item FAQ Terbuka, Eyebrow Hero.
- **Warm Butter (`#FEF3C7`)**: Kartu Layanan 03, Kartu Masalah Instansi, Kartu Hero Kanan Atas.
- **Muted Slate (`#64646D` / `#52525B`)**: Teks deskripsi sekunder, caption, navigasi pasif.
- **Neutral Stroke (`#E2DFD5` / `#D8D5CA`)**: Border navbar, input form, divider kartu, FAQ tertutup.
- **Danger Accent (`#DC2626`)**: Label `HAMBATAN YANG SERING TERJADI`.

## 3. Tipografi & Gaya Visual (Tactile Editorial Bento)
- **Font**:
  - Heading / Display: `Space Grotesk` (Bold 700)
  - Body & UI: `Plus Jakarta Sans` (Regular 400, Medium 500, SemiBold 600, Bold 700)
  - Technical / Eyebrow / Badge: `JetBrains Mono` (Regular 400, Medium 500)
- **Tactile Borders**: Semua kartu Bento, kartu Layanan, kartu Masalah, kartu Pendekatan, Form Brief, dan tombol utama wajib memakai border tegas `#141418` (`1.2px`–`2px`) dan sudut membulat (`rounded-[20px]` s/d `rounded-[24px]`).
- **Ornamen Arsitektural**: Kisi tipis (*Architectural Grid*) pada latar `#F6F4EC` dan `#141418`, serta *Corner Brackets* (`28px x 28px`) pada section Masalah, Pendekatan, dan Cara Kerja.

## 4. Struktur Kode (`frontend/`)
- **Aturan Data vs Komponen**:
  - Teks statis seperti *eyebrow*, judul section (`H1`/`H2`), dan deskripsi pengantar ditulis **langsung di dalam file komponen JSX** (`src/components/sections/*`).
  - File `src/data/landing-content.ts` **hanya** digunakan untuk menyimpan data koleksi berulang yang sering diubah (item kartu, daftar langkah, daftar FAQ, opsi chip).
