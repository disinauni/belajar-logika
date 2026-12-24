import type { KontenLessonLogika } from '../../lib/konten-tipe.js'
import { sejenis } from '../../lib/pulau.js'

/**
 * Lesson #11 (log.JP11) "Sejenis Denganku" (04 #11). Peraga: rak empat
 * dunia (L-10) + papan pulau. "Aku dan X sejenis" tidak membuka topi
 * pengucap, tetapi selalu membuka X sebagai Jujur.
 */
export const lessonJP11 = {
  node: 'log.JP11',
  title: 'Sejenis Denganku',
  judulLatihan: 'Latihan kata “sejenis”',
  description: 'Kalimat tentang dua orang, dan apa yang dibukanya.',
  pengait: 'Gilang berkata, “Aku dan Kirana sejenis.” Kalimatnya menyebut dirinya sendiri, jadi seolah hanya Gilang yang tahu artinya. Apakah kalimat ini membuka topi seseorang?',

  ucapan: { gilang: 'Aku dan Kirana sejenis.', kirana: 'Gilang pembual.' },

  peraga: {
    label: 'Peraga: Rak Dunia',
    pemicu: 'Ucapan Gilang akan dilepas ke empat kartu. Sesudahnya, apa yang pasti kita ketahui?',
    opsiTebakan: [
      { id: 'gilang', teks: 'Gilang Jujur' },
      { id: 'kirana', teks: 'Kirana Jujur' },
      { id: 'tidak-ada', teks: 'Belum ada topi yang pasti' },
      { id: 'dua', teks: 'Dua-duanya Jujur' },
    ],
    umpanBalikTebakan: {
      gilang: 'Wajar, karena kalimatnya tentang Gilang. Tapi lihat kartu yang tersisa: Gilang Jujur di satu kartu dan Pembual di kartu lainnya. Topi Gilang belum terbuka.',
      'tidak-ada': 'Hampir semua orang menebak begitu dulu: kalimat yang menyebut diri sendiri terasa tidak bisa diperiksa. Tapi kedua kartu yang tersisa sepakat tentang satu hal: Kirana Jujur di keduanya.',
      dua: 'Kartu Gilang Jujur dan Kirana Jujur memang bertahan, tapi ada satu kartu lagi yang juga bertahan.',
      kirana: 'Tepat. Kalimat Gilang tidak membuka topinya sendiri, tapi membuka topi Kirana.',
    },
    tepat: 'Tebakanmu tepat.',
    meleset: 'Ternyata yang pasti hanya: Kirana Jujur.',
    pengingat: 'Sejenis = sama-sama Jujur atau sama-sama Pembual.',
    tebakDulu: 'Tebak dulu. Ucapan bisa dilepas sesudah tebakanmu terkunci.',
    lepasGilang: 'Lepaskan ucapan Gilang',
    lepasKirana: 'Lepaskan ucapan Kirana',
    ketukKartu: 'Ketuk sebuah kartu untuk melihat alasannya.',
    alasan: {
      TT: 'Gilang Jujur, Kirana Jujur: sejenis, kalimatnya benar. Cocok.',
      FT: 'Gilang Pembual, Kirana Jujur: beda jenis, kalimatnya salah. Cocok untuk Pembual.',
      TF: 'Gilang Jujur, tapi beda jenis dengan Kirana: kalimatnya salah. Tidak cocok.',
      FF: 'Sama-sama Pembual juga sejenis. Kalimat Gilang benar di sini, padahal Gilang Pembual. Tidak cocok.',
    },
    kolomKirana: 'Kirana di semua kartu yang tersisa: Jujur',
    liveGilang: 'Ucapan Gilang dilepas: 2 kartu jatuh, 2 tersisa. Kirana Jujur di semua kartu yang tersisa.',
    tahap2: 'Sekarang Kirana ikut bicara.',
    liveKirana: 'Ucapan Kirana dilepas: 1 kartu jatuh, tersisa {solusi}.',
    sisaSatu: 'Tersisa satu kartu: {solusi}.',
  },

  sesudahPeraga: [
    'Sejenis berarti sama-sama Jujur atau sama-sama Pembual. Kalimat “A dan B sejenis” benar di dua dunia, termasuk dunia tempat keduanya Pembual. Kartu Pembual–Pembual jatuh justru karena kalimatnya benar, padahal Gilang di sana Pembual.',
    'Yang mengejutkan: siapa pun yang berkata “Aku dan X sejenis” membuka topi X, bukan topinya sendiri. Kalau pengucapnya Jujur, X sejenis dengannya, jadi X Jujur. Kalau pengucapnya Pembual, kalimatnya bohong, jadi X beda jenis dengannya, dan itu juga berarti X Jujur. Dua andaian, satu hasil. Ini alat andaikan dari Andaikan Gita Jujur…, dipakai pada kata baru.',
  ],

  latihan: [
    {
      kind: 'pg',
      id: 'jp11-aku-dan-x',
      judul: 'Siapa pun pengucapnya',
      prompt: 'Di pulau mana pun, siapa pun yang berkata, “Aku dan X sejenis,” …',
      opsi: [
        { id: 'x-jujur', teks: '…membuat X pasti Jujur', benar: true },
        {
          id: 'diri-jujur',
          teks: '…pasti Jujur sendiri',
          benar: false,
          umpanBalik: 'Pembual juga bisa mengucapkannya, asal X Jujur: kalimatnya jadi bohong, sesuai jenisnya. Gilang tadi tetap bisa Jujur atau Pembual.',
          miskonsepsi: 'mis.kalimat-diri-membuka-diri',
        },
        { id: 'sejenis', teks: '…pasti sejenis dengan X', benar: false, umpanBalik: 'Itu hanya berlaku kalau pengucapnya Jujur. Kalau ia Pembual, kalimatnya salah, jadi ia justru beda jenis dengan X.' },
        {
          id: 'tak-ada',
          teks: '…tidak memberi tahu apa pun',
          benar: false,
          umpanBalik: 'Coba kedua andaian untuk pengucapnya. Keduanya berakhir dengan topi yang sama untuk X.',
          miskonsepsi: 'mis.kalimat-diri-tak-berisi',
        },
      ],
    },
    {
      kind: 'pilih-dunia',
      id: 'jp11-kapan-sejenis',
      judul: 'Kapan “sejenis” benar?',
      prompt: 'Ketuk semua kartu tempat kalimat “Fauzan dan Gracia sejenis” benar.',
      ruang: { atom: ['fauzan', 'gracia'] },
      formula: sejenis('fauzan', 'gracia'),
      umpanBalik: {
        terlewat: 'Sama-sama Pembual juga sejenis. Kartu itu juga membuat kalimatnya benar.',
        salahPilih: 'Di kartu ini topi mereka berbeda, jadi mereka tidak sejenis.',
      },
    },
    {
      kind: 'susun-topi',
      id: 'jp11-johan-kezia-lestari',
      judul: 'Beda jenis',
      prompt: 'Johan berkata, “Kezia pembual.” Kezia berkata, “Aku dan Lestari beda jenis.” Lestari berkata, “Kezia dan aku beda jenis.” Susun topi mereka, lalu periksa.',
      tekaTeki: 'u2.johan-kezia-lestari',
      ucapan: { johan: 'Kezia pembual.', kezia: 'Aku dan Lestari beda jenis.', lestari: 'Kezia dan aku beda jenis.' },
      pesanBenar: 'Tepat! Kezia dan Lestari mengucapkan hal yang sama, dan keduanya berbohong.',
      petunjuk: 'Pikirkan apa yang dibuka kalimat “Aku dan X beda jenis”: seperti “sejenis” tadi, tapi terbalik.',
    },
    {
      kind: 'pg',
      id: 'jp11-markus-nabila',
      judul: 'Beda jenis denganku',
      prompt: 'Markus berkata, “Aku dan Nabila beda jenis.” Apa yang pasti?',
      opsi: [
        { id: 'nabila-p', teks: 'Nabila Pembual', benar: true },
        {
          id: 'markus-p',
          teks: 'Markus Pembual',
          benar: false,
          umpanBalik: 'Coba dua andaian untuk Markus. Kalau keduanya bertahan, topi Markus belum pasti. Lihat topi siapa yang sama di kedua andaian.',
          miskonsepsi: 'mis.kalimat-diri-membuka-diri',
        },
        { id: 'nabila-j', teks: 'Nabila Jujur', benar: false, umpanBalik: 'Itu hasil untuk “sejenis”. Kalimat Markus memakai “beda jenis”. Coba andaikan Markus Jujur, lalu Pembual.' },
        {
          id: 'tak-ada',
          teks: 'Tidak ada yang pasti',
          benar: false,
          umpanBalik: 'Coba kedua andaian untuk Markus. Apakah ada topi yang sama di kedua andaian?',
          miskonsepsi: 'mis.kalimat-diri-tak-berisi',
        },
      ],
    },
  ],

  explanation:
    '“Sejenis” benar kalau dua orang punya topi yang sama, baik sama-sama Jujur maupun sama-sama Pembual. Kalimat “Aku dan X sejenis” punya sifat istimewa: ia tidak membuka topi pengucapnya, tetapi selalu membuka X sebagai Jujur. Kebalikannya, “Aku dan X beda jenis”, selalu membuka X sebagai Pembual. Ingat ini setiap kali seorang warga membandingkan dirinya dengan orang lain. Di lesson berikutnya, seseorang membuat janji dengan “kalau…, maka…”. Kapan tepatnya janji itu dilanggar?',

  /** Tebakan peraga: Kirana Jujur (04 #11, cek judul). */
  jawabanTebakan: ['Kirana'],
} as const satisfies KontenLessonLogika

export type KontenJP11 = typeof lessonJP11
