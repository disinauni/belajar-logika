import { atau, atom, dan, jika, syss, tidak } from '../../lib/formula.js'
import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #24 (log.JP24) "Membalik Janji" (05 #24). Janji payung Bu Ratna
 * dari #12 (05 D1: Bu Ratna, bukan Lutfi). Atom 'hujan', 'payung' (#24)
 * dan 'buka', 'nyala' (janji Kak Wening, latihan).
 */
const H = atom('hujan')
const Y = atom('payung')
export const JANJI_24 = {
  asli: jika(H, Y),
  dibalik: jika(Y, H),
  ditidakkan: jika(tidak(H), tidak(Y)),
  'dibalik-ditidakkan': jika(tidak(Y), tidak(H)),
}

const B = atom('buka')
const N = atom('nyala')
/** Janji Kak Wening dan kalimat L1 (diuji mesin di tes unit). */
export const WENING_24 = {
  janji: jika(B, N),
  b1: jika(tidak(N), tidak(B)),
  b2: jika(N, B),
  b3: jika(tidak(B), tidak(N)),
  b4: atau(tidak(B), N),
  b5: dan(B, tidak(N)),
}
/** L3: hari tempat janji Wening dan kalimat dibaliknya berbeda. */
export const PEMBEDA_24 = tidak(syss(jika(B, N), jika(N, B)))

const B23 = 'Ini janji yang dibalik (atau ditidakkan). Bayangkan toko tutup tapi lampunya dibiarkan menyala: janji Kak Wening tidak dilanggar, kalimat ini dilanggar.'
const KEDUA_DITEPATI = 'Di hari “{kartu}”, kedua kalimat sama-sama ditepati.'
const SATU_LAGI = 'Ada satu hari lagi. Periksa kedua kalimat di setiap baris, satu per satu.'

export const lessonJP24 = {
  node: 'log.JP24',
  title: 'Membalik Janji',
  judulLatihan: 'Latihan: Janji yang Dibalik',
  description: 'Satu janji, empat cara mengucapkannya.',
  pengait: 'Bu Ratna kembali dengan janjinya: “Kalau hujan, aku bawa payung.” Janji itu bisa dibalik dan ditidakkan. Hasilnya empat kalimat. Mana yang masih janji yang sama?',

  peraga: {
    label: 'Peraga: Empat Kartu Janji',
    namaRatna: 'Bu Ratna',
    tebakTanya: 'Kalimat mana yang berkata hal yang sama dengan janji Bu Ratna?',
    opsiTebakan: [
      { id: 'dibalik', teks: '“Kalau aku bawa payung, berarti hujan.”' },
      { id: 'ditidakkan', teks: '“Kalau tidak hujan, aku tidak bawa payung.”' },
      { id: 'dibalik-ditidakkan', teks: '“Kalau aku tidak bawa payung, berarti tidak hujan.”' },
      { id: 'semua', teks: 'Ketiganya sama saja' },
    ],
    umpanBalikTebakan: {
      dibalik:
        'Banyak orang membaca janji ke dua arah. Bandingkan hari cerah ketika Bu Ratna tetap bawa payung: janji asli tidak dilanggar (tidak ada janji untuk hari cerah), tapi kalimat ini dilanggar.',
      ditidakkan:
        'Terdengar seperti pasangan yang adil, tapi Bu Ratna tidak pernah menjanjikan apa pun untuk hari cerah. Di hari cerah dengan payung, kalimat ini dilanggar, janji aslinya tidak.',
      semua: 'Ketiganya memang terbuat dari kata yang sama. Tapi coba bandingkan satu per satu dengan janji asli: hanya satu yang kembar.',
      'dibalik-ditidakkan': 'Tepat.',
    },
    tepat: 'Tebakanmu tepat.',
    meleset: 'Tebakanmu meleset.',
    pemicu: 'Ketuk dua kartu untuk membandingkannya hari demi hari. Ingat #12: janji hanya dilanggar kalau hujan dan tidak ada payung.',
    kalimat: {
      asli: 'Kalau hujan, aku bawa payung.',
      dibalik: 'Kalau aku bawa payung, berarti hujan.',
      ditidakkan: 'Kalau tidak hujan, aku tidak bawa payung.',
      'dibalik-ditidakkan': 'Kalau aku tidak bawa payung, berarti tidak hujan.',
    },
    kolom: {
      asli: 'asli',
      dibalik: 'dibalik',
      ditidakkan: 'ditidakkan',
      'dibalik-ditidakkan': 'dibalik + ditidakkan',
    },
    ditepati: 'ditepati',
    dilanggar: 'dilanggar',
    kembar: 'kembar',
    tidakKembar: 'tidak kembar',
    hujan: 'hujan',
    cerah: 'cerah',
    payung: 'payung',
    tanpaPayung: 'tanpa payung',
    hari: 'hari',
    labelTabel: 'Empat hari dari #12',
    pilihDua: 'Ketuk satu kartu lagi untuk membandingkan.',
    ariaBanding: 'Kalimat {a} dan kalimat {b}: {status}.',
    ariaBeda: 'Berbeda di hari {hari}.',
    dan: 'dan',
  },

  sesudahPeraga: [
    'Dari tiga kalimat, hanya satu yang setara (alat setara dari #23) dengan janji Bu Ratna: “Kalau aku tidak bawa payung, berarti tidak hujan.” Masuk akal: kalau Bu Ratna terlihat tanpa payung, dan janjinya ditepati, hari itu pasti tidak hujan.',
    'Kalimat yang hanya dibalik (“kalau bawa payung, berarti hujan”) tidak setara. Di hari cerah, Bu Ratna boleh bawa payung tanpa melanggar apa pun, karena janji dari #12 hanya berbicara tentang hari hujan. Kalimat yang dibalik justru melarangnya.',
    'Kalimat yang dibalik dan ditidakkan disebut kontrapositif. Ia selalu setara dengan janji aslinya. Kamu sudah memakainya di #18 tanpa nama: “Kalau Lina merah, maka Rudi hijau. Rudi tidak bisa hijau, jadi Lina tidak merah.” Itu kontrapositif, dipakai sebagai langkah mundur.',
    'Satu kejutan kecil: dua kalimat yang tidak setara dengan janji asli ternyata setara satu sama lain.',
  ],

  latihan: [
    {
      kind: 'cocok',
      id: 'jp24-janji-wening',
      judul: 'Satu: janji Kak Wening',
      prompt: 'Kak Wening menjaga toko kelontong dan berkata, “Kalau tokonya buka, lampunya menyala.” Golongkan setiap kalimat: sama dengan janji itu, atau tidak.',
      golongan: [
        { id: 'sama', teks: 'Sama dengan janji' },
        { id: 'tidak', teks: 'Tidak sama' },
      ],
      butir: [
        { id: 'b1', teks: 'Kalau lampunya tidak menyala, tokonya tidak buka.', kunci: 'sama', umpanBalik: { tidak: 'Ini kontrapositif: dibalik dan ditidakkan. Ia dilanggar di hari yang sama persis dengan janji asli: toko buka, lampu mati.' } },
        { id: 'b2', teks: 'Kalau lampunya menyala, tokonya buka.', kunci: 'tidak', umpanBalik: { sama: B23 } },
        { id: 'b3', teks: 'Kalau tokonya tidak buka, lampunya tidak menyala.', kunci: 'tidak', umpanBalik: { sama: B23 } },
        { id: 'b4', teks: 'Tokonya tidak buka, atau lampunya menyala.', kunci: 'sama', umpanBalik: { tidak: 'Kalimat “atau” ini hanya salah kalau toko buka dan lampu mati. Itu satu-satunya hari janji Kak Wening dilanggar (#12).' } },
        { id: 'b5', teks: 'Tokonya buka dan lampunya tidak menyala.', kunci: 'tidak', umpanBalik: { sama: 'Ini justru gambaran janji yang dilanggar. Kalimat ini benar tepat ketika janjinya salah.' } },
      ],
    },
    {
      kind: 'pg',
      id: 'jp24-jalan-basah',
      judul: 'Dua: jalan basah',
      prompt: 'Benar bahwa: kalau hujan, jalan di depan rumah basah. Pagi ini jalan itu basah. Bisakah disimpulkan tadi hujan?',
      opsi: [
        {
          id: 'pasti-hujan',
          teks: 'Ya, pasti tadi hujan',
          benar: false,
          miskonsepsi: 'mis.implikasi-dibaca-dua-arah',
          umpanBalik:
            'Itu membaca janji dari belakang ke depan, seperti kalimat “dibalik” di peraga. Ada dunia yang cocok dengan kedua fakta tapi tanpa hujan: tetangga menyiram tanaman. Satu dunia seperti itu cukup.',
        },
        { id: 'belum-tentu', teks: 'Belum tentu: jalan bisa basah karena hal lain', benar: true },
        { id: 'pasti-tidak', teks: 'Pasti tidak hujan', benar: false, umpanBalik: 'Jalan basah juga cocok dengan dunia yang hujan. Kita tidak bisa menyingkirkan hujan.' },
      ],
    },
    {
      kind: 'pilih-dunia',
      id: 'jp24-hari-pembeda',
      judul: 'Tiga: hari pembeda',
      prompt: 'Ketuk semua baris tempat janji Kak Wening dan kalimat “Kalau lampunya menyala, tokonya buka” memberi hasil berbeda.',
      ruang: { atom: ['buka', 'nyala'], tampil: 'baris' },
      formula: PEMBEDA_24,
      labelAtom: { buka: 'toko buka', nyala: 'lampu menyala' },
      umpanBalikKartu: { TT: KEDUA_DITEPATI, FF: KEDUA_DITEPATI, TF: SATU_LAGI, FT: SATU_LAGI },
      petunjuk: 'Untuk setiap baris, tanyakan dua hal: apakah janji Kak Wening dilanggar di sini? Apakah kalimat kedua dilanggar di sini?',
    },
  ],

  explanation:
    'Janji “kalau A maka B” hanya punya satu kembaran di antara bentuk-bentuk baliknya: “kalau tidak B, maka tidak A”. Membaca janji dari belakang ke depan adalah kekeliruan yang sangat umum, dan tabel menunjukkan hari tempat ia gagal. Di lesson berikutnya kamu bertemu tiga kalimat yang lebih aneh lagi: kalimat yang tidak butuh dunia apa pun untuk menentukan nilainya.',

  /** Tebakan peraga: kalimat dibalik-ditidakkan (kontrapositif). */
  jawabanTebakan: ['kontrapositif', 'ditidakkan', 'tidak bawa payung'],
} as const satisfies KontenLessonLogika

export type KontenJP24 = typeof lessonJP24
