import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #33 (log.JP33) "Kalimat Mana yang Bisa Dibuang?", 06 #33.
 * Peraga L-21 BengkelTekaTeki mode `sakelar` atas Kevin–Laras–Mona:
 * tebakan, pemeriksaan otomatis (perlu/berlebih), sakelar bebas, lalu
 * dua urutan pelepasan (8→4→2→1 vs 8→2→2→1). L1/L3 `pilih-biang` mode
 * berlebih (L3 jawabannya himpunan kosong). Nama naskah Arum → Anggi,
 * Tiur → Tuti, Wahyu → Wira, Bonar → Badu (bentrok Unit 1–4).
 */
export const lessonJP33 = {
  node: 'log.JP33',
  title: 'Kalimat Mana yang Bisa Dibuang?',
  judulLatihan: 'Latihan: Periksa Setiap Kalimat',
  description: 'Matikan satu ucapan, lalu hitung dunianya.',
  pengait: 'Kevin dan Mona mengucapkan kalimat yang persis sama. Teka-teki mereka punya tepat satu jawaban. Apakah salah satu dari mereka sebenarnya tidak perlu bicara?',

  ucapan: {
    kevin: 'Laras pembual.',
    laras: 'Aku dan Kevin dua-duanya pembual.',
    mona: 'Laras pembual.',
  },

  peraga: {
    label: 'Peraga: Sakelar Ucapan',
    pemicu: 'Ucapan siapa yang bisa dimatikan tanpa merusak teka-teki, sehingga jawabannya tetap tepat satu?',
    opsiTebakan: [
      { id: 'kevin', teks: 'Kevin saja' },
      { id: 'mona', teks: 'Mona saja' },
      { id: 'dua-duanya', teks: 'Kevin atau Mona, sama saja' },
      { id: 'tidak-satu-pun', teks: 'Tidak satu pun' },
    ],
    umpanBalikTebakan: {
      kevin: 'Tepat. Ucapan Laras sudah memastikan topi Kevin dan topi Laras sekaligus. Ucapan Kevin hanya mengulang yang sudah pasti.',
      mona: 'Wajar: Mona bicara terakhir, jadi terasa paling tidak penting. Tapi hanya Mona yang memberi tahu topi Mona sendiri. Tanpa Mona, topinya bebas: 2 dunia.',
      'dua-duanya': 'Kalimatnya sama, jadi masuk akal hasilnya juga sama. Tapi syarat setiap ucapan selalu menyertakan topi pengucapnya. Kalimat yang sama dari mulut yang berbeda menyaring hal yang berbeda.',
      'tidak-satu-pun': 'Setiap ucapan memang menjatuhkan kartu kalau dilepas berurutan. Tapi menjatuhkan kartu belum berarti perlu: kartu yang dijatuhkan Kevin juga dijatuhkan oleh Laras.',
    },
    tepat: 'Tebakanmu tepat.',
    meleset: 'Belum tepat.',
    saklar: 'Ucapan {nama}',
    memeriksa: 'Mesin memeriksa setiap ucapan…',
    lewati: 'Lewati',
    bebas: 'Sekarang sakelarnya bebas. Coba matikan beberapa sekaligus.',
    aria: 'Ucapan {nama} dimatikan. {n} dunia tersisa. Ucapan {nama} {keperluan}.',
    ariaBebas: '{n} dunia tersisa.',
    judulUrutan: 'Lepas ucapan satu per satu dari 8 kartu',
    urutanKevin: 'Lepas berurutan: Kevin dulu',
    urutanLaras: 'Lepas berurutan: Laras dulu',
    jejak: 'Jejak: {jejak}',
    urutanSelesai: 'Kalau Laras bicara lebih dulu, ucapan Kevin tidak menjatuhkan apa-apa.',
  },

  sesudahPeraga: [
    'Kevin dan Mona mengucapkan kalimat yang sama, tapi nasibnya berbeda. Ucapan Kevin bisa dibuang: tanpa itu, tetap tepat satu dunia. Ucapan Mona tidak bisa: tanpa itu, 2 dunia. Kalimat yang sama persis bisa perlu di mulut satu orang dan berlebih di mulut orang lain, karena syarat setiap ucapan selalu menyertakan topi pengucapnya.',
    'Kenapa ucapan Kevin berlebih padahal ia menjatuhkan 4 kartu waktu dilepas pertama? Karena ucapan Laras, yang menyebut dirinya sendiri seperti Sari di #7, sudah memastikan Kevin jujur dan Laras pembual. Lepas Laras lebih dulu, dan ucapan Kevin tidak menjatuhkan apa-apa. Urutan tidak mengubah sisa akhir (#5), tapi mengubah siapa yang tampak bekerja.',
    'Cara memeriksanya sama dengan membungkam di #32: matikan satu ucapan, lalu hitung dunianya. Teka-teki yang jawabannya tepat satu dan setiap ucapannya perlu disebut teka-teki rapi.',
  ],

  latihan: [
    {
      kind: 'pilih-biang',
      id: 'jp33-anggi',
      judul: 'Satu: teka-teki Anggi',
      prompt: 'Teka-teki ini punya tepat satu jawaban. Ketuk setiap ucapan yang, bila dimatikan sendirian, tidak mengubah jawabannya. Kalau tidak ada, ketuk “Tidak ada yang berlebih”.',
      tekaTeki: 'u5.anggi-sigit-tuti-wira',
      mode: 'berlebih',
      kosong: 'Tidak ada yang berlebih',
      umpanBalik: {
        anggi: 'Tanpa ucapan Anggi, 2 dunia tersisa.',
        tuti: 'Tanpa ucapan Tuti, 3 dunia tersisa. Ucapan yang menyebut pengucapnya sendiri sering paling sulit digantikan.',
        kurang: 'Masih ada ucapan berlebih yang belum kamu tandai.',
        kosong: 'Coba matikan ucapan satu per satu. Ada yang tidak mengubah apa pun.',
      },
      petunjuk: 'Bayangkan setiap ucapan dimatikan satu per satu, lalu hitung dunia yang tersisa.',
    },
    {
      kind: 'pg',
      id: 'jp33-buang-dua',
      judul: 'Dua: buang dua sekaligus',
      prompt: 'Di tambalan Hana–Ivan–Joko (#31), ucapan Hana berlebih, dan ucapan Ivan juga berlebih. Kalau keduanya dibuang sekaligus, berapa dunia yang tersisa?',
      opsi: [
        {
          id: '1',
          teks: '1',
          benar: false,
          umpanBalik: 'Masuk akal: masing-masing bisa dibuang, jadi keduanya juga. Tapi berlebih selalu diperiksa satu per satu. Hana dan Ivan saling menggantikan; salah satu harus tetap ada untuk memastikan topi Ivan.',
        },
        { id: '2', teks: '2', benar: true },
        { id: '4', teks: '4', benar: false, umpanBalik: 'Ucapan Joko tetap ada, dan ucapan itu sendirian sudah memastikan Joko dan Hana. Hanya topi Ivan yang lepas.' },
        { id: '0', teks: '0', benar: false, umpanBalik: 'Membuang ucapan tidak pernah menjatuhkan kartu (#32); kartu hanya bisa kembali.' },
      ],
    },
    {
      kind: 'pilih-biang',
      id: 'jp33-badu',
      judul: 'Tiga: teka-teki Badu',
      prompt: 'Teka-teki Badu, Dayu, dan Farhan dari #29. Ucapan mana yang berlebih?',
      tekaTeki: 'u5.badu-dayu-farhan',
      mode: 'berlebih',
      kosong: 'Tidak ada yang berlebih',
      umpanBalik: {
        salah: 'Tanpa ucapan {nama}, {n} dunia tersisa: ucapan itu perlu.',
      },
      pesanBenar: 'Teka-teki ini rapi. Tidak semua teka-teki membawa kalimat berlebih.',
      petunjuk: 'Bayangkan setiap ucapan dimatikan satu per satu, lalu hitung dunia yang tersisa.',
    },
    {
      kind: 'pg',
      id: 'jp33-arti-rapi',
      judul: 'Empat: arti rapi',
      prompt: 'Teka-teki disebut rapi kalau…',
      opsi: [
        {
          id: 'tepat-satu',
          teks: 'jawabannya tepat satu',
          benar: false,
          umpanBalik: 'Itu syarat pertama. Kevin–Laras–Mona punya tepat satu jawaban, tapi membawa ucapan Kevin yang berlebih.',
        },
        {
          id: 'semua-bicara',
          teks: 'setiap warga bicara',
          benar: false,
          umpanBalik: 'Wulan di #7 diam saja, dan teka-teki itu tetap bisa rapi. Yang diperiksa adalah ucapan yang ada, bukan banyak orang yang bicara.',
        },
        { id: 'keduanya', teks: 'jawabannya tepat satu dan setiap ucapannya perlu', benar: true },
        { id: 'tanpa-aku', teks: 'tidak ada ucapan yang menyebut pengucapnya', benar: false, umpanBalik: 'Justru ucapan yang menyebut pengucapnya sering paling perlu, seperti ucapan Laras.' },
      ],
    },
  ],

  explanation:
    'Sekarang kamu punya dua pemeriksaan. Mesin menghitung dunia: apakah tepat satu? Sakelar memeriksa setiap ucapan: apakah semuanya perlu? Di lesson terakhir, kedua pemeriksaan itu dipakai untuk teka-teki yang belum pernah ada, karena kamu sendiri yang akan membuatnya.',

  /** Tebakan "Kevin saja" (06 #33 cek judul): judul pertanyaan tanpa nama. */
  jawabanTebakan: ['Kevin', 'Mona', 'Laras', 'berlebih'],
} as const satisfies KontenLessonLogika

export type KontenJP33 = typeof lessonJP33
