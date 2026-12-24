import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #6 (log.JP06) "Tiga Nasib Sebuah Teka-teki" (04 #6). Peraga
 * L-08 Tiga Keranjang di atas mesin urut-tetap tanpa tebakan per ucapan:
 * `u1.lingkar-tiga` (tahap 1), `u1.lingkar-empat` (tahap 2), lalu tiga
 * kalimat tambahan Lusi (`u1.lingkar-empat-nanda|wayan|beda`, tahap 3).
 * Keranjang tujuan dihitung mesin (`selesaikan().status`).
 */
export const lessonJP06 = {
  node: 'log.JP06',
  title: 'Tiga Nasib Sebuah Teka-teki',
  judulLatihan: 'Ke keranjang mana?',
  description: 'Setiap teka-teki berakhir di salah satu dari tiga keranjang.',
  pengait: 'Tiga warga saling menuduh berkeliling. Lepaskan ucapan mereka ke mesin, dan sisa kartunya akan meluncur ke salah satu dari tiga keranjang. Keranjang yang mana?',

  peraga: {
    label: 'Peraga: Tiga Keranjang',
    keranjang: {
      nol: 'Pulau mustahil (0 dunia)',
      satu: 'Teka-teki bagus (tepat 1)',
      banyak: 'Teka-teki bocor (2 atau lebih)',
    },
    opsiTebakan: [
      { id: 'nol', teks: 'Pulau mustahil' },
      { id: 'satu', teks: 'Teka-teki bagus' },
      { id: 'banyak', teks: 'Teka-teki bocor' },
    ],
    pemicu: 'Ketiga ucapan ini akan dilepas. Ke keranjang mana sisa kartunya meluncur?',
    umpanBalikTebakan: {
      satu: 'Wajar mengira ada satu orang yang menuduh dengan benar. Tapi coba andaikan Lusi Jujur: Maria Pembual, Nanda Jujur, lalu Lusi Pembual, padahal tadi Jujur. Andaian sebaliknya runtuh dengan cara yang sama.',
      banyak: 'Tuduhan yang berputar memang terasa tidak memberi petunjuk. Tapi setiap tuduhan membalik topi orang berikutnya, dan tiga kali membalik tidak pernah kembali ke topi semula.',
      nol: 'Tepat. Tiga kali dibalik, topi Lusi tidak pernah kembali ke dirinya sendiri.',
    },
    datangkanWayan: 'Datangkan Wayan',
    tahapDua: 'Wayan datang. Sekarang Nanda menuduh Wayan, dan Wayan menuduh Lusi.',
    pemicuDua: 'Polanya sama, hanya bertambah satu orang. Ke keranjang mana sekarang?',
    umpanBalikDua: {
      nol: 'Hampir semua orang menebak begitu dulu: polanya sama persis. Tapi kali ini topi dibalik empat kali, dan empat kali membalik kembali ke topi semula. Lusi Jujur cocok, Lusi Pembual juga cocok.',
      satu: 'Ada dunia yang bertahan, tapi tidak hanya satu: susunan selang-seling bisa dimulai dari Jujur atau dari Pembual.',
      banyak: 'Tepat. Dua dunia bertahan: selang-seling mulai dari Jujur, atau mulai dari Pembual.',
    },
    tepat: 'Tebakanmu tepat.',
    meleset: 'Sisa kartunya meluncur ke keranjang lain.',
    lanjutTambahan: 'Beri Lusi satu kalimat lagi',
    tahapTiga: 'Lusi boleh berkata satu kalimat lagi. Coba ketiga kalimat ini, satu per satu.',
    tambahan: {
      nanda: 'Nanda jujur.',
      wayan: 'Wayan jujur.',
      beda: 'Maria dan Nanda beda jenis.',
    },
    hapus: 'Hapus kalimat tambahan',
    penghitung: 'sebelum: {sebelum} · sesudah: {sesudah}',
    ringkasTambahan: 'Kalimat tambahan bisa membuat teka-teki bocor menjadi bagus atau mustahil, atau membiarkannya tetap bocor. Yang tidak pernah terjadi: kartunya bertambah.',
    tersisa: 'dunia tersisa',
    rakKosong: 'rak kosong',
    isiKeranjang: '{n} kartu',
    dicoba: 'dicoba',
    ariaSemua: 'Semua ucapan dilepas. {n} dunia tersisa: {keranjang}.',
    ariaTambah: 'Lusi menambahkan “{kalimat}” {sebelum} kartu menjadi {sesudah}.',
  },

  sesudahPeraga: [
    'Setiap teka-teki pulau berakhir di salah satu dari tiga keranjang. Nol dunia: pulaunya mustahil, seperti Citra yang berkata “Aku pembual”. Tepat satu: teka-teki yang bagus, seperti Ani dan Budi. Dua atau lebih: teka-teki bocor, seperti Dewi yang berkata “Aku jujur”.',
    'Tuduhan berkeliling memperlihatkan betapa tipisnya batas antarkeranjang. Setiap tuduhan membalik topi orang berikutnya. Tiga kali membalik tidak kembali ke awal, jadi mustahil. Empat kali membalik kembali ke awal, jadi ada dua dunia.',
    'Ucapan tambahan hanya bisa menjatuhkan kartu, tidak pernah mendirikan kartu baru. Teka-teki bocor bisa menjadi bagus, atau malah mustahil, tapi tidak pernah lebih bocor. Warga baru lain cerita: ia membelah kartu, seperti di Pabrik Dunia.',
  ],

  latihan: [
    {
      kind: 'cocok',
      id: 'jp06-keranjang',
      judul: 'Satu: ke keranjang mana?',
      prompt: 'Ke keranjang mana setiap teka-teki ini?',
      golongan: [
        { id: 'nol', teks: 'Pulau mustahil (0 dunia)' },
        { id: 'satu', teks: 'Teka-teki bagus (tepat 1)' },
        { id: 'banyak', teks: 'Teka-teki bocor (2 atau lebih)' },
      ],
      butir: [
        {
          id: 'citra',
          teks: 'Citra berkata, “Aku pembual.”',
          kunci: 'nol',
          umpanBalik: {
            satu: 'Coba kedua topi Citra satu per satu, seperti di lesson pertama.',
            banyak: 'Coba kedua topi Citra satu per satu, seperti di lesson pertama.',
          },
        },
        {
          id: 'dewi',
          teks: 'Dewi berkata, “Aku jujur.”',
          kunci: 'banyak',
          umpanBalik: {
            nol: 'Coba topi Pembual untuk Dewi: “Aku jujur” jadi bohong. Apakah itu cocok untuk Pembual?',
            satu: 'Coba topi Pembual untuk Dewi: “Aku jujur” jadi bohong. Apakah itu cocok untuk Pembual?',
          },
        },
        {
          id: 'ani-budi',
          teks: 'Ani berkata, “Budi itu pembual.” Budi berkata, “Aku dan Ani sejenis.”',
          kunci: 'satu',
          umpanBalik: {
            nol: 'Ingat lagi teka-teki pertama di lesson pertama: berapa kartu yang semua gelembungnya hijau?',
            banyak: 'Ingat lagi teka-teki pertama di lesson pertama: berapa kartu yang semua gelembungnya hijau?',
          },
        },
        {
          id: 'bonita',
          teks: 'Bonita berkata, “Rahmat jujur.” Rahmat diam saja.',
          kunci: 'banyak',
          umpanBalik: {
            nol: 'Ucapan Bonita membuat Bonita dan Rahmat sejenis. Ada berapa cara untuk sejenis?',
            satu: 'Ucapan Bonita membuat Bonita dan Rahmat sejenis. Ada berapa cara untuk sejenis?',
          },
        },
        {
          id: 'fitri',
          teks: 'Fitri berkata, “Daniel jujur.” Daniel berkata, “Fitri pembual.”',
          kunci: 'nol',
          umpanBalik: {
            satu: 'Andaikan Fitri Jujur dan ikuti akibatnya sampai ke ucapan Daniel. Lalu coba sisi lainnya.',
            banyak: 'Andaikan Fitri Jujur dan ikuti akibatnya sampai ke ucapan Daniel. Lalu coba sisi lainnya.',
          },
        },
        {
          id: 'pandu',
          teks: 'Pandu berkata, “Sinta pembual.” Sinta berkata, “Pandu dan aku dua-duanya jujur.”',
          kunci: 'satu',
          umpanBalik: {
            nol: 'Andaikan Sinta Jujur dan ikuti akibatnya. Lalu coba Sinta Pembual.',
            banyak: 'Andaikan Sinta Jujur dan ikuti akibatnya. Lalu coba Sinta Pembual.',
          },
        },
      ],
    },
    {
      kind: 'pg',
      id: 'jp06-kalimat-tambahan',
      judul: 'Dua: satu kalimat lagi',
      prompt: 'Sebuah teka-teki bocor: tersisa 2 dunia. Lalu salah satu warganya mengucapkan satu kalimat lagi tentang warga pulau itu. Berapa dunia yang mungkin tersisa sekarang?',
      opsi: [
        {
          id: 'bisa-tiga',
          teks: 'Bisa juga 3 atau lebih, kalau kalimatnya membingungkan',
          benar: false,
          miskonsepsi: 'mis.penyaring-menambah',
          umpanBalik: 'Kalimat baru adalah penyaring. Penyaring hanya menjatuhkan kartu yang tidak cocok; ia tidak bisa mendirikan kartu yang sudah jatuh.',
        },
        { id: 'nol-satu-dua', teks: '0, 1, atau 2', benar: true },
        {
          id: 'pasti-satu',
          teks: 'Pasti 1, karena kalimat tambahan selalu menambal',
          benar: false,
          umpanBalik: 'Kalimat tambahan bisa menambal, tapi bisa juga tidak menyaring apa pun, atau menjatuhkan semuanya. Ingat ketiga kalimat tambahan Lusi.',
        },
        {
          id: 'pasti-kurang',
          teks: 'Pasti kurang dari 2, karena setiap kalimat menjatuhkan kartu',
          benar: false,
          umpanBalik: 'Tidak selalu. Kalimat “Nanda jujur” dari Lusi tadi tidak menjatuhkan satu kartu pun.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'jp06-okta-pingkan-reza',
      judul: 'Tiga: berkeliling tanpa tuduhan',
      prompt: 'Okta berkata, “Pingkan jujur.” Pingkan berkata, “Reza jujur.” Reza berkata, “Okta jujur.” Ke keranjang mana teka-teki ini?',
      opsi: [
        {
          id: 'nol',
          teks: 'Pulau mustahil (0 dunia)',
          benar: false,
          umpanBalik: 'Polanya berkeliling seperti tuduhan Lusi, Maria, dan Nanda. Tapi di sana setiap ucapan membalik topi orang berikutnya. Apakah di sini ada yang membalik?',
        },
        {
          id: 'satu',
          teks: 'Teka-teki bagus (tepat 1)',
          benar: false,
          umpanBalik: 'Coba andaikan Okta Jujur, lalu coba Okta Pembual. Berapa andaian yang bertahan?',
        },
        { id: 'banyak', teks: 'Teka-teki bocor (2 atau lebih)', benar: true },
      ],
    },
  ],

  explanation:
    'Sejak lesson pertama kamu sudah bertemu ketiganya: Ani dan Budi (tepat satu), Citra (nol), dan Dewi (lebih dari satu). Sekarang ketiganya punya keranjang. Ingat dua hal. Pola yang mirip bisa berakhir di keranjang yang berbeda, jadi jangan menilai teka-teki dari bentuknya; periksa dengan mesin. Dan ucapan tambahan tidak pernah menambah dunia. Di lesson berikutnya pulau punya empat warga, dan kamu sendiri yang memilih ucapan mana yang dilepas lebih dulu.',

  /** Tebakan: keranjang tertentu; judul menyebut "tiga nasib" tanpa memilih (04 #6, cek judul). */
  jawabanTebakan: ['mustahil', 'bocor'],
} as const satisfies KontenLessonLogika

export type KontenJP06 = typeof lessonJP06
