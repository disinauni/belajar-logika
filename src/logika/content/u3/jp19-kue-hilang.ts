import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #19 (log.JP19) "Siapa yang Menghabiskan Kue?", 05 #19. Alat
 * baru A19: tahu berapa yang berkata benar tanpa tahu siapa. Nama
 * latihan: Lukas → Kemal, Wawan → Halim (bentrok Unit 1–2).
 */
export const lessonJP19 = {
  node: 'log.JP19',
  title: 'Siapa yang Menghabiskan Kue?',
  judulLatihan: 'Latihan: Hitung yang Benar',
  description: 'Tiga tersangka, satu aturan hitungan.',
  pengait: 'Sepotong kue di meja tinggal remah. Tiga orang ditanya, dan masing-masing menjawab satu kalimat. Kita tidak tahu siapa yang jujur. Kita hanya tahu berapa.',

  peraga: {
    label: 'Peraga: Tiga Kartu Tersangka',
    pemicu: 'Ketuk sebuah kartu untuk melihat siapa yang berkata benar kalau dunia itu yang terjadi.',
    tanya: 'Siapa yang menghabiskan kue?',
    opsiTebakan: [
      { id: 'dinda', teks: 'Dinda' },
      { id: 'melati', teks: 'Melati' },
      { id: 'vina', teks: 'Vina' },
    ],
    umpanBalikTebakan: {
      dinda: 'Dinda satu-satunya yang menuduh orang lain, jadi wajar dicurigai. Buka kartu Dinda: di dunia itu, Melati dan Vina sama-sama benar. Dua, bukan satu.',
      melati: 'Hampir semua orang mengikuti tuduhan Dinda dulu. Buka kartu Melati: Dinda benar, dan Vina juga benar. Itu dua orang.',
      vina: 'Tepat. Hanya di dunia Vina tepat satu orang berkata benar: Melati.',
    },
    jawab: 'vina',
    ucapan: { dinda: 'Melati yang menghabiskan kuenya.', melati: 'Bukan aku.', vina: 'Bukan aku.' },
    papanAturan: 'Hanya satu dari mereka yang berkata benar.',
    stempel: 'Hanya satu yang benar',
    ariaBuka: 'Kalau {nama} pelakunya: {rinci}. Yang berkata benar: {n}.',
    benarSingkat: 'benar',
    tidakSingkat: 'tidak',
    tepat: 'Tebakanmu tepat.',
    meleset: 'Tebakanmu meleset.',
  },

  sesudahPeraga: [
    'Pelakunya Vina, dan kita tahu itu tanpa pernah tahu siapa yang jujur. Di sini tidak ada caping. Yang ada hanya satu aturan hitungan: hanya satu yang berkata benar.',
    'Caranya tetap alat periksa gelembung dari #1. Pasang satu dunia, lalu periksa setiap kalimat. Bedanya, kita tidak mencocokkan kalimat dengan topi pengucapnya. Kita menghitung berapa kalimat yang benar, lalu membandingkannya dengan aturan. Dunia Dinda dan dunia Melati sama-sama punya dua kalimat benar, jadi keduanya jatuh. Dunia Vina punya tepat satu.',
    '"Tepat satu" adalah kalimat hitungan dari #13. Di sana ia diucapkan warga. Di sini ia menjadi aturan cerita, dan ternyata cukup untuk menunjuk pelaku.',
  ],

  latihan: [
    {
      kind: 'pilih-pelaku',
      id: 'jp19-kandang',
      judul: 'Satu: kandang ayam',
      prompt: 'Pintu kandang ayam lupa ditutup, dan ayam-ayam berkeliaran di halaman. Empat orang ditanya. Hanya satu dari mereka yang berkata benar. Siapa yang lupa menutupnya?',
      kasus: 'u3.latihan-19-kandang',
      ucapan: { butet: 'Bukan aku.', kemal: 'Butet yang lupa.', rahma: 'Kemal yang lupa.', halim: 'Bukan Rahma.' },
      petunjuk: 'Buka setiap kartu dan lihat hitungannya. Cari kartu yang hitungannya tepat satu.',
    },
    {
      kind: 'pg',
      id: 'jp19-aturan-dibalik',
      judul: 'Dua: aturannya dibalik',
      prompt: 'Kembali ke kasus kue. Seandainya aturannya diganti: "Hanya satu dari mereka yang berbohong." Siapa pelakunya?',
      opsi: [
        {
          id: 'dinda',
          teks: 'Dinda',
          benar: false,
          umpanBalik: '"Hanya satu berbohong" berarti dua orang berkata benar. Hitungan per kartu tetap sama: Dinda 2, Melati 2, Vina 1. Ada berapa kartu yang punya tepat dua?',
        },
        {
          id: 'melati',
          teks: 'Melati',
          benar: false,
          umpanBalik: '"Hanya satu berbohong" berarti dua orang berkata benar. Hitungan per kartu tetap sama: Dinda 2, Melati 2, Vina 1. Ada berapa kartu yang punya tepat dua?',
        },
        {
          id: 'vina',
          teks: 'Vina, sama seperti tadi',
          benar: false,
          umpanBalik: 'Kartu Vina hanya punya satu kalimat benar, jadi di dunia itu dua orang berbohong. Aturan baru membuang kartu Vina.',
          miskonsepsi: 'mis.aturan-dibalik-hasil-sama',
        },
        { id: 'dua', teks: 'Tidak bisa dipastikan: Dinda atau Melati', benar: true, umpanBalik: 'Tepat. Dua kartu lolos, jadi kasusnya bocor, seperti teka-teki bocor di #6.' },
      ],
    },
    {
      kind: 'pg',
      id: 'jp19-tanpa-tahu-siapa',
      judul: 'Tiga: tanpa tahu siapa',
      prompt: 'Di kasus kue, kenapa kita bisa menemukan pelaku tanpa tahu siapa yang berkata benar?',
      opsi: [
        { id: 'hitung', teks: 'Karena di setiap kartu kita cukup menghitung kalimat yang benar, lalu mencocokkannya dengan aturan', benar: true, umpanBalik: 'Tepat. Hitungan per kartu sudah cukup; kita tidak perlu tahu siapa yang jujur.' },
        { id: 'sedikit', teks: 'Karena Vina paling sedikit bicara', benar: false, umpanBalik: 'Melati dan Vina mengucapkan kalimat yang sama panjang, bahkan sama persis. Yang menentukan adalah hitungan di tiap kartu.' },
        { id: 'bukan-aku', teks: 'Karena orang yang berkata "bukan aku" biasanya pelakunya', benar: false, umpanBalik: 'Melati juga berkata "bukan aku", dan Melati bukan pelakunya. Di teka-teki ini, firasat diganti hitungan.' },
      ],
    },
  ],

  explanation:
    'Aturan hitungan bisa menggantikan topi: kita tidak perlu tahu siapa yang jujur untuk tahu apa yang terjadi. Di lesson berikutnya kedua hal itu digabung. Warga pulau bercaping kembali, dan sekarang ada juga sebuah kejadian. Kita tidak tahu siapa pelakunya, dan tidak tahu siapa yang berbohong. Dua ketidaktahuan sekaligus. Berapa banyak dunianya?',

  /** Tebakan: Vina. Judul berupa pertanyaan cerita. */
  jawabanTebakan: ['Vina'],
} as const satisfies KontenLessonLogika

export type KontenJP19 = typeof lessonJP19
