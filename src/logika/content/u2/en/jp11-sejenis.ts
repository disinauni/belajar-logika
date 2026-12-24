import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import { sejenis } from '../../../lib/pulau.js'
import type { KontenJP11 } from '../jp11-sejenis.js'

/** English for lesson #11. The Indonesian file stays the source of truth. No he/she (01 §6). */
export const lessonJP11En = {
  node: 'log.JP11',
  title: 'The Same Kind as Me',
  judulLatihan: 'Practising “the same kind”',
  description: 'A sentence about two people, and what it reveals.',
  pengait: 'Gilang says, “Kirana and I are the same kind.” The sentence mentions its own speaker, so it seems only Gilang knows what it means. Does it reveal anyone’s hat?',

  ucapan: { gilang: 'Kirana and I are the same kind.', kirana: 'Gilang is a liar.' },

  peraga: {
    label: 'Demo: The World Rack',
    pemicu: 'Gilang’s statement is about to be released onto the four cards. Afterwards, what do we know for sure?',
    opsiTebakan: [
      { id: 'gilang', teks: 'Gilang is a Truth-teller' },
      { id: 'kirana', teks: 'Kirana is a Truth-teller' },
      { id: 'tidak-ada', teks: 'No hat is certain yet' },
      { id: 'dua', teks: 'Both are Truth-tellers' },
    ],
    umpanBalikTebakan: {
      gilang: 'Natural enough, since the sentence is about Gilang. But look at the cards left: Gilang is a Truth-teller on one and a Liar on the other. Gilang’s hat is still open.',
      'tidak-ada': 'Almost everyone guesses that first: a sentence about yourself feels impossible to check. But the two cards left agree on one thing: Kirana is a Truth-teller on both.',
      dua: 'The card with Gilang and Kirana both Truth-tellers does survive, but one more card survives too.',
      kirana: 'Right. Gilang’s sentence does not reveal Gilang’s own hat; it reveals Kirana’s.',
    },
    tepat: 'Your guess was right.',
    meleset: 'In fact, the only certain thing is: Kirana is a Truth-teller.',
    pengingat: 'Same kind = both Truth-tellers or both Liars.',
    tebakDulu: 'Guess first. The statement can be released once your guess is locked in.',
    lepasGilang: 'Release Gilang’s statement',
    lepasKirana: 'Release Kirana’s statement',
    ketukKartu: 'Tap a card to see why.',
    alasan: {
      TT: 'Gilang a Truth-teller, Kirana a Truth-teller: same kind, the sentence is true. Match.',
      FT: 'Gilang a Liar, Kirana a Truth-teller: different kinds, the sentence is false. Fits a Liar.',
      TF: 'Gilang is a Truth-teller, but a different kind from Kirana: the sentence is false. No match.',
      FF: 'Both Liars is also the same kind. Gilang’s sentence is true here, yet Gilang is a Liar. No match.',
    },
    kolomKirana: 'Kirana on every remaining card: Truth-teller',
    liveGilang: 'Gilang’s statement is released: 2 cards fall, 2 remain. Kirana is a Truth-teller on every remaining card.',
    tahap2: 'Now Kirana speaks too.',
    liveKirana: 'Kirana’s statement is released: 1 card falls, {solusi} remains.',
    sisaSatu: 'One card remains: {solusi}.',
  },

  sesudahPeraga: [
    'The same kind means both Truth-tellers or both Liars. “A and B are the same kind” is true in two worlds, including the one where both are Liars. The Liar–Liar card falls precisely because the sentence is true there, while Gilang is a Liar.',
    'The surprise: anyone who says “X and I are the same kind” reveals X’s hat, not their own. If the speaker is a Truth-teller, X is the same kind, so X is a Truth-teller. If the speaker is a Liar, the sentence is a lie, so X is a different kind, and that also makes X a Truth-teller. Two suppositions, one result. This is the supposing tool from Suppose Gita Tells the Truth…, used on a new word.',
  ],

  latihan: [
    {
      kind: 'pg',
      id: 'jp11-aku-dan-x',
      judul: 'Whoever the speaker is',
      prompt: 'On any island, whoever says, “X and I are the same kind,” …',
      opsi: [
        { id: 'x-jujur', teks: '…makes X certainly a Truth-teller', benar: true },
        {
          id: 'diri-jujur',
          teks: '…must be a Truth-teller themselves',
          benar: false,
          umpanBalik: 'A Liar can say it too, as long as X is a Truth-teller: the sentence becomes a lie, true to type. Gilang could still be either kind.',
          miskonsepsi: 'mis.kalimat-diri-membuka-diri',
        },
        { id: 'sejenis', teks: '…must be the same kind as X', benar: false, umpanBalik: 'That only holds if the speaker is a Truth-teller. If the speaker is a Liar, the sentence is false, so the speaker is actually a different kind from X.' },
        {
          id: 'tak-ada',
          teks: '…tells us nothing',
          benar: false,
          umpanBalik: 'Try both suppositions for the speaker. Both end with the same hat for X.',
          miskonsepsi: 'mis.kalimat-diri-tak-berisi',
        },
      ],
    },
    {
      kind: 'pilih-dunia',
      id: 'jp11-kapan-sejenis',
      judul: 'When is “the same kind” true?',
      prompt: 'Tap every card on which the sentence “Fauzan and Gracia are the same kind” is true.',
      ruang: { atom: ['fauzan', 'gracia'] },
      formula: sejenis('fauzan', 'gracia'),
      umpanBalik: {
        terlewat: 'Both Liars is also the same kind. That card makes the sentence true too.',
        salahPilih: 'On this card their hats differ, so they are not the same kind.',
      },
    },
    {
      kind: 'susun-topi',
      id: 'jp11-johan-kezia-lestari',
      judul: 'Different kinds',
      prompt: 'Johan says, “Kezia is a liar.” Kezia says, “Lestari and I are different kinds.” Lestari says, “Kezia and I are different kinds.” Set their hats, then check.',
      tekaTeki: 'u2.johan-kezia-lestari',
      ucapan: { johan: 'Kezia is a liar.', kezia: 'Lestari and I are different kinds.', lestari: 'Kezia and I are different kinds.' },
      pesanBenar: 'Correct! Kezia and Lestari say the same thing, and both are lying.',
      petunjuk: 'Think about what “X and I are different kinds” reveals: like “the same kind”, but flipped.',
    },
    {
      kind: 'pg',
      id: 'jp11-markus-nabila',
      judul: 'A different kind from me',
      prompt: 'Markus says, “Nabila and I are different kinds.” What is certain?',
      opsi: [
        { id: 'nabila-p', teks: 'Nabila is a Liar', benar: true },
        {
          id: 'markus-p',
          teks: 'Markus is a Liar',
          benar: false,
          umpanBalik: 'Try both suppositions for Markus. If both survive, Markus’s hat is not settled. Look for whose hat is the same in both.',
          miskonsepsi: 'mis.kalimat-diri-membuka-diri',
        },
        { id: 'nabila-j', teks: 'Nabila is a Truth-teller', benar: false, umpanBalik: 'That is the result for “the same kind”. Markus’s sentence uses “different kinds”. Suppose Markus is a Truth-teller, then a Liar.' },
        {
          id: 'tak-ada',
          teks: 'Nothing is certain',
          benar: false,
          umpanBalik: 'Try both suppositions for Markus. Is any hat the same in both?',
          miskonsepsi: 'mis.kalimat-diri-tak-berisi',
        },
      ],
    },
  ],

  explanation:
    '“The same kind” is true when two people wear the same hat, both Truth-tellers or both Liars. “X and I are the same kind” has a special property: it does not reveal the speaker’s hat, but it always reveals X as a Truth-teller. Its opposite, “X and I are different kinds”, always reveals X as a Liar. Remember this whenever an islander compares themselves with someone else. In the next lesson, someone makes a promise with “if…, then…”. When exactly is that promise broken?',

  jawabanTebakan: ['Kirana'],
} as const satisfies TerjemahanLogika<KontenJP11>
