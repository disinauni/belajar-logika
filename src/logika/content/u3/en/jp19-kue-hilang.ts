import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { KontenJP19 } from '../jp19-kue-hilang.js'

/** English for lesson #19. The Indonesian file stays the source of truth. No he/she (01 §6). */
export const lessonJP19En = {
  node: 'log.JP19',
  title: 'Who Ate the Cake?',
  judulLatihan: 'Exercise: Count the True Ones',
  description: 'Three suspects, one counting rule.',
  pengait: 'A slice of cake on the table is down to crumbs. Three people are asked, and each answers with one sentence. We do not know who is telling the truth. We only know how many are.',

  peraga: {
    label: 'Demo: Three Suspect Cards',
    pemicu: 'Tap a card to see who is telling the truth if that world is the real one.',
    tanya: 'Who ate the cake?',
    opsiTebakan: [
      { id: 'dinda', teks: 'Dinda' },
      { id: 'melati', teks: 'Melati' },
      { id: 'vina', teks: 'Vina' },
    ],
    umpanBalikTebakan: {
      dinda: 'Dinda is the only one accusing someone else, so suspecting Dinda is natural. Open Dinda’s card: in that world, Melati and Vina are both telling the truth. Two, not one.',
      melati: 'Almost everyone goes along with Dinda’s accusation first. Open Melati’s card: Dinda is telling the truth, and so is Vina. That is two people.',
      vina: 'Right. Only in Vina’s world is exactly one person telling the truth: Melati.',
    },
    jawab: 'vina',
    ucapan: { dinda: 'Melati ate the cake.', melati: 'It wasn’t me.', vina: 'It wasn’t me.' },
    papanAturan: 'Only one of them is telling the truth.',
    stempel: 'Only one is true',
    ariaBuka: 'If {nama} did it: {rinci}. Telling the truth: {n}.',
    benarSingkat: 'true',
    tidakSingkat: 'not',
    tepat: 'Your guess was right.',
    meleset: 'Your guess missed.',
  },

  sesudahPeraga: [
    'It was Vina, and we know it without ever knowing who is honest. There are no hats here. There is only one counting rule: only one person is telling the truth.',
    'The method is still the bubble check from #1. Set up one world, then check every sentence. The difference is that we do not match each sentence with its speaker’s hat. We count how many sentences are true, then compare that with the rule. Dinda’s world and Melati’s world both have two true sentences, so both fall. Vina’s world has exactly one.',
    '"Exactly one" is the counting phrase from #13. There an islander said it. Here it becomes a rule of the story, and it turns out to be enough to point to who did it.',
  ],

  latihan: [
    {
      kind: 'pilih-pelaku',
      id: 'jp19-kandang',
      judul: 'One: the chicken coop',
      prompt: 'Someone forgot to close the chicken coop, and the chickens are wandering around the yard. Four people are asked. Only one of them is telling the truth. Who forgot to close it?',
      kasus: 'u3.latihan-19-kandang',
      ucapan: { butet: 'It wasn’t me.', kemal: 'Butet forgot.', rahma: 'Kemal forgot.', halim: 'It wasn’t Rahma.' },
      petunjuk: 'Open every card and look at its count. Find the card whose count is exactly one.',
    },
    {
      kind: 'pg',
      id: 'jp19-aturan-dibalik',
      judul: 'Two: the rule turned around',
      prompt: 'Back to the cake case. Suppose the rule is changed to: "Only one of them is lying." Who did it?',
      opsi: [
        {
          id: 'dinda',
          teks: 'Dinda',
          benar: false,
          umpanBalik: '"Only one is lying" means two people are telling the truth. The count on each card stays the same: Dinda 2, Melati 2, Vina 1. How many cards have exactly two?',
        },
        {
          id: 'melati',
          teks: 'Melati',
          benar: false,
          umpanBalik: '"Only one is lying" means two people are telling the truth. The count on each card stays the same: Dinda 2, Melati 2, Vina 1. How many cards have exactly two?',
        },
        {
          id: 'vina',
          teks: 'Vina, same as before',
          benar: false,
          umpanBalik: 'Vina’s card has only one true sentence, so in that world two people are lying. The new rule throws out Vina’s card.',
          miskonsepsi: 'mis.aturan-dibalik-hasil-sama',
        },
        { id: 'dua', teks: 'It cannot be pinned down: Dinda or Melati', benar: true, umpanBalik: 'Right. Two cards pass, so the case leaks, just like the leaky puzzles in #6.' },
      ],
    },
    {
      kind: 'pg',
      id: 'jp19-tanpa-tahu-siapa',
      judul: 'Three: without knowing who',
      prompt: 'In the cake case, why could we find who did it without knowing who was telling the truth?',
      opsi: [
        { id: 'hitung', teks: 'Because on each card we only need to count the true sentences and compare that with the rule', benar: true, umpanBalik: 'Right. The count on each card is enough; we never need to know who is honest.' },
        { id: 'sedikit', teks: 'Because Vina said the least', benar: false, umpanBalik: 'Melati and Vina said sentences of the same length, in fact exactly the same words. What decides it is the count on each card.' },
        { id: 'bukan-aku', teks: 'Because people who say "it wasn’t me" usually did it', benar: false, umpanBalik: 'Melati also said "it wasn’t me", and Melati did not do it. In this puzzle, hunches are replaced by counting.' },
      ],
    },
  ],

  explanation:
    'A counting rule can stand in for hats: we do not need to know who is honest to know what happened. In the next lesson the two are combined. The hat-wearing islanders are back, and now there is an event as well. We do not know who did it, and we do not know who is lying. Two unknowns at once. How many worlds is that?',

  jawabanTebakan: ['Vina'],
} as const satisfies TerjemahanLogika<KontenJP19>
