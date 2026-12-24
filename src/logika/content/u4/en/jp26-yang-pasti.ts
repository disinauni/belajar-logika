import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import { KEPING_26_L1, KEPING_26_L2, type KontenJP26 } from '../jp26-yang-pasti.js'

/** English for lesson #26. No he/she (01 §6). */
export const lessonJP26En = {
  node: 'log.JP26',
  title: 'Certain or Merely Possible',
  judulLatihan: 'Exercise: Three Drawers',
  description: 'Even a leaky puzzle can make something certain.',
  pengait: 'Jefri and Kadek from #3 are back, still saying each other tells the truth. This time Nadia speaks too. The puzzle still leaks. Does that mean we know nothing?',

  ucapan: {
    jefri: 'Kadek tells the truth.',
    kadek: 'Jefri tells the truth.',
    nadia: 'Jefri and Kadek are different kinds.',
  },

  peraga: {
    label: 'Demo: Three Drawers',
    tebakTanya: 'This puzzle leaks: two worlds are left. Is Nadia’s hat already certain?',
    opsiTebakan: [
      { id: 'pasti', teks: 'Yes, Nadia’s hat is already certain' },
      { id: 'ikut-bocor', teks: 'No, Nadia’s hat leaks too' },
      { id: 'tak-ada', teks: 'Nothing is certain in a leaky puzzle' },
    ],
    umpanBalikTebakan: {
      pasti: 'Right. Look at both cards: Nadia wears the same hat on both.',
      'ikut-bocor':
        'It is natural to think the leak spreads to everyone. But leaking only means there is more than one card. Check Nadia’s hat on both cards that are left.',
      'tak-ada':
        'Almost everyone guesses that first: if the answer is not unique, there is nothing to hold on to. But something true on every remaining card is still certain, however many cards there are.',
    },
    tepat: 'Your guess was right.',
    meleset: 'Your guess missed.',
    pemicu: 'Certain = true on every card left. Possible = true on some. Impossible = true on none.',
    bocor: 'leaky puzzle: 2 worlds',
    jejak: 'filtering trail:',
    labelKeping: ['Nadia is a Liar', 'Jefri tells the truth', 'Jefri and Kadek are the same kind', 'Kadek is a Liar', 'Nadia tells the truth'],
  },

  sesudahPeraga: [
    'This puzzle leaks, yet Nadia is definitely a Liar: a Liar in both remaining worlds. Jefri and Kadek are also definitely the same kind, even though we do not know which kind. As you found in #3, supposing Jefri is a Truth-teller and supposing Jefri is a Liar both hold up. Now we know what stays the same across both.',
    'This is what certain means: true in every world that is left. Possible: true in some. Impossible: true in none. To knock down “certain”, one remaining world that does not fit is enough.',
    'A conclusion that is certain in this way is called valid: no remaining world contradicts it. Valid does not need a unique answer. The three fates from #6 still apply: an impossible island leaves no worlds, a good puzzle leaves one, a leaky puzzle leaves several. And even in a leaky puzzle, what is certain stays certain.',
  ],

  latihan: [
    {
      kind: 'tandai-pasti',
      id: 'jp26-saling-tuduh',
      judul: 'One: mutual accusations',
      prompt:
        'Imam says, “Mahesa is a Liar.” Mahesa says, “Imam is a Liar.” Nindy says, “Imam and Mahesa both tell the truth.” This puzzle leaks. Put each piece in its drawer.',
      tekaTeki: 'u4.latihan-26-imam',
      keping: KEPING_26_L1,
      labelKeping: ['Nindy is a Liar', 'Imam tells the truth', 'Imam and Mahesa are different kinds', 'Mahesa and Nindy are both Liars', 'Imam and Mahesa both tell the truth'],
      petunjuk: 'Tap a piece and see which cards light up.',
    },
    {
      kind: 'tandai-pasti',
      id: 'jp26-tiga-dunia',
      judul: 'Two: three worlds',
      prompt: 'Bagas says, “Sofia tells the truth or Wahyu tells the truth.” Sofia says, “Bagas and I are the same kind.” Wahyu says nothing. Three worlds are left. Put each piece in its drawer.',
      tekaTeki: 'u4.latihan-26-bagas',
      keping: KEPING_26_L2,
      labelKeping: ['Bagas tells the truth', 'Sofia tells the truth', 'Sofia tells the truth or Wahyu tells the truth', 'Sofia and Wahyu are both Liars', 'Wahyu is a Liar'],
      petunjuk: 'Tap a piece and see which cards light up. Remember “the same kind as me” from #11: Sofia’s sentence reveals Bagas’s hat.',
    },
    {
      kind: 'pg',
      id: 'jp26-membantah-pasti',
      judul: 'Three: knocking down “certain”',
      prompt: 'Someone says, “In this puzzle, Sofia is certainly a Truth-teller.” What is enough to show, to knock that down?',
      opsi: [
        { id: 'satu-dunia', teks: 'One remaining world where Sofia is a Liar', benar: true },
        {
          id: 'semua-dunia',
          teks: 'Every remaining world has Sofia as a Liar',
          benar: false,
          umpanBalik: 'That proves more than needed: that Sofia is certainly a Liar. To knock down “certainly a Truth-teller”, one world that does not fit is enough.',
        },
        {
          id: 'tunggal',
          teks: 'The puzzle has to be made unique first',
          benar: false,
          miskonsepsi: 'mis.bocor-berarti-tak-tahu',
          umpanBalik: 'Certain and not certain can be checked in leaky puzzles too. Just look at the worlds that are left.',
        },
      ],
    },
  ],

  explanation:
    'Certain means true in every world that is left, and one counter-world is enough to knock it down. This holds for unique puzzles and leaky ones alike. So far, every sentence has been written in words. In the next lesson the words you have used so often, like not, and, or, if–then and same kind, get shorthand.',

  jawabanTebakan: ['Nadia is a Liar', 'certainly a Liar', 'Nadia’s hat is certain'],
} as const satisfies TerjemahanLogika<KontenJP26>
