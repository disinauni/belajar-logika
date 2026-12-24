import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #14 (log.JP14) "Kamus Pulau", proyek Unit 2 (04 #14). Peraga
 * L-18 Penyusun Kalimat (mode kata) + rak empat dunia Raka–Tika dengan
 * tiga kartu sasaran. Latihan: empat `susun-kalimat` (sasaran dunia ×3,
 * tunggalUntuk ×1) dengan kosakata `u2-kamus` / `u2-kamus-aku`.
 */
export const lessonJP14 = {
  node: 'log.JP14',
  title: 'Kamus Pulau',
  judulLatihan: 'Proyek: menyusun kalimat',
  description: 'Susun kalimatmu sendiri dan lihat dunia mana yang dipilihnya.',
  pengait: 'Sekarang kamu yang menjadi warga pulau. Susun kalimat dari kata-kata yang sudah kamu kenal, dan lihat kartu dunia mana yang menyala. Bisakah kamu mengenai sasaran dengan tepat?',

  ucapan: { raka: 'Tika pembual.' },

  peraga: {
    label: 'Peraga: Penyusun Kalimat',
    pemicu: 'Nyalakan tepat ketiga kartu bertanda. Ubin yang tersedia hanya nama, jujur, pembual, “dan”, dan “tidak benar bahwa”. Bisakah?',
    opsiTebakan: [
      { id: 'bisa', teks: 'Bisa' },
      { id: 'perlu-atau', teks: 'Tidak bisa, perlu “atau”' },
      { id: 'perlu-sejenis', teks: 'Hanya kalau ditambah “sejenis”' },
    ],
    umpanBalikTebakan: {
      'perlu-atau': 'Wajar, karena sasarannya terdengar seperti “Raka pembual atau Tika pembual”. Tapi “tidak benar bahwa” bisa membungkus seluruh kalimat “dan”, lalu membaliknya. Coba sendiri.',
      'perlu-sejenis': '“Sejenis” menyalakan kartu Jujur–Jujur, padahal kartu itu justru harus padam. Ubin yang ada sudah cukup.',
      bisa: 'Tepat. Sekarang susun kalimatnya.',
    },
    tepat: 'Tebakanmu tepat: bisa.',
    meleset: 'Ternyata bisa, dengan ubin yang ada.',
    tebakDulu: 'Tebak dulu. Ubin terbuka sesudah tebakanmu terkunci.',
    petunjukTidak: 'Ubin “tidak” di depan kurung berarti “tidak benar bahwa (…)”.',
    labelSasaran: 'sasaran',
    judulRak: 'Kartu dunia Raka dan Tika',
    terkunci: 'Ubin terkunci',
    belumLengkap: 'kalimat belum lengkap',
    kena: 'Kena!',
    menyalaN: '{n} kartu menyala.',
    liveKalimat: 'Kalimatmu: “{kalimat}” {n} kartu menyala. {kena}',
    liveKena: 'Sasaran kena.',
    liveBelumKena: 'Sasaran belum kena.',
    lanjut: 'Buka ubin “atau” dan “paling sedikit satu”',
    tahap2: 'Sekarang susun kalimat lain untuk sasaran yang sama, memakai “atau” atau “paling sedikit satu”.',
    tahap2Sama: 'Kalimat ini masih sama dengan kalimat pertamamu. Pakai “atau” atau “paling sedikit satu”.',
    berdampingan: 'Dua kalimat yang bunyinya berbeda menyalakan kartu yang sama persis.',
    kalimat1: 'Kalimat pertama',
    kalimat2: 'Kalimat kedua',
  },

  sesudahPeraga: [
    'Setiap kalimat adalah penyaring: ia menyalakan dunia tempat ia benar. Menyusun kalimat untuk sebuah sasaran berarti membalik arah yang selama ini kamu pakai. Dulu kalimatnya diberikan dan kamu mencari dunianya. Sekarang dunianya diberikan dan kamu mencari kalimatnya.',
    '“Tidak benar bahwa Raka dan Tika sama-sama jujur” dan “Paling sedikit satu dari mereka pembual” bunyinya sangat berbeda, tapi menyalakan kartu yang sama persis. Kata dari Kata “Tidak” membalik kalimat dari Kata “Dan”, dan hasilnya sama dengan “atau” dari Teh atau Kopi?. Kapan dua kalimat berbeda sebenarnya berkata hal yang sama akan dibahas di unit keempat.',
  ],

  latihan: [
    {
      kind: 'susun-kalimat',
      id: 'jp14-satu-kartu',
      judul: 'Satu kartu saja',
      prompt: 'Susun kalimat yang hanya benar di kartu “Raka Jujur, Tika Pembual”.',
      kosakata: 'u2-kamus',
      tokoh: ['raka', 'tika'],
      sasaran: { dunia: ['JP'] },
      umpanBalik: { 'dunia-beda': 'Belum tepat. Kalimatmu menyalakan kartu lain juga, atau memadamkan kartu sasaran. Periksa topi Raka dan Tika di kartu itu.' },
      petunjuk: 'Mulai dari topi Raka di kartu sasaran, lalu tambahkan syarat untuk Tika dengan “dan”.',
    },
    {
      kind: 'susun-kalimat',
      id: 'jp14-dua-kembar',
      judul: 'Dua kartu kembar',
      prompt: 'Susun kalimat yang benar tepat di kartu “Raka Jujur, Tika Jujur” dan “Raka Pembual, Tika Pembual”.',
      kosakata: 'u2-kamus',
      tokoh: ['raka', 'tika'],
      sasaran: { dunia: ['JJ', 'PP'] },
      umpanBalik: { 'dunia-beda': 'Belum tepat. Kalimatmu harus benar di kedua kartu kembar, dan salah di dua kartu lainnya.' },
      petunjuk: 'Apa yang sama dari kedua kartu sasaran? Ada satu ubin yang mengatakannya.',
    },
    {
      kind: 'susun-kalimat',
      id: 'jp14-kecuali-satu',
      judul: 'Semua kecuali satu',
      prompt: 'Susun kalimat yang benar di semua kartu kecuali “Raka Pembual, Tika Jujur”.',
      kosakata: 'u2-kamus',
      tokoh: ['raka', 'tika'],
      sasaran: { dunia: ['JJ', 'JP', 'PP'] },
      umpanBalik: { 'dunia-beda': 'Belum tepat. Hanya kartu “Raka Pembual, Tika Jujur” yang boleh padam; tiga kartu lain harus menyala.' },
      petunjuk: 'Coba “tidak benar bahwa” untuk membalik kartu yang harus padam.',
    },
    {
      kind: 'susun-kalimat',
      id: 'jp14-ucapan-tika',
      judul: 'Ucapan untuk Tika',
      prompt: 'Raka berkata, “Tika pembual.” Teka-teki ini bocor: dua dunia bertahan. Susun ucapan untuk Tika supaya teka-tekinya punya tepat satu jawaban.',
      kosakata: 'u2-kamus-aku',
      tokoh: ['raka', 'tika'],
      pengucap: 'tika',
      sasaran: { tunggalUntuk: { tekaTeki: 'u2.raka-tika', tokoh: 'tika' } },
      umpanBalik: {
        'tidak-tunggal': 'Dengan kalimat ini, {n} dunia bertahan. Tepat satu dunia harus bertahan: kalimat Tika harus cocok dengan satu dunia dan tidak cocok dengan yang lain, tanpa menjatuhkan semuanya.',
      },
      petunjuk: 'Ingat hukum separuh dari Pulau Empat Warga: kalimat yang tidak menyebut pengucapnya jarang cukup. Coba pakai “aku”.',
    },
  ],

  explanation:
    'Unit ini memberi setiap kata kecil aturannya: “tidak” membalik, “dan” butuh semua bagian benar, “atau” cukup satu, “sejenis” membandingkan dua topi, “kalau…maka” hanya dilanggar saat syaratnya terjadi, dan kalimat hitungan menghitung warga. Di proyek ini kamu memakai semuanya untuk menyusun kalimat sendiri, dan menemukan bahwa kalimat yang berbeda bisa memilih dunia yang sama. Di unit berikutnya, dunianya bukan lagi soal Jujur dan Pembual: siapa memesan apa, siapa duduk di mana, dan siapa pelakunya.',

  /** Tebakan peraga: "Bisa" (04 #14, cek judul). */
  jawabanTebakan: ['Bisa', 'Yes, it can'],
} as const satisfies KontenLessonLogika

export type KontenJP14 = typeof lessonJP14
