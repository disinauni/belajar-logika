<div align="center">

  <img src="public/favicon.svg" width="64" height="64" alt="Belajar Logika Logo" />

  <h1>Belajar Logika</h1>

  <p>Platform belajar logika gratis, interaktif, dan bilingual, mulai dari nol prasyarat.</p>

  [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
  [![Version](https://img.shields.io/badge/version-v0.1.0--beta.1-orange)](./CHANGELOG.md)
  [![CI](https://github.com/disinauni/belajar-logika/actions/workflows/ci.yml/badge.svg)](https://github.com/disinauni/belajar-logika/actions/workflows/ci.yml)
  [![Deploy](https://img.shields.io/badge/Live-belajar--logika.disinauni.my.id-black?logo=vercel)](https://belajar-logika.disinauni.my.id)
  [![Astro](https://img.shields.io/badge/Astro-v7-FF5D01?logo=astro&logoColor=white)](https://astro.build)
  [![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
  [![Tests](https://img.shields.io/badge/unit%20tests-1469%20passing-brightgreen?logo=vitest)](./src/__tests__)
  [![E2E](https://img.shields.io/badge/e2e-17%20passing-brightgreen?logo=playwright)](./src/__tests__/e2e)

</div>

---

## Tentang Project

**Belajar Logika** adalah jalur belajar mandiri yang dimulai dari **nol prasyarat**: tidak perlu tahu apa pun sebelumnya, dan tidak ada syarat usia atau jenjang sekolah. Situs ini sengaja **bukan** pendamping kurikulum sekolah mana pun; urutan materinya mengikuti graf prasyarat konsep hasil riset kurikulum, sehingga setiap pelajaran hanya memakai apa yang sudah dibangun di pelajaran sebelumnya.

Rilis pertama berisi **satu rantai vertikal utuh: "Siapa yang berbohong?"**, dari dua warga pulau yang saling menuduh (#1) sampai teka-teki buatan pelajar sendiri yang lolos pemeriksaan mesin "tepat satu jawaban" (#34), yang menutup lingkaran kembali ke teka-teki pertama. Setiap pelajaran dibangun dan diuji dulu di [riset-prototype](https://github.com/disinauni/riset-prototype) sebelum dibawa ke sini.

Seperti Belajar Matematika dan Belajar Fisika, situs ini tidak menjalankan kode. Latihannya berupa **teka-teki interaktif**: memasang topi jujur atau pembual, mencoret kartu dunia yang runtuh, mengisi kisi detektif, menyusun kalimat dari ubin kata. Satu benang mengikat semuanya: tulis semua dunia yang mungkin, lalu biarkan setiap kalimat menjatuhkan dunia yang tidak cocok. Setiap jawaban diperiksa dengan cara yang sama, mencoba semua dunia, dan semuanya berjalan 100% di browser.

Bagian dari [ekosistem disinauni](https://disinauni.my.id) bersama [Belajar C++](https://github.com/disinauni/belajar-cpp), [Belajar Python](https://github.com/disinauni/belajar-python), [Belajar SQL](https://github.com/disinauni/belajar-sql), [Belajar Golang](https://github.com/disinauni/belajar-golang), [Belajar Rust](https://github.com/disinauni/belajar-rust), [Belajar Matematika](https://github.com/disinauni/belajar-matematika), [Belajar Fisika](https://github.com/disinauni/belajar-fisika), dan [Belajar Algoritma](https://github.com/disinauni/belajar-algoritma).

---

## Fitur

- **Tebak dulu, baru coba**: setiap peraga dibuka dengan tebakan. Kontrolnya baru terbuka sesudah itu, lalu pemeriksaannya yang menjawab, dan bagian "Yang barusan terjadi" merujuk ke apa yang baru dilihat
- **Mesin dunia-dunia sendiri**: pencacah semua kemungkinan (2ⁿ dunia), pemecah teka-teki jujur–pembual dan kisi detektif, deterministik dan tanpa pustaka luar
- **Dinilai pasti oleh mesin**: susunan topi, dunia yang dipilih, isi kisi, kalimat yang disusun dari ubin, dan formula semuanya diperiksa eksak, bukan dicocokkan teksnya
- **Satu alat baru per pelajaran**: setiap teka-teki memperkenalkan satu alat penalaran, dan alat itu dipakai lagi sesudahnya
- **Membuat teka-teki sendiri**: di akhir rantai, pelajar merancang teka-teki yang jawabannya tepat satu, dan mesin memeriksanya
- **Bilingual**: seluruh pelajaran tersedia dalam Bahasa Indonesia dan English, dijaga oleh tipe `Terjemahan<T>` sehingga kunci jawaban tidak bisa berubah diam-diam saat menerjemahkan
- **Gratis**: tanpa akun, tanpa iklan; progres tersimpan di browser (localStorage)
- **Mobile-friendly**: diuji di layar 390 px, mode terang dan gelap

---

## Kurikulum

| Unit | Topik | Lessons | Status |
|------|-------|:-------:|--------|
| 1 | Pulau Jujur–Pembual | 7 | ✅ Tersedia |
| 2 | Kata-kata Para Warga | 7 | ✅ Tersedia |
| 3 | Para Detektif | 7 | ✅ Tersedia |
| 4 | Daftar Semua Dunia | 7 | ✅ Tersedia |
| 5 | Mesin dan Pembuat Teka-teki | 6 | ✅ Tersedia |

**34 lessons tersedia** (rantai "Siapa yang berbohong?" lengkap) · ~14-19 jam belajar

---

## Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Framework | [Astro v7](https://astro.build) + React islands |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4 |
| Mesin | Pencacah dunia & pemecah teka-teki sendiri (TypeScript murni), peraga SVG |
| Konten | MDX bilingual (frontmatter + satu island lesson per halaman) |
| Unit Testing | Vitest + jsdom |
| E2E Testing | Playwright |
| Deployment | Vercel (static) |

---

## Memulai Development

### Prerequisites

- Node.js 22+

### Instalasi

```bash
git clone https://github.com/disinauni/belajar-logika.git
cd belajar-logika
npm install
npm run dev
```

Buka **http://localhost:4321** di browser.

### Scripts

```bash
npm run dev        # Development server (localhost:4321)
npm run build      # Production build (static)
npm run preview    # Preview production build
npm run typecheck  # TypeScript type checking
npm test           # Unit tests (vitest)
npm run test:e2e   # E2E tests (playwright) — auto-start dev server (lokal) / preview build (CI)
```

---

## Struktur Project

```
belajar-logika/
├── public/
│   ├── images/               # Ilustrasi SVG (warga pulau dan kartu dunia di beranda)
│   ├── favicon.svg
│   ├── og-default.svg
│   └── og-default.png        # Versi PNG untuk social preview
├── src/
│   ├── __tests__/
│   │   ├── inti/             # Unit tests inti bersama (dibawa dari riset-prototype)
│   │   ├── logika/           # Unit tests mesin dunia, pemecah, kalimat, teka-teki, konten
│   │   ├── lib/              # Unit tests — progress, i18n, penjaga sisa nama lama
│   │   └── e2e/              # E2E smoke tests (Playwright)
│   ├── inti/                 # Inti bersama keluarga situs (salinan 1:1): bahasa, latihan bergerbang, panggung tebakan
│   ├── logika/               # Rantai logika, satu sumber dengan riset-prototype
│   │   ├── lib/              # Formula, dunia, pemecah, kisi, kalimat, instrumen, teka-teki per unit
│   │   ├── components/       # Peraga bersama + per unit, instrumen latihan
│   │   ├── content/          # Teks lesson Indonesia (sumber kebenaran) + en/ (terjemahan), per unit
│   │   └── lessons/          # LessonJPNN: island yang dipasang di halaman MDX
│   ├── content/
│   │   ├── lessons-id/       # Halaman lesson Bahasa Indonesia (MDX: frontmatter + island)
│   │   └── lessons-en/       # Halaman lesson English
│   ├── components/           # Layout, navigasi, toggle tema & bahasa
│   ├── layouts/              # BaseLayout, PageLayout, LessonLayout
│   ├── lib/                  # i18n, progress, curriculum
│   ├── pages/[lang]/         # /id/* dan /en/* — beranda, kurikulum, lesson, progres, tentang
│   ├── styles/               # global.css
│   └── types/
├── vitest.config.ts
├── playwright.config.ts
└── tailwind.config.ts
```

### Menambah lesson

Lesson **tidak ditulis langsung di sini**. Alurnya:

1. Bangun dan uji lesson di [riset-prototype](https://github.com/disinauni/riset-prototype) (`peraga-logika/`), termasuk terjemahan `content/uN/en/` yang wajib `satisfies Terjemahan<typeof lessonJPNN>` dan teka-tekinya di `lib/teka-teki/uN.ts` dengan `harapan` yang diuji mesin.
2. Salin `src/inti/` dan `src/logika/` (beserta tesnya) apa adanya; isinya harus identik dengan prototipe.
3. Halaman MDX (`lessons-id/` dan `lessons-en/`) dan `src/lib/curriculum.ts` dibangkitkan oleh skrip porting dari metadata lesson, dengan judul diambil dari konten lesson:

```mdx
---
title: "Judul dari lessonJPNN.title"
unit: 1
lesson: 3
description: "Deskripsi singkat"
objectives:
  - "Tujuan pembelajaran"
estimatedTime: 25
node: "log.JP03"
---

import { LessonJP03 } from '@/logika/lessons/u1/LessonJP03'

<LessonJP03 client:load lang="id" />
```

---

## Deployment

Live di **[belajar-logika.disinauni.my.id](https://belajar-logika.disinauni.my.id)**. Setiap push ke `main` akan trigger deployment otomatis via Vercel.

Project ini fully static (tidak ada server/SSR, semua pemeriksaan latihan berjalan client-side), dan tidak ada environment variable atau secret yang perlu diset. `vercel.json` sudah menyiapkan cache immutable untuk aset build dan security headers (CSP, X-Frame-Options, dll).

---

## Lisensi

Dirilis di bawah [MIT License](./LICENSE). Bebas digunakan, dimodifikasi, dan didistribusikan.

---

<div align="center">
  <sub>Dibuat dengan ❤️ untuk pelajar Indonesia &middot; <a href="https://belajar-logika.disinauni.my.id">belajar-logika.disinauni.my.id</a> &middot; bagian dari <a href="https://disinauni.my.id">disinauni</a></sub>
</div>
