import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { KontenJP12 } from '../jp12-kalau-maka.js'

/** English for lesson #12. The Indonesian file stays the source of truth. No he/she (01 §6). */
export const lessonJP12En = {
  node: 'log.JP12',
  title: 'The Umbrella Promise',
  judulLatihan: 'Practising if–then',
  description: 'When is a promise broken?',
  pengait: 'Bu Ratna promises, “If it rains, I’ll take an umbrella.” Four days go by. On which day does Bu Ratna break the promise? Guess before the day cards are turned over.',

  ucapan: { lutfi: 'If I tell the truth, then Yudi tells the truth.' },

  peraga: {
    label: 'Demo: The Umbrella Promise',
    pemicu: 'On what kind of day does Bu Ratna break the promise?',
    opsiTebakan: [
      { id: 'hujan-tanpa', teks: 'Only a rainy day without an umbrella' },
      { id: 'dua-arah', teks: 'A rainy day without an umbrella, and a sunny day with one' },
      { id: 'kecuali', teks: 'Every day except a rainy day with an umbrella' },
    ],
    umpanBalikTebakan: {
      'dua-arah': 'Almost everyone guesses that first: taking an umbrella on a sunny day feels off-promise. But Bu Ratna promised nothing about sunny days. Umbrella or not on a sunny day, the promise stays intact.',
      kecuali: 'You read the promise as if it said “I only go out when it rains and I have an umbrella”. But the promise only talks about rainy days. A sunny day, whatever is carried, cannot break it.',
      'hujan-tanpa': 'Right. A promise can only be broken when its condition happens and its result does not.',
    },
    tepat: 'Your guess was right.',
    meleset: 'In fact, only one day breaks the promise.',
    janji: 'If it rains, I’ll take an umbrella.',
    janjiNaga: 'If I’m a dragon, I can fly.',
    tebakDulu: 'Guess first. The day cards can be turned over once your guess is locked in.',
    ketukHari: 'Tap a day card to turn it over.',
    hari: { senin: 'Monday', selasa: 'Tuesday', rabu: 'Wednesday', kamis: 'Thursday' },
    tertutup: 'not turned over',
    hujan: 'rain',
    cerah: 'sunny',
    denganPayung: 'takes an umbrella',
    tanpaPayung: 'has no umbrella',
    stempelIngkar: 'BROKEN',
    stempelTepati: 'KEPT',
    catatanCerah: 'Nothing was promised for sunny days.',
    liveHari: '{hari}: {cuaca}, {nama} {payung}. {putusan}',
    putusanIngkar: 'Promise broken.',
    putusanTepati: 'Promise kept.',
    nagaJudul: 'A second promise',
    nagaPetunjuk: 'The BROKEN stamp is in your hand. Tap any day card to stamp it.',
    nagaPantul: 'Bu Ratna is not a dragon on any day. This promise cannot be broken.',
    capKe: 'Stamp BROKEN on {hari}',
    pulauJudul: 'Now on the island: Lutfi and Yudi.',
    lepasLutfi: 'Release Lutfi’s statement',
    sisaPulau: 'One card remains: {solusi}.',
    alasanPulau: 'Suppose Lutfi is a Liar: the promise must be broken, and a promise is only broken if its condition happens, that is, Lutfi tells the truth. That is a contradiction. So Lutfi is a Truth-teller, and the promise is kept: Yudi is a Truth-teller.',
    livePulau: 'Lutfi’s statement is released: 3 cards fall, {solusi} remains.',
  },

  sesudahPeraga: [
    'The promise “if it rains, I’ll take an umbrella” only talks about rainy days. It is broken only when its condition happens and its result does not: rain, but no umbrella. On a sunny day the promise asks for nothing, so taking an umbrella or not both keep it.',
    'The dragon promise is the extreme case. Its condition never happens, so the promise can never be broken. It sounds strange, but the rule is the same.',
    'On the island, this rule reveals Lutfi’s hat. Suppose Lutfi is a Liar: the promise must be broken, but that needs Lutfi to tell the truth. The supposition collapses, as in Suppose Gita Tells the Truth…, so Lutfi is a Truth-teller.',
  ],

  latihan: [
    {
      kind: 'cocok',
      id: 'jp12-janji-tiur',
      judul: 'Tiur’s promise',
      prompt: 'Tiur promises, “If I win the contest, I’ll treat you all to bakso.” For each case, is the promise kept or broken?',
      golongan: [
        { id: 'tepati', teks: 'Kept (not broken)' },
        { id: 'langgar', teks: 'Broken' },
      ],
      butir: [
        { id: 'menang-traktir', teks: 'Tiur wins and treats everyone to bakso.', kunci: 'tepati', umpanBalik: { langgar: 'The condition happened and so did the result, exactly as promised.' } },
        { id: 'menang-tidak', teks: 'Tiur wins but doesn’t treat anyone.', kunci: 'langgar', umpanBalik: { tepati: 'The condition happened, the result did not. This is the only way to break the promise.' } },
        { id: 'kalah-traktir', teks: 'Tiur loses but treats everyone to bakso anyway.', kunci: 'tepati', umpanBalik: { langgar: 'Tiur promised nothing about losing. Treating everyone is still allowed, and the promise is not broken.' } },
        { id: 'kalah-tidak', teks: 'Tiur loses and doesn’t treat anyone.', kunci: 'tepati', umpanBalik: { langgar: 'The condition did not happen, so the promise asked for nothing. Nothing was broken.' } },
      ],
    },
    {
      kind: 'susun-topi',
      id: 'jp12-rendra-asri-tomi',
      judul: 'Promises on the island',
      prompt: 'Rendra says, “Asri is a liar.” Asri says, “If I am a liar, then Rendra tells the truth.” Tomi says, “If Rendra tells the truth, then Asri is a liar.” Set their hats, then check.',
      tekaTeki: 'u2.rendra-asri-tomi',
      ucapan: { rendra: 'Asri is a liar.', asri: 'If I am a liar, then Rendra tells the truth.', tomi: 'If Rendra tells the truth, then Asri is a liar.' },
      pesanBenar: 'Correct! Both promises are true because their conditions don’t happen, like Bu Ratna’s promise on a sunny day.',
      petunjuk: 'Suppose Asri is a Liar. What does that promise demand, and does it fit Rendra’s words?',
    },
    {
      kind: 'pg',
      id: 'jp12-kapan-dilanggar',
      judul: 'When is it broken?',
      prompt: 'When is the promise “If A, then B” broken?',
      opsi: [
        { id: 'a-tidak-b', teks: 'When A happens and B does not', benar: true },
        {
          id: 'b-tidak-a',
          teks: 'When B happens but A does not',
          benar: false,
          umpanBalik: 'That is like Bu Ratna taking an umbrella on a sunny day. The promise says nothing about days without A.',
          miskonsepsi: 'mis.implikasi-dibaca-dua-arah',
        },
        { id: 'a-tidak', teks: 'When A does not happen', benar: false, umpanBalik: 'If A does not happen, the promise asks for nothing, like the dragon promise.' },
        { id: 'dua-tidak', teks: 'When neither A nor B happens', benar: false, umpanBalik: 'A sunny day without an umbrella is an example: nothing was promised, nothing was broken.' },
      ],
    },
    {
      kind: 'pg',
      id: 'jp12-surat-dika',
      judul: 'A letter to the moon',
      prompt: 'Dika says, “If I can fly, I’ll deliver this letter to the moon.” Dika cannot fly. Is the promise broken?',
      opsi: [
        { id: 'tidak', teks: 'No. The condition doesn’t happen, so there is nothing to break.', benar: true },
        {
          id: 'ya',
          teks: 'Yes, because the letter never reaches the moon.',
          benar: false,
          umpanBalik: 'The letter does not arrive, but Dika only promised it in case of being able to fly. Just like Bu Ratna’s dragon promise.',
          miskonsepsi: 'mis.implikasi-sebagai-dan',
        },
        { id: 'bukan-janji', teks: 'A sentence like this isn’t a promise, so it can’t be judged.', benar: false, umpanBalik: 'The sentence is odd, but it can still be true or false. The rule is the same as for the umbrella promise.' },
        { id: 'tunggu', teks: 'We can’t tell until Dika can fly.', benar: false, umpanBalik: 'We already know Dika cannot fly. A promise whose condition does not happen is never broken.' },
      ],
    },
  ],

  explanation:
    'The promise “if A, then B” is broken only when A happens and B does not. In every other case the promise is kept, including when A does not happen at all. This rule makes a promise whose condition never happens, like the dragon promise, automatically true. On the island, the same rule reveals the hat of someone who makes a promise about themselves. In the next lesson, the islanders start talking about groups: all, some, and exactly one.',

  jawabanTebakan: ['ingkar', 'tanpa payung', 'broken', 'without an umbrella'],
} as const satisfies TerjemahanLogika<KontenJP12>
