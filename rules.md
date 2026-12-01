# Portfolio Design & Technical Rules

## 1. Core Principles & Tech Stack
- **Framework & Styling:** Gunakan HTML5, Vanilla JavaScript, dan Tailwind CSS (via CDN resmi di tag `<head>`).
- **Design Style:** Mengusung gaya modern, minimalis, dan elegan terinspirasi dari standar portofolio profesional (*dark mode*).
- **Responsive Design:** Wajib *mobile-first* dan responsif di semua ukuran layar (HP, tablet, desktop).

## 2. Color Palette & Typography (Dark Theme)
- **Background:** Latar belakang utama menggunakan nuansa gelap pekat/hitam arang (misal: `bg-slate-950` atau `bg-neutral-900`).
- **Text:** Warna teks utama terang/putih bersih untuk kontras yang tinggi (`text-gray-100` atau `text-slate-200`).
- **Accent Color:** Gunakan satu warna aksen yang konsen (seperti indigo, cyan, atau emerald) untuk tombol interaktif, *hover effects*, dan elemen sorotan.
- **Font Family:** Gunakan font *sans-serif* modern yang bersih seperti *Inter* atau *Poppins* via Google Fonts.

## 3. Structure & Component Guidelines
- **Navbar:** Desain minimalis, transparan atau buram (*blur/glassmorphism*), fixed di atas dengan navigasi section yang mulus (*smooth scroll*).
- **Hero Section:** Fokus pada tipografi tebal, perkenalan singkat yang menonjol, dan tombol *Call to Action* (CTA) yang jelas.
- **Projects Section:** Ditampilkan menggunakan tata letak *Card Grid* yang rapi. Setiap kartu berisi judul, peran, deskripsi, *tech stack*, dan tombol **Studi Kasus** yang membuka modal detail (tantangan, pendekatan, hasil, media, tautan).
  - Kartu proyek **tidak** menampilkan gambar preview. Semua screenshot proyek dipusatkan pada section Dokumentasi, kategori **Proyek**, agar tidak ada gambar yang tertukar antar proyek.
  - Kategori kartu disimpan pada atribut `data-project-category` (`thesis`, `web`, `game`) dan dipakai oleh filter.
- **Documentation Section:** Galeri dirender dari `docData` di `script.js` dengan filter kategori (Semua / Kegiatan / Proyek), tombol *Lihat Semua*, serta lightbox yang mendukung tombol sebelumnya/berikutnya dan tombol panah keyboard.
- **Assets Directory Reference:**
  - Dokumen: `assets/dokumen-kelulusan/`
  - CV & Portofolio: `assets/portofolio-cv/`
  - Project Media: `assets/Project/`
  - Sertifikat: `assets/Sertifikat/`
  - foto-pribadi: `assets/foto-pribadi/`
  - **Hasil optimasi (dipakai halaman):** `assets/optimized/` — WebP, dipakai untuk galeri dokumentasi, screenshot proyek, dan preview sertifikat. File asli tetap disimpan sebagai sumber.
  - Aturan penamaan optimasi: `kegiatan-XX-800.webp` (thumbnail) dan `kegiatan-XX-1600.webp` (lightbox).

## 4. Code Quality
- Tulis kode HTML yang semantik (`<header>`, `<main>`, `<section>`, `<footer>`).
- Pisahkan komentar penjelas pada setiap *section* kode agar mudah dibaca dan dikelola.

## 5. Referensi Visual & Desain Utama
- Website referensi gaya dan tata letak: https://portfolio-sve.vercel.app/
- Tiru estetika minimalis, pemilihan warna gelap, kerapian jarak antar elemen (*spacing*), serta gaya *hover effect* dari situs referensi tersebut.