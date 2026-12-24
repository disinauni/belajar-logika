import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { KontenJP16 } from '../jp16-kisi-silang.js'

/** English for lesson #16. The Indonesian file stays the source of truth. No he/she (01 §6). */
export const lessonJP16En = {
  node: 'log.JP16',
  title: 'The Cross Grid',
  judulLatihan: 'Exercise: Fill In the Grid',
  description: 'One tick can cross out many boxes.',
  pengait: 'Four friends eat at a food stall, each ordering a different dish. Instead of laying out 24 cards, we use a small grid. Cross out one box, then watch what else moves.',

  peraga: {
    label: 'Demo: The Stall Grid',
    pemicu: 'Each person ordered one dish, and no two people ordered the same dish. ✗ means "no", ✓ means "for sure".',
    tanya: 'P2 and P3 cross out three boxes in Ayu’s row. Once both are released, how many boxes in the whole grid will be filled (✗ or ✓)?',
    opsiAngka: [3, 4, 6, 7],
    umpanBalikTebakan: {
      '3': 'Almost everyone guesses that first: three crosses, three boxes. But Ayu’s row then has one box left, and that box has to be a ✓. The tick does work too.',
      '4': 'You counted Ayu’s tick. The bakso is Ayu’s, so who else cannot have had the bakso?',
      '6': 'Close. Count again: three crosses from the clues, one tick, then crosses in the bakso column for the other three people.',
      '7': 'Right. Three crosses became seven marks.',
    },
    jawab: 7,
    petunjuk: ['Bima had the sate or the gado-gado.', 'Ayu did not have the sate.', 'Ayu did not have the gado-gado, and did not have the soto.', 'Lina did not have the sate, and did not have the soto.'],
    labelBenda: { bakso: 'bakso', sate: 'sate', soto: 'soto', gado: 'gado-gado' },
    penghitung: 'arrangements still possible: {n}',
    terisi: 'boxes filled: {n}',
    ariaLepas: '{p} released.',
    tepat: 'Your guess was right.',
    meleset: 'Your guess missed.',
    akhir: 'All sixteen boxes are filled. Rudi is never mentioned, but the soto column leaves only Rudi.',
  },

  sesudahPeraga: [
    'The two clues about Ayu cross out only three boxes, yet the grid fills seven. As soon as Ayu’s row has one box left, that box has to be a ✓. And because each dish goes to only one person (the one-to-one pairing from #15), that tick crosses out its whole column.',
    'This grid is a compact way to write 24 arrangement cards. One ✗ in the "Ayu–sate" box knocks down every card that pairs Ayu with sate. Two grid rules do their work on their own: one left in a row and one left in a column. Rudi is never mentioned, but in the end the soto column leaves only Rudi.',
    'The words from Unit 2 still apply. P3 uses "and" from #9: both parts have to be true. P1 uses "or" from #10. In the grid each person has only one dish, so "or" here never reaches "both".',
  ],

  latihan: [
    {
      kind: 'isi-kisi',
      id: 'jp16-jajanan',
      judul: 'One: market snacks',
      prompt: 'Hendrik, Nurul, Panji and Riris each bought a different snack: klepon, lemper, onde-onde or serabi. Fill in the grid with ✓ and ✗, then check.',
      kisi: 'u3.latihan-16-jajanan',
      mode: 'kisi',
      teksPetunjuk: ['Panji did not buy lemper, and did not buy onde-onde.', 'Hendrik bought klepon or onde-onde.', 'Nurul did not buy serabi.', 'Nurul did not buy onde-onde, and did not buy lemper.'],
      labelBenda: { klepon: 'klepon', lemper: 'lemper', onde: 'onde-onde', serabi: 'serabi' },
      petunjuk: 'Find the person who appears in two clues. Put their crosses together: how many boxes are left in that row?',
    },
    {
      kind: 'pg',
      id: 'jp16-petunjuk-lemah',
      judul: 'Two: the weakest clue',
      prompt: 'In the snack puzzle, which clue knocks down the fewest arrangements when read on its own?',
      opsi: [
        {
          id: 'p1',
          teks: 'P1 (Panji: not lemper, not onde-onde)',
          benar: false,
          umpanBalik: 'This clue crosses out two of the four boxes in one row, so half the arrangements fall. There is a clue that crosses out only one box.',
        },
        {
          id: 'p2',
          teks: 'P2 (Hendrik: klepon or onde-onde)',
          benar: false,
          umpanBalik: '"Klepon or onde-onde" removes two of Hendrik’s options, so half the arrangements fall. There is a weaker clue.',
        },
        { id: 'p3', teks: 'P3 (Nurul: not serabi)', benar: true, umpanBalik: 'Right. One cross removes only a quarter of the arrangements: 18 of 24 are left. That is why it pays to start with the clue that crosses out the most.' },
        {
          id: 'p4',
          teks: 'P4 (Nurul: not onde-onde, not lemper)',
          benar: false,
          umpanBalik: 'This clue crosses out two of the four boxes in one row, so half the arrangements fall. There is a clue that crosses out only one box.',
        },
      ],
    },
    {
      kind: 'angka',
      id: 'jp16-lima-kali-lima',
      judul: 'Three: a five-by-five grid',
      prompt: 'Five people, five dishes, a 5×5 grid. You put in one ✓. How many other boxes become ✗ straight away because of it?',
      kunci: 8,
      umpanBalik: {
        '4': 'That is just the row. Nobody else can have that dish either: look at its column.',
        '10': 'The ticked box itself does not count, and its row and its column each have four other boxes.',
      },
      umpanBalikLain: 'Count the other boxes in the same row, then in the same column.',
    },
  ],

  explanation:
    'A grid holds every arrangement in sixteen boxes. Each ✗ knocks down many cards at once, and each ✓ crosses out its whole row and column. The clues in this lesson each mention only one person. In the next lesson there are clues that mention two people at once, such as who sits next to whom. Clues like that do not cross out boxes; they filter pairs.',

  jawabanTebakan: ['7', 'seven'],
} as const satisfies TerjemahanLogika<KontenJP16>
