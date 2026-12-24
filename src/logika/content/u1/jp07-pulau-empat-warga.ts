import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #7 (log.JP07) "Pulau Empat Warga", proyek Unit 1 (04 #7).
 * Peraga: mesin pilih-urut atas `u1.sari-tigor-umar-wulan` (panggilan
 * balik #34). Pelajar memilih ucapan mana yang dilepas; panel "Dilepas
 * pertama" mencatat banyak kartu yang jatuh oleh setiap ucapan bila
 * dilepas paling dulu (dihitung mesin: 12, 8, 8).
 */
export const lessonJP07 = {
  node: 'log.JP07',
  title: 'Pulau Empat Warga',
  judulLatihan: 'Proyek: empat warga',
  description: 'Kamu yang memilih ucapan mana dilepas lebih dulu.',
  pengait: 'Empat warga, enam belas kemungkinan dunia, tiga ucapan, dan satu orang yang diam saja. Kali ini kamu yang memilih ucapan mana yang dilepas lebih dulu.',

  /** Teks gelembung (naskah; diuji terbaca balik ke formula registri). */
  ucapan: {
    sari: 'Aku dan Tigor dua-duanya pembual.',
    tigor: 'Umar dan Wulan sejenis.',
    umar: 'Sari jujur.',
  },

  peraga: {
    label: 'Peraga: Pulau Empat Warga',
    pemicu: 'Ucapan siapa yang akan menjatuhkan kartu paling banyak kalau dilepas paling dulu?',
    opsiTebakan: [
      { id: 'sari', teks: 'Sari' },
      { id: 'tigor', teks: 'Tigor' },
      { id: 'umar', teks: 'Umar' },
      { id: 'sama', teks: 'Sama banyak' },
    ],
    umpanBalikTebakan: {
      tigor: 'Ucapan Tigor menyebut dua orang, jadi terasa paling tegas. Tapi ia hanya menjatuhkan separuh: dari setiap pasangan kartu yang hanya berbeda topi Tigor, tepat satu yang cocok.',
      umar: 'Ucapan Umar pendek dan langsung. Tapi pendek tidak berarti kuat: ia juga menjatuhkan tepat separuh, delapan kartu.',
      sama: 'Ucapan Tigor dan Umar memang sama kuat, masing-masing tepat separuh. Ucapan Sari berbeda, karena ia menyebut dirinya sendiri.',
      sari: 'Tepat. Ucapan Sari menjatuhkan dua belas dari enam belas kartu.',
    },
    tepat: 'Tebakanmu tepat.',
    meleset: 'Ucapan Sari yang menjatuhkan paling banyak.',
    ketukUcapan: 'Ketuk gelembung siapa saja untuk melepasnya.',
    lepaskan: 'Lepaskan ucapan {nama}',
    jatuh: 'jatuh {k} dari {n}',
    tersisa: 'dunia tersisa',
    mulaiLagi: 'Mulai lagi dari 16 kartu',
    judulPanel: 'Dilepas pertama',
    barisPanel: '{nama}: jatuh {k}',
    belumPanel: '{nama}: belum',
    lengkapiPanel: 'Mulai lagi dan lepaskan ucapan lain paling dulu sampai panel ini terisi ketiganya.',
    satu: 'Hanya satu dunia berdiri: {solusi}. Itulah jawaban teka-teki ini.',
    dilepas: 'dilepas',
    ariaLepas: 'Ucapan {nama} dilepas: {k} dari {n} kartu jatuh, {sisa} tersisa.',
  },

  sesudahPeraga: [
    'Ucapan Tigor dan Umar tidak menyebut pengucapnya sendiri, dan keduanya selalu menjatuhkan tepat separuh kartu, kapan pun dilepas: 16 jadi 8, 4 jadi 2, 2 jadi 1. Alasannya sederhana. Benar atau salahnya kalimat Umar tidak bergantung pada topi Umar. Jadi dari setiap pasangan kartu yang hanya berbeda topi Umar, tepat satu yang cocok.',
    'Ucapan Sari menyebut dirinya (“Aku dan Tigor…”), jadi isinya ikut berubah ketika topinya berubah. Ucapan seperti ini tidak terikat aturan separuh, dan di sini ia menjatuhkan dua belas dari enam belas. Kalau ingin menyaring cepat dengan Mesin Dunia-dunia, mulailah dari ucapan yang menyebut pengucapnya. Wulan tidak bicara, tapi topinya tetap pasti: ucapan Tigor yang menentukannya.',
  ],

  latihan: [
    {
      kind: 'susun-topi',
      id: 'jp07-galuh-hasan-irene-jaka',
      judul: 'Satu: empat topi',
      prompt: 'Galuh berkata, “Hasan jujur.” Hasan berkata, “Jaka pembual.” Irene berkata, “Galuh dan aku dua-duanya pembual.” Jaka diam saja. Susun topi keempatnya, lalu periksa.',
      tekaTeki: 'u1.galuh-hasan-irene-jaka',
      pesanBenar: 'Tepat! Ucapan Irene membuka dua topi sekaligus, lalu yang lain mengikuti.',
      petunjuk: 'Mulailah dari ucapan yang menyebut pengucapnya sendiri.',
    },
    {
      kind: 'tebak-sisa',
      id: 'jp07-urutanmu',
      judul: 'Dua: urutanmu sendiri',
      prompt: 'Pilih sendiri urutan ucapan Galuh, Hasan, dan Irene. Sebelum setiap ucapan dilepas, tebak berapa kartu yang akan tersisa.',
      tekaTeki: 'u1.galuh-hasan-irene-jaka',
      urutan: 'pilih',
    },
    {
      kind: 'pg',
      id: 'jp07-pulau-lastri',
      judul: 'Tiga: pulau Lastri',
      prompt: 'Pulau Lastri punya lima warga, jadi 32 kemungkinan dunia. Lastri berkata, “Danu pembual.” Sesudah ucapan ini dilepas, berapa dunia yang tersisa?',
      opsi: [
        {
          id: '8',
          teks: '8',
          benar: false,
          umpanBalik: 'Ucapan Lastri tidak menyebut Lastri sendiri. Ingat apa yang selalu dilakukan ucapan seperti itu, misalnya ucapan Tigor dan Umar.',
        },
        { id: '16', teks: '16', benar: true },
        {
          id: '31',
          teks: '31',
          benar: false,
          miskonsepsi: 'mis.satu-ucapan-satu-dunia',
          umpanBalik: 'Ucapan Lastri tidak hanya menjatuhkan satu dunia. Dari setiap pasangan kartu yang hanya berbeda topi Lastri, satu kartu jatuh.',
        },
        {
          id: 'hitung',
          teks: 'Tidak bisa diketahui tanpa memeriksa semua kartu',
          benar: false,
          umpanBalik: 'Kamu memang bisa memeriksa ke-32 kartu satu per satu. Tapi ada jalan pintas: ucapan yang tidak menyebut pengucapnya selalu menjatuhkan bagian yang sama.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'jp07-kenapa-sari',
      judul: 'Empat: kenapa Sari?',
      prompt: 'Kenapa ucapan Sari bisa menjatuhkan lebih dari separuh kartu, sedangkan ucapan Tigor tidak?',
      opsi: [
        {
          id: 'dua-orang',
          teks: 'Karena ucapan Sari menyebut dua orang',
          benar: false,
          miskonsepsi: 'mis.dua-nama-lebih-kuat',
          umpanBalik: 'Ucapan Tigor juga menyebut dua orang (Umar dan Wulan), dan tetap hanya separuh. Bedanya, Sari ada di dalam kalimatnya sendiri.',
        },
        { id: 'diri', teks: 'Karena ucapan Sari menyebut Sari sendiri', benar: true },
        {
          id: 'pertama',
          teks: 'Karena ucapan Sari dilepas paling dulu',
          benar: false,
          umpanBalik: 'Kalau Umar dilepas dulu, ucapan Sari tetap menjatuhkan lebih dari separuh kartu yang tersisa: dari 8 tinggal 2.',
        },
        {
          id: 'pembual',
          teks: 'Karena Sari pembual',
          benar: false,
          umpanBalik: 'Mesin tidak tahu topi Sari sebelum menyaring. Ucapan itu menjatuhkan kartu di dunia mana pun Sari berada.',
        },
      ],
    },
  ],

  explanation:
    'Unit ini dimulai dengan dua orang dan satu kalimat. Sekarang kamu memegang enam alat: periksa gelembung, kalimat yang bisa jadi petunjuk, andaikan, daftar semua dunia, ucapan sebagai penyaring, dan tiga nasib teka-teki. Proyek ini menambah satu lagi: ucapan yang tidak menyebut pengucapnya selalu menjatuhkan tepat separuh, jadi mulailah dari ucapan yang menyebut pengucapnya. Di unit berikutnya, para warga mulai memakai kata-kata kecil seperti “tidak”, “dan”, dan “atau”. Setiap kata ternyata penyaring dengan aturannya sendiri.',

  /** Tebakan: "ucapan Sari"; judul tidak menyebut siapa pun (04 #7, cek judul). */
  jawabanTebakan: ['Sari'],
} as const satisfies KontenLessonLogika

export type KontenJP07 = typeof lessonJP07
