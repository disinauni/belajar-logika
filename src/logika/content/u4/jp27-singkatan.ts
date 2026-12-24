import { atau, atom, dan, jika, syss, tidak } from '../../lib/formula.js'
import type { KontenLessonLogika } from '../../lib/konten-tipe.js'
import { jujur as J, pembual as P } from '../../lib/pulau.js'

/**
 * Lesson #27 (log.JP27) "Singkatan untuk Kata-kata" (05 #27). Tempat
 * pertama simbol ¬ ∧ ∨ → ↔ boleh muncul di teks pelajar (A9, SYM-L).
 * Raka–Tika (tokoh Unit 2) hanya muncul di kalimat dan kartu, bukan
 * teka-teki.
 */
export const KALIMAT_27 = [tidak(dan(J('raka'), J('tika'))), atau(P('raka'), P('tika')), jika(J('raka'), J('tika')), syss(J('raka'), J('tika'))]

const R = atom('R')
const T = atom('T')
export const ATOM_27 = ['R', 'T']
export const TOKOH_ATOM_27 = { R: 'raka', T: 'tika' }
export const SASARAN_27 = { l1: dan(R, tidak(T)), l2: jika(R, T), l3: tidak(syss(R, T)) }
export const KHUSUS_27 = { l1: { rt: dan(R, T) }, l2: { tr: jika(T, R), ditidakkan: jika(tidak(R), tidak(T)) }, l3: { sejenis: syss(R, T), duaBalik: syss(tidak(R), tidak(T)) } }
/** L4: rumus kiri dan kalimat kanan (kunci dihitung setara di tes unit). */
export const COCOK_27 = {
  kiri: { f1: atau(tidak(R), T), f2: tidak(dan(R, T)), f3: syss(R, tidak(T)), f4: dan(tidak(R), tidak(T)) },
  kanan: { 'pembual-atau-jujur': atau(tidak(R), T), 'tidak-sama-jujur': tidak(dan(R, T)), 'beda-jenis': tidak(syss(R, T)), 'sama-pembual': dan(tidak(R), tidak(T)) },
}

const beda = (rumus: string, kalimat: string, dunia: string) => `Rumus ${rumus} dan kalimat “${kalimat}” berbeda di dunia ${dunia}.`
const JEBAKAN = 'Ini jebakan #23: di mana letak ¬, di luar atau di dalam kurung?'
const K = {
  pj: 'Raka pembual atau Tika jujur',
  tsj: 'Tidak benar bahwa Raka dan Tika sama-sama jujur',
  bj: 'Raka dan Tika beda jenis',
  sp: 'Raka dan Tika sama-sama pembual',
}
const TT = 'Raka Jujur, Tika Jujur'
const TF = 'Raka Jujur, Tika Pembual'
const FF = 'Raka Pembual, Tika Pembual'

export const lessonJP27 = {
  node: 'log.JP27',
  title: 'Singkatan untuk Kata-kata',
  judulLatihan: 'Latihan: Tulis dengan Simbol',
  description: 'Ubin kalimat punya sisi balik.',
  pengait: 'Kamu sudah sering memakai kata tidak, dan, atau, kalau–maka, dan sejenis. Ubin-ubin kalimat itu ternyata punya sisi belakang. Balik satu, dan lihat.',

  peraga: {
    label: 'Peraga: Sisi Balik Ubin',
    tebakTanya: 'Kalau ubin dibalik ke sisi simbol, kartu yang menyala akan…',
    opsiTebakan: [
      { id: 'berubah', teks: 'Berubah' },
      { id: 'tetap', teks: 'Tetap' },
    ],
    umpanBalikTebakan: {
      berubah:
        'Wajar curiga: simbol terlihat seperti bahasa lain. Tapi setiap simbol hanya singkatan satu kata yang sudah kamu kenal. Artinya sama, jadi kartunya sama.',
      tetap: 'Tepat.',
    },
    tepat: 'Tebakanmu tepat.',
    meleset: 'Tebakanmu meleset.',
    pemicu: 'Setiap kalimat menyalakan kartu tempat ia benar. Balik ubinnya dan perhatikan kartunya.',
    tombolBalik: 'Balik ubin',
    tombolKata: 'Kembali ke kata',
    kalimatKe: '{n}.',
    kalimat: [
      [{ id: 'tidak', kata: 'tidak benar bahwa', simbol: '¬' }, { kelompok: [{ id: 'rj', kata: 'Raka jujur', simbol: 'R' }, { id: 'dan', kata: 'dan', simbol: '∧' }, { id: 'tj', kata: 'Tika jujur', simbol: 'T' }] }],
      [{ id: 'rp', kata: 'Raka pembual', simbol: '¬R' }, { id: 'atau', kata: 'atau', simbol: '∨' }, { id: 'tp', kata: 'Tika pembual', simbol: '¬T' }],
      [{ id: 'kalau', kata: 'kalau', simbol: '' }, { id: 'rj', kata: 'Raka jujur', simbol: 'R' }, { id: 'maka', kata: 'maka', simbol: '→' }, { id: 'tj', kata: 'Tika jujur', simbol: 'T' }],
      [{ id: 'rj', kata: 'Raka jujur', simbol: 'R' }, { id: 'sejenis', kata: 'sejenis', simbol: '↔' }, { id: 'tj', kata: 'Tika jujur', simbol: 'T' }],
    ],
    legendaJudul: 'Legenda',
    legenda: {
      '¬': 'tidak',
      '∧': 'dan',
      '∨': 'atau',
      '→': 'kalau … maka',
      '↔': 'sejenis (sama-sama benar atau sama-sama salah)',
      R: 'Raka jujur',
      T: 'Tika jujur',
    },
    namaSimbol: { '¬': 'tidak', '∧': 'dan', '∨': 'atau', '→': 'kalau maka', '↔': 'sejenis', '(': 'kurung buka', ')': 'kurung tutup', R: 'R', T: 'T', '¬R': 'tidak R', '¬T': 'tidak T' },
    ariaBalik: 'Ubin dibalik. Kalimat 1: {s1}. Kartu yang menyala tidak berubah.',
    ariaKembali: 'Ubin kembali ke sisi kata. Kartu yang menyala tidak berubah.',
    balikSatu: 'Ketuk untuk membalik ubin ini.',
  },

  sesudahPeraga: [
    'Ubin dibalik, tapi tidak ada satu kartu pun yang bergerak. Simbol tidak menambah arti apa pun. Ia hanya memendekkan.',
    '¬ adalah tidak (#8). ∧ adalah dan (#9). ∨ adalah atau yang longgar (#10). → adalah kalau … maka (#12), dan seperti yang kamu lihat di #24, ia hanya berlaku satu arah. ↔ adalah sejenis (#11): dua sisi sama-sama benar atau sama-sama salah. Huruf R berarti “Raka jujur”, jadi “Raka pembual” ditulis ¬R.',
    'Satu hal baru terlihat: kurung. Di ubin, kalimat 1 bersarang di dalam bingkai. Di simbol, sarang itu menjadi ¬(R ∧ T). Tanpa kurung, ¬R ∧ T berarti hal lain: “Raka pembual dan Tika jujur”. Kurung menunjukkan apa yang dibalik oleh ¬.',
    'Kenapa repot memakai simbol? Karena kalimat besar menjadi sulit dibaca dengan kata-kata. Di lesson berikutnya kamu akan menulis kalimat sebesar itu.',
  ],

  latihan: [
    {
      kind: 'tulis-formula',
      id: 'jp27-dan',
      judul: 'Satu: dan',
      prompt: 'Tulis dengan simbol: “Raka jujur dan Tika pembual.” R = “Raka jujur”, T = “Tika jujur”.',
      formula: SASARAN_27.l1,
      atom: ATOM_27,
      tokohAtom: TOKOH_ATOM_27,
      umpanBalik: [{ formula: KHUSUS_27.l1.rt, teks: '“Tika pembual” ditulis ¬T. Di dunia Raka Jujur–Tika Jujur, rumusmu benar tapi kalimatnya salah.' }],
      petunjuk: 'Mulai dari R, lalu ∧, lalu tulis “Tika pembual” dengan ¬.',
    },
    {
      kind: 'tulis-formula',
      id: 'jp27-kalau-maka',
      judul: 'Dua: kalau–maka',
      prompt: 'Tulis dengan simbol: “Kalau Raka jujur, maka Tika jujur.”',
      formula: SASARAN_27.l2,
      atom: ATOM_27,
      tokohAtom: TOKOH_ATOM_27,
      umpanBalik: [
        {
          formula: KHUSUS_27.l2.tr,
          teks: 'Arah panahnya terbalik. Ingat janji payung di #24: membalik janji mengubah artinya. Di dunia Raka Jujur–Tika Pembual, kalimatnya dilanggar, rumusmu tidak.',
        },
        { formula: KHUSUS_27.l2.ditidakkan, teks: 'Ini bentuk “ditidakkan” dari #24, yang tidak setara dengan janji aslinya.' },
      ],
      petunjuk: 'Syarat ada di kiri panah, akibat di kanan.',
    },
    {
      kind: 'tulis-formula',
      id: 'jp27-beda-jenis',
      judul: 'Tiga: beda jenis',
      prompt: 'Tulis dengan simbol: “Tidak benar bahwa Raka dan Tika sejenis.”',
      formula: SASARAN_27.l3,
      atom: ATOM_27,
      tokohAtom: TOKOH_ATOM_27,
      umpanBalik: [
        { formula: KHUSUS_27.l3.sejenis, teks: '“Tidak benar bahwa” membalik seluruh kalimat. Taruh ¬ di depan kurung.' },
        {
          formula: KHUSUS_27.l3.duaBalik,
          teks: 'Membalik kedua sisi “sejenis” tidak mengubah apa pun: dua orang yang sama-sama pembual tetap sejenis. Yang perlu dibalik seluruh kalimatnya.',
        },
      ],
      petunjuk: '“Sejenis” ditulis R ↔ T. Balik seluruhnya: ¬( … ).',
    },
    {
      kind: 'cocok',
      id: 'jp27-rumus-ke-kalimat',
      judul: 'Empat: rumus ke kalimat',
      prompt: 'Pasangkan setiap rumus dengan kalimatnya. R = “Raka jujur”, T = “Tika jujur”.',
      golongan: [
        { id: 'pembual-atau-jujur', teks: K.pj },
        { id: 'tidak-sama-jujur', teks: K.tsj },
        { id: 'beda-jenis', teks: K.bj },
        { id: 'sama-pembual', teks: K.sp },
      ],
      butir: [
        { id: 'f1', teks: '¬R ∨ T', kunci: 'pembual-atau-jujur', umpanBalik: { 'tidak-sama-jujur': beda('¬R ∨ T', K.tsj, TT), 'beda-jenis': beda('¬R ∨ T', K.bj, TT), 'sama-pembual': beda('¬R ∨ T', K.sp, TT) } },
        { id: 'f2', teks: '¬(R ∧ T)', kunci: 'tidak-sama-jujur', umpanBalik: { 'pembual-atau-jujur': beda('¬(R ∧ T)', K.pj, TT), 'beda-jenis': beda('¬(R ∧ T)', K.bj, FF), 'sama-pembual': JEBAKAN } },
        { id: 'f3', teks: 'R ↔ ¬T', kunci: 'beda-jenis', umpanBalik: { 'pembual-atau-jujur': beda('R ↔ ¬T', K.pj, TT), 'tidak-sama-jujur': beda('R ↔ ¬T', K.tsj, FF), 'sama-pembual': beda('R ↔ ¬T', K.sp, TF) } },
        { id: 'f4', teks: '¬R ∧ ¬T', kunci: 'sama-pembual', umpanBalik: { 'pembual-atau-jujur': beda('¬R ∧ ¬T', K.pj, TT), 'tidak-sama-jujur': JEBAKAN, 'beda-jenis': beda('¬R ∧ ¬T', K.bj, TF) } },
      ],
    },
  ],

  explanation:
    'Simbol adalah singkatan, bukan arti baru. Kurung menunjukkan susunan kalimat yang dulu tersembunyi di dalam ubin. Mulai sekarang, Penyusun Kalimat boleh dipakai dalam mode kata atau mode simbol. Di lesson berikutnya kamu memakai keduanya untuk menulis satu kalimat yang memuat seluruh teka-teki pertama di situs ini.',

  /** Tebakan peraga: kartu tetap. */
  jawabanTebakan: ['tetap', 'tidak berubah'],
} as const satisfies KontenLessonLogika

export type KontenJP27 = typeof lessonJP27
