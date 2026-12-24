import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #21 (log.JP21) "Kasus Pasar Malam", proyek Unit 3 (05 #21).
 * Tanpa alat baru: konsolidasi A15–A20. Dunia 6 susunan × 8 topi = 48.
 */
export const lessonJP21 = {
  node: 'log.JP21',
  title: 'Kasus Pasar Malam',
  judulLatihan: 'Latihan: Kasus Warung Tenda',
  description: 'Kisi, caping, dan satu pembual.',
  pengait: 'Tiga penjual di pasar malam, tiga dagangan. Masing-masing mengucapkan satu kalimat, dan salah satunya bohong. Dari tiga kalimat itu, kamu akan tahu siapa menjual apa, dan siapa yang berbohong.',

  peraga: {
    label: 'Peraga: Kasus Pasar Malam',
    pemicu: 'Setiap penjual menjual satu dagangan yang berbeda. Setiap kartu kecil adalah satu susunan dagangan; stripnya adalah semua kemungkinan topi.',
    tanya: 'Siapa yang berbohong?',
    opsiTebakan: [
      { id: 'asep', teks: 'Asep' },
      { id: 'ilham', teks: 'Ilham' },
      { id: 'yoga', teks: 'Yoga' },
    ],
    umpanBalikTebakan: {
      asep: 'Kalimat Asep tentang dirinya sendiri, jadi terasa paling mudah untuk dipakai bohong. Tapi kalau Asep pembual, ia menjual balon, dan kalimat Yoga ("Asep menjual jagung bakar") ikut salah. Itu dua pembual.',
      yoga: 'Kalau Yoga pembual, Asep tidak menjual jagung bakar dan juga tidak menjual balon, jadi Asep menjual kerupuk. Lalu kalimat Ilham "Yoga menjual kerupuk" salah juga. Dua pembual lagi.',
      ilham: 'Tepat.',
    },
    jawab: 'ilham',
    ucapan: { asep: 'Aku tidak menjual balon.', ilham: 'Yoga menjual kerupuk.', yoga: 'Asep menjual jagung bakar.' },
    labelBenda: { balon: 'balon', kerupuk: 'kerupuk', jagung: 'jagung bakar' },
    papanAturan: 'Tepat satu dari mereka pembual.',
    lepasAturan: 'Lepaskan aturan',
    lepasUcapan: 'Lepaskan ucapan {nama}',
    kartuMustahil: 'susunan ini tidak mungkin',
    ariaAturan: 'Aturan dilepas. Tersisa {n} dari 48 dunia.',
    ariaUcapan: 'Ucapan {nama} dilepas. Tersisa {n} dari 48 dunia.',
    catatan: 'Kisi ini boleh kamu pakai untuk mencatat sendiri; catatannya tidak dinilai.',
    bohong: 'bohong, dan memang pembual',
    jadi: 'Jadi: Yoga tidak menjual kerupuk.',
    tepat: 'Tebakanmu tepat.',
    meleset: 'Tebakanmu meleset.',
  },

  sesudahPeraga: [
    'Ilham yang berbohong. Asep menjual jagung bakar, Ilham kerupuk, Yoga balon.',
    'Kasus ini memakai semua alat Unit 3. Dunianya pasangan satu-satu (#15) yang bisa ditulis sebagai kisi (#16). Setiap susunan datang bersama 8 susunan topi, jadi 6 × 8 = 48 dunia berlapis (#20). Aturan "tepat satu pembual" (#19, #20) memangkasnya menjadi 18. Lalu setiap kalimat menjatuhkan dunia yang tidak cocok dengan topi pengucapnya, sampai tinggal satu.',
    'Lihat apa yang diberikan kebohongan Ilham. Pembual yang berkata "Yoga menjual kerupuk" memberi tahu kita kebalikannya: Yoga tidak menjual kerupuk. Itu kata "tidak" dari #8. Kalimat pembual bukan sampah. Ia petunjuk yang terbalik.',
    'Kalau mau mencoba sendiri dengan cara lain: andaikan satu orang pembual, lalu periksa apakah yang lain bisa jujur (alat andaikan dari #3).',
  ],

  latihan: [
    {
      kind: 'pilih-pelaku',
      id: 'jp21-warung-tenda',
      judul: 'Satu: warung tenda',
      prompt: 'Fadil, Ningsih, dan Sammy membuka tiga warung tenda: bakmi, nasi goreng, dan pecel lele, satu warung satu orang. Tepat satu dari mereka pembual. Isi kisinya dan pasang topinya, lalu periksa.',
      kasus: 'u3.latihan-21-warung-tenda',
      ucapan: { fadil: 'Aku tidak menjual nasi goreng.', ningsih: 'Aku menjual nasi goreng.', sammy: 'Ningsih tidak menjual bakmi.' },
      labelBenda: { nasgor: 'nasi goreng', bakmi: 'bakmi', pecel: 'pecel lele' },
      petunjuk: 'Andaikan Ningsih jujur. Siapa yang menjual nasi goreng? Lalu periksa kalimat Fadil dan Sammy.',
    },
    {
      kind: 'pg',
      id: 'jp21-mulai-dari-mana',
      judul: 'Dua: mulai dari mana?',
      prompt: 'Di kasus warung tenda, sesudah aturan dipakai, ucapan siapa yang paling banyak menjatuhkan dunia kalau dilepas pertama?',
      opsi: [
        {
          id: 'fadil',
          teks: 'Fadil',
          benar: false,
          umpanBalik: 'Fadil juga bicara tentang dirinya sendiri, tapi "tidak menjual nasi goreng" cocok dengan dua dari tiga dagangan. Kalimat yang menyebut satu dagangan secara pasti menyaring lebih banyak.',
        },
        {
          id: 'ningsih',
          teks: 'Ningsih',
          benar: true,
          umpanBalik: 'Tepat. "Aku menjual nasi goreng" menunjuk satu dagangan, dan sekaligus menyebut pengucapnya. Itu jenis kalimat yang paling tajam (hukum separuh, #7).',
        },
        { id: 'sammy', teks: 'Sammy', benar: false, umpanBalik: '"Tidak menjual bakmi" masih membiarkan dua kemungkinan untuk Ningsih. Ada kalimat yang hanya membiarkan satu.' },
      ],
    },
    {
      kind: 'pg',
      id: 'jp21-kalimat-pembual',
      judul: 'Tiga: kalimat pembual',
      prompt: 'Di kasus warung tenda, Ningsih pembual dan berkata "Aku menjual nasi goreng." Apa yang kita ketahui dari kalimat itu saja?',
      opsi: [
        { id: 'bukan-nasgor', teks: 'Ningsih tidak menjual nasi goreng', benar: true, umpanBalik: 'Tepat. Kalimat pembual selalu salah, jadi kebalikannya pasti benar.' },
        {
          id: 'bakmi',
          teks: 'Ningsih menjual bakmi',
          benar: false,
          umpanBalik: 'Kebalikan "menjual nasi goreng" adalah "tidak menjual nasi goreng", dan itu masih menyisakan dua dagangan: bakmi atau pecel lele (seperti kucing "tidak hitam" di #8).',
          miskonsepsi: 'mis.negasi-sebagai-antonim',
        },
        { id: 'tidak-ada', teks: 'Tidak ada; kalimat pembual tidak bisa dipakai', benar: false, umpanBalik: 'Kalimat pembual selalu salah, jadi kebalikannya selalu benar. Itu petunjuk yang sama kuatnya, hanya terbalik.' },
      ],
    },
  ],

  explanation:
    'Satu kasus, enam alat: pasangan, kisi, petunjuk dua orang, andaikan, aturan hitungan, dan dunia berlapis. Semuanya bekerja dengan cara yang sama: tulis semua dunia, lalu biarkan setiap kalimat menjatuhkan yang tidak cocok. Unit berikutnya mundur selangkah dan melihat kartu-kartu dunia itu dari dekat. Kalau kartu-kartu itu disusun rapi menjadi baris, ternyata ada sesuatu yang sudah lama kamu baca tanpa sadar.',

  /** Tebakan: Ilham. Judul netral. */
  jawabanTebakan: ['Ilham'],
} as const satisfies KontenLessonLogika

export type KontenJP21 = typeof lessonJP21
