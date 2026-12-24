import { atau, dan, tidak } from '../../lib/formula.js'
import type { KontenLessonLogika } from '../../lib/konten-tipe.js'
import { U } from '../../lib/kalimat.js'
import { jujur as J, pembual as P, sejenis } from '../../lib/pulau.js'

/**
 * Lesson #23 (log.JP23) "Dua Kalimat, Satu Penyaring?" (05 #23). Raka dan
 * Tika dari #14 (tokoh Unit 2) tidak bicara: kalimat ditulis di papan,
 * kartu tempat kalimat BENAR tetap berdiri (kesepakatan Unit 4).
 */
export const KALIMAT_23 = {
  A: tidak(dan(J('raka'), J('tika'))),
  B: dan(P('raka'), P('tika')),
  B2: atau(P('raka'), P('tika')),
}

/** Formula PG L1 (diuji mesin di tes unit, tidak dipakai untuk menilai). */
export const PG_23 = {
  sasaran: tidak(atau(J('raka'), J('tika'))),
  opsi: { 'sama-pembual': dan(P('raka'), P('tika')), 'salah-satu': atau(P('raka'), P('tika')), beda: tidak(sejenis('raka', 'tika')) },
}

export const SASARAN_23 = tidak(dan(J('raka'), P('tika')))
export const UBIN_23 = [U.nama('raka'), U.nama('tika'), U.jujur, U.pembual, U.dan, U.atau]

const beda = (w: string) => `Pasangan ini berbeda di dunia ${w}: di sana yang satu benar, yang lain salah.`
const RJ_TP = 'Raka Jujur, Tika Pembual'
const RP_TJ = 'Raka Pembual, Tika Jujur'
const RJ_TJ = 'Raka Jujur, Tika Jujur'
const RP_TP = 'Raka Pembual, Tika Pembual'

export const lessonJP23 = {
  node: 'log.JP23',
  title: 'Dua Kalimat, Satu Penyaring?',
  judulLatihan: 'Latihan: Kalimat Kembar',
  description: 'Dua kalimat yang bunyinya mirip.',
  pengait: 'Dua kalimat tentang Raka dan Tika. Bunyinya mirip, dan kebanyakan orang menganggapnya sama. Lepaskan keduanya bersamaan, dan biarkan kartu yang memutuskan.',

  peraga: {
    label: 'Peraga: Dua Rak Bersanding',
    tebakTanya: 'Kalimat A dan kalimat B: kembar (menyisakan kartu yang sama) atau tidak?',
    opsiTebakan: [
      { id: 'kembar', teks: 'Kembar' },
      { id: 'tidak', teks: 'Tidak kembar' },
    ],
    umpanBalikTebakan: {
      kembar:
        'Hampir semua orang menebak begitu dulu: “tidak” seolah bisa dibagi ke Raka dan ke Tika. Lihat kartu Raka Jujur–Tika Pembual. Di sana kalimat A benar (mereka memang tidak sama-sama jujur), tapi kalimat B salah.',
      tidak: 'Tepat. Satu kartu yang berbeda sudah cukup.',
    },
    tepat: 'Tebakanmu tepat.',
    meleset: 'Tebakanmu meleset.',
    pemicu: 'Kartu tempat kalimat itu benar tetap berdiri. Dua kalimat kembar kalau menyisakan kartu yang sama persis.',
    kalimatA: 'Tidak benar bahwa Raka dan Tika sama-sama jujur.',
    kalimatB: 'Raka dan Tika sama-sama pembual.',
    kalimatB2: 'Paling sedikit satu dari mereka pembual.',
    papanA: 'Kalimat A',
    papanB: 'Kalimat B',
    lepaskan: 'Lepaskan keduanya',
    ganti: 'Ganti kalimat kanan',
    kembar: 'kembar',
    tidakKembar: 'tidak kembar',
    diSiniBeda: 'Kartu bergaris tebal: di sini keduanya berbeda.',
    ariaLepas: 'Kiri: {kiri} kartu berdiri. Kanan: {kanan} kartu berdiri. {status}.',
    ariaBeda: 'Berbeda di kartu {kartu}.',
    dan: 'dan',
  },

  sesudahPeraga: [
    'Kalimat A dan B terdengar sama, tapi menyisakan kartu yang berbeda. Cukup satu kartu: di dunia Raka Jujur dan Tika Pembual, A benar dan B salah. Jadi keduanya bukan penyaring yang sama.',
    'Dua kalimat yang menjatuhkan kartu yang sama persis di setiap dunia disebut setara. A dan B2 (“paling sedikit satu dari mereka pembual”) setara. Untuk membuktikan dua kalimat tidak setara, satu baris pembeda sudah cukup. Untuk membuktikan setara, semua baris harus diperiksa, dan tabel dari #22 melakukannya untukmu.',
    'Kenapa A tidak sama dengan B? Ingat pembual yang berkata “A dan B” di #9: kalimatnya cukup salah di satu bagian. “Tidak benar bahwa Raka dan Tika sama-sama jujur” artinya paling sedikit satu bagian salah, bukan dua-duanya. Kata “tidak” tidak bisa dibagikan begitu saja; ia mengubah “dan” menjadi “atau”.',
  ],

  latihan: [
    {
      kind: 'pg',
      id: 'jp23-kebalikan-atau',
      judul: 'Satu: kebalikan “atau”',
      prompt: 'Kalimat mana yang setara dengan “Tidak benar bahwa Raka atau Tika jujur”?',
      opsi: [
        { id: 'sama-pembual', teks: 'Raka dan Tika sama-sama pembual', benar: true },
        {
          id: 'salah-satu',
          teks: 'Raka pembual atau Tika pembual',
          benar: false,
          miskonsepsi: 'mis.ilusi-linearitas',
          umpanBalik:
            'Ini cermin tebakan di peraga: “tidak” dibagikan tanpa mengubah “atau”. Lihat dunia Raka Jujur–Tika Pembual: Raka jujur, jadi kalimat asli salah, tapi “Raka pembual atau Tika pembual” benar.',
        },
        {
          id: 'beda',
          teks: 'Raka dan Tika beda jenis',
          benar: false,
          umpanBalik: 'Di dunia Raka Jujur–Tika Pembual, mereka beda jenis, jadi kalimat ini benar. Tapi kalimat aslinya salah di sana, karena Raka jujur.',
        },
      ],
    },
    {
      kind: 'cocok',
      id: 'jp23-pasangan-kembar',
      judul: 'Dua: pasangkan yang kembar',
      prompt: 'Pasangkan setiap kalimat di kiri dengan kalimat yang setara di kanan. Satu kalimat kanan tidak punya pasangan.',
      golongan: [
        { id: 'sejenis', teks: 'Raka dan Tika sejenis' },
        { id: 'tidak-sama-pembual', teks: 'Tidak benar bahwa Raka dan Tika sama-sama pembual' },
        { id: 'raka-jujur', teks: 'Raka jujur' },
        { id: 'tidak-raka-atau-tika', teks: 'Tidak benar bahwa Raka atau Tika jujur' },
        { id: 'sama-jujur', teks: 'Raka dan Tika sama-sama jujur' },
      ],
      butir: [
        {
          id: 'k1',
          teks: 'Tidak benar bahwa Raka dan Tika beda jenis',
          kunci: 'sejenis',
          umpanBalik: { 'tidak-sama-pembual': beda(RJ_TP), 'raka-jujur': beda(RJ_TP), 'tidak-raka-atau-tika': beda(RJ_TJ), 'sama-jujur': beda(RP_TP) },
        },
        {
          id: 'k2',
          teks: 'Raka jujur atau Tika jujur',
          kunci: 'tidak-sama-pembual',
          umpanBalik: {
            sejenis: beda(RJ_TP),
            'raka-jujur': beda(RP_TJ),
            'tidak-raka-atau-tika': beda(RJ_TJ),
            'sama-jujur': '“Atau” dari #10 longgar: cukup salah satu yang jujur, tidak harus dua-duanya.',
          },
        },
        {
          id: 'k3',
          teks: 'Tidak benar bahwa Raka pembual',
          kunci: 'raka-jujur',
          umpanBalik: { sejenis: beda(RJ_TP), 'tidak-sama-pembual': beda(RP_TJ), 'tidak-raka-atau-tika': beda(RJ_TJ), 'sama-jujur': beda(RJ_TP) },
        },
        {
          id: 'k4',
          teks: 'Raka dan Tika sama-sama pembual',
          kunci: 'tidak-raka-atau-tika',
          umpanBalik: { sejenis: beda(RJ_TJ), 'tidak-sama-pembual': beda(RJ_TJ), 'raka-jujur': beda(RJ_TJ), 'sama-jujur': beda(RJ_TJ) },
        },
      ],
    },
    {
      kind: 'susun-kalimat',
      id: 'jp23-tanpa-tidak-benar',
      judul: 'Tiga: tanpa “tidak benar bahwa”',
      prompt: 'Susun kalimat yang setara dengan “Tidak benar bahwa Raka jujur dan Tika pembual”, tanpa memakai ubin “tidak benar bahwa”.',
      ubin: UBIN_23,
      tokoh: ['raka', 'tika'],
      sasaran: { setaraDengan: SASARAN_23 },
      umpanBalik: {
        'tidak-setara':
          'Belum setara: ada dunia tempat kalimatmu dan kalimat sasaran berbeda nilai. Kebalikan “dan” bukan “dan” lagi; coba periksa dunia Raka Jujur–Tika Jujur.',
      },
      petunjuk: 'Ingat peraga tadi: membalik “dan” membuatnya menjadi “atau”, dan setiap bagian ikut dibalik.',
    },
  ],

  explanation:
    'Setara artinya menjatuhkan dunia yang sama di semua baris. Satu baris beda sudah membatalkannya. Dengan alat ini kamu bisa memeriksa sendiri apakah dua kalimat benar-benar berkata hal yang sama. Di lesson berikutnya alat itu dipakai pada janji payung Bu Ratna. Janji itu bisa dibalik dengan empat cara. Mana yang masih berarti sama?',

  /** Tebakan peraga: tidak kembar (judul berupa pertanyaan). */
  jawabanTebakan: ['kembar', 'tidak kembar', 'setara'],
} as const satisfies KontenLessonLogika

export type KontenJP23 = typeof lessonJP23
