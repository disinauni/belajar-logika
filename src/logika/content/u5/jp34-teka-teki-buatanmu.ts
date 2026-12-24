import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #34 (log.JP34) "Teka-teki Buatanmu", 06 #34: proyek unit,
 * penutup lingkaran. Peraga Pembuat Teka-teki (u5.awal-pembuat) dengan
 * panel Ani–Budi (#1, panggilan balik u1.ani-budi). L1 cocok (kunci
 * dihitung mesin di tes), L2 pg (Sari–Tigor–Umar–Wulan #7, panggilan
 * balik), L3 rancang-teka-teki dengan lencana "Tepat satu" dan "Rapi".
 * Tanpa tombol bagikan dan tanpa kode URL (keputusan pemimpin). Nama
 * palet naskah Asri → Arini (bentrok Unit 1–4).
 */
export const lessonJP34 = {
  node: 'log.JP34',
  title: 'Teka-teki Buatanmu',
  judulLatihan: 'Proyek: Teka-teki Buatanmu',
  description: 'Pilih warga, beri kalimat, biarkan mesin memeriksa.',
  pengait: 'Selama ini kamu memecahkan teka-teki buatan orang lain. Sekarang giliranmu: pilih warga, beri mereka kalimat, lalu biarkan mesin memeriksa apakah teka-tekimu punya tepat satu jawaban.',

  ucapan: {
    ani: 'Budi itu pembual.',
    budi: 'Aku dan Ani sejenis.',
  },

  peraga: {
    label: 'Peraga: Pembuat Teka-teki',
    pemicu: 'Beri setiap warga satu kalimat, atau biarkan diam. Lalu periksa.',
    sentuhan: 'Mulai dari Gusti yang masih diam: ketuk “Kalimat Gusti”.',
    pemicuTebakan: 'Sebelum mesin memeriksa: menurutmu, teka-tekimu ini…',
    opsiTebakan: [
      { id: 'mustahil', teks: 'Pulau mustahil' },
      { id: 'bocor', teks: 'Teka-teki bocor' },
      { id: 'tepat-satu', teks: 'Tepat satu jawaban' },
    ],
    cocok: 'Tebakanmu cocok dengan mesin: {vonis}.',
    tunggalBocor: 'Mesin menemukan {n} dunia yang cocok. Hampir semua pembuat teka-teki mengalami ini dulu: kalimat yang terasa tegas ternyata menyisakan lebih dari satu dunia (#31).',
    tunggalMustahil: 'Tidak ada dunia yang cocok. Cari pasangan yang bertabrakan, seperti di #32.',
    hatiHati: 'Kamu lebih berhati-hati daripada teka-tekimu: ia sudah punya tepat satu jawaban.',
    nolBanyak: 'Mesin menemukan {n} dunia. Nol dan banyak sama-sama belum tepat satu, tapi cara memperbaikinya berbeda: bungkam atau ganti (#32), atau tambal (#31).',
    tepat: 'Tebakanmu cocok.',
    meleset: 'Mesin berkata lain.',
    judulPanel: 'Teka-teki pertamamu',
    jejakPanel: 'Jejak: {jejak}',
    panelRapi: 'Teka-teki pertama yang kamu temui di #1 ternyata dibuat dengan cara yang sama persis dengan teka-tekimu: tepat satu dunia, dan tidak ada kalimat yang bisa dibuang.',
    panelBelumRapi: 'Teka-teki pertama yang kamu temui di #1 lolos pemeriksaan yang sama: tepat satu dunia, dan rapi. Teka-tekimu sudah tepat satu; bisakah kamu membuatnya rapi juga?',
    panelBelumTunggal: 'Ini teka-teki pertama yang kamu temui di #1, diperiksa dengan mesin yang sama. Dua kalimat sudah cukup untuk tepat satu dunia.',
  },

  sesudahPeraga: [
    'Pemeriksa yang menilai teka-tekimu adalah mesin yang sama sejak #5: tulis semua dunia, biarkan setiap ucapan menjatuhkan yang tidak cocok, lalu hitung sisanya. Tiga nasib dari #6 kini jadi tiga vonis untuk buatanmu sendiri. Pemeriksaan kedua, rapi, adalah sakelar dari #33.',
    'Lalu teka-teki Ani dan Budi muncul di sampingnya dan lolos pemeriksaan yang sama. Teka-teki pertama di rantai ini ternyata bukan sulap. Seseorang memilih dua warga, memberi mereka kalimat, dan memeriksa bahwa hanya satu dunia yang bertahan dan tidak ada kalimat yang sia-sia. Persis yang barusan kamu lakukan.',
    'Kalau teka-tekimu bocor, kamu tahu cara menambalnya (#31). Kalau mustahil, kamu tahu cara mencari biangnya (#32). Kalau ada kalimat berlebih, kamu tahu cara menemukannya (#33). Kamu sudah berpindah dari pemecah menjadi pembuat.',
  ],

  latihan: [
    {
      kind: 'cocok',
      id: 'jp34-empat-nasib',
      judul: 'Satu: empat nasib',
      prompt: 'Kelima teka-teki ini pernah kamu temui di unit ini. Pasangkan masing-masing dengan nasibnya.',
      golongan: [
        { id: 'mustahil', teks: 'Pulau mustahil' },
        { id: 'bocor', teks: 'Teka-teki bocor' },
        { id: 'belum-rapi', teks: 'Tepat satu, belum rapi' },
        { id: 'rapi', teks: 'Tepat satu dan rapi' },
      ],
      butir: [
        {
          id: "hana-ivan",
          teks: "Hana: “Ivan jujur.” · Ivan: “Hana jujur.”",
          kunci: "bocor",
          umpanBalik: {"mustahil": "Kedua warga saling membela; dua dunia (sama-sama jujur, sama-sama pembual) cocok.", "belum-rapi": "Kedua warga saling membela; dua dunia (sama-sama jujur, sama-sama pembual) cocok.", "rapi": "Kedua warga saling membela; dua dunia (sama-sama jujur, sama-sama pembual) cocok."},
        },
        {
          id: "cici-dodi-euis",
          teks: "Cici: “Dodi pembual.” · Dodi: “Cici dan Euis sejenis.” · Euis: “Di antara kami bertiga, tepat satu yang jujur.”",
          kunci: "mustahil",
          umpanBalik: {"bocor": "Cici dan Euis bertabrakan berdua; tidak ada dunia yang tersisa.", "belum-rapi": "Cici dan Euis bertabrakan berdua; tidak ada dunia yang tersisa.", "rapi": "Cici dan Euis bertabrakan berdua; tidak ada dunia yang tersisa."},
        },
        {
          id: "hana-ivan-joko",
          teks: "Hana: “Ivan jujur.” · Ivan: “Hana jujur.” · Joko: “Aku dan Hana dua-duanya pembual.”",
          kunci: "belum-rapi",
          umpanBalik: {"mustahil": "Tepat satu dunia, tapi ucapan Hana (atau Ivan) bisa dibuang.", "bocor": "Tepat satu dunia, tapi ucapan Hana (atau Ivan) bisa dibuang.", "rapi": "Tepat satu dunia, tapi ucapan Hana (atau Ivan) bisa dibuang."},
        },
        {
          id: "badu-dayu-farhan",
          teks: "Badu: “Aku dan Dayu sejenis.” · Dayu: “Farhan pembual.” · Farhan: “Badu pembual.”",
          kunci: "rapi",
          umpanBalik: {"mustahil": "Tepat satu dunia, dan tanpa ucapan mana pun tersisa 2: rapi.", "bocor": "Tepat satu dunia, dan tanpa ucapan mana pun tersisa 2: rapi.", "belum-rapi": "Tepat satu dunia, dan tanpa ucapan mana pun tersisa 2: rapi."},
        },
        {
          id: "kevin-laras-mona",
          teks: "Kevin: “Laras pembual.” · Laras: “Aku dan Kevin dua-duanya pembual.” · Mona: “Laras pembual.”",
          kunci: "belum-rapi",
          umpanBalik: {"mustahil": "Tepat satu dunia, tapi ucapan Kevin berlebih.", "bocor": "Tepat satu dunia, tapi ucapan Kevin berlebih.", "rapi": "Tepat satu dunia, tapi ucapan Kevin berlebih."},
        },
      ],
    },
    {
      kind: 'pg',
      id: 'jp34-warga-diam',
      judul: 'Dua: warga yang diam',
      prompt: 'Di Pulau Empat Warga (#7), Wulan diam saja. Bisakah teka-teki itu tetap rapi?',
      opsi: [
        {
          id: 'tidak-semua',
          teks: 'Tidak; rapi berarti semua warga bicara.',
          benar: false,
          umpanBalik: 'Pemeriksaan rapi mematikan ucapan satu per satu. Wulan tidak punya ucapan untuk dimatikan, dan setiap ucapan lain ternyata perlu.',
        },
        { id: 'ya', teks: 'Ya; rapi hanya menuntut setiap ucapan yang ada diperlukan, dan teka-teki itu memang begitu.', benar: true },
        { id: 'bocor', teks: 'Tidak; warga yang diam selalu membuat teka-teki bocor.', benar: false, umpanBalik: 'Di #7, Tigor berkata “Umar dan Wulan sejenis”, jadi topi Wulan ikut terkunci walaupun Wulan diam.' },
        {
          id: 'kalau-jujur',
          teks: 'Hanya kalau Wulan jujur.',
          benar: false,
          umpanBalik: 'Rapi adalah sifat teka-teki, bukan sifat satu warga. Di satu-satunya dunia yang tersisa, Wulan pembual, dan teka-tekinya tetap rapi.',
        },
      ],
    },
    {
      kind: 'rancang-teka-teki',
      id: 'jp34-buatanmu',
      judul: 'Tiga: teka-teki buatanmu',
      prompt: 'Buat teka-teki dengan 3 warga atau lebih yang punya tepat satu jawaban. Kalau bisa, buat juga rapi.',
      syarat: { minTokoh: 3 },
      tokoh: ['arini', 'elang', 'gusti', 'mutia', 'oskar', 'salma'],
    },
  ],

  explanation:
    'Di lesson pertama, kamu diberi teka-teki dan diminta menebak siapa yang berbohong. Di lesson terakhir, kamu memberi kalimat dan mesin memeriksa buatanmu. Di antaranya kamu mengumpulkan alat: andaikan, daftar semua dunia, kata-kata sebagai penyaring, kisi, tabel, dan bengkel. Teka-teki yang kamu buat bisa kamu ajukan ke siapa saja. Mereka tidak butuh mesin untuk memecahkannya, cukup alat-alat yang sama.',

  /** Tebakan = vonis teka-teki pelajar sendiri (06 #34 cek judul): judul netral. */
  jawabanTebakan: ['mustahil', 'bocor', 'tepat satu'],
} as const satisfies KontenLessonLogika

export type KontenJP34 = typeof lessonJP34
