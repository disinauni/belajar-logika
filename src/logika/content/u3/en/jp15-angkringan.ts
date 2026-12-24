import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { KontenJP15 } from '../jp15-angkringan.js'

/** English for lesson #15. The Indonesian file stays the source of truth. No he/she (01 §6). */
export const lessonJP15En = {
  node: 'log.JP15',
  title: 'At the Food Stall',
  judulLatihan: 'Exercise: Who Ordered What?',
  description: 'Three people, three glasses and two clues.',
  pengait: 'Evening at the food stall. Three people ordered three different drinks, but the seller has forgotten who ordered what. The seller remembers only two small things. Is that enough?',

  peraga: {
    label: 'Demo: The Food Stall Table',
    pemicu: 'Each person ordered exactly one drink, and no two people ordered the same drink.',
    tanya: 'No clue mentions Zahra. Can Zahra’s drink be worked out for certain?',
    opsiTebakan: [
      { id: 'pasti', teks: 'Yes, Zahra’s drink is certain' },
      { id: 'dua', teks: 'No, Zahra still has two possibilities' },
      { id: 'bebas', teks: 'No, Zahra could have ordered any drink' },
    ],
    umpanBalikTebakan: {
      pasti: 'Right. Zahra does not need to be mentioned, because the other two people have already taken two of the glasses.',
      dua: 'That makes sense if Sekar’s clue is left out. Look at Yosef first: P2 leaves one glass for Yosef. After that, how many choices does Zahra have left?',
      bebas:
        'Almost everyone thinks so at first: if someone is not mentioned, nothing is known. But there are only three glasses, and each glass goes to one person. What the others take decides Zahra’s too.',
    },
    jawab: 'pasti',
    petunjuk: ['Sekar did not order coffee.', 'Yosef did not order iced tea, and did not order coffee.'],
    labelBenda: { esteh: 'iced tea', kopi: 'coffee', jahe: 'ginger tea' },
    penghitung: 'Arrangements you have tried: {n} of {m}',
    lolos: 'No clue is broken.',
    dilanggar: 'Clue {p} is broken.',
    tombolLihat: 'Show every arrangement',
    judulRak: 'Every arrangement',
    sisa: '{n} of {m} arrangements left.',
    ariaLepas: 'Clue {p} released. {n} of {m} arrangements left.',
    tepat: 'Your guess was right.',
    meleset: 'Your guess missed.',
    akhir: 'On the table, the glasses slide back in the order of the reasoning.',
  },

  sesudahPeraga: [
    'Zahra’s drink has to be coffee, even though no clue mentions Zahra. Yosef can only have the ginger tea. Sekar did not have coffee, and the ginger tea is already Yosef’s, so Sekar had the iced tea. The only glass left is the coffee.',
    'Here a world is no longer a set of hats, but a pairing of people with drinks. The count works differently too. On an island of three people there are 8 worlds, because each person is free to pick a hat (#4). At this table there are only 6: the first person has 3 glasses to choose from, the second has 2 left, the third has 1 left. A glass that has been taken cannot be taken again.',
    'The filtering tool is the same filter from #5: each clue knocks down the cards that do not fit, and the order of the clues does not change which cards are left at the end.',
  ],

  latihan: [
    {
      kind: 'isi-kisi',
      id: 'jp15-tiga-piring',
      judul: 'One: three plates',
      prompt: 'Togar, Nengah and Juwita each took a different dish: nasi kucing, sate usus or tempe mendoan. Place the plates, then check.',
      kisi: 'u3.latihan-15-angkringan',
      mode: 'meja',
      teksPetunjuk: ['Togar did not take the sate usus.', 'Nengah took the tempe mendoan or the nasi kucing.', 'Togar took the tempe mendoan or the sate usus.'],
      labelBenda: { nasi: 'nasi kucing', sate: 'sate usus', tempe: 'tempe mendoan' },
      petunjuk: 'Start with the person mentioned twice. Put the two clues about Togar together: how many plates are left for Togar?',
    },
    {
      kind: 'angka',
      id: 'jp15-empat-orang',
      judul: 'Two: four people',
      prompt: 'Suppose four people order four different drinks, one drink each. How many arrangements are possible before any clue?',
      kunci: 24,
      umpanBalik: {
        '16': 'That is the number of boxes if every person is paired with every drink. But one arrangement uses four boxes at once. Count the choices one at a time: the first person has 4 choices; how many are left for the second?',
        '8': 'That is the number for an island of three. Here the number of people has grown, and each drink can be taken only once.',
        '10': 'You added 4 + 3 + 2 + 1. Those choices all happen together in one arrangement, so they multiply.',
      },
      umpanBalikLain: 'Count the choices one at a time: 4 for the first person, then one fewer each time.',
    },
    {
      kind: 'pg',
      id: 'jp15-kenapa-enam',
      judul: 'Three: why not eight?',
      prompt: 'An island of three people has 8 worlds. The table of three had only 6. Why?',
      opsi: [
        { id: 'sekali', teks: 'Each glass can go to only one person, so the next person has fewer choices', benar: true },
        {
          id: 'zahra',
          teks: 'Because Zahra is not mentioned in any clue',
          benar: false,
          umpanBalik: 'The number of arrangements is counted before there are any clues. Clues only knock cards down; they do not decide how many cards there are at the start.',
        },
        {
          id: 'tiga',
          teks: 'Because there are three drinks but only two hats',
          benar: false,
          miskonsepsi: 'mis.kisi-dua-pangkat',
          umpanBalik: 'If each person could freely pick from three drinks, there would be 27. What makes it small is the no-sharing rule: a glass already taken drops out of the choices.',
        },
      ],
    },
  ],

  explanation:
    'Pairing puzzles have worlds of their own: each person gets exactly one item, and each item goes to exactly one person. There are fewer world cards than on the island, but the method is the same: write down every possibility, then let the clues knock them down. In the next lesson there are too many cards to lay out: four people already make 24 arrangements. For that there is a more compact tool: a grid.',

  jawabanTebakan: ['certain', 'coffee', 'Zahra'],
} as const satisfies TerjemahanLogika<KontenJP15>
