import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #3 (log.JP03) "Andaikan Gita Jujur…" (04 #3). Peraga L-06
 * Jejak Andaikan atas `u1.gita-hendra-intan` (tahap 1) dan
 * `u1.jefri-kadek` (tahap 2). Langkah dihitung mesin propagasi
 * (`components/u1/jejak-andaikan.ts`); teks di sini hanya templat.
 * Placeholder templat: {pengucap} {jenisPengucap} {nilai} {x} {jenisX}.
 */
export const lessonJP03 = {
  node: 'log.JP03',
  title: 'Andaikan Gita Jujur…',
  judulLatihan: 'Jejak andaikan',
  description: 'Pasang satu topi, lalu ikuti akibatnya.',
  pengait: 'Tiga orang saling membicarakan topi. Kamu cukup memasang satu caping, dan caping lainnya akan terpasang sendiri, satu per satu. Tapi apakah jejaknya akan bertahan sampai akhir?',

  peraga: {
    label: 'Peraga: Jejak Andaikan',
    pemicu: 'Andaikan Gita Jujur. Kalau akibatnya diikuti sampai habis, jejaknya akan…',
    opsiTebakan: [
      { id: 'bertahan', teks: 'Bertahan: semua gelembung cocok' },
      { id: 'runtuh', teks: 'Runtuh: ada gelembung yang tidak cocok' },
    ],
    umpanBalikTebakan: {
      bertahan:
        'Wajar, ucapan Gita sendiri memang cocok kalau ia Jujur. Tapi andaian ini juga menentukan topi Hendra, lalu topi Intan, dan ucapan Intan tidak lagi cocok. Andaian harus bertahan untuk setiap ucapan, bukan hanya ucapan orang yang diandaikan.',
      runtuh: 'Tepat. Andaian ini menjatuhkan dirinya sendiri tiga langkah kemudian.',
    },
    tepat: 'Tebakanmu tepat.',
    meleset: 'Jejaknya runtuh.',
    pita: 'Andaikan: {jenis}',
    andaikan: 'Andaikan {nama} {jenis}.',
    templat: {
      isi: 'Karena {pengucap} {jenisPengucap}, ucapannya harus {nilai}, jadi {x} {jenisX}.',
      diri: 'Ucapan {pengucap} {nilai}, jadi {pengucap} {jenisPengucap}.',
      runtuh: 'Ucapan {pengucap} {nilai}, padahal {pengucap} {jenisPengucap}: tidak cocok. Jejak runtuh.',
    },
    kataBenar: 'benar',
    kataSalah: 'salah',
    bertahan: 'Jejak bertahan.',
    macet: 'Jejak berhenti: tidak ada topi yang dipaksa.',
    hasilSisi: 'Jawabannya: {solusi}.',
    cobaSisi: 'Coba sisi lain: andaikan Gita Pembual',
    bebas: 'Sekarang ketuk caping siapa saja untuk memulai andaian dari sana. Ketuk lagi untuk sisi lainnya.',
    gantiPanggung: 'Ganti panggung: Jefri dan Kadek',
    tahapDua: 'Jefri dan Kadek menggantikan panggung.',
    sudahSelesai: 'Sudah selesai?',
    ya: 'Ya, itu jawabannya',
    sisiLain: 'Coba sisi lain dulu',
    yaBalas: 'Hampir semua orang berhenti di sini dulu. Lihat apa yang terjadi di sisi lain.',
    bertahanJuga: 'Bertahan juga.',
    duaBertahan: 'Dua andaian bertahan. Teka-teki ini punya dua jawaban, jadi andaian pertama yang bertahan belum membuktikan apa-apa.',
    jeda: 'Jeda',
    lanjut: 'Lanjut',
    satuLangkah: 'Langkah',
    langkahBerikut: 'Langkah berikutnya',
    judulJejak: 'Jejak langkah',
    karena: 'karena ucapan {nama}',
    ariaMaka: 'Maka {x} {jenisX}, karena ucapan {pengucap}.',
    ariaRuntuh: 'Ucapan {pengucap} tidak cocok: jejak runtuh.',
  },

  sesudahPeraga: [
    'Andaikan adalah cara memeriksa tanpa menebak semuanya sekaligus. Pasang satu caping, ikuti akibat setiap ucapan, dan lihat apakah semua gelembung tetap cocok. Ini masih pemeriksaan gelembung dari Siapa yang Berbohong?, hanya sekarang gelembungnya diperiksa satu per satu sambil berjalan.',
    'Andaian “Gita Jujur” runtuh, jadi Gita pasti bukan Jujur. Karena hanya ada dua jenis warga, sisi lainnya harus dicoba: “Gita Pembual” bertahan, dan itulah jawabannya.',
    'Jefri dan Kadek menunjukkan kebalikannya. Andaian pertama bertahan, tapi andaian sebaliknya juga bertahan. Satu andaian yang bertahan belum cukup. Kamu baru yakin setelah sisi lain dicoba dan runtuh.',
  ],

  latihan: [
    {
      kind: 'susun-topi',
      id: 'jp03-kinan-yusuf-bonar',
      judul: 'Satu: andaikan, lalu coba sisi lain',
      prompt: 'Kinan berkata, “Yusuf jujur.” Yusuf berkata, “Bonar pembual.” Bonar berkata, “Kinan dan aku sejenis.” Susun topi mereka, lalu periksa.',
      tekaTeki: 'u1.kinan-yusuf-bonar',
      pesanBenar: 'Tepat! Andaian “Kinan Jujur” bertahan, dan andaian “Kinan Pembual” runtuh.',
      petunjuk: 'Andaikan Kinan Jujur dan ikuti akibatnya. Lalu coba sisi lainnya.',
    },
    {
      kind: 'pg',
      id: 'jp03-sebelum-yakin',
      judul: 'Dua: sebelum yakin',
      prompt: 'Di sebuah pulau, kamu mengandaikan seseorang Jujur, dan jejaknya bertahan. Apa yang harus dilakukan sebelum yakin?',
      opsi: [
        {
          id: 'selesai',
          teks: 'Tidak ada. Jejak yang bertahan sudah jawabannya.',
          benar: false,
          miskonsepsi: 'mis.satu-contoh-cukup',
          umpanBalik: 'Begitulah yang terjadi pada Jefri dan Kadek: andaian pertama bertahan, tapi kebalikannya juga bertahan. Satu jejak yang bertahan bisa saja hanya salah satu dari beberapa jawaban.',
        },
        {
          id: 'orang-lain',
          teks: 'Andaikan orang lain Jujur, lalu ikuti juga.',
          benar: false,
          umpanBalik: 'Andaian untuk orang lain bisa saja ikut bertahan tanpa menyingkirkan apa pun. Yang perlu disingkirkan adalah kemungkinan sebaliknya untuk orang yang sama.',
        },
        { id: 'sebaliknya', teks: 'Andaikan orang yang sama Pembual. Kalau jejak itu runtuh, barulah yakin.', benar: true },
        {
          id: 'ulang',
          teks: 'Ulangi jejak yang sama sekali lagi.',
          benar: false,
          umpanBalik: 'Jejak yang sama akan berjalan persis sama. Mengulanginya tidak memberi tahu apa yang terjadi di sisi lain.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'jp03-dua-runtuh',
      judul: 'Tiga: dua-duanya runtuh',
      prompt: 'Di sebuah pulau, andaian “orang pertama Jujur” runtuh, dan andaian “orang pertama Pembual” juga runtuh. Apa artinya?',
      opsi: [
        {
          id: 'jujur',
          teks: 'Orang pertama pasti Jujur',
          benar: false,
          umpanBalik: 'Andaian “Jujur” sudah runtuh, jadi orang pertama tidak bisa Jujur.',
        },
        {
          id: 'pembual',
          teks: 'Orang pertama pasti Pembual',
          benar: false,
          umpanBalik: 'Andaian “Pembual” juga sudah runtuh. Kedua kemungkinan untuk orang ini habis.',
        },
        { id: 'mustahil', teks: 'Tidak ada susunan topi yang cocok sama sekali', benar: true },
        {
          id: 'lanjut',
          teks: 'Harus mengandaikan orang kedua dulu sebelum menyimpulkan',
          benar: false,
          miskonsepsi: 'mis.andaian-belum-lengkap',
          umpanBalik: 'Setiap susunan topi pasti menaruh orang pertama di salah satu dari dua jenis. Kedua jenis sudah runtuh, jadi semua susunan ikut runtuh. Orang kedua tidak bisa menyelamatkannya.',
        },
      ],
    },
  ],

  explanation:
    'Andaikan adalah alat untuk memeriksa tanpa menebak buta: pasang satu topi, ikuti akibat setiap ucapan, lalu coba sisi lainnya. Kalau satu sisi runtuh dan sisi lain bertahan, jawabannya pasti. Kalau dua-duanya bertahan, teka-tekinya punya lebih dari satu jawaban. Kalau dua-duanya runtuh, tidak ada susunan topi yang cocok. Andaian selalu memeriksa satu dunia pada satu waktu. Di lesson berikutnya, kamu akan melihat berapa banyak dunia yang sebenarnya ada, dan bagaimana menuliskan semuanya tanpa ada yang terlewat.',

  /** Tebakan: "runtuh" (04 #3, cek judul). Judul memuat andaian, bukan hasilnya. */
  jawabanTebakan: ['runtuh', 'Pembual'],
} as const satisfies KontenLessonLogika

export type KontenJP03 = typeof lessonJP03
