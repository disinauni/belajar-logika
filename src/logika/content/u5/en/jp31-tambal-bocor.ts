import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { lessonJP31 } from '../jp31-tambal-bocor.js'

export const lessonJP31En = {
  node: 'log.JP31',
  title: 'Patching a Leaky Puzzle',
  judulLatihan: 'Exercise: Patch It Yourself',
  description: 'One new islander, one sentence, one answer.',
  pengait: 'Hana and Ivan stick up for each other. Their puzzle is leaky: two worlds both fit. Then Joko arrives and may say one sentence. Which sentence can close the leak?',

  ucapan: {
    hana: 'Ivan tells the truth.',
    ivan: 'Hana tells the truth.',
  },

  peraga: {
    label: 'Demo: The Puzzle Workshop',
    pemicu: 'Which sentence gives this puzzle exactly one answer?',
    datangkan: 'Bring in Joko',
    opsiTebakan: [
      { id: 'a', teks: 'A: Hana is a liar.' },
      { id: 'b', teks: 'B: Hana and I are the same kind.' },
      { id: 'c', teks: 'C: Hana and I are both liars.' },
      { id: 'd', teks: 'D: Hana and Ivan are different kinds.' },
    ],
    umpanBalikTebakan: {
      a: 'This sentence sounds decisive, and it does fix Joko’s hat in every world. But it doesn’t mention Joko, so in every old world exactly one of Joko’s hats fits. The half rule from #7: 4 cards become 2. The leak moves; it doesn’t close.',
      b: 'A clever choice, because this sentence mentions Joko. But remember Gilang in #11: “X and I are the same kind” reveals X’s hat, not the speaker’s. Hana must be a Truth-teller, but Joko is free. Still 2.',
      c: 'Exactly. Joko could not say it as a Truth-teller, because that would mean calling themself a liar. So Joko is a Liar and the sentence is false: it is not true that both of them are liars. Since Joko is certainly a Liar, Hana must be the Truth-teller. One world left.',
      d: 'In both remaining worlds Hana and Ivan are the same kind, so this sentence is always false. The only effect: Joko must be a Liar. Still 2.',
    },
    tepat: 'Your guess was right.',
    meleset: 'Not closed yet.',
    calon: 'Candidate sentences for Joko',
    serahkan: 'Give sentence {huruf} to Joko',
    aria: 'Joko says, “{kalimat}” {n} worlds left: {keranjang}.',
    matikanHana: 'Switch off Hana’s statement',
    hanaMati: 'Hana’s statement is no longer needed. Neither is Ivan’s. Both at once? Save that question for #33.',
    coba: 'Try all four candidates. Tap a card to change Joko’s sentence.',
    tahap: {
      rafi: {
        prompt: 'Gading says, “Lian is a liar.” Lian says, “Gading is a liar.” Rafi hasn’t spoken, so there are still 4 worlds. Build one sentence for Rafi so that this puzzle has exactly one answer.',
        tekaTeki: 'u5.gading-lian-rafi',
        tokoh: 'rafi',
        mode: 'tambah',
        nol: 'The island became impossible: no worlds left. Could Rafi say this sentence wearing either hat?',
        banyakTanpa: 'This sentence doesn’t mention Rafi, so the half rule applies: {m} cards become {n}.',
        banyakDengan: 'This sentence mentions Rafi, but {n} worlds are still left. Look at the surviving cards: whose hat still differs?',
        pesanBenar: 'Exactly one world left: {solusi}. Your patch works.',
        petunjuk: 'Try a sentence Rafi could not say as a Truth-teller, like patch C in the demo.',
      },
      winda: {
        prompt: 'Komang says, “Nayla and Ujang are the same kind.” Nayla says, “Komang and Ujang are both liars.” Ujang says, “Komang and I both tell the truth.” Two worlds still survive. Winda has just arrived. Build a sentence for Winda that patches this puzzle.',
        tekaTeki: 'u5.komang-nayla-ujang-winda',
        tokoh: 'winda',
        mode: 'tambah',
        nol: 'The island became impossible: no worlds left. Could Winda say this sentence wearing either hat?',
        banyakTanpa: 'This sentence doesn’t mention Winda, so the half rule applies: {m} cards become {n}.',
        banyakDengan: 'This sentence mentions Winda, but {n} worlds are still left. Look at the surviving cards: whose hat still differs?',
        pesanBenar: 'Exactly one world left: {solusi}. Your patch works.',
        petunjuk: 'Try a sentence Winda could not say as a Truth-teller, like patch C in the demo.',
      },
    },
  },

  sesudahPeraga: [
    'Three of the four candidates failed, even though they all sounded decisive. The reason is the half rule from #7. As soon as Joko arrived, every old world split in two: one with Joko as a Truth-teller, one with Joko as a Liar. A sentence from Joko that does not mention Joko always fits exactly one of those two halves. The result is always half: 4 becomes 2, never 1.',
    'Only a sentence that mentions Joko can filter more than that, and even then it isn’t guaranteed. “Hana and I are the same kind” mentions Joko, but what it reveals is Hana’s hat (the same-kind tool from #11).',
    'So patching a leaky puzzle is designing: find one sentence that knocks down every world but one, then hand it to the machine (#29) to check. There is a side effect: after the patch, Hana’s statement can be dropped, and so can Ivan’s. Joko’s sentence now does almost all the work.',
  ],

  latihan: [
    { kind: 'khusus', id: 'jp31-tambal-rafi', judul: 'One: a sentence for Rafi' },
    { kind: 'khusus', id: 'jp31-tambal-winda', judul: 'Two: a sentence for Winda' },
    {
      kind: 'pg',
      id: 'jp31-kenapa-a-gagal',
      judul: 'Three: why did candidate A fail?',
      prompt: 'Why didn’t candidate A (“Hana is a liar”) patch the Hana–Ivan puzzle?',
      opsi: [
        {
          id: 'kalimat-salah',
          teks: 'Because Hana is really a Truth-teller, so the sentence is false.',
          benar: false,
          umpanBalik: 'A false sentence is still a clue: a Joko who says it must be a Liar (#2). The trouble is, that only fixes Joko’s hat; it doesn’t cut down the Hana–Ivan worlds.',
        },
        { id: 'separuh', teks: 'Because the sentence doesn’t mention Joko, in every old world exactly one of Joko’s hats fits; the cards only drop by half.', benar: true },
        {
          id: 'terakhir',
          teks: 'Because Joko speaks last, the statement is weaker.',
          benar: false,
          umpanBalik: 'In #5 you saw that order doesn’t change what is left at the end. Joko’s statement would be just as weak if said first.',
        },
        {
          id: 'pembual-dilarang',
          teks: 'Because the word “liar” can’t be used in a patch.',
          benar: false,
          umpanBalik: 'Patch C also uses “liar”, and it works. What matters is who the sentence mentions.',
        },
      ],
    },
  ],

  explanation:
    'Every patch that worked mentioned its own speaker; the machine found no exceptions in either exercise. But mentioning yourself is not enough on its own. In the next lesson the problem is reversed: not too many worlds, but none at all.',

  jawabanTebakan: ['C', 'Joko', 'Hana', 'liar'],
} as const satisfies TerjemahanLogika<typeof lessonJP31>
