import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #16 (log.JP16) "Kisi Silang", 05 #16. Alat baru A16: kisi ✓/✗
 * dan eliminasi berantai. Urutan langkah peraga dibangkitkan langkah
 * langsung `kisi.ts`. Nama latihan: Tiur diganti Riris (bentrok Unit 2).
 */
export const lessonJP16 = {
  node: 'log.JP16',
  title: 'Kisi Silang',
  judulLatihan: 'Latihan: Isi Kisinya',
  description: 'Satu centang bisa menyilang banyak kotak.',
  pengait: 'Empat sahabat makan di warung, masing-masing memesan makanan berbeda. Daripada menjejer 24 kartu, kita pakai kisi kecil. Silang satu kotak, lalu lihat apa yang ikut bergerak.',

  peraga: {
    label: 'Peraga: Kisi Warung',
    pemicu: 'Setiap orang memesan satu makanan, dan tidak ada dua orang yang memesan makanan yang sama. ✗ berarti "bukan", ✓ berarti "pasti".',
    tanya: 'P2 dan P3 menyilang tiga sel di baris Ayu. Sesudah keduanya dilepas, berapa sel di seluruh kisi yang akan terisi (✗ atau ✓)?',
    opsiAngka: [3, 4, 6, 7],
    umpanBalikTebakan: {
      '3': 'Hampir semua orang menebak begitu dulu: tiga silang, tiga sel. Tapi baris Ayu lalu tinggal satu kotak, dan kotak itu harus ✓. Centang itu ikut bekerja.',
      '4': 'Kamu sudah menghitung centang Ayu. Bakso milik Ayu, jadi siapa lagi yang tidak mungkin makan bakso?',
      '6': 'Hampir. Hitung ulang: tiga silang dari petunjuk, satu centang, lalu silang di kolom bakso untuk tiga orang lain.',
      '7': 'Tepat. Tiga silang menjadi tujuh tanda.',
    },
    jawab: 7,
    petunjuk: ['Bima makan sate atau gado-gado.', 'Ayu tidak makan sate.', 'Ayu tidak makan gado-gado, dan tidak makan soto.', 'Lina tidak makan sate, dan tidak makan soto.'],
    labelBenda: { bakso: 'bakso', sate: 'sate', soto: 'soto', gado: 'gado-gado' },
    penghitung: 'susunan yang masih mungkin: {n}',
    terisi: 'sel terisi: {n}',
    ariaLepas: '{p} dilepas.',
    tepat: 'Tebakanmu tepat.',
    meleset: 'Tebakanmu meleset.',
    akhir: 'Keenam belas sel terisi. Rudi tidak pernah disebut, tapi kolom soto hanya menyisakan dia.',
  },

  sesudahPeraga: [
    'Dua petunjuk tentang Ayu hanya menyilang tiga kotak, tapi kisinya terisi tujuh. Begitu baris Ayu tinggal satu kotak, kotak itu pasti ✓. Dan karena setiap makanan hanya untuk satu orang (pasangan satu-satu dari #15), centang itu menyilang seluruh kolomnya.',
    'Kisi ini adalah cara ringkas menulis 24 kartu susunan. Satu ✗ di kotak "Ayu–sate" menjatuhkan setiap kartu yang memasangkan Ayu dengan sate. Dua aturan kisi bekerja sendiri: baris tinggal satu dan kolom tinggal satu. Rudi tidak pernah disebut, tapi kolom soto akhirnya hanya menyisakan dia.',
    'Kata-kata dari Unit 2 tetap berlaku. P3 memakai "dan" dari #9: dua bagiannya sama-sama harus benar. P1 memakai "atau" dari #10. Di kisi, satu orang hanya makan satu makanan, jadi "atau" di sini tidak pernah sampai ke "dua-duanya".',
  ],

  latihan: [
    {
      kind: 'isi-kisi',
      id: 'jp16-jajanan',
      judul: 'Satu: jajanan pasar',
      prompt: 'Hendrik, Nurul, Panji, dan Riris masing-masing membeli satu jajanan yang berbeda: klepon, lemper, onde-onde, atau serabi. Isi kisinya dengan ✓ dan ✗, lalu periksa.',
      kisi: 'u3.latihan-16-jajanan',
      mode: 'kisi',
      teksPetunjuk: ['Panji tidak membeli lemper, dan tidak membeli onde-onde.', 'Hendrik membeli klepon atau onde-onde.', 'Nurul tidak membeli serabi.', 'Nurul tidak membeli onde-onde, dan tidak membeli lemper.'],
      labelBenda: { klepon: 'klepon', lemper: 'lemper', onde: 'onde-onde', serabi: 'serabi' },
      petunjuk: 'Cari orang yang disebut di dua petunjuk. Gabungkan silangnya: tinggal berapa kotak di barisnya?',
    },
    {
      kind: 'pg',
      id: 'jp16-petunjuk-lemah',
      judul: 'Dua: petunjuk paling lemah',
      prompt: 'Di soal jajanan tadi, petunjuk mana yang paling sedikit menjatuhkan susunan kalau dibaca sendirian?',
      opsi: [
        {
          id: 'p1',
          teks: 'P1 (Panji: bukan lemper, bukan onde-onde)',
          benar: false,
          umpanBalik: 'Petunjuk ini menyilang dua dari empat kotak di satu baris, jadi separuh susunan jatuh. Ada petunjuk yang hanya menyilang satu kotak.',
        },
        {
          id: 'p2',
          teks: 'P2 (Hendrik: klepon atau onde-onde)',
          benar: false,
          umpanBalik: '"Klepon atau onde-onde" membuang dua kemungkinan Hendrik, jadi separuh susunan jatuh. Ada petunjuk yang lebih lemah.',
        },
        { id: 'p3', teks: 'P3 (Nurul: bukan serabi)', benar: true, umpanBalik: 'Tepat. Satu silang hanya membuang seperempat susunan: tersisa 18 dari 24. Karena itu, mulailah dari petunjuk yang menyilang paling banyak.' },
        {
          id: 'p4',
          teks: 'P4 (Nurul: bukan onde-onde, bukan lemper)',
          benar: false,
          umpanBalik: 'Petunjuk ini menyilang dua dari empat kotak di satu baris, jadi separuh susunan jatuh. Ada petunjuk yang hanya menyilang satu kotak.',
        },
      ],
    },
    {
      kind: 'angka',
      id: 'jp16-lima-kali-lima',
      judul: 'Tiga: kisi lima kali lima',
      prompt: 'Lima orang, lima makanan, kisi 5×5. Kamu memasang satu ✓. Berapa sel lain yang langsung pasti ✗ karenanya?',
      kunci: 8,
      umpanBalik: {
        '4': 'Itu baru barisnya. Makanan itu juga tidak bisa dimakan orang lain: lihat kolomnya.',
        '10': 'Sel centang sendiri tidak dihitung, dan baris serta kolomnya masing-masing punya empat sel lain.',
      },
      umpanBalikLain: 'Hitung sel lain di baris yang sama, lalu di kolom yang sama.',
    },
  ],

  explanation:
    'Kisi menyimpan semua susunan dalam enam belas kotak. Setiap ✗ menjatuhkan banyak kartu sekaligus, dan setiap ✓ menyilang seluruh baris dan kolomnya. Petunjuk di lesson ini masing-masing hanya menyebut satu orang. Di lesson berikutnya ada petunjuk yang menyebut dua orang sekaligus, misalnya siapa duduk di sebelah siapa. Petunjuk seperti itu tidak menyilang kotak, tapi menyaring pasangan.',

  /** Tebakan: angka 7. Judul tidak memuat angka. */
  jawabanTebakan: ['7', 'tujuh'],
} as const satisfies KontenLessonLogika

export type KontenJP16 = typeof lessonJP16
