import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { KontenJP25 } from '../jp25-tiga-kalimat-aneh.js'

const notAlways = (k: string, v: 'true' | 'false', world: string) => `“${k}” is ${v} in the world ${world}, so it is not always ${v === 'true' ? 'false' : 'true'}.`
const C1 = 'Ikhsan tells the truth or Ikhsan is a Liar'
const C2 = 'Martha tells the truth and Martha is a Liar'
const C3 = 'If Ikhsan tells the truth, then Ikhsan tells the truth'
const C4 = 'Ikhsan tells the truth and Martha is a Liar'
const C5 = 'It is not true that Martha tells the truth, and it is not true that Martha is a Liar'
const C6 = 'If Ikhsan tells the truth, then Martha tells the truth'
const C5_SPECIAL = 'If Martha tells the truth, the first part is false. If Martha is a Liar, the second part is false. One part is always false, so this “and” sentence is always false.'
const COLUMN_FALSE = 'This column is false in row {n}. One red row is enough.'

/** English for lesson #25. No he/she (01 §6). */
export const lessonJP25En = {
  node: 'log.JP25',
  title: 'Three Strange Sentences',
  judulLatihan: 'Exercise: Always, Never, It Depends',
  description: 'One islander, three sentences.',
  pengait: 'Febri lives alone on a small island and has three sentences to say. One at a time, try to guess: who could say each one?',

  peraga: {
    label: 'Demo: Febri’s Three Cards',
    pemicu: 'Before Febri says a card, guess who could say it.',
    tebakTanya: 'Who could say card {n}?',
    opsiTebakan: [
      { id: 'jujur', teks: 'Only a Truth-teller' },
      { id: 'pembual', teks: 'Only a Liar' },
      { id: 'dua', teks: 'Both' },
      { id: 'tak-seorang', teks: 'No one' },
    ],
    umpanBalikPerKartu: {
      K1: {
        dua: 'Fair enough: this sentence sounds safe for anyone. That is exactly the point: it is always true, and a Liar may not say anything true.',
        pembual: 'This sentence is true whatever the hat, so a Liar may not say it.',
        'tak-seorang': 'Try the Truth-teller hat: the sentence is true, and a Truth-teller has to say true things. It matches.',
        jujur: 'Right.',
      },
      K2: {
        'tak-seorang':
          'Almost everyone guesses that: an impossible sentence, so no one can say it. But a Liar has to say false things, and this sentence is always false. It fits a Liar.',
        jujur: 'This sentence is false whatever the hat: no one can be both at once. A Truth-teller may not say something false.',
        dua: 'Try the Truth-teller hat: the sentence is false, but a Truth-teller has to say true things. No match.',
        pembual: 'Right.',
      },
      K3: {
        pembual: 'It sounds very honest: a Liar admitting to being a Liar. But if Febri is a Liar, the sentence is true, and a Liar may not say anything true.',
        jujur: 'If Febri is a Truth-teller, the sentence “I am a Liar” is false. A Truth-teller may not say something false.',
        dua: 'Try both hats: with the Truth-teller hat the sentence is false, with the Liar hat it is true. Neither matches.',
        'tak-seorang': 'Right. This is Citra’s sentence from #1.',
      },
    },
    kartu: {
      K1: 'I am a Truth-teller or I am a Liar.',
      K2: 'I am a Truth-teller and I am a Liar.',
      K3: 'I am a Liar.',
    },
    kartuKe: 'Card {n}',
    ucapkan: 'Say it',
    isiKalimat: 'what the sentence says',
    cocokTopi: 'matches the hat',
    teksBenar: 'true',
    teksSalah: 'false',
    duniaJujur: 'Febri a Truth-teller',
    duniaPembual: 'Febri a Liar',
    putusan: {
      jujur: 'Only a Truth-teller can say it.',
      pembual: 'Only a Liar can say it.',
      dua: 'Both can say it.',
      'tak-seorang': 'No one can say it.',
    },
    tepat: 'Your guess was right.',
    meleset: 'Your guess missed.',
    aria: 'Card {n}. If Febri is a Truth-teller: {j}. If Febri is a Liar: {p}. {putusan}',
    ariaDunia: 'the sentence is {isi}, match: {cocok}',
    ya: 'yes',
    tidak: 'no',
    kolomSelalu: {
      prompt: 'A four-row table for Ikhsan and Martha has four sentence columns. Which column is true in all four rows?',
      labelTabel: 'Table for Ikhsan and Martha',
      teksBenar: 'true',
      teksSalah: 'false',
      opsi: [
        { id: 'atau', kolom: 'A', teks: 'Ikhsan tells the truth or Martha tells the truth', benar: false, umpanBalik: COLUMN_FALSE.replace('{n}', '4') },
        { id: 'jika-dan', kolom: 'B', teks: 'If Ikhsan and Martha both tell the truth, then Ikhsan tells the truth', benar: true },
        { id: 'dan', kolom: 'C', teks: 'Ikhsan and Martha both tell the truth', benar: false, umpanBalik: COLUMN_FALSE.replace('{n}', '2') },
        { id: 'sejenis', kolom: 'D', teks: 'Ikhsan and Martha are the same kind', benar: false, umpanBalik: COLUMN_FALSE.replace('{n}', '2') },
      ],
    },
  },

  sesudahPeraga: [
    'The first sentence is always true, whatever the world. That is why only a Truth-teller may say it. A sentence like this is called a tautology.',
    'The second sentence is always false. That is why only a Liar may say it. A sentence like this is called a contradiction. Strangely, a sentence that can never be true can still be said.',
    'The third sentence is a different story. Whether it is true depends on the world: false if Febri is a Truth-teller, true if Febri is a Liar. A sentence like this is called contingent. What it says is ordinary, yet no one can say it, because in every world what it says clashes with the speaker’s hat.',
    'So there are two different things. A sentence that can never be true (the second) and a sentence that can never be said (the third) are not the same thing. The first is about the sentence alone. The second is about the sentence together with its speaker. This also explains Citra and Dewi from #1, and the three fates from #6.',
  ],

  latihan: [
    {
      kind: 'cocok',
      id: 'jp25-selalu-tergantung',
      judul: 'One: always, never, it depends',
      prompt: 'Sort what each sentence says. Nobody is saying them; look only at the content.',
      golongan: [
        { id: 'tautologi', teks: 'Always true' },
        { id: 'kontradiksi', teks: 'Always false' },
        { id: 'kontingensi', teks: 'Depends on the world' },
      ],
      butir: [
        {
          id: 'c1',
          teks: C1,
          kunci: 'tautologi',
          umpanBalik: {
            kontradiksi: notAlways(C1, 'true', 'Ikhsan a Truth-teller'),
            kontingensi: 'Try both worlds: if Ikhsan tells the truth, the first part is true; if Ikhsan is a Liar, the second part is true. Always true.',
          },
        },
        {
          id: 'c2',
          teks: C2,
          kunci: 'kontradiksi',
          umpanBalik: {
            tautologi: notAlways(C2, 'false', 'Martha a Truth-teller'),
            kontingensi: 'There is no world where Martha is a Truth-teller and a Liar at once. Always false.',
          },
        },
        {
          id: 'c3',
          teks: C3,
          kunci: 'tautologi',
          umpanBalik: {
            kontradiksi: notAlways(C3, 'true', 'Ikhsan a Truth-teller'),
            kontingensi:
              'Try every world: if Ikhsan tells the truth, the result happens; if Ikhsan is a Liar, the condition does not happen, so the promise is not broken (#12). Always true.',
          },
        },
        {
          id: 'c4',
          teks: C4,
          kunci: 'kontingensi',
          umpanBalik: {
            tautologi: notAlways(C4, 'false', 'Ikhsan a Truth-teller, Martha a Truth-teller'),
            kontradiksi: notAlways(C4, 'true', 'Ikhsan a Truth-teller, Martha a Liar'),
          },
        },
        { id: 'c5', teks: C5, kunci: 'kontradiksi', umpanBalik: { tautologi: C5_SPECIAL, kontingensi: C5_SPECIAL } },
        {
          id: 'c6',
          teks: C6,
          kunci: 'kontingensi',
          umpanBalik: {
            tautologi: notAlways(C6, 'false', 'Ikhsan a Truth-teller, Martha a Liar'),
            kontradiksi: notAlways(C6, 'true', 'Ikhsan a Truth-teller, Martha a Truth-teller'),
          },
        },
      ],
    },
    {
      kind: 'pg',
      id: 'jp25-kalimat-ucok',
      judul: 'Two: Ucok’s sentence',
      prompt: 'Ucok says, “If I am a Liar, then I am a Truth-teller.” Who could say it?',
      opsi: [
        { id: 'jujur', teks: 'Only a Truth-teller', benar: false, umpanBalik: 'The Truth-teller hat does match. Try the Liar hat too: the sentence is false, and a Liar has to say false things.' },
        { id: 'pembual', teks: 'Only a Liar', benar: false, umpanBalik: 'The Liar hat does match. Try the Truth-teller hat too: the condition “I am a Liar” does not happen, so the promise is not broken.' },
        { id: 'dua', teks: 'Both', benar: true },
        {
          id: 'tak-seorang',
          teks: 'No one',
          benar: false,
          miskonsepsi: 'mis.kalimat-aneh-pasti-mustahil',
          umpanBalik:
            'It does sound like Citra’s sentence. But check what it says in each world. If Ucok tells the truth, the condition does not happen, so it is true. If Ucok is a Liar, the result does not happen, so it is false. It matches both hats.',
        },
      ],
    },
    { kind: 'khusus', id: 'jp25-kolom-selalu', judul: 'Three: the always-true column' },
  ],

  explanation:
    'Some sentences are always true, some always false, and some depend on the world. On the island, an always-true sentence forces the Truth-teller hat, and an always-false one forces the Liar hat. A sentence that no one can say is a different matter: what it says clashes with its speaker. In the next lesson you go back to leaky puzzles, and find that even a leaky puzzle can make something certain.',

  jawabanTebakan: ['tautology', 'contradiction', 'contingent', 'no one'],
} as const satisfies TerjemahanLogika<KontenJP25>
