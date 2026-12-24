import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #1 (log.JP01) "Siapa yang Berbohong?", LESSON ACUAN fondasi.
 * Dipindah dari R01 prototipe dengan perubahan 01 §1.3 dan 04 #1: tahap
 * Mesin Dunia-dunia dan PG "empat orang" keluar (ke #5 dan #4), latihan
 * susun topi Lala–Mira masuk, plus satu PG "kenapa" (keputusan pemimpin
 * 04 butir 3, aturan anti coba-coba 02 §D.2).
 *
 * Teks bersama komponen (huruf caping, label aksesibel, tombol Periksa)
 * ada di components/bersama/teks.ts; di sini hanya teks khas lesson.
 * Teka-teki dirujuk lewat id registri (`u1.*`); jawaban dihitung mesin.
 * Teks dengan `{kunci}` diisi komponen.
 */
export const lessonJP01 = {
  node: 'log.JP01',
  title: 'Siapa yang Berbohong?',
  judulLatihan: 'Pulau Jujur–Pembual',
  description: 'Satu pulau, dua warga.',
  pengait: 'Di pulau ini ada dua jenis warga, dan dari ucapannya saja kamu bisa tahu siapa yang mana.',

  /** Teks gelembung peraga (parafrasa; diuji terbaca balik ke formula registri). */
  ucapan: {
    ani: 'Budi itu pembual.',
    budi: 'Aku dan Ani sejenis.',
    citra: 'Aku pembual.',
  },

  peraga: {
    label: 'Peraga',
    pemicu: 'Jujur selalu berkata benar, Pembual selalu bohong. Ketuk topi untuk menebak siapa yang mana.',
    tombolKunci: 'Kunci tebakan',
    tepat: 'Tebakanmu bertahan.',
    meleset: 'Tebakanmu runtuh.',
    hasil: 'Dari {n} kemungkinan dunia, hanya satu yang semua gelembungnya hijau: {solusi}.',
    judulDunia: 'Semua kemungkinan dunia',
    datangkan: 'Datangkan warga ketiga',
    citraTanya: 'Citra baru tiba dan berkata, “Aku pembual.” Menurutmu, Citra itu…',
    opsiJujur: 'Jujur',
    opsiPembual: 'Pembual',
    opsiBukan: 'Tak bisa dua-duanya',
    ketukCitra: 'Sekarang ketuk topi Citra, coba kedua warnanya.',
    citraJudul: 'Tidak ada warga pulau yang bisa mengucapkan kalimat ini.',
    citraBadan:
      'Kalau Citra Jujur, kalimatnya benar, jadi ia Pembual. Kalau ia Pembual, kalimatnya bohong, jadi ia Jujur. Topinya tidak akan pernah berhenti berganti.',
    citraTebakanBenar: 'Tebakanmu tepat.',
    citraTebakanMeleset: 'Hampir semua orang menebak begitu dulu.',
  },

  sesudahPeraga: [
    'Kamu tidak perlu menebak dengan firasat. Cukup pasang topi, lalu periksa setiap gelembung: ucapan orang Jujur harus benar, ucapan Pembual harus salah. Susunan yang membuat semua gelembung hijau adalah dunia yang mungkin.',
    'Dua orang berarti empat kemungkinan dunia, karena masing-masing punya dua pilihan topi. Di teka-teki Ani dan Budi, tiga dunia runtuh dan satu bertahan. Teka-teki yang bagus memang begitu: tepat satu dunia tersisa.',
    'Citra lain cerita. Kalimat “Aku pembual” meruntuhkan dunia mana pun, karena di kedua topi ucapannya tidak cocok. Bukan teka-tekinya yang sulit; kalimat itu memang tidak bisa diucapkan siapa pun di pulau ini.',
  ],

  latihan: [
    {
      kind: 'pg',
      id: 'jp01-dewi',
      judul: 'Satu: kalimat yang terlalu aman',
      prompt: 'Dewi berkata, “Aku jujur.” Ada berapa kemungkinan dunia untuk Dewi?',
      opsi: [
        {
          id: '0',
          teks: '0, tidak ada yang bisa mengucapkannya',
          benar: false,
          umpanBalik: 'Coba topi Pembual: “Aku jujur” jadi bohong, dan Pembual memang harus bohong. Cocok.',
        },
        {
          id: '1',
          teks: '1, hanya Jujur',
          benar: false,
          umpanBalik: 'Jujur yang berkata “Aku jujur” berkata benar. Tapi Pembual yang mengucapkannya juga berbohong, sesuai jenisnya.',
        },
        { id: '2', teks: '2, dua-duanya mungkin', benar: true },
      ],
    },
    {
      kind: 'susun-topi',
      id: 'jp01-eko-fajar',
      judul: 'Dua: susun topinya',
      prompt: 'Eko berkata, “Kami berdua pembual.” Fajar diam saja. Susun topi mereka, lalu periksa.',
      tekaTeki: 'u1.eko-fajar',
      pesanBenar: 'Tepat! Hanya dunia ini yang cocok dengan ucapan Eko.',
      petunjuk: 'Coba topi Jujur untuk Eko dulu. Apakah kalimatnya bisa benar?',
    },
    {
      kind: 'susun-topi',
      id: 'jp01-lala-mira',
      judul: 'Tiga: dua orang, dua ucapan',
      prompt: 'Lala berkata, “Kami berdua jujur.” Mira berkata, “Lala pembual.” Susun topi mereka, lalu periksa.',
      tekaTeki: 'u1.lala-mira',
      ucapan: { lala: 'Kami berdua jujur.', mira: 'Lala pembual.' },
      pesanBenar: 'Tepat! Hanya dunia ini yang cocok dengan kedua ucapan.',
      petunjuk: 'Mulai dari Lala. Kalau Lala Jujur, apa yang harus benar tentang Mira? Lalu periksa ucapan Mira.',
    },
    {
      kind: 'pg',
      id: 'jp01-kenapa-lala',
      judul: 'Empat: kenapa Lala Pembual?',
      prompt: 'Topi Lala ternyata Pembual. Alasan mana yang benar-benar membuktikannya?',
      opsi: [
        {
          id: 'andaikan',
          teks: 'Kalau Lala Jujur, Mira juga Jujur, padahal Mira bilang Lala pembual. Andaian itu runtuh.',
          benar: true,
        },
        {
          id: 'diri-sendiri',
          teks: 'Karena Lala menyebut dirinya sendiri dalam kalimatnya',
          benar: false,
          umpanBalik: 'Menyebut diri sendiri tidak membuat kalimat salah. Dewi juga menyebut dirinya, dan ia tetap bisa Jujur.',
        },
        {
          id: 'terakhir',
          teks: 'Karena Mira bicara sesudah Lala, jadi ucapan Mira yang menentukan',
          benar: false,
          umpanBalik: 'Urutan bicara tidak mengubah apa pun. Yang menentukan adalah dunia mana yang cocok dengan kedua ucapan sekaligus.',
        },
        {
          id: 'lolos',
          teks: 'Karena susunan itu yang lolos waktu diperiksa',
          benar: false,
          umpanBalik: 'Itu hasilnya, bukan alasannya. Coba andaikan Lala Jujur, lalu ikuti akibatnya ke ucapan Mira.',
        },
      ],
    },
  ],

  explanation:
    'Semua teka-teki tadi diselesaikan dengan alat yang sama: tulis semua dunia yang mungkin, lalu biarkan setiap ucapan menjatuhkan dunia yang tidak cocok. Hasilnya selalu salah satu dari tiga. Tepat satu dunia: teka-teki yang bagus. Nol dunia: pulau yang mustahil, seperti kalimat Citra. Lebih dari satu: teka-teki bocor, seperti kalimat Dewi. Di ujung rantai ini kamu akan memakai cara yang sama, dijalankan sebuah mesin, untuk memeriksa teka-teki buatanmu sendiri.',

  /** Tebakan peraga: susunan "Ani Jujur, Budi Pembual" (04 #1, cek judul). */
  jawabanTebakan: ['Ani', 'Budi'],
} as const satisfies KontenLessonLogika

export type KontenJP01 = typeof lessonJP01
