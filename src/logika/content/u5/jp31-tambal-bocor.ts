import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #31 (log.JP31) "Menambal Teka-teki Bocor", 06 #31. Peraga L-21
 * BengkelTekaTeki mode `tambal` (Joko datang → kartu membelah → empat
 * calon kalimat). L1/L2 tahap khusus Unit 5 (LatihanTambal): Penyusun
 * Warga bentuk + slot (ruang tertutup 104/190 kalimat), rak tertutup
 * sampai Periksa, umpan balik menurut vonis dan menurut apakah kalimat
 * menyebut pengucapnya (hukum separuh #7). Nama naskah Gendis → Gading,
 * Wening → Winda (bentrok Unit 1–4).
 */
export const lessonJP31 = {
  node: 'log.JP31',
  title: 'Menambal Teka-teki Bocor',
  judulLatihan: 'Latihan: Tambal Sendiri',
  description: 'Satu warga baru, satu kalimat, satu jawaban.',
  pengait: 'Hana dan Ivan saling membela. Teka-teki mereka bocor: dua dunia sama-sama cocok. Lalu Joko datang dan boleh mengucapkan satu kalimat. Kalimat apa yang bisa menutup bocornya?',

  ucapan: {
    hana: 'Ivan jujur.',
    ivan: 'Hana jujur.',
  },

  peraga: {
    label: 'Peraga: Bengkel Teka-teki',
    pemicu: 'Kalimat mana yang membuat teka-teki ini punya tepat satu jawaban?',
    datangkan: 'Datangkan Joko',
    opsiTebakan: [
      { id: 'a', teks: 'A: Hana pembual.' },
      { id: 'b', teks: 'B: Aku dan Hana sejenis.' },
      { id: 'c', teks: 'C: Aku dan Hana dua-duanya pembual.' },
      { id: 'd', teks: 'D: Hana dan Ivan beda jenis.' },
    ],
    umpanBalikTebakan: {
      a: 'Kalimat ini terdengar tegas, dan memang memastikan topi Joko di setiap dunia. Tapi ia tidak menyebut Joko, jadi di setiap dunia lama tepat satu topi Joko yang cocok. Hukum separuh dari #7: 4 kartu menjadi 2. Bocornya pindah, tidak tertutup.',
      b: 'Pilihan yang cerdik, karena kalimat ini menyebut Joko sendiri. Tapi ingat Gilang di #11: “aku dan X sejenis” membuka topi X, bukan topi pengucapnya. Hana pasti jujur, tapi Joko bebas. Tetap 2.',
      c: 'Tepat. Joko yang jujur tidak mungkin mengucapkannya, karena ia akan menyebut dirinya pembual. Jadi Joko pembual dan kalimatnya salah: tidak benar bahwa keduanya pembual. Karena Joko sudah pasti pembual, Hana yang harus jujur. Tinggal satu dunia.',
      d: 'Di kedua dunia yang tersisa, Hana dan Ivan sejenis, jadi kalimat ini selalu salah. Akibatnya hanya satu: Joko pasti pembual. Tetap 2.',
    },
    tepat: 'Tebakanmu tepat.',
    meleset: 'Belum tertutup.',
    calon: 'Calon kalimat untuk Joko',
    serahkan: 'Berikan kalimat {huruf} kepada Joko',
    aria: 'Joko berkata, “{kalimat}” {n} dunia tersisa: {keranjang}.',
    matikanHana: 'Matikan ucapan Hana',
    hanaMati: 'Ucapan Hana tidak lagi diperlukan. Ucapan Ivan juga. Keduanya sekaligus? Simpan pertanyaan itu untuk #33.',
    coba: 'Coba keempat calon. Ketuk kartu untuk mengganti kalimat Joko.',
    tahap: {
      rafi: {
        prompt: 'Gading berkata, “Lian pembual.” Lian berkata, “Gading pembual.” Rafi belum bicara, jadi masih ada 4 dunia. Susun satu kalimat untuk Rafi supaya teka-teki ini punya tepat satu jawaban.',
        tekaTeki: 'u5.gading-lian-rafi',
        tokoh: 'rafi',
        mode: 'tambah',
        nol: 'Pulau jadi mustahil: tidak ada dunia tersisa. Bisakah Rafi mengucapkan kalimat ini dengan topi mana pun?',
        banyakTanpa: 'Kalimat ini tidak menyebut Rafi, jadi hukum separuh berlaku: {m} kartu tinggal {n}.',
        banyakDengan: 'Kalimat ini menyebut Rafi, tapi masih tersisa {n} dunia. Lihat kartu yang bertahan: topi siapa yang masih berbeda?',
        pesanBenar: 'Tepat satu dunia tersisa: {solusi}. Tambalanmu bekerja.',
        petunjuk: 'Coba kalimat yang tidak mungkin diucapkan Rafi kalau ia jujur, seperti tambalan C di peraga.',
      },
      winda: {
        prompt: 'Komang berkata, “Nayla dan Ujang sejenis.” Nayla berkata, “Komang dan Ujang dua-duanya pembual.” Ujang berkata, “Aku dan Komang dua-duanya jujur.” Dua dunia masih bertahan. Winda baru datang. Susun kalimat Winda yang menambal teka-teki ini.',
        tekaTeki: 'u5.komang-nayla-ujang-winda',
        tokoh: 'winda',
        mode: 'tambah',
        nol: 'Pulau jadi mustahil: tidak ada dunia tersisa. Bisakah Winda mengucapkan kalimat ini dengan topi mana pun?',
        banyakTanpa: 'Kalimat ini tidak menyebut Winda, jadi hukum separuh berlaku: {m} kartu tinggal {n}.',
        banyakDengan: 'Kalimat ini menyebut Winda, tapi masih tersisa {n} dunia. Lihat kartu yang bertahan: topi siapa yang masih berbeda?',
        pesanBenar: 'Tepat satu dunia tersisa: {solusi}. Tambalanmu bekerja.',
        petunjuk: 'Coba kalimat yang tidak mungkin diucapkan Winda kalau ia jujur, seperti tambalan C di peraga.',
      },
    },
  },

  sesudahPeraga: [
    'Tiga dari empat calon gagal, padahal semuanya terdengar tegas. Sebabnya hukum separuh dari #7. Begitu Joko datang, setiap dunia lama membelah dua: satu dengan Joko jujur, satu dengan Joko pembual. Kalimat Joko yang tidak menyebut dirinya sendiri selalu cocok dengan tepat satu dari kedua belahan itu. Hasilnya selalu separuh: 4 menjadi 2, tidak pernah 1.',
    'Hanya kalimat yang menyebut Joko yang bisa menyaring lebih banyak, dan itu pun belum tentu cukup. “Aku dan Hana sejenis” menyebut Joko, tapi yang terbuka justru topi Hana (alat sejenis dari #11).',
    'Jadi menambal teka-teki bocor adalah merancang: cari satu kalimat yang menjatuhkan semua dunia kecuali satu, lalu serahkan ke mesin (#29) untuk diperiksa. Ada efek samping: sesudah tambalan, ucapan Hana bisa dibuang, begitu juga ucapan Ivan. Kalimat Joko sudah mengerjakan hampir semuanya.',
  ],

  latihan: [
    { kind: 'khusus', id: 'jp31-tambal-rafi', judul: 'Satu: kalimat untuk Rafi' },
    { kind: 'khusus', id: 'jp31-tambal-winda', judul: 'Dua: kalimat untuk Winda' },
    {
      kind: 'pg',
      id: 'jp31-kenapa-a-gagal',
      judul: 'Tiga: kenapa calon A gagal?',
      prompt: 'Kenapa calon A (“Hana pembual”) tidak menambal teka-teki Hana–Ivan?',
      opsi: [
        {
          id: 'kalimat-salah',
          teks: 'Karena Hana sebenarnya jujur, jadi kalimat itu salah.',
          benar: false,
          umpanBalik: 'Kalimat salah tetap petunjuk: Joko yang mengucapkannya pasti pembual (#2). Masalahnya, itu hanya menentukan topi Joko, tidak mengurangi dunia Hana–Ivan.',
        },
        { id: 'separuh', teks: 'Karena kalimat itu tidak menyebut Joko, di setiap dunia lama tepat satu topi Joko cocok; kartu hanya berkurang separuh.', benar: true },
        {
          id: 'terakhir',
          teks: 'Karena Joko bicara terakhir, ucapannya kurang kuat.',
          benar: false,
          umpanBalik: 'Di #5 kamu melihat urutan tidak mengubah sisa akhir. Ucapan Joko akan sama lemahnya kalau diucapkan pertama.',
        },
        {
          id: 'pembual-dilarang',
          teks: 'Karena kata “pembual” tidak bisa dipakai untuk menambal.',
          benar: false,
          umpanBalik: 'Tambalan C juga memakai “pembual”, dan berhasil. Yang menentukan adalah siapa yang disebut kalimat itu.',
        },
      ],
    },
  ],

  explanation:
    'Tambalan yang berhasil selalu menyebut pengucapnya sendiri; mesin tidak menemukan satu pun pengecualian di dua latihan tadi. Tapi menyebut diri saja belum cukup. Di lesson berikutnya masalahnya terbalik: bukan terlalu banyak dunia, tapi tidak ada sama sekali.',

  /** Tebakan "C" (06 #31 cek judul): judul tanpa kalimat atau tokoh. */
  jawabanTebakan: ['C', 'Joko', 'Hana', 'pembual'],
} as const satisfies KontenLessonLogika

export type KontenJP31 = typeof lessonJP31
