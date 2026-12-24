import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import { SASARAN_23, UBIN_23, type KontenJP23 } from '../jp23-dua-kalimat.js'

const differ = (w: string) => `This pair differs in the world ${w}: there one is true, the other false.`
const RT_TL = 'Raka a Truth-teller, Tika a Liar'
const RL_TT = 'Raka a Liar, Tika a Truth-teller'
const RT_TT = 'Raka a Truth-teller, Tika a Truth-teller'
const RL_TL = 'Raka a Liar, Tika a Liar'

/** English for lesson #23. No he/she (01 §6). */
export const lessonJP23En = {
  node: 'log.JP23',
  title: 'Two Sentences, One Filter?',
  judulLatihan: 'Exercise: Twin Sentences',
  description: 'Two sentences that sound alike.',
  pengait: 'Two sentences about Raka and Tika. They sound alike, and most people take them to mean the same. Release both at once, and let the cards decide.',

  peraga: {
    label: 'Demo: Two Racks Side by Side',
    tebakTanya: 'Sentence A and sentence B: twins (leaving the same cards) or not?',
    opsiTebakan: [
      { id: 'kembar', teks: 'Twins' },
      { id: 'tidak', teks: 'Not twins' },
    ],
    umpanBalikTebakan: {
      kembar:
        'Almost everyone guesses that first: “not” seems to split between Raka and Tika. Look at the card Raka Truth-teller–Tika Liar. There sentence A is true (they really are not both truth-tellers), but sentence B is false.',
      tidak: 'Right. One card that differs is enough.',
    },
    tepat: 'Your guess was right.',
    meleset: 'Your guess missed.',
    pemicu: 'The cards where the sentence is true stay standing. Two sentences are twins if they leave exactly the same cards.',
    kalimatA: 'It is not true that Raka and Tika both tell the truth.',
    kalimatB: 'Raka and Tika are both Liars.',
    kalimatB2: 'At least one of them is a Liar.',
    papanA: 'Sentence A',
    papanB: 'Sentence B',
    lepaskan: 'Release both',
    ganti: 'Change the right-hand sentence',
    kembar: 'twins',
    tidakKembar: 'not twins',
    diSiniBeda: 'Thick-outlined cards: here they differ.',
    ariaLepas: 'Left: {kiri} cards standing. Right: {kanan} cards standing. {status}.',
    ariaBeda: 'They differ on the cards {kartu}.',
    dan: 'and',
  },

  sesudahPeraga: [
    'Sentences A and B sound the same, but they leave different cards. One card is enough: in the world where Raka is a Truth-teller and Tika a Liar, A is true and B is false. So they are not the same filter.',
    'Two sentences that knock down exactly the same cards in every world are called equivalent. A and B2 (“at least one of them is a Liar”) are equivalent. To prove two sentences are not equivalent, one differing row is enough. To prove they are equivalent, every row has to be checked, and the table from #22 does that for you.',
    'Why is A not the same as B? Remember the Liar who said “A and B” in #9: the sentence only needs to be false in one part. “It is not true that Raka and Tika both tell the truth” means at least one part is false, not both. The word “not” cannot just be shared out; it turns “and” into “or”.',
  ],

  latihan: [
    {
      kind: 'pg',
      id: 'jp23-kebalikan-atau',
      judul: 'One: the opposite of “or”',
      prompt: 'Which sentence is equivalent to “It is not true that Raka or Tika tells the truth”?',
      opsi: [
        { id: 'sama-pembual', teks: 'Raka and Tika are both Liars', benar: true },
        {
          id: 'salah-satu',
          teks: 'Raka is a Liar or Tika is a Liar',
          benar: false,
          miskonsepsi: 'mis.ilusi-linearitas',
          umpanBalik:
            'This mirrors the guess in the demo: “not” is shared out without changing “or”. Look at the world Raka Truth-teller–Tika Liar: Raka tells the truth, so the original sentence is false, but “Raka is a Liar or Tika is a Liar” is true.',
        },
        {
          id: 'beda',
          teks: 'Raka and Tika are different kinds',
          benar: false,
          umpanBalik: 'In the world Raka Truth-teller–Tika Liar they are different kinds, so this sentence is true. But the original is false there, because Raka tells the truth.',
        },
      ],
    },
    {
      kind: 'cocok',
      id: 'jp23-pasangan-kembar',
      judul: 'Two: match the twins',
      prompt: 'Match each sentence on the left with its equivalent on the right. One sentence on the right has no partner.',
      golongan: [
        { id: 'sejenis', teks: 'Raka and Tika are the same kind' },
        { id: 'tidak-sama-pembual', teks: 'It is not true that Raka and Tika are both Liars' },
        { id: 'raka-jujur', teks: 'Raka tells the truth' },
        { id: 'tidak-raka-atau-tika', teks: 'It is not true that Raka or Tika tells the truth' },
        { id: 'sama-jujur', teks: 'Raka and Tika both tell the truth' },
      ],
      butir: [
        {
          id: 'k1',
          teks: 'It is not true that Raka and Tika are different kinds',
          kunci: 'sejenis',
          umpanBalik: { 'tidak-sama-pembual': differ(RT_TL), 'raka-jujur': differ(RT_TL), 'tidak-raka-atau-tika': differ(RT_TT), 'sama-jujur': differ(RL_TL) },
        },
        {
          id: 'k2',
          teks: 'Raka tells the truth or Tika tells the truth',
          kunci: 'tidak-sama-pembual',
          umpanBalik: {
            sejenis: differ(RT_TL),
            'raka-jujur': differ(RL_TT),
            'tidak-raka-atau-tika': differ(RT_TT),
            'sama-jujur': '“Or” from #10 is the loose kind: one truth-teller is enough; it does not have to be both.',
          },
        },
        {
          id: 'k3',
          teks: 'It is not true that Raka is a Liar',
          kunci: 'raka-jujur',
          umpanBalik: { sejenis: differ(RT_TL), 'tidak-sama-pembual': differ(RL_TT), 'tidak-raka-atau-tika': differ(RT_TT), 'sama-jujur': differ(RT_TL) },
        },
        {
          id: 'k4',
          teks: 'Raka and Tika are both Liars',
          kunci: 'tidak-raka-atau-tika',
          umpanBalik: { sejenis: differ(RT_TT), 'tidak-sama-pembual': differ(RT_TT), 'raka-jujur': differ(RT_TT), 'sama-jujur': differ(RT_TT) },
        },
      ],
    },
    {
      kind: 'susun-kalimat',
      id: 'jp23-tanpa-tidak-benar',
      judul: 'Three: without “it is not true that”',
      prompt: 'Build a sentence equivalent to “It is not true that Raka tells the truth and Tika is a Liar”, without using the tile “it is not true that”.',
      ubin: UBIN_23,
      tokoh: ['raka', 'tika'],
      sasaran: { setaraDengan: SASARAN_23 },
      umpanBalik: {
        'tidak-setara':
          'Not equivalent yet: in some world your sentence and the target have different values. The opposite of “and” is not “and” again; try checking the world Raka Truth-teller–Tika Truth-teller.',
      },
      petunjuk: 'Remember the demo: turning “and” around makes it “or”, and each part gets turned around too.',
    },
  ],

  explanation:
    'Equivalent means knocking down the same worlds in every row. One differing row is enough to rule it out. With this tool you can check for yourself whether two sentences really say the same thing. In the next lesson the tool is used on Bu Ratna’s umbrella promise. That promise can be turned around in four ways. Which ones still mean the same?',

  jawabanTebakan: ['twins', 'not twins', 'equivalent'],
} as const satisfies TerjemahanLogika<KontenJP23>
