# Changelog

Semua perubahan penting pada proyek belajar-logika dicatat di file ini. Format mengikuti [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [Unreleased]

### Added
- Kerangka situs keluarga `belajar-*` (Astro v7, React islands, TypeScript strict, Tailwind v4, i18n `/id/` + `/en/`, mode gelap, progres di localStorage), disalin dari belajar-fisika lalu diganti identitasnya: kunci localStorage `belajar-logika-*`, URL, manifest, dan teks situs.
- **Rantai v1: "Siapa yang berbohong?"**, 34 lesson × ID/EN dalam 5 unit: Pulau Jujur–Pembual (#1–#7), Kata-kata Para Warga (#8–#14), Para Detektif (#15–#21), Daftar Semua Dunia (#22–#28), serta Mesin dan Pembuat Teka-teki (#29–#34). Lingkarannya ditutup oleh teka-teki buatan pelajar sendiri (#34) yang diperiksa berdampingan dengan teka-teki pertama (#1). Setiap lesson dibangun dan diuji dulu di riset-prototype (`peraga-logika/`) lalu disalin 1:1 ke `src/inti/` dan `src/logika/`.
- Mesin dunia-dunia sendiri (`src/logika/lib/`): formula proposisi, pencacah semua dunia, pemecah teka-teki jujur–pembual dan kisi detektif, penyusun kalimat dari ubin kata ID/EN, dan pemeriksa instrumen latihan yang menilai eksak. Deterministik dan tanpa pustaka luar.
- Branding sendiri: favicon dan og-image rose dengan dua gelembung bicara (satu jujur, satu pembual), ilustrasi beranda dua warga bertopi tanda tanya dan empat kartu dunia.
- Tes penjaga yang gagal bila masih ada rujukan situs asal (belajar-fisika, belajar-matematika, optika, kombinatorika) di kode, manifest, atau konfigurasi.
- CI (typecheck, unit test, build, e2e) dan `vercel.json` dengan security headers.
- Live di [belajar-logika.disinauni.my.id](https://belajar-logika.disinauni.my.id); README menautkan domain (badge Deploy, Deployment, footer).
- Tes penjaga yang gagal bila `theme_color` di `manifest.json` berbeda dari `theme-color` halaman.

### Changed
- README: [Belajar Algoritma](https://github.com/disinauni/belajar-algoritma) ditambahkan ke daftar situs saudara di paragraf ekosistem disinauni.

### Fixed
- `theme_color` di `manifest.json` masih ungu milik belajar-matematika (sisa penyalinan kerangka); kini rose `#BE123C`, sama dengan `theme-color` halaman.
