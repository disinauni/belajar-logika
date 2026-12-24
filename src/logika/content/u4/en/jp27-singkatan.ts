import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import { ATOM_27, KHUSUS_27, SASARAN_27, TOKOH_ATOM_27, type KontenJP27 } from '../jp27-singkatan.js'

const differ = (f: string, s: string, w: string) => `The formula ${f} and the sentence “${s}” differ in the world ${w}.`
const TRAP = 'This is the trap from #23: where is the ¬, outside or inside the brackets?'
const K = {
  pj: 'Raka is a Liar or Tika tells the truth',
  tsj: 'It is not true that Raka and Tika both tell the truth',
  bj: 'Raka and Tika are different kinds',
  sp: 'Raka and Tika are both Liars',
}
const TT = 'Raka a Truth-teller, Tika a Truth-teller'
const TF = 'Raka a Truth-teller, Tika a Liar'
const FF = 'Raka a Liar, Tika a Liar'

/** English for lesson #27. No he/she (01 §6). */
export const lessonJP27En = {
  node: 'log.JP27',
  title: 'Shorthand for Words',
  judulLatihan: 'Exercise: Write It in Symbols',
  description: 'Sentence tiles have a back side.',
  pengait: 'You have used the words not, and, or, if–then and same kind many times. Those sentence tiles turn out to have a back side. Flip one over and see.',

  peraga: {
    label: 'Demo: The Back of the Tiles',
    tebakTanya: 'If the tiles are flipped to the symbol side, the lit cards will…',
    opsiTebakan: [
      { id: 'berubah', teks: 'Change' },
      { id: 'tetap', teks: 'Stay the same' },
    ],
    umpanBalikTebakan: {
      berubah:
        'It is natural to be suspicious: symbols look like another language. But each symbol is only shorthand for one word you already know. The meaning is the same, so the cards are the same.',
      tetap: 'Right.',
    },
    tepat: 'Your guess was right.',
    meleset: 'Your guess missed.',
    pemicu: 'Each sentence lights up the cards where it is true. Flip the tiles and watch the cards.',
    tombolBalik: 'Flip the tiles',
    tombolKata: 'Back to words',
    kalimatKe: '{n}.',
    kalimat: [
      [
        { id: 'tidak', kata: 'it is not true that', simbol: '¬' },
        { kelompok: [{ id: 'rj', kata: 'Raka tells the truth', simbol: 'R' }, { id: 'dan', kata: 'and', simbol: '∧' }, { id: 'tj', kata: 'Tika tells the truth', simbol: 'T' }] },
      ],
      [{ id: 'rp', kata: 'Raka is a Liar', simbol: '¬R' }, { id: 'atau', kata: 'or', simbol: '∨' }, { id: 'tp', kata: 'Tika is a Liar', simbol: '¬T' }],
      [{ id: 'kalau', kata: 'if', simbol: '' }, { id: 'rj', kata: 'Raka tells the truth', simbol: 'R' }, { id: 'maka', kata: 'then', simbol: '→' }, { id: 'tj', kata: 'Tika tells the truth', simbol: 'T' }],
      [{ id: 'rj', kata: 'Raka tells the truth', simbol: 'R' }, { id: 'sejenis', kata: 'same kind as', simbol: '↔' }, { id: 'tj', kata: 'Tika tells the truth', simbol: 'T' }],
    ],
    legendaJudul: 'Legend',
    legenda: {
      '¬': 'not',
      '∧': 'and',
      '∨': 'or',
      '→': 'if … then',
      '↔': 'same kind (both true or both false)',
      R: 'Raka tells the truth',
      T: 'Tika tells the truth',
    },
    namaSimbol: { '¬': 'not', '∧': 'and', '∨': 'or', '→': 'if then', '↔': 'same kind', '(': 'open bracket', ')': 'close bracket', R: 'R', T: 'T', '¬R': 'not R', '¬T': 'not T' },
    ariaBalik: 'Tiles flipped. Sentence 1: {s1}. The lit cards did not change.',
    ariaKembali: 'Tiles back on the word side. The lit cards did not change.',
    balikSatu: 'Tap to flip this tile.',
  },

  sesudahPeraga: [
    'The tiles flipped, but not a single card moved. Symbols add no meaning at all. They only make things shorter.',
    '¬ is not (#8). ∧ is and (#9). ∨ is the loose or (#10). → is if … then (#12), and as you saw in #24, it only works one way. ↔ is same kind (#11): both sides true or both sides false. The letter R means “Raka tells the truth”, so “Raka is a Liar” is written ¬R.',
    'One new thing becomes visible: brackets. In the tiles, sentence 1 was nested inside a frame. In symbols, that nesting becomes ¬(R ∧ T). Without brackets, ¬R ∧ T means something else: “Raka is a Liar and Tika tells the truth”. Brackets show what the ¬ flips.',
    'Why bother with symbols? Because big sentences get hard to read in words. In the next lesson you will write a sentence that big.',
  ],

  latihan: [
    {
      kind: 'tulis-formula',
      id: 'jp27-dan',
      judul: 'One: and',
      prompt: 'Write in symbols: “Raka tells the truth and Tika is a Liar.” R = “Raka tells the truth”, T = “Tika tells the truth”.',
      formula: SASARAN_27.l1,
      atom: ATOM_27,
      tokohAtom: TOKOH_ATOM_27,
      umpanBalik: [{ formula: KHUSUS_27.l1.rt, teks: '“Tika is a Liar” is written ¬T. In the world Raka Truth-teller–Tika Truth-teller, your formula is true but the sentence is false.' }],
      petunjuk: 'Start with R, then ∧, then write “Tika is a Liar” with ¬.',
    },
    {
      kind: 'tulis-formula',
      id: 'jp27-kalau-maka',
      judul: 'Two: if–then',
      prompt: 'Write in symbols: “If Raka tells the truth, then Tika tells the truth.”',
      formula: SASARAN_27.l2,
      atom: ATOM_27,
      tokohAtom: TOKOH_ATOM_27,
      umpanBalik: [
        {
          formula: KHUSUS_27.l2.tr,
          teks: 'The arrow points the wrong way. Remember the umbrella promise in #24: turning a promise around changes its meaning. In the world Raka Truth-teller–Tika Liar, the sentence is broken but your formula is not.',
        },
        { formula: KHUSUS_27.l2.ditidakkan, teks: 'This is the “negated” form from #24, which is not equivalent to the original promise.' },
      ],
      petunjuk: 'The condition goes on the left of the arrow, the result on the right.',
    },
    {
      kind: 'tulis-formula',
      id: 'jp27-beda-jenis',
      judul: 'Three: different kinds',
      prompt: 'Write in symbols: “It is not true that Raka and Tika are the same kind.”',
      formula: SASARAN_27.l3,
      atom: ATOM_27,
      tokohAtom: TOKOH_ATOM_27,
      umpanBalik: [
        { formula: KHUSUS_27.l3.sejenis, teks: '“It is not true that” flips the whole sentence. Put ¬ in front of brackets.' },
        {
          formula: KHUSUS_27.l3.duaBalik,
          teks: 'Flipping both sides of “same kind” changes nothing: two Liars are still the same kind. What needs flipping is the whole sentence.',
        },
      ],
      petunjuk: '“Same kind” is written R ↔ T. Flip all of it: ¬( … ).',
    },
    {
      kind: 'cocok',
      id: 'jp27-rumus-ke-kalimat',
      judul: 'Four: formulas to sentences',
      prompt: 'Match each formula with its sentence. R = “Raka tells the truth”, T = “Tika tells the truth”.',
      golongan: [
        { id: 'pembual-atau-jujur', teks: K.pj },
        { id: 'tidak-sama-jujur', teks: K.tsj },
        { id: 'beda-jenis', teks: K.bj },
        { id: 'sama-pembual', teks: K.sp },
      ],
      butir: [
        { id: 'f1', teks: '¬R ∨ T', kunci: 'pembual-atau-jujur', umpanBalik: { 'tidak-sama-jujur': differ('¬R ∨ T', K.tsj, TT), 'beda-jenis': differ('¬R ∨ T', K.bj, TT), 'sama-pembual': differ('¬R ∨ T', K.sp, TT) } },
        { id: 'f2', teks: '¬(R ∧ T)', kunci: 'tidak-sama-jujur', umpanBalik: { 'pembual-atau-jujur': differ('¬(R ∧ T)', K.pj, TT), 'beda-jenis': differ('¬(R ∧ T)', K.bj, FF), 'sama-pembual': TRAP } },
        { id: 'f3', teks: 'R ↔ ¬T', kunci: 'beda-jenis', umpanBalik: { 'pembual-atau-jujur': differ('R ↔ ¬T', K.pj, TT), 'tidak-sama-jujur': differ('R ↔ ¬T', K.tsj, FF), 'sama-pembual': differ('R ↔ ¬T', K.sp, TF) } },
        { id: 'f4', teks: '¬R ∧ ¬T', kunci: 'sama-pembual', umpanBalik: { 'pembual-atau-jujur': differ('¬R ∧ ¬T', K.pj, TT), 'tidak-sama-jujur': TRAP, 'beda-jenis': differ('¬R ∧ ¬T', K.bj, TF) } },
      ],
    },
  ],

  explanation:
    'Symbols are shorthand, not new meaning. Brackets show the structure that used to be hidden inside the tiles. From now on, the Sentence Builder can be used in word mode or symbol mode. In the next lesson you use both to write one sentence that holds the whole of the first puzzle on this site.',

  jawabanTebakan: ['stay the same', 'unchanged'],
} as const satisfies TerjemahanLogika<KontenJP27>
