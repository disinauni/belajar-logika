import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { KontenJP06 } from '../jp06-tiga-nasib.js'

/** English for lesson #6. The Indonesian file stays the source of truth. No he/she (01 §6). */
export const lessonJP06En = {
  node: 'log.JP06',
  title: 'Three Fates of a Puzzle',
  judulLatihan: 'Which basket?',
  description: 'Every puzzle ends up in one of three baskets.',
  pengait: 'Three islanders accuse each other in a circle. Release their words into the machine, and the leftover cards will slide into one of three baskets. Which one?',

  peraga: {
    label: 'Demo: Three Baskets',
    keranjang: {
      nol: 'Impossible island (0 worlds)',
      satu: 'Good puzzle (exactly 1)',
      banyak: 'Leaky puzzle (2 or more)',
    },
    opsiTebakan: [
      { id: 'nol', teks: 'Impossible island' },
      { id: 'satu', teks: 'Good puzzle' },
      { id: 'banyak', teks: 'Leaky puzzle' },
    ],
    pemicu: 'These three statements are about to be released. Which basket will the leftover cards slide into?',
    umpanBalikTebakan: {
      satu: 'It is natural to think one person must be accusing truthfully. But suppose Lusi is a Truth-teller: Maria is a Liar, Nanda a Truth-teller, and then Lusi a Liar, though we started with Truth-teller. The opposite supposition collapses the same way.',
      banyak: 'Accusations going round in a circle do feel as if they give nothing away. But each accusation flips the next person’s hat, and three flips never come back to the starting hat.',
      nol: 'Right. Flipped three times, Lusi’s hat never comes back to itself.',
    },
    datangkanWayan: 'Bring in Wayan',
    tahapDua: 'Wayan arrives. Now Nanda accuses Wayan, and Wayan accuses Lusi.',
    pemicuDua: 'Same pattern, just one more person. Which basket now?',
    umpanBalikDua: {
      nol: 'Almost everyone guesses that first: the pattern is exactly the same. But this time the hat is flipped four times, and four flips come back to the start. Lusi as a Truth-teller works, and Lusi as a Liar works too.',
      satu: 'Some worlds survive, but not just one: the alternating pattern can start with a Truth-teller or with a Liar.',
      banyak: 'Right. Two worlds survive: alternating from a Truth-teller, or from a Liar.',
    },
    tepat: 'Your guess was right.',
    meleset: 'The leftover cards slid into another basket.',
    lanjutTambahan: 'Give Lusi one more sentence',
    tahapTiga: 'Lusi may say one more sentence. Try these three, one at a time.',
    tambahan: {
      nanda: 'Nanda tells the truth.',
      wayan: 'Wayan tells the truth.',
      beda: 'Maria and Nanda are different kinds.',
    },
    hapus: 'Remove the extra sentence',
    penghitung: 'before: {sebelum} · after: {sesudah}',
    ringkasTambahan: 'An extra sentence can turn a leaky puzzle into a good one or an impossible one, or leave it leaky. What never happens: the number of cards goes up.',
    tersisa: 'worlds left',
    rakKosong: 'empty rack',
    isiKeranjang: '{n} cards',
    dicoba: 'tried',
    ariaSemua: 'All statements released. {n} worlds left: {keranjang}.',
    ariaTambah: 'Lusi adds “{kalimat}” {sebelum} cards become {sesudah}.',
  },

  sesudahPeraga: [
    'Every island puzzle ends up in one of three baskets. Zero worlds: the island is impossible, like Citra saying “I am a liar”. Exactly one: a good puzzle, like Ani and Budi. Two or more: a leaky puzzle, like Dewi saying “I tell the truth”.',
    'The circle of accusations shows how thin the line between baskets can be. Each accusation flips the next person’s hat. Three flips do not come back to the start, so the island is impossible. Four flips do come back, so there are two worlds.',
    'An extra statement can only knock cards down; it never stands a new card up. A leaky puzzle can become good, or even impossible, but never leakier. A new islander is another matter: they split the cards, as in the World Factory.',
  ],

  latihan: [
    {
      kind: 'cocok',
      id: 'jp06-keranjang',
      judul: 'One: which basket?',
      prompt: 'Which basket does each of these puzzles go into?',
      golongan: [
        { id: 'nol', teks: 'Impossible island (0 worlds)' },
        { id: 'satu', teks: 'Good puzzle (exactly 1)' },
        { id: 'banyak', teks: 'Leaky puzzle (2 or more)' },
      ],
      butir: [
        {
          id: 'citra',
          teks: 'Citra says, “I am a liar.”',
          kunci: 'nol',
          umpanBalik: {
            satu: 'Try both of Citra’s hats one at a time, as in the first lesson.',
            banyak: 'Try both of Citra’s hats one at a time, as in the first lesson.',
          },
        },
        {
          id: 'dewi',
          teks: 'Dewi says, “I tell the truth.”',
          kunci: 'banyak',
          umpanBalik: {
            nol: 'Try the Liar hat on Dewi: “I tell the truth” becomes a lie. Does that suit a Liar?',
            satu: 'Try the Liar hat on Dewi: “I tell the truth” becomes a lie. Does that suit a Liar?',
          },
        },
        {
          id: 'ani-budi',
          teks: 'Ani says, “Budi is a liar.” Budi says, “Ani and I are the same kind.”',
          kunci: 'satu',
          umpanBalik: {
            nol: 'Think back to the very first puzzle: how many cards had every bubble green?',
            banyak: 'Think back to the very first puzzle: how many cards had every bubble green?',
          },
        },
        {
          id: 'bonita',
          teks: 'Bonita says, “Rahmat tells the truth.” Rahmat says nothing.',
          kunci: 'banyak',
          umpanBalik: {
            nol: 'Bonita’s words make Bonita and Rahmat the same kind. How many ways are there to be the same kind?',
            satu: 'Bonita’s words make Bonita and Rahmat the same kind. How many ways are there to be the same kind?',
          },
        },
        {
          id: 'fitri',
          teks: 'Fitri says, “Daniel tells the truth.” Daniel says, “Fitri is a liar.”',
          kunci: 'nol',
          umpanBalik: {
            satu: 'Suppose Fitri is a Truth-teller and follow it through to Daniel’s words. Then try the other side.',
            banyak: 'Suppose Fitri is a Truth-teller and follow it through to Daniel’s words. Then try the other side.',
          },
        },
        {
          id: 'pandu',
          teks: 'Pandu says, “Sinta is a liar.” Sinta says, “Pandu and I both tell the truth.”',
          kunci: 'satu',
          umpanBalik: {
            nol: 'Suppose Sinta is a Truth-teller and follow it through. Then try Sinta as a Liar.',
            banyak: 'Suppose Sinta is a Truth-teller and follow it through. Then try Sinta as a Liar.',
          },
        },
      ],
    },
    {
      kind: 'pg',
      id: 'jp06-kalimat-tambahan',
      judul: 'Two: one more sentence',
      prompt: 'A puzzle is leaky: 2 worlds are left. Then one of its islanders says one more sentence about the people on the island. How many worlds could be left now?',
      opsi: [
        {
          id: 'bisa-tiga',
          teks: 'Possibly 3 or more, if the sentence is confusing',
          benar: false,
          miskonsepsi: 'mis.penyaring-menambah',
          umpanBalik: 'A new sentence is a filter. A filter only knocks down cards that do not match; it cannot stand fallen cards back up.',
        },
        { id: 'nol-satu-dua', teks: '0, 1 or 2', benar: true },
        {
          id: 'pasti-satu',
          teks: 'Definitely 1, because an extra sentence always patches it',
          benar: false,
          umpanBalik: 'An extra sentence can patch a puzzle, but it can also filter nothing, or knock everything down. Remember Lusi’s three extra sentences.',
        },
        {
          id: 'pasti-kurang',
          teks: 'Definitely fewer than 2, because every sentence knocks cards down',
          benar: false,
          umpanBalik: 'Not always. Lusi’s “Nanda tells the truth” did not knock down a single card.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'jp06-okta-pingkan-reza',
      judul: 'Three: a circle without accusations',
      prompt: 'Okta says, “Pingkan tells the truth.” Pingkan says, “Reza tells the truth.” Reza says, “Okta tells the truth.” Which basket does this puzzle go into?',
      opsi: [
        {
          id: 'nol',
          teks: 'Impossible island (0 worlds)',
          benar: false,
          umpanBalik: 'It goes round in a circle like Lusi’s, Maria’s and Nanda’s accusations. But there, each statement flipped the next person’s hat. Does anything flip here?',
        },
        {
          id: 'satu',
          teks: 'Good puzzle (exactly 1)',
          benar: false,
          umpanBalik: 'Suppose Okta is a Truth-teller, then try Okta as a Liar. How many suppositions survive?',
        },
        { id: 'banyak', teks: 'Leaky puzzle (2 or more)', benar: true },
      ],
    },
  ],

  explanation:
    'Since the first lesson you have met all three: Ani and Budi (exactly one), Citra (zero) and Dewi (more than one). Now each has a basket. Remember two things. Similar patterns can end up in different baskets, so don’t judge a puzzle by its shape; check it with the machine. And an extra statement never adds worlds. In the next lesson the island has four islanders, and you choose which statement to release first.',

  jawabanTebakan: ['impossible', 'leaky'],
} as const satisfies TerjemahanLogika<KontenJP06>
