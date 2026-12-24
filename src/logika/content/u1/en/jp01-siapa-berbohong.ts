import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { KontenJP01 } from '../jp01-siapa-berbohong.js'

/** English for lesson #1. The Indonesian file stays the source of truth. No he/she (01 §6). */
export const lessonJP01En = {
  node: 'log.JP01',
  title: 'Who Is Lying?',
  judulLatihan: 'Truth-teller–Liar Island',
  description: 'One island, two islanders.',
  pengait: 'This island has two kinds of people, and their words alone tell you who is which.',

  ucapan: {
    ani: 'Budi is a liar.',
    budi: 'Ani and I are the same kind.',
    citra: 'I am a liar.',
  },

  peraga: {
    label: 'Demo',
    pemicu: 'Truth-tellers always tell the truth, Liars always lie. Tap a hat to guess who is which.',
    tombolKunci: 'Lock in my guess',
    tepat: 'Your guess survives.',
    meleset: 'Your guess collapses.',
    hasil: 'Out of {n} possible worlds, only one turns every bubble green: {solusi}.',
    judulDunia: 'Every possible world',
    datangkan: 'Bring in a third islander',
    citraTanya: 'Citra has just arrived and says, “I am a liar.” Do you think Citra is…',
    opsiJujur: 'A Truth-teller',
    opsiPembual: 'A Liar',
    opsiBukan: 'Neither can work',
    ketukCitra: 'Now tap Citra’s hat and try both colours.',
    citraJudul: 'No islander can say this sentence.',
    citraBadan:
      'If Citra is a Truth-teller, the sentence is true, so Citra is a Liar. If Citra is a Liar, the sentence is a lie, so Citra is a Truth-teller. The hat will never stop flipping.',
    citraTebakanBenar: 'Your guess was right.',
    citraTebakanMeleset: 'Almost everyone guesses that first.',
  },

  sesudahPeraga: [
    'You do not have to guess by gut feeling. Just set the hats, then check every bubble: a Truth-teller’s words must be true, a Liar’s words must be false. An arrangement that turns every bubble green is a possible world.',
    'Two people make four possible worlds, because each has two hat choices. In the Ani and Budi puzzle, three worlds collapse and one survives. That is what a good puzzle looks like: exactly one world left.',
    'Citra is a different story. “I am a liar” brings down every world, because with either hat the words do not match. The puzzle is not hard; nobody on this island can say that sentence at all.',
  ],

  latihan: [
    {
      kind: 'pg',
      id: 'jp01-dewi',
      judul: 'One: a sentence that is too safe',
      prompt: 'Dewi says, “I tell the truth.” How many possible worlds are there for Dewi?',
      opsi: [
        {
          id: '0',
          teks: '0, nobody can say it',
          benar: false,
          umpanBalik: 'Try the Liar hat: “I tell the truth” becomes a lie, and a Liar must lie. It matches.',
        },
        {
          id: '1',
          teks: '1, only a Truth-teller',
          benar: false,
          umpanBalik: 'A Truth-teller saying “I tell the truth” is telling the truth. But a Liar saying it is lying, true to type.',
        },
        { id: '2', teks: '2, both are possible', benar: true },
      ],
    },
    {
      kind: 'susun-topi',
      id: 'jp01-eko-fajar',
      judul: 'Two: set the hats',
      prompt: 'Eko says, “We are both liars.” Fajar says nothing. Set their hats, then check.',
      tekaTeki: 'u1.eko-fajar',
      pesanBenar: 'Correct! This is the only world that matches what Eko said.',
      petunjuk: 'Try the Truth-teller hat on Eko first. Can the sentence be true?',
    },
    {
      kind: 'susun-topi',
      id: 'jp01-lala-mira',
      judul: 'Three: two people, two statements',
      prompt: 'Lala says, “We are both truth-tellers.” Mira says, “Lala is a liar.” Set their hats, then check.',
      tekaTeki: 'u1.lala-mira',
      ucapan: { lala: 'We are both truth-tellers.', mira: 'Lala is a liar.' },
      pesanBenar: 'Correct! This is the only world that matches both statements.',
      petunjuk: 'Start with Lala. If Lala is a Truth-teller, what has to be true about Mira? Then check what Mira says.',
    },
    {
      kind: 'pg',
      id: 'jp01-kenapa-lala',
      judul: 'Four: why is Lala a Liar?',
      prompt: 'Lala’s hat turned out to be Liar. Which reason actually proves it?',
      opsi: [
        {
          id: 'andaikan',
          teks: 'If Lala were a Truth-teller, Mira would be one too, yet Mira says Lala is a liar. That supposition collapses.',
          benar: true,
        },
        {
          id: 'diri-sendiri',
          teks: 'Because Lala mentions Lala in the sentence',
          benar: false,
          umpanBalik: 'Mentioning yourself does not make a sentence false. Dewi does it too, and Dewi can still be a Truth-teller.',
        },
        {
          id: 'terakhir',
          teks: 'Because Mira speaks after Lala, so Mira’s words decide',
          benar: false,
          umpanBalik: 'The order of speaking changes nothing. What decides is which world matches both statements at once.',
        },
        {
          id: 'lolos',
          teks: 'Because that arrangement passed when it was checked',
          benar: false,
          umpanBalik: 'That is the result, not the reason. Suppose Lala is a Truth-teller, then follow what it means for Mira’s words.',
        },
      ],
    },
  ],

  explanation:
    'Every puzzle here was solved with the same tool: write down every possible world, then let each statement knock down the worlds that do not match. The result is always one of three things. Exactly one world: a good puzzle. Zero worlds: an impossible island, like Citra’s sentence. More than one: a leaky puzzle, like Dewi’s sentence. At the end of this chain you will use the same method, run by a machine, to check puzzles you make yourself.',

  jawabanTebakan: ['Ani', 'Budi'],
} as const satisfies TerjemahanLogika<KontenJP01>
