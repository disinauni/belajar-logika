import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #8 (log.JP08) "Kata “Tidak”" (04 #8). Peraga L-09 Barisan
 * Kucing: kebohongan Dimas membalik kalimat, bukan menukar kata dengan
 * lawan katanya. Angka tebakan dihitung komponen dari data kucing (tes
 * konten u2), bukan ditulis di sini.
 *
 * L1 adalah instrumen `khusus` (L-09 mode latihan, 04 §0.1 butir 10;
 * keputusan pemimpin 04 butir 4); teksnya di `peraga.kaus`.
 */
export const lessonJP08 = {
  node: 'log.JP08',
  title: 'Kata “Tidak”',
  judulLatihan: 'Latihan kata “tidak”',
  description: 'Apa yang sebenarnya dikatakan sebuah kebohongan?',
  pengait: 'Dimas adalah Pembual, dan semua orang di pulau tahu itu. Pagi ini Dimas menunjuk barisan kucing dan berkata, “Kucingku hitam.” Kucing mana yang mungkin milik Dimas?',

  peraga: {
    label: 'Peraga: Barisan Kucing',
    pemicu: 'Ada berapa kucing yang mungkin milik Dimas?',
    opsiAngka: [1, 3, 7, 8],
    umpanBalikTebakan: {
      '1': 'Hampir semua orang menebak begitu dulu: lawan dari hitam terasa seperti putih. Tapi kebohongan Dimas hanya memberi tahu bahwa kucingnya tidak hitam. Kucing oranye, abu-abu, cokelat, dan krem juga tidak hitam.',
      '3': 'Kamu mungkin memilih kucing yang warnanya paling “jauh” dari hitam. Tapi tidak ada jauh-dekat di sini: setiap kucing yang bukan hitam cocok dengan kebohongan Dimas.',
      '7': 'Tepat. Semua kucing kecuali yang hitam.',
      '8': 'Masuk akal: Pembual bisa berbohong tentang apa saja. Tapi kebohongan yang sudah diucapkan tetap memberi petunjuk. Kalimat Dimas salah, jadi kucingnya pasti bukan yang hitam.',
    },
    tepat: 'Tebakanmu tepat: {n} kucing.',
    meleset: 'Ternyata {n} kucing.',
    ucapanDimas: 'Kucingku hitam.',
    tebakDulu: 'Tebak dulu. Saklarnya terbuka sesudah tebakanmu terkunci.',
    saklarKata: 'TIDAK',
    saklarKet: 'Balik kalimat Dimas',
    lawanKata: 'Lawan kata: putih',
    labelLawan: 'Ini lawan kata, bukan kebalikan kalimat: hanya 1 kucing.',
    labelKalimat: 'Kalimat Dimas apa adanya: hanya kucing hitam yang cocok.',
    labelTidak: 'Kalimat Dimas dibalik: semua kucing yang tidak hitam.',
    warna: {
      oranye: 'oranye',
      hitam: 'hitam',
      abu: 'abu-abu',
      krem: 'krem',
      putih: 'putih',
      cokelat: 'cokelat',
    },
    labelKucing: 'Kucing {warna}, {keadaan}',
    menyala: 'menyala',
    redup: 'redup',
    liveKalimat: 'Kalimat Dimas apa adanya: kucing hitam menyala.',
    liveTidak: 'Kalimat Dimas dibalik: {n} kucing menyala, kucing hitam padam.',
    liveLawan: 'Lawan kata putih: 1 kucing menyala.',
    tahap2Judul: 'Di pulau, setiap warga hanya punya dua kemungkinan.',
    tahap2Kalimat: 'Budi jujur.',
    tahap2Ket: 'Balik kalimat ini',
    jujur: 'Jujur',
    pembual: 'Pembual',
    tahap2Hasil: 'Dengan dua pilihan saja, “tidak jujur” jatuh tepat di “pembual”. Untuk kucing yang warnanya banyak, “tidak hitam” mencakup tujuh kucing.',
    liveT2Jujur: '“Budi jujur”: petak Jujur menyala.',
    liveT2Pembual: '“Tidak benar bahwa Budi jujur”: petak Pembual menyala.',
    kaus: {
      prompt: 'Wati adalah Pembual. Ia menunjuk lemarinya dan berkata, “Kausku biru.” Ketuk semua kaus yang mungkin milik Wati, lalu periksa.',
      ucapan: 'Kausku biru.',
      belumPilih: 'Ketuk paling sedikit satu kaus dulu.',
      warna: {
        merah: 'merah',
        biru: 'biru',
        hijau: 'hijau',
        kuning: 'kuning',
        putih: 'putih',
        hitam: 'hitam',
        ungu: 'ungu',
      },
      labelKaus: 'Kaus {warna}',
      dipilih: 'dipilih',
      pesanBenar: 'Tepat! Kebalikan dari “biru” adalah semua warna selain biru.',
      adaBiru: 'Wati Pembual, jadi kalimatnya salah: kausnya bukan biru. Kaus biru tidak mungkin miliknya.',
      kurang: 'Masih ada kaus lain yang juga bukan biru. Kebalikan “biru” bukan satu warna tertentu.',
    },
  },

  sesudahPeraga: [
    'Dimas Pembual, jadi kalimatnya salah. Kebalikan dari “Kucingku hitam” adalah “Kucingku tidak hitam”, bukan “Kucingku putih”. Kata “tidak” membalik benar menjadi salah dan salah menjadi benar. Ia tidak memilih satu warna lawan; ia menyalakan semua yang tadinya padam.',
    'Di pulau, “tidak” terasa seperti lawan kata karena hanya ada dua jenis warga: “Budi bukan pembual” sama dengan “Budi jujur”. Itu kebetulan milik pulau. Di dunia yang pilihannya banyak, seperti warna kucing, suhu teh, atau jumlah ayam, kebalikan sebuah kalimat hampir selalu lebih luas daripada lawan katanya.',
    'Sejak Siapa yang Berbohong? kamu sudah memakai “tidak” tanpa menamainya: setiap kali Pembual bicara, isinya kamu balik.',
  ],

  latihan: [
    { kind: 'khusus', id: 'jp08-kaus-wati', judul: 'Lemari Wati' },
    {
      kind: 'pg',
      id: 'jp08-teh-teguh',
      judul: 'Teh Teguh',
      prompt: 'Di pulau ini teh hanya ada tiga macam: panas, hangat, atau dingin. Di depan Teguh ada segelas teh. Teguh, seorang Pembual, berkata, “Teh di gelasku panas.” Apa yang pasti benar?',
      opsi: [
        {
          id: 'dingin',
          teks: 'Tehnya dingin',
          benar: false,
          umpanBalik: 'Dingin memang lawan kata panas, dan kebanyakan orang langsung memikirkannya. Tapi teh hangat juga tidak panas. Kebohongan Teguh hanya menyingkirkan “panas”.',
          miskonsepsi: 'mis.negasi-sebagai-antonim',
        },
        { id: 'tidak-panas', teks: 'Tehnya tidak panas: bisa hangat, bisa dingin', benar: true },
        { id: 'hangat', teks: 'Tehnya pasti hangat', benar: false, umpanBalik: 'Hangat memang tidak panas, tapi dingin juga tidak panas. Tidak ada yang memastikan yang mana.' },
        {
          id: 'apa-saja',
          teks: 'Tidak ada yang bisa disimpulkan, karena Pembual bisa berbohong apa saja',
          benar: false,
          umpanBalik: 'Pembual memang bisa memilih kebohongan apa saja, tapi kebohongan yang sudah diucapkan tetap salah. Jadi tehnya pasti bukan panas.',
          miskonsepsi: 'mis.pembual-tak-memberi-info',
        },
      ],
    },
    {
      kind: 'susun-topi',
      id: 'jp08-ilyas-wina-zaki',
      judul: '“Bukan” di pulau',
      prompt: 'Ilyas berkata, “Wina pembual.” Wina berkata, “Zaki bukan pembual.” Zaki berkata, “Ilyas dan aku dua-duanya bukan pembual.” Susun topi mereka, lalu periksa.',
      tekaTeki: 'u2.ilyas-wina-zaki',
      ucapan: { ilyas: 'Wina pembual.', wina: 'Zaki bukan pembual.', zaki: 'Ilyas dan aku dua-duanya bukan pembual.' },
      pesanBenar: 'Tepat! Di pulau ini, “bukan pembual” sama saja dengan “jujur”.',
      petunjuk: 'Ganti setiap “bukan pembual” dengan “jujur”, lalu andaikan Ilyas Jujur.',
    },
  ],

  explanation:
    'Kata “tidak” membalik nilai sebuah kalimat: yang benar jadi salah, yang salah jadi benar. Ia tidak menukar kata dengan lawan katanya. Ketika Pembual bicara, yang pasti benar adalah kebalikan dari kalimatnya, dan kebalikan itu sering kali jauh lebih luas daripada lawan kata. Hanya di dunia yang pilihannya dua, seperti Jujur dan Pembual, keduanya kebetulan sama. Di lesson berikutnya, seorang Pembual menyambung dua kalimat dengan “dan”. Apa yang harus salah supaya kalimatnya tetap bohong?',

  /** Tebakan peraga: 7 kucing; distraktor utama "putih" (04 #8, cek judul). */
  jawabanTebakan: ['7', 'tujuh', 'seven', 'putih', 'white'],
} as const satisfies KontenLessonLogika

export type KontenJP08 = typeof lessonJP08
