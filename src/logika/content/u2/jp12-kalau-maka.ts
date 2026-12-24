import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #12 (log.JP12) "Janji Payung" (04 #12). Peraga L-12 Janji
 * Payung: empat kartu hari Bu Ratna, janji naga, lalu pulau Lutfi–Yudi.
 * Janji "kalau A, maka B" hanya dilanggar kalau A terjadi dan B tidak.
 */
export const lessonJP12 = {
  node: 'log.JP12',
  title: 'Janji Payung',
  judulLatihan: 'Latihan kalau–maka',
  description: 'Kapan sebuah janji dilanggar?',
  pengait: 'Bu Ratna berjanji, “Kalau hujan, aku bawa payung.” Empat hari berlalu. Di hari mana Bu Ratna mengingkari janjinya? Tebak dulu sebelum kartu harinya dibuka.',

  ucapan: { lutfi: 'Kalau aku jujur, maka Yudi jujur.' },

  peraga: {
    label: 'Peraga: Janji Payung',
    pemicu: 'Di hari seperti apa Bu Ratna mengingkari janjinya?',
    opsiTebakan: [
      { id: 'hujan-tanpa', teks: 'Hanya hari hujan tanpa payung' },
      { id: 'dua-arah', teks: 'Hari hujan tanpa payung, dan hari cerah dengan payung' },
      { id: 'kecuali', teks: 'Semua hari, kecuali hari hujan dengan payung' },
    ],
    umpanBalikTebakan: {
      'dua-arah': 'Hampir semua orang menebak begitu dulu: membawa payung di hari cerah terasa tidak sesuai janji. Tapi Bu Ratna tidak menjanjikan apa pun untuk hari cerah. Membawa payung atau tidak di hari cerah, janjinya tetap utuh.',
      kecuali: 'Kamu membaca janji itu seolah berbunyi “aku hanya keluar kalau hujan dan membawa payung”. Tapi janji itu hanya bicara tentang hari hujan. Hari cerah, apa pun yang dibawa, tidak bisa melanggarnya.',
      'hujan-tanpa': 'Tepat. Janji hanya bisa dilanggar ketika syaratnya terjadi dan akibatnya tidak.',
    },
    tepat: 'Tebakanmu tepat.',
    meleset: 'Ternyata hanya satu hari yang melanggar janji.',
    janji: 'Kalau hujan, aku bawa payung.',
    janjiNaga: 'Kalau aku naga, aku bisa terbang.',
    tebakDulu: 'Tebak dulu. Kartu hari bisa dibuka sesudah tebakanmu terkunci.',
    ketukHari: 'Ketuk kartu hari untuk membukanya.',
    hari: { senin: 'Senin', selasa: 'Selasa', rabu: 'Rabu', kamis: 'Kamis' },
    tertutup: 'belum dibuka',
    hujan: 'hujan',
    cerah: 'cerah',
    denganPayung: 'membawa payung',
    tanpaPayung: 'tanpa payung',
    stempelIngkar: 'INGKAR',
    stempelTepati: 'DITEPATI',
    catatanCerah: 'Tidak ada janji untuk hari cerah.',
    liveHari: '{hari}: {cuaca}, {nama} {payung}. {putusan}',
    putusanIngkar: 'Janji dilanggar.',
    putusanTepati: 'Janji tetap utuh.',
    nagaJudul: 'Janji kedua',
    nagaPetunjuk: 'Stempel INGKAR ada di tanganmu. Ketuk kartu hari mana pun untuk mencapnya.',
    nagaPantul: 'Bu Ratna bukan naga di hari mana pun. Janji ini tidak bisa dilanggar.',
    capKe: 'Cap INGKAR ke {hari}',
    pulauJudul: 'Sekarang di pulau: Lutfi dan Yudi.',
    lepasLutfi: 'Lepaskan ucapan Lutfi',
    sisaPulau: 'Tersisa satu kartu: {solusi}.',
    alasanPulau: 'Andaikan Lutfi Pembual: janjinya harus dilanggar, dan janji hanya dilanggar kalau syaratnya terjadi, yaitu Lutfi jujur. Itu bertentangan. Jadi Lutfi Jujur, dan janjinya ditepati: Yudi Jujur.',
    livePulau: 'Ucapan Lutfi dilepas: 3 kartu jatuh, tersisa {solusi}.',
  },

  sesudahPeraga: [
    'Janji “kalau hujan, aku bawa payung” hanya bicara tentang hari hujan. Ia dilanggar hanya kalau syaratnya terjadi dan akibatnya tidak: hujan, tapi tanpa payung. Di hari cerah, janji itu tidak menuntut apa-apa, jadi membawa payung atau tidak sama-sama menepatinya.',
    'Janji naga adalah kasus paling ujung. Syaratnya tidak pernah terjadi, jadi janjinya tidak pernah bisa dilanggar. Terdengar aneh, tapi aturannya sama.',
    'Di pulau, aturan ini membuka topi Lutfi. Andaikan Lutfi Pembual: janjinya harus dilanggar, padahal itu butuh Lutfi jujur. Andaian runtuh, seperti di Andaikan Gita Jujur…, jadi Lutfi Jujur.',
  ],

  latihan: [
    {
      kind: 'cocok',
      id: 'jp12-janji-tiur',
      judul: 'Janji Tiur',
      prompt: 'Tiur berjanji, “Kalau aku menang lomba, aku traktir kalian bakso.” Untuk setiap kejadian, apakah janjinya ditepati atau dilanggar?',
      golongan: [
        { id: 'tepati', teks: 'Ditepati (tidak dilanggar)' },
        { id: 'langgar', teks: 'Dilanggar' },
      ],
      butir: [
        { id: 'menang-traktir', teks: 'Tiur menang dan mentraktir bakso.', kunci: 'tepati', umpanBalik: { langgar: 'Syaratnya terjadi dan akibatnya juga terjadi, persis seperti yang dijanjikan.' } },
        { id: 'menang-tidak', teks: 'Tiur menang, tapi tidak mentraktir.', kunci: 'langgar', umpanBalik: { tepati: 'Syaratnya terjadi, akibatnya tidak. Inilah satu-satunya cara melanggar janji.' } },
        { id: 'kalah-traktir', teks: 'Tiur kalah, tapi tetap mentraktir bakso.', kunci: 'tepati', umpanBalik: { langgar: 'Tiur tidak menjanjikan apa pun untuk kalau ia kalah. Mentraktir tetap boleh, dan janjinya tidak dilanggar.' } },
        { id: 'kalah-tidak', teks: 'Tiur kalah dan tidak mentraktir.', kunci: 'tepati', umpanBalik: { langgar: 'Syaratnya tidak terjadi, jadi janjinya tidak menuntut apa-apa. Tidak ada yang dilanggar.' } },
      ],
    },
    {
      kind: 'susun-topi',
      id: 'jp12-rendra-asri-tomi',
      judul: 'Janji di pulau',
      prompt: 'Rendra berkata, “Asri pembual.” Asri berkata, “Kalau aku pembual, maka Rendra jujur.” Tomi berkata, “Kalau Rendra jujur, maka Asri pembual.” Susun topi mereka, lalu periksa.',
      tekaTeki: 'u2.rendra-asri-tomi',
      ucapan: { rendra: 'Asri pembual.', asri: 'Kalau aku pembual, maka Rendra jujur.', tomi: 'Kalau Rendra jujur, maka Asri pembual.' },
      pesanBenar: 'Tepat! Kedua janji itu benar karena syaratnya tidak terjadi, seperti janji Bu Ratna di hari cerah.',
      petunjuk: 'Andaikan Asri Pembual. Apa yang dituntut janjinya, dan apakah itu cocok dengan ucapan Rendra?',
    },
    {
      kind: 'pg',
      id: 'jp12-kapan-dilanggar',
      judul: 'Kapan dilanggar?',
      prompt: 'Kapan janji “Kalau A, maka B” dilanggar?',
      opsi: [
        { id: 'a-tidak-b', teks: 'Kalau A terjadi dan B tidak terjadi', benar: true },
        {
          id: 'b-tidak-a',
          teks: 'Kalau B terjadi tapi A tidak terjadi',
          benar: false,
          umpanBalik: 'Itu seperti Bu Ratna membawa payung di hari cerah. Janjinya tidak bicara tentang hari tanpa A.',
          miskonsepsi: 'mis.implikasi-dibaca-dua-arah',
        },
        { id: 'a-tidak', teks: 'Kalau A tidak terjadi', benar: false, umpanBalik: 'Kalau A tidak terjadi, janjinya tidak menuntut apa-apa, seperti janji naga.' },
        { id: 'dua-tidak', teks: 'Kalau A dan B dua-duanya tidak terjadi', benar: false, umpanBalik: 'Hari cerah tanpa payung adalah contohnya: tidak ada yang dijanjikan, tidak ada yang dilanggar.' },
      ],
    },
    {
      kind: 'pg',
      id: 'jp12-surat-dika',
      judul: 'Surat ke bulan',
      prompt: 'Dika berkata, “Kalau aku bisa terbang, aku akan mengantar surat ini ke bulan.” Dika tidak bisa terbang. Apakah janjinya dilanggar?',
      opsi: [
        { id: 'tidak', teks: 'Tidak. Syaratnya tidak terjadi, jadi tidak ada yang bisa dilanggar.', benar: true },
        {
          id: 'ya',
          teks: 'Ya, karena suratnya tidak sampai ke bulan.',
          benar: false,
          umpanBalik: 'Surat itu memang tidak sampai, tapi Dika hanya menjanjikannya untuk kalau ia bisa terbang. Sama seperti janji naga Bu Ratna.',
          miskonsepsi: 'mis.implikasi-sebagai-dan',
        },
        { id: 'bukan-janji', teks: 'Kalimat seperti ini bukan janji, jadi tidak bisa dinilai.', benar: false, umpanBalik: 'Kalimatnya aneh, tapi tetap bisa benar atau salah. Aturannya sama dengan janji payung.' },
        { id: 'tunggu', teks: 'Belum bisa diketahui sampai Dika bisa terbang.', benar: false, umpanBalik: 'Kita sudah tahu sekarang bahwa Dika tidak bisa terbang. Janji yang syaratnya tidak terjadi tidak pernah dilanggar.' },
      ],
    },
  ],

  explanation:
    'Janji “kalau A, maka B” hanya dilanggar ketika A terjadi dan B tidak. Dalam semua keadaan lain, janji itu ditepati, termasuk ketika A tidak terjadi sama sekali. Aturan ini membuat janji yang syaratnya tidak pernah terjadi, seperti janji naga, otomatis benar. Di pulau, aturan yang sama membuka topi orang yang berjanji tentang dirinya sendiri. Di lesson berikutnya, para warga mulai berbicara tentang kelompok: semua, ada, dan tepat satu.',

  /** Tebakan peraga: hanya hari hujan tanpa payung (04 #12, cek judul). */
  jawabanTebakan: ['ingkar', 'tanpa payung', 'broken', 'without an umbrella'],
} as const satisfies KontenLessonLogika

export type KontenJP12 = typeof lessonJP12
