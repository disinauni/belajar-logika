import { atau, dan, tidak } from '../../lib/formula.js'
import type { KontenLessonLogika } from '../../lib/konten-tipe.js'
import { jujur as J, pembual as P, sejenis } from '../../lib/pulau.js'

/**
 * Lesson #26 (log.JP26) "Yang Pasti dan yang Mungkin" (05 #26). Jefri dan
 * Kadek (#3) kembali bersama Nadia (`u4.jefri-kadek-nadia`). Nama latihan
 * naskah diganti karena bentrok: Kezia/Lestari → Mahesa/Nindy (#11),
 * Clara → Sofia (#10).
 */
export const KEPING_26 = [P('nadia'), J('jefri'), sejenis('jefri', 'kadek'), P('kadek'), J('nadia')]
export const KEPING_26_L1 = [P('nindy'), J('imam'), tidak(sejenis('imam', 'mahesa')), dan(P('mahesa'), P('nindy')), dan(J('imam'), J('mahesa'))]
export const KEPING_26_L2 = [J('bagas'), J('sofia'), atau(J('sofia'), J('wahyu')), dan(P('sofia'), P('wahyu')), P('wahyu')]

export const lessonJP26 = {
  node: 'log.JP26',
  title: 'Yang Pasti dan yang Mungkin',
  judulLatihan: 'Latihan: Tiga Laci',
  description: 'Teka-teki bocor pun bisa memastikan sesuatu.',
  pengait: 'Jefri dan Kadek dari #3 kembali, masih saling bilang jujur. Kali ini Nadia ikut bicara. Teka-tekinya tetap bocor. Apakah itu berarti kita tidak tahu apa-apa?',

  ucapan: {
    jefri: 'Kadek jujur.',
    kadek: 'Jefri jujur.',
    nadia: 'Jefri dan Kadek beda jenis.',
  },

  peraga: {
    label: 'Peraga: Tiga Laci',
    tebakTanya: 'Teka-teki ini bocor: dua dunia tersisa. Apakah topi Nadia sudah pasti?',
    opsiTebakan: [
      { id: 'pasti', teks: 'Ya, topi Nadia sudah pasti' },
      { id: 'ikut-bocor', teks: 'Tidak, topi Nadia ikut bocor' },
      { id: 'tak-ada', teks: 'Tidak ada yang pasti di teka-teki bocor' },
    ],
    umpanBalikTebakan: {
      pasti: 'Tepat. Lihat kedua kartu: Nadia memakai topi yang sama di keduanya.',
      'ikut-bocor':
        'Wajar mengira kebocoran menyebar ke semua orang. Tapi bocor hanya berarti ada lebih dari satu kartu. Cek topi Nadia di kedua kartu yang tersisa.',
      'tak-ada':
        'Hampir semua orang menebak begitu dulu: kalau jawabannya tidak tunggal, tidak ada yang bisa dipegang. Tapi sesuatu yang benar di setiap kartu tersisa tetap pasti, berapa pun kartunya.',
    },
    tepat: 'Tebakanmu tepat.',
    meleset: 'Tebakanmu meleset.',
    pemicu: 'Pasti = benar di semua kartu yang tersisa. Mungkin = benar di sebagian. Mustahil = tidak benar di kartu mana pun.',
    bocor: 'teka-teki bocor: 2 dunia',
    jejak: 'jejak penyaringan:',
    labelKeping: ['Nadia pembual', 'Jefri jujur', 'Jefri dan Kadek sejenis', 'Kadek pembual', 'Nadia jujur'],
  },

  sesudahPeraga: [
    'Teka-teki ini bocor, tapi Nadia pasti pembual. Ia pembual di kedua dunia yang tersisa. Jefri dan Kadek juga pasti sejenis, walaupun kita tidak tahu jenis apa. Seperti yang kamu temukan di #3, andaian Jefri Jujur dan andaian Jefri Pembual sama-sama bertahan. Sekarang kita tahu apa yang tetap sama di antara keduanya.',
    'Inilah arti pasti: benar di semua dunia yang tersisa. Mungkin: benar di sebagian. Mustahil: tidak benar di satu pun. Untuk membantah “pasti”, cukup satu dunia tersisa yang tidak cocok.',
    'Kesimpulan yang pasti dengan cara ini disebut sah: tidak ada dunia tersisa yang membantahnya. Sah tidak butuh jawaban tunggal. Tiga nasib dari #6 tetap berlaku: pulau mustahil tidak menyisakan dunia apa pun, teka-teki bagus menyisakan satu, teka-teki bocor menyisakan beberapa. Dan di teka-teki bocor pun, yang pasti tetap pasti.',
  ],

  latihan: [
    {
      kind: 'tandai-pasti',
      id: 'jp26-saling-tuduh',
      judul: 'Satu: saling tuduh',
      prompt:
        'Imam berkata, “Mahesa pembual.” Mahesa berkata, “Imam pembual.” Nindy berkata, “Imam dan Mahesa dua-duanya jujur.” Teka-teki ini bocor. Masukkan setiap keping ke lacinya.',
      tekaTeki: 'u4.latihan-26-imam',
      keping: KEPING_26_L1,
      labelKeping: ['Nindy pembual', 'Imam jujur', 'Imam dan Mahesa beda jenis', 'Mahesa dan Nindy sama-sama pembual', 'Imam dan Mahesa sama-sama jujur'],
      petunjuk: 'Ketuk sebuah keping dan lihat kartu mana yang menyala.',
    },
    {
      kind: 'tandai-pasti',
      id: 'jp26-tiga-dunia',
      judul: 'Dua: tiga dunia',
      prompt: 'Bagas berkata, “Sofia jujur atau Wahyu jujur.” Sofia berkata, “Aku dan Bagas sejenis.” Wahyu diam saja. Tiga dunia tersisa. Masukkan setiap keping ke lacinya.',
      tekaTeki: 'u4.latihan-26-bagas',
      keping: KEPING_26_L2,
      labelKeping: ['Bagas jujur', 'Sofia jujur', 'Sofia jujur atau Wahyu jujur', 'Sofia dan Wahyu sama-sama pembual', 'Wahyu pembual'],
      petunjuk: 'Ketuk sebuah keping dan lihat kartu mana yang menyala. Ingat “sejenis denganku” dari #11: kalimat Sofia membuka topi Bagas.',
    },
    {
      kind: 'pg',
      id: 'jp26-membantah-pasti',
      judul: 'Tiga: membantah “pasti”',
      prompt: 'Seseorang berkata, “Di teka-teki ini, Sofia pasti jujur.” Untuk membantahnya, apa yang cukup ditunjukkan?',
      opsi: [
        { id: 'satu-dunia', teks: 'Satu dunia tersisa tempat Sofia pembual', benar: true },
        {
          id: 'semua-dunia',
          teks: 'Semua dunia tersisa tempat Sofia pembual',
          benar: false,
          umpanBalik: 'Itu membuktikan lebih dari yang perlu: bahwa Sofia pasti pembual. Untuk membantah “pasti jujur”, satu dunia yang tidak cocok sudah cukup.',
        },
        {
          id: 'tunggal',
          teks: 'Teka-tekinya harus dibuat tunggal dulu',
          benar: false,
          miskonsepsi: 'mis.bocor-berarti-tak-tahu',
          umpanBalik: 'Pasti dan tidak pasti bisa diperiksa di teka-teki bocor juga. Cukup lihat dunia-dunia yang tersisa.',
        },
      ],
    },
  ],

  explanation:
    'Pasti berarti benar di semua dunia yang tersisa, dan satu dunia tandingan cukup untuk membantahnya. Ini berlaku untuk teka-teki tunggal maupun bocor. Sampai sini, semua kalimat ditulis dengan kata-kata. Di lesson berikutnya kata-kata yang sudah sering kamu pakai, seperti tidak, dan, atau, kalau–maka, sejenis, mendapat singkatan.',

  /** Tebakan peraga: topi Nadia sudah pasti (pembual). */
  jawabanTebakan: ['Nadia pembual', 'Nadia pasti pembual', 'topi Nadia sudah pasti'],
} as const satisfies KontenLessonLogika

export type KontenJP26 = typeof lessonJP26
