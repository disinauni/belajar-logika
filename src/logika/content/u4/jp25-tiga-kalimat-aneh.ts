import { atau, dan, jika, tidak } from '../../lib/formula.js'
import type { KontenLessonLogika } from '../../lib/konten-tipe.js'
import { jujur as J, pembual as P, sejenis } from '../../lib/pulau.js'

/**
 * Lesson #25 (log.JP25) "Tiga Kalimat Aneh" (05 #25). Febri sendirian,
 * tiga kartu (teka-teki `u4.febri-1/2/3`). Tomi/Sinta naskah diganti
 * Ikhsan/Martha (bentrok dengan #12 dan #6). Butir c5 L1 diubah menjadi
 * "Tidak benar bahwa Martha jujur, dan tidak benar bahwa Martha pembual":
 * pembaca kalimat fondasi mengikat "tidak benar bahwa" ke satu klausa,
 * jadi bunyi naskah terbaca kontingen.
 */
const i = 'ikhsan'
const m = 'martha'
/** L1: formula butir (kunci dihitung jenisFormula di tes unit). */
export const FORMULA_25_L1 = {
  c1: atau(J(i), P(i)),
  c2: dan(J(m), P(m)),
  c3: jika(J(i), J(i)),
  c4: dan(J(i), P(m)),
  c5: dan(tidak(J(m)), tidak(P(m))),
  c6: jika(J(i), J(m)),
}
/** L3: formula kolom tabel (tahap khusus PGKolom). */
export const FORMULA_25_L3 = {
  atau: atau(J(i), J(m)),
  'jika-dan': jika(dan(J(i), J(m)), J(i)),
  dan: dan(J(i), J(m)),
  sejenis: sejenis(i, m),
}

const tidakSelalu = (k: string, nilai: 'benar' | 'salah', dunia: string) =>
  `“${k}” ${nilai} di dunia ${dunia}, jadi tidak selalu ${nilai === 'benar' ? 'salah' : 'benar'}.`
const C1 = 'Ikhsan jujur atau Ikhsan pembual'
const C2 = 'Martha jujur dan Martha pembual'
const C3 = 'Kalau Ikhsan jujur, maka Ikhsan jujur'
const C4 = 'Ikhsan jujur dan Martha pembual'
const C5 = 'Tidak benar bahwa Martha jujur, dan tidak benar bahwa Martha pembual'
const C6 = 'Kalau Ikhsan jujur, maka Martha jujur'
const C5_KHUSUS = 'Kalau Martha jujur, bagian pertama salah. Kalau Martha pembual, bagian kedua salah. Selalu ada bagian yang salah, jadi kalimat “dan” ini selalu salah.'
const KOLOM_SALAH = 'Kolom ini salah di baris {n}. Satu baris merah cukup.'

export const lessonJP25 = {
  node: 'log.JP25',
  title: 'Tiga Kalimat Aneh',
  judulLatihan: 'Latihan: Selalu, Tidak Pernah, Tergantung',
  description: 'Satu warga, tiga kalimat.',
  pengait: 'Febri tinggal sendirian di pulau kecil. Ia punya tiga kalimat untuk diucapkan. Satu demi satu, coba tebak: siapa yang bisa mengucapkannya?',

  peraga: {
    label: 'Peraga: Tiga Kartu Febri',
    pemicu: 'Sebelum Febri mengucapkan sebuah kartu, tebak dulu siapa yang bisa mengucapkannya.',
    tebakTanya: 'Siapa yang bisa mengucapkan kartu {n}?',
    opsiTebakan: [
      { id: 'jujur', teks: 'Hanya Jujur' },
      { id: 'pembual', teks: 'Hanya Pembual' },
      { id: 'dua', teks: 'Dua-duanya' },
      { id: 'tak-seorang', teks: 'Tak seorang pun' },
    ],
    umpanBalikPerKartu: {
      K1: {
        dua: 'Wajar, kalimat ini terdengar aman untuk siapa saja. Justru karena terlalu aman: isinya selalu benar, dan Pembual tidak boleh berkata benar.',
        pembual: 'Kalimat ini benar apa pun topinya, jadi Pembual tidak boleh mengucapkannya.',
        'tak-seorang': 'Coba topi Jujur: kalimatnya benar, dan Jujur memang harus berkata benar. Cocok.',
        jujur: 'Tepat.',
      },
      K2: {
        'tak-seorang':
          'Hampir semua orang menebak begitu: kalimat yang mustahil, jadi tak ada yang bisa mengucapkannya. Tapi Pembual justru harus berkata salah, dan kalimat ini selalu salah. Cocok untuk Pembual.',
        jujur: 'Kalimat ini salah apa pun topinya: tidak ada yang bisa jujur dan pembual sekaligus. Jujur tidak boleh berkata salah.',
        dua: 'Coba topi Jujur: kalimatnya salah, padahal Jujur harus berkata benar. Tidak cocok.',
        pembual: 'Tepat.',
      },
      K3: {
        pembual: 'Kedengarannya jujur sekali: seorang pembual mengaku pembual. Tapi kalau Febri Pembual, kalimatnya benar, dan Pembual tidak boleh berkata benar.',
        jujur: 'Kalau Febri Jujur, kalimat “aku pembual” salah. Jujur tidak boleh berkata salah.',
        dua: 'Coba kedua topi: di topi Jujur kalimatnya salah, di topi Pembual kalimatnya benar. Keduanya tidak cocok.',
        'tak-seorang': 'Tepat. Ini kalimat Citra dari #1.',
      },
    },
    kartu: {
      K1: 'Aku jujur atau aku pembual.',
      K2: 'Aku jujur dan aku pembual.',
      K3: 'Aku pembual.',
    },
    kartuKe: 'Kartu {n}',
    ucapkan: 'Ucapkan',
    isiKalimat: 'isi kalimat',
    cocokTopi: 'cocok dengan topi',
    teksBenar: 'benar',
    teksSalah: 'salah',
    duniaJujur: 'Febri Jujur',
    duniaPembual: 'Febri Pembual',
    putusan: {
      jujur: 'Hanya Jujur yang bisa mengucapkannya.',
      pembual: 'Hanya Pembual yang bisa mengucapkannya.',
      dua: 'Dua-duanya bisa mengucapkannya.',
      'tak-seorang': 'Tak seorang pun bisa mengucapkannya.',
    },
    tepat: 'Tebakanmu tepat.',
    meleset: 'Tebakanmu meleset.',
    aria: 'Kartu {n}. Kalau Febri Jujur: {j}. Kalau Febri Pembual: {p}. {putusan}',
    ariaDunia: 'isi kalimat {isi}, {cocok} cocok',
    ya: 'ya',
    tidak: 'tidak',
    kolomSelalu: {
      prompt: 'Tabel empat baris untuk Ikhsan dan Martha punya empat kolom kalimat. Kolom mana yang benar di keempat barisnya?',
      labelTabel: 'Tabel Ikhsan dan Martha',
      teksBenar: 'benar',
      teksSalah: 'salah',
      opsi: [
        { id: 'atau', kolom: 'A', teks: 'Ikhsan jujur atau Martha jujur', benar: false, umpanBalik: KOLOM_SALAH.replace('{n}', '4') },
        { id: 'jika-dan', kolom: 'B', teks: 'Kalau Ikhsan dan Martha sama-sama jujur, maka Ikhsan jujur', benar: true },
        { id: 'dan', kolom: 'C', teks: 'Ikhsan dan Martha sama-sama jujur', benar: false, umpanBalik: KOLOM_SALAH.replace('{n}', '2') },
        { id: 'sejenis', kolom: 'D', teks: 'Ikhsan dan Martha sejenis', benar: false, umpanBalik: KOLOM_SALAH.replace('{n}', '2') },
      ],
    },
  },

  sesudahPeraga: [
    'Kalimat pertama isinya selalu benar, apa pun dunianya. Karena itu hanya Jujur yang boleh mengucapkannya. Kalimat seperti ini disebut tautologi.',
    'Kalimat kedua isinya selalu salah. Karena itu hanya Pembual yang boleh mengucapkannya. Kalimat seperti ini disebut kontradiksi. Anehnya, kalimat yang mustahil benar justru bisa diucapkan.',
    'Kalimat ketiga lain cerita. Isinya tergantung dunia: salah kalau Febri Jujur, benar kalau Febri Pembual. Kalimat seperti ini disebut kontingen. Isinya biasa saja, tapi tak seorang pun bisa mengucapkannya, karena di setiap dunia isinya bertabrakan dengan topi pengucapnya.',
    'Jadi ada dua hal yang berbeda. Isi yang mustahil benar (kalimat kedua) dan ucapan yang mustahil diucapkan (kalimat ketiga) bukan benda yang sama. Yang pertama soal kalimatnya saja. Yang kedua soal kalimat bersama pengucapnya. Ini juga menjelaskan Citra dan Dewi dari #1, dan tiga nasib dari #6.',
  ],

  latihan: [
    {
      kind: 'cocok',
      id: 'jp25-selalu-tergantung',
      judul: 'Satu: selalu, tidak pernah, tergantung',
      prompt: 'Golongkan isi setiap kalimat. Tidak ada yang mengucapkannya; lihat isinya saja.',
      golongan: [
        { id: 'tautologi', teks: 'Selalu benar' },
        { id: 'kontradiksi', teks: 'Selalu salah' },
        { id: 'kontingensi', teks: 'Tergantung dunia' },
      ],
      butir: [
        {
          id: 'c1',
          teks: C1,
          kunci: 'tautologi',
          umpanBalik: {
            kontradiksi: tidakSelalu(C1, 'benar', 'Ikhsan Jujur'),
            kontingensi: 'Coba kedua dunia: kalau Ikhsan jujur, bagian pertama benar; kalau Ikhsan pembual, bagian kedua benar. Selalu benar.',
          },
        },
        {
          id: 'c2',
          teks: C2,
          kunci: 'kontradiksi',
          umpanBalik: {
            tautologi: tidakSelalu(C2, 'salah', 'Martha Jujur'),
            kontingensi: 'Tidak ada dunia tempat Martha jujur dan pembual sekaligus. Selalu salah.',
          },
        },
        {
          id: 'c3',
          teks: C3,
          kunci: 'tautologi',
          umpanBalik: {
            kontradiksi: tidakSelalu(C3, 'benar', 'Ikhsan Jujur'),
            kontingensi:
              'Coba semua dunia: kalau Ikhsan jujur, akibatnya terjadi; kalau Ikhsan pembual, syaratnya tidak terjadi, jadi janji tidak dilanggar (#12). Selalu benar.',
          },
        },
        {
          id: 'c4',
          teks: C4,
          kunci: 'kontingensi',
          umpanBalik: {
            tautologi: tidakSelalu(C4, 'salah', 'Ikhsan Jujur, Martha Jujur'),
            kontradiksi: tidakSelalu(C4, 'benar', 'Ikhsan Jujur, Martha Pembual'),
          },
        },
        { id: 'c5', teks: C5, kunci: 'kontradiksi', umpanBalik: { tautologi: C5_KHUSUS, kontingensi: C5_KHUSUS } },
        {
          id: 'c6',
          teks: C6,
          kunci: 'kontingensi',
          umpanBalik: {
            tautologi: tidakSelalu(C6, 'salah', 'Ikhsan Jujur, Martha Pembual'),
            kontradiksi: tidakSelalu(C6, 'benar', 'Ikhsan Jujur, Martha Jujur'),
          },
        },
      ],
    },
    {
      kind: 'pg',
      id: 'jp25-kalimat-ucok',
      judul: 'Dua: kalimat Ucok',
      prompt: 'Ucok berkata, “Kalau aku pembual, maka aku jujur.” Siapa yang bisa mengucapkannya?',
      opsi: [
        { id: 'jujur', teks: 'Hanya Jujur', benar: false, umpanBalik: 'Topi Jujur memang cocok. Coba juga topi Pembual: isinya salah, dan Pembual memang harus berkata salah.' },
        { id: 'pembual', teks: 'Hanya Pembual', benar: false, umpanBalik: 'Topi Pembual memang cocok. Coba juga topi Jujur: syarat “aku pembual” tidak terjadi, jadi janjinya tidak dilanggar.' },
        { id: 'dua', teks: 'Dua-duanya', benar: true },
        {
          id: 'tak-seorang',
          teks: 'Tak seorang pun',
          benar: false,
          miskonsepsi: 'mis.kalimat-aneh-pasti-mustahil',
          umpanBalik:
            'Kalimatnya memang terdengar seperti kalimat Citra. Tapi periksa isinya di setiap dunia. Kalau Ucok jujur, syaratnya tidak terjadi, jadi isinya benar. Kalau Ucok pembual, akibatnya tidak terjadi, jadi isinya salah. Cocok di kedua topi.',
        },
      ],
    },
    { kind: 'khusus', id: 'jp25-kolom-selalu', judul: 'Tiga: kolom yang selalu hijau' },
  ],

  explanation:
    'Ada kalimat yang isinya selalu benar, selalu salah, atau tergantung dunia. Di pulau, kalimat yang selalu benar memaksa topi Jujur, dan yang selalu salah memaksa topi Pembual. Ucapan yang tidak bisa diucapkan siapa pun adalah soal lain: isinya bertabrakan dengan pengucapnya. Di lesson berikutnya kamu kembali ke teka-teki bocor, dan menemukan bahwa teka-teki bocor pun bisa memastikan sesuatu.',

  /** Tebakan peraga per kartu: jujur, pembual, tak seorang pun. */
  jawabanTebakan: ['tautologi', 'kontradiksi', 'kontingen', 'tak seorang pun'],
} as const satisfies KontenLessonLogika

export type KontenJP25 = typeof lessonJP25
