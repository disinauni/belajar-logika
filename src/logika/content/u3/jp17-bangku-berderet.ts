import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #17 (log.JP17) "Bangku Berderet", 05 #17. Alat baru A17:
 * petunjuk dua orang menyaring pasangan. Nama diganti karena bentrok
 * dengan Unit 1–2: Intan → Yasmin (peraga), Danu → Daud, Elsa → Sabrina
 * (latihan). Ari dan Bela hanya nama dalam kalimat contoh (L3).
 */
export const lessonJP17 = {
  node: 'log.JP17',
  title: 'Bangku Berderet',
  judulLatihan: 'Latihan: Siapa Duduk di Mana?',
  description: 'Petunjuk tentang dua orang sekaligus.',
  pengait: 'Empat orang duduk di bangku panjang. Petunjuknya tidak menyebut kursi, hanya siapa di sebelah siapa. Dari situ, bisakah urutan duduknya dipastikan?',

  peraga: {
    label: 'Peraga: Bangku Berderet',
    pemicu: 'Satu orang satu kursi. "Bersebelahan" artinya kursinya berurutan, kiri atau kanan.',
    tanya: 'P3 menyebut dua orang. Ada 12 pasangan kursi untuk Mei dan Bayu. Berapa yang cocok dengan P3?',
    opsiAngka: [1, 2, 3, 6],
    umpanBalikTebakan: {
      '1': 'Banyak orang langsung membayangkan satu tempat. Tapi P3 hanya bilang "tepat di kanan", tanpa menyebut di mana. Coba geser pasangan itu sepanjang bangku.',
      '2': 'Hampir. Hitung semua tempat Mei bisa duduk dengan kursi kosong tepat di kanannya.',
      '3': 'Tepat: kursi 1–2, 2–3, dan 3–4.',
      '6': 'Itu banyaknya pasangan kursi yang bersebelahan kalau kiri dan kanan boleh tertukar. P3 menentukan arahnya: Bayu di kanan.',
    },
    jawab: 3,
    petunjuk: ['Mei tidak duduk bersebelahan dengan Yasmin.', 'Bayu duduk di salah satu ujung.', 'Bayu duduk tepat di sebelah kanan Mei.'],
    judulPanel: 'pasangan (kursi {a}, kursi {b})',
    penghitung: 'susunan yang masih mungkin: {n}',
    ariaLepas: '{p} dilepas. Pasangan kursi {a} dan {b} yang masih mungkin: {daftar}. Tersisa {n} susunan.',
    dan: 'dan',
    tepat: 'Tebakanmu tepat.',
    meleset: 'Tebakanmu meleset.',
  },

  sesudahPeraga: [
    'P3 tidak menyebut kursi mana pun, tapi langsung menjatuhkan 9 dari 12 pasangan kursi untuk Mei dan Bayu. Petunjuk seperti ini tidak menyilang satu kotak. Ia menyaring pasangan: kursi Mei dan kursi Bayu harus cocok satu sama lain. Begitu P2 menaruh Bayu di ujung, dari tiga pasangan tinggal satu: Mei di kursi 3, Bayu di kursi 4.',
    'P1 juga petunjuk dua orang, untuk Mei dan Yasmin. Sesudah Mei duduk di kursi 3, Yasmin tidak boleh di kursi 2 atau 4, jadi Yasmin di kursi 1. Ketut tidak disebut sama sekali, tapi kursinya ikut pasti: kursi sisa. Ini aturan "tinggal satu" dari #16, sekarang untuk kursi.',
  ],

  latihan: [
    {
      kind: 'pilih-dunia',
      id: 'jp17-pasangan-lolos',
      judul: 'Satu: pasangan yang lolos',
      prompt: 'Lima kursi. Ketuk semua pasangan (kursi Daud, kursi Hamzah) yang cocok dengan petunjuk "Daud duduk bersebelahan dengan Hamzah".',
      ruang: { pasanganKursi: 5, orang: ['daud', 'hamzah'] },
      petunjukKisi: { jenis: 'bersebelahan', a: 'daud', b: 'hamzah' },
      umpanBalik: {
        salahPilih: 'Pasangan {a}-{b} berjarak {d} kursi, jadi ada orang lain di antara mereka.',
        terlewat: 'Masih ada pasangan yang lolos. Bersebelahan bisa di kiri atau di kanan, karena petunjuk ini tidak menyebut arah. Coba juga geser pasangan itu sampai ke ujung bangku.',
      },
    },
    {
      kind: 'isi-kisi',
      id: 'jp17-bangku-lima',
      judul: 'Dua: bangku lima kursi',
      prompt: 'Daud, Sabrina, Hamzah, Oktavia, dan Yohanes duduk di lima kursi berderet (kursi 1 paling kiri). Dudukkan mereka, lalu periksa.',
      kisi: 'u3.latihan-17-bangku-lima',
      mode: 'bangku',
      teksPetunjuk: ['Sabrina tidak duduk di kursi 4.', 'Daud duduk tepat di sebelah kanan Oktavia.', 'Oktavia duduk di salah satu ujung.', 'Daud duduk bersebelahan dengan Hamzah.'],
      petunjuk: 'Gabungkan P2 dan P3 dulu: kalau Oktavia di ujung kanan, di mana Daud duduk?',
    },
    {
      kind: 'angka',
      id: 'jp17-hitung-pasangan',
      judul: 'Tiga: hitung pasangannya',
      prompt: 'Lima kursi. Berapa pasangan kursi yang cocok dengan petunjuk "Ari duduk tepat di sebelah kanan Bela"?',
      kunci: 4,
      umpanBalik: {
        '8': 'Itu untuk "bersebelahan", yang boleh kiri atau kanan. "Tepat di kanan" hanya satu arah.',
        '5': 'Bela tidak bisa duduk di kursi paling kanan, karena tidak ada kursi di kanannya.',
      },
      umpanBalikLain: 'Taruh Bela di kursi 1, 2, 3, … dan periksa apakah kursi di kanannya ada.',
    },
  ],

  explanation:
    'Petunjuk satu orang menyilang kotak. Petunjuk dua orang menyaring pasangan, dan sering lebih kuat daripada kelihatannya: "tepat di kanan" membuang tiga perempat pasangan kursi sekaligus. Di lesson berikutnya ada petunjuk dua orang yang lebih licin, berbentuk "kalau… maka…", dan kisi yang macet. Untuk melanjutkannya kamu akan memakai alat lama dari #3 dengan cara baru.',

  /** Tebakan: angka 3. Judul netral. */
  jawabanTebakan: ['3', 'tiga'],
} as const satisfies KontenLessonLogika

export type KontenJP17 = typeof lessonJP17
