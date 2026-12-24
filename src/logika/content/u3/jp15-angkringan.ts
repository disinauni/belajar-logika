import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #15 (log.JP15) "Di Angkringan", 05 #15. Alat baru A15: dunia
 * sebagai pasangan satu-satu. Kisi dirujuk lewat id registri
 * (`u3.angkringan`, `u3.latihan-15-angkringan`); jawaban dihitung mesin.
 * Nama latihan diganti karena bentrok dengan Unit 1–2 (Bonar → Togar,
 * Made → Nengah, Rosa → Juwita).
 */
export const lessonJP15 = {
  node: 'log.JP15',
  title: 'Di Angkringan',
  judulLatihan: 'Latihan: Siapa Memesan Apa?',
  description: 'Tiga orang, tiga gelas, dan dua petunjuk.',
  pengait: 'Malam di angkringan. Tiga orang memesan tiga minuman berbeda, tapi penjualnya lupa siapa memesan apa. Ia hanya ingat dua hal kecil. Cukupkah?',

  peraga: {
    label: 'Peraga: Meja Angkringan',
    pemicu: 'Setiap orang memesan tepat satu minuman, dan tidak ada dua orang yang memesan minuman yang sama.',
    tanya: 'Tidak ada petunjuk yang menyebut Zahra. Bisakah minuman Zahra dipastikan?',
    opsiTebakan: [
      { id: 'pasti', teks: 'Ya, minuman Zahra pasti' },
      { id: 'dua', teks: 'Tidak, Zahra masih punya dua kemungkinan' },
      { id: 'bebas', teks: 'Tidak, Zahra bisa memesan minuman apa saja' },
    ],
    umpanBalikTebakan: {
      pasti: 'Tepat. Zahra tidak perlu disebut, karena dua orang lain sudah mengambil dua gelas.',
      dua: 'Masuk akal kalau petunjuk Sekar tidak ikut dihitung. Coba lihat Yosef dulu: P2 menyisakan satu gelas untuknya. Sesudah itu, berapa pilihan yang tersisa untuk Zahra?',
      bebas:
        'Hampir semua orang mengira begitu: kalau tidak disebut, tidak ada yang diketahui. Tapi gelasnya hanya tiga, dan setiap gelas hanya untuk satu orang. Apa yang diambil orang lain ikut menentukan Zahra.',
    },
    jawab: 'pasti',
    petunjuk: ['Sekar tidak memesan kopi.', 'Yosef tidak memesan es teh, dan tidak memesan kopi.'],
    labelBenda: { esteh: 'es teh', kopi: 'kopi', jahe: 'wedang jahe' },
    penghitung: 'Susunan yang sudah kamu coba: {n} dari {m}',
    lolos: 'Tidak ada petunjuk yang dilanggar.',
    dilanggar: 'Petunjuk {p} dilanggar.',
    tombolLihat: 'Lihat semua susunan',
    judulRak: 'Semua susunan',
    sisa: 'Tersisa {n} dari {m} susunan.',
    ariaLepas: 'Petunjuk {p} dilepas. Tersisa {n} dari {m} susunan.',
    tepat: 'Tebakanmu tepat.',
    meleset: 'Tebakanmu meleset.',
    akhir: 'Di meja, gelas kembali meluncur dalam urutan penalarannya.',
  },

  sesudahPeraga: [
    'Minuman Zahra pasti kopi, padahal tidak ada petunjuk yang menyebut Zahra. Yosef hanya bisa wedang jahe. Sekar tidak minum kopi, dan wedang jahe sudah milik Yosef, jadi Sekar es teh. Gelas yang tersisa hanya kopi.',
    'Di sini, satu dunia bukan lagi susunan topi, tapi pasangan orang dengan minuman. Banyaknya juga dihitung lain. Di pulau tiga orang ada 8 dunia, karena setiap orang bebas memilih topi (#4). Di meja ini hanya 6: orang pertama punya 3 pilihan gelas, orang kedua tinggal 2, orang ketiga tinggal 1. Setiap gelas yang sudah diambil tidak bisa diambil lagi.',
    'Alat penyaringnya tetap sama dengan alat penyaring dari #5: setiap petunjuk menjatuhkan kartu yang tidak cocok, dan urutan petunjuk tidak mengubah kartu yang tersisa di akhir.',
  ],

  latihan: [
    {
      kind: 'isi-kisi',
      id: 'jp15-tiga-piring',
      judul: 'Satu: tiga piring',
      prompt: 'Togar, Nengah, dan Juwita masing-masing mengambil satu lauk yang berbeda: nasi kucing, sate usus, atau tempe mendoan. Letakkan piringnya, lalu periksa.',
      kisi: 'u3.latihan-15-angkringan',
      mode: 'meja',
      teksPetunjuk: ['Togar tidak mengambil sate usus.', 'Nengah mengambil tempe mendoan atau nasi kucing.', 'Togar mengambil tempe mendoan atau sate usus.'],
      labelBenda: { nasi: 'nasi kucing', sate: 'sate usus', tempe: 'tempe mendoan' },
      petunjuk: 'Mulai dari orang yang disebut dua kali. Dua petunjuk tentang Togar, kalau digabung, menyisakan berapa piring untuknya?',
    },
    {
      kind: 'angka',
      id: 'jp15-empat-orang',
      judul: 'Dua: empat orang',
      prompt: 'Seandainya empat orang memesan empat minuman yang berbeda, satu minuman untuk satu orang. Ada berapa susunan yang mungkin sebelum ada petunjuk?',
      kunci: 24,
      umpanBalik: {
        '16': 'Itu banyaknya kotak kalau setiap orang dipasangkan dengan setiap minuman. Tapi satu susunan memakai empat kotak sekaligus. Hitung pilihannya satu per satu: orang pertama punya 4 pilihan, orang kedua tinggal berapa?',
        '8': 'Itu angka pulau tiga orang. Di sini yang bertambah orangnya, dan setiap minuman hanya bisa diambil sekali.',
        '10': 'Kamu menjumlahkan 4 + 3 + 2 + 1. Pilihan-pilihan itu terjadi bersamaan untuk satu susunan, jadi dikalikan.',
      },
      umpanBalikLain: 'Hitung pilihannya satu per satu: 4 untuk orang pertama, lalu berkurang satu setiap kali.',
    },
    {
      kind: 'pg',
      id: 'jp15-kenapa-enam',
      judul: 'Tiga: kenapa bukan delapan?',
      prompt: 'Pulau tiga orang punya 8 dunia. Meja tiga orang tadi hanya punya 6. Kenapa?',
      opsi: [
        { id: 'sekali', teks: 'Setiap gelas hanya bisa diambil satu orang, jadi pilihan orang berikutnya berkurang', benar: true },
        {
          id: 'zahra',
          teks: 'Karena Zahra tidak disebut petunjuk',
          benar: false,
          umpanBalik: 'Banyaknya susunan sudah dihitung sebelum ada petunjuk apa pun. Petunjuk hanya menjatuhkan kartu, tidak menentukan berapa kartu di awal.',
        },
        {
          id: 'tiga',
          teks: 'Karena minumannya tiga, sedangkan topi hanya dua',
          benar: false,
          miskonsepsi: 'mis.kisi-dua-pangkat',
          umpanBalik: 'Kalau setiap orang bebas memilih dari tiga minuman, jumlahnya malah 27. Yang membuatnya kecil adalah larangan berbagi: gelas yang sudah diambil hilang dari pilihan.',
        },
      ],
    },
  ],

  explanation:
    'Teka-teki pasangan punya dunianya sendiri: setiap orang mendapat tepat satu benda, dan setiap benda tepat satu orang. Kartu dunianya lebih sedikit daripada pulau, tapi caranya sama: tulis semua kemungkinan, lalu biarkan petunjuk menjatuhkannya. Di lesson berikutnya kartunya terlalu banyak untuk dijejer: empat orang sudah 24 susunan. Untuk itu ada alat yang lebih ringkas, yaitu sebuah kisi.',

  /** Tebakan: "minuman Zahra pasti" (kopi). Judul hanya menyebut tempat. */
  jawabanTebakan: ['pasti', 'kopi', 'Zahra'],
} as const satisfies KontenLessonLogika

export type KontenJP15 = typeof lessonJP15
