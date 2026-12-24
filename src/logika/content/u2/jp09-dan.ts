import type { KontenLessonLogika } from '../../lib/konten-tipe.js'
import { dan, tidak } from '../../lib/formula.js'
import { jujur } from '../../lib/pulau.js'

/**
 * Lesson #9 (log.JP09) "Kata “Dan”" (04 #9). Peraga: dua sakelar seri,
 * satu lampu, dan rak empat dunia (L-10). Kalimat "A dan B" hanya benar
 * kalau kedua bagiannya benar; Pembual boleh benar di separuh kalimat.
 */
export const lessonJP09 = {
  node: 'log.JP09',
  title: 'Kata “Dan”',
  judulLatihan: 'Latihan kata “dan”',
  description: 'Kapan kalimat bersambung “dan” menjadi salah?',
  pengait: 'Tasya menyambung dua kalimat dengan satu kata: “Aku pembual dan Rara jujur.” Dua saklar dan satu lampu akan menunjukkan kapan sambungan seperti itu benar.',

  ucapan: { tasya: 'Aku pembual dan Rara jujur.' },

  peraga: {
    label: 'Peraga: Dua Saklar, Satu Lampu',
    pemicu: 'Dari empat kartu dunia, di berapa kartu kalimat Tasya salah?',
    opsiAngka: [1, 2, 3, 4],
    umpanBalikTebakan: {
      '1': 'Hampir semua orang menebak begitu dulu: kalimat “A dan B” terasa salah hanya kalau dua-duanya salah. Padahal satu bagian yang salah sudah cukup memadamkan lampu.',
      '2': 'Kamu mungkin menghitung kartu tempat tepat satu bagian salah, tapi lupa kartu tempat dua-duanya salah. Lampu juga padam di sana.',
      '3': 'Tepat. Lampu hanya menyala di satu kartu: Tasya Pembual dan Rara Jujur.',
      '4': 'Lampu memang sering padam, tapi tidak selalu. Ada satu kartu tempat kedua saklar tertutup.',
    },
    tepat: 'Tebakanmu tepat: kalimat Tasya salah di {n} kartu.',
    meleset: 'Ternyata kalimat Tasya salah di {n} kartu.',
    tebakDulu: 'Tebak dulu. Topi bisa diketuk sesudah tebakanmu terkunci.',
    ketukTopi: 'Ketuk topi Tasya dan Rara. Coba keempat susunan, lalu saring.',
    bagian1: 'Tasya pembual',
    bagian2: 'Rara jujur',
    lampu: 'kalimat Tasya benar',
    tertutup: 'tertutup',
    terbuka: 'terbuka',
    belum: 'belum',
    nyala: 'MENYALA',
    padam: 'PADAM',
    labelRangkaian: 'Rangkaian: saklar “{b1}” {s1}, saklar “{b2}” {s2}, lampu {lampu}.',
    judulRak: 'Empat kartu dunia',
    dikunjungi: 'sudah dicoba',
    saring: 'Saring semua kartu',
    sisaSatu: 'Hanya satu kartu bertahan: {solusi}. Saklar pertama tertutup (bagian pertama benar), saklar kedua terbuka.',
    liveSusunan: '{dunia}. Bagian pertama {b1}, bagian kedua {b2}. Lampu {lampu}: kalimat Tasya {nilai}, jadi {cocok}.',
    kataBenar: 'benar',
    kataSalah: 'salah',
    cocokJenis: 'cocok dengan topi Tasya',
    tidakCocokJenis: 'tidak cocok dengan topi Tasya',
    liveSaring: 'Kartu disaring: 3 jatuh, 1 bertahan.',
  },

  sesudahPeraga: [
    'Kalimat yang disambung “dan” hanya benar kalau kedua bagiannya benar, seperti lampu yang hanya menyala kalau kedua saklar tertutup. Satu bagian salah sudah cukup memadamkannya.',
    'Karena itu Pembual yang berkata “A dan B” tidak harus salah di kedua bagian. Tasya justru benar di bagian pertama: ia memang Pembual. Kebohongannya ada di bagian kedua, jadi Rara ternyata Pembual juga.',
    'Kebalikan dari “A dan B” bukan “tidak A dan tidak B”, tetapi “tidak A, atau tidak B, atau dua-duanya”. Ini alat “tidak” dari Kata “Tidak”, dipakai pada kalimat bersambung.',
  ],

  latihan: [
    {
      kind: 'susun-topi',
      id: 'jp09-galih-nia-theo',
      judul: 'Satu bagian sudah cukup',
      prompt: 'Galih berkata, “Nia dan Theo dua-duanya jujur.” Nia berkata, “Galih jujur.” Theo berkata, “Galih dan Nia dua-duanya pembual.” Susun topi mereka, lalu periksa.',
      tekaTeki: 'u2.galih-nia-theo',
      ucapan: { galih: 'Nia dan Theo dua-duanya jujur.', nia: 'Galih jujur.', theo: 'Galih dan Nia dua-duanya pembual.' },
      pesanBenar: 'Tepat! Kalimat Galih salah hanya di satu bagian, dan itu cukup.',
      petunjuk: 'Andaikan Galih Jujur, lalu ikuti ucapan Nia dan Theo.',
    },
    {
      kind: 'pg',
      id: 'jp09-tetapi',
      judul: 'Kata “tetapi”',
      prompt: 'Seorang warga berkata, “Aku lapar, tetapi aku tidak mau makan.” Kapan kalimat ini benar?',
      opsi: [
        { id: 'keduanya', teks: 'Kalau ia lapar dan ia tidak mau makan', benar: true },
        {
          id: 'belakang',
          teks: 'Kalau ia tidak mau makan; bagian sebelum “tetapi” tidak dihitung',
          benar: false,
          umpanBalik: '“Tetapi” memang memberi kesan bahwa bagian kedua lebih penting. Tapi soal benar atau salah, “tetapi” bekerja persis seperti “dan”: kedua bagian harus benar.',
          miskonsepsi: 'mis.tetapi-membatalkan',
        },
        { id: 'salah-satu', teks: 'Kalau salah satu bagiannya benar', benar: false, umpanBalik: 'Itu cara kerja “atau”, bukan “dan”. “Tetapi” menyambung dua hal yang keduanya diakui benar.' },
        {
          id: 'tak-mungkin',
          teks: 'Tidak pernah, karena dua bagian itu bertentangan',
          benar: false,
          umpanBalik: 'Terasa janggal, tapi bisa terjadi: orang bisa lapar dan tetap tidak mau makan, misalnya karena makanannya belum matang. “Tetapi” hanya menandai kejutan, bukan pertentangan.',
        },
      ],
    },
    {
      kind: 'pilih-dunia',
      id: 'jp09-kapan-salah',
      judul: 'Kapan “dan” salah?',
      prompt: 'Ketuk semua kartu tempat kalimat “Hamid dan Inge dua-duanya jujur” salah.',
      ruang: { atom: ['hamid', 'inge', 'joni'] },
      formula: tidak(dan(jujur('hamid'), jujur('inge'))),
      umpanBalik: {
        terlewat: 'Kartu tempat Hamid dan Inge sama-sama Pembual memang membuat kalimat itu salah. Tapi satu bagian salah sudah cukup.',
      },
      umpanBalikKartu: {
        JJJ: 'Di kartu ini Hamid dan Inge dua-duanya Jujur, jadi kalimatnya benar.',
        JJP: 'Di kartu ini Hamid dan Inge dua-duanya Jujur, jadi kalimatnya benar.',
      },
      petunjuk: 'Topi Joni tidak disebut dalam kalimat. Dua kartu yang hanya berbeda topi Joni harus diperlakukan sama.',
    },
    {
      kind: 'pg',
      id: 'jp09-kenapa-tasya',
      judul: 'Kenapa Tasya tetap Pembual?',
      prompt: 'Tasya Pembual, padahal bagian pertama kalimatnya, “aku pembual”, benar. Kenapa itu tidak melanggar aturan pulau?',
      opsi: [
        { id: 'utuh', teks: 'Aturan pulau menilai kalimat utuh, dan kalimat utuh Tasya salah karena bagian keduanya salah', benar: true },
        { id: 'pertama', teks: 'Karena hanya bagian pertama yang dinilai', benar: false, umpanBalik: 'Kalau hanya bagian pertama yang dinilai, Pembual tidak boleh mengucapkan “aku pembual” sama sekali. Yang dinilai adalah seluruh kalimat.' },
        {
          id: 'pengakuan',
          teks: 'Karena pengakuan tentang diri sendiri tidak dihitung',
          benar: false,
          umpanBalik: 'Kalimat tentang diri sendiri tetap dihitung, seperti “Aku pembual” milik Citra di lesson pertama.',
          miskonsepsi: 'mis.kalimat-diri-terlarang',
        },
        {
          id: 'boleh',
          teks: 'Karena Pembual boleh sesekali berkata benar',
          benar: false,
          umpanBalik: 'Di pulau ini Pembual tidak pernah mengucapkan kalimat yang benar. Yang perlu diperiksa adalah apakah kalimat Tasya secara utuh benar atau salah.',
        },
      ],
    },
  ],

  explanation:
    'Kata “dan” membuat kalimat hanya benar kalau semua bagiannya benar. Akibatnya, kalimat “dan” mudah dibuat salah: satu bagian yang salah sudah cukup. Itulah sebabnya Pembual bisa menyelipkan kebenaran di dalam kalimatnya, asal ada satu bagian yang salah. Kata “tetapi” dan “meskipun” bekerja seperti “dan” dalam soal benar dan salah. Di lesson berikutnya giliran “atau”, kata yang ternyata punya dua arti dalam percakapan sehari-hari.',

  /** Tebakan peraga: 3 kartu (04 #9, cek judul). */
  jawabanTebakan: ['3', 'tiga', 'three'],
} as const satisfies KontenLessonLogika

export type KontenJP09 = typeof lessonJP09
