import { tepatDua } from '../../../components/u2/data.js'
import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { KontenJP13 } from '../jp13-semua-ada.js'

/** English for lesson #13. The Indonesian file stays the source of truth. No he/she (01 §6). */
export const lessonJP13En = {
  node: 'log.JP13',
  title: 'All, Some, Exactly One',
  judulLatihan: 'Practising counting sentences',
  description: 'Sentences that count islanders.',
  pengait: 'Andre, Puspa and Rizal have eight possible worlds. Two sentences that sound almost the same will light up the world cards where each is true. How far apart are they?',

  ucapan: { andre: 'All three of us are liars.', puspa: 'Exactly one of the three of us tells the truth.' },

  peraga: {
    label: 'Demo: Two Look-alike Sentences',
    catatan: 'The sentences on these buttons are not said by anyone. A card lights up if the sentence is true in that world.',
    pemicu: 'How many cards will light up for “Not all of us tell the truth”?',
    pemicu2: 'And for “Not one of us tells the truth”?',
    opsiAngka: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    kalimat: {
      k1: 'Not all of us tell the truth.',
      k2: 'Not one of us tells the truth.',
    },
    umpanBalik1: {
      '1': 'Almost everyone guesses that first, because “not all tell the truth” sounds like “not one tells the truth”. But a single Liar is enough to make “not all tell the truth” true.',
      '7': 'Right.',
      lain: 'This sentence is true on every card with at least one Liar. Only one card has none.',
    },
    umpanBalik2: {
      '7': 'This sentence is much stricter: all three must be Liars. Only one card meets it.',
      '1': 'Right.',
      lain: 'Count the cards where Andre, Puspa and Rizal are all Liars.',
    },
    tepat: 'Your guess was right: {n} cards.',
    meleset: 'In fact, {n} cards.',
    tebakDulu: 'Guess both numbers first. The sentence buttons open once both are locked in.',
    ketukKalimat: 'Tap a sentence to light up its cards.',
    liveKalimat: '“{kalimat}”: {n} cards light up.',
    tampilkanBeda: 'Show the difference',
    beda: 'Different in {n} of 8 worlds.',
    tandaBeda: 'different',
    pulauJudul: 'Now they speak for themselves.',
    sesudahAndre: 'Andre’s statement sets Andre’s own hat at once: if Andre were a Truth-teller, the sentence would make Andre a Liar.',
  },

  sesudahPeraga: [
    'Sentences that count islanders have their own rules. All tell the truth: not a single Liar. Some tell the truth: at least one, maybe more. Exactly one: one, no fewer and no more.',
    '“Not all of us tell the truth” and “Not one of us tells the truth” differ by a single word, yet they disagree in six of the eight worlds. The first is proved by one Liar. The second needs everyone to be a Liar. The opposite of “all tell the truth” is “some do not”, not “none do”, just as the opposite of “black” in The Word “Not” was not “white”.',
    'Andre recalls Citra: a statement about a group that includes its speaker can set that speaker’s hat at once.',
  ],

  latihan: [
    {
      kind: 'pilih-dunia',
      id: 'jp13-tepat-dua',
      judul: 'Exactly two',
      prompt: 'Tap every card on which the sentence “Exactly two of Vivi, Wawan and Yeni tell the truth” is true.',
      ruang: { atom: ['vivi', 'wawan', 'yeni'] },
      formula: tepatDua('vivi', 'wawan', 'yeni'),
      umpanBalik: {
        terlewat: 'There are more cards with exactly two Truth-teller hats. Check every card and count the hats.',
      },
      umpanBalikKartu: {
        JJJ: 'On this card all three are Truth-tellers. That is three, not exactly two.',
        JPP: 'This card has only 1 Truth-teller hat.',
        PJP: 'This card has only 1 Truth-teller hat.',
        PPJ: 'This card has only 1 Truth-teller hat.',
        PPP: 'This card has only 0 Truth-teller hats.',
      },
    },
    {
      kind: 'cocok',
      id: 'jp13-kebalikan',
      judul: 'Pairs of opposites',
      prompt: 'On an island of three, match each sentence with its opposite: the sentence that is true exactly when the original is false.',
      golongan: [
        { id: 'ada-p', teks: 'At least one of us is a liar.' },
        { id: 'semua-p', teks: 'All of us are liars.' },
        { id: 'semua-j', teks: 'All of us tell the truth.' },
        { id: 'bukan-satu', teks: 'The number of truth-tellers among us is not one: it could be zero, two or three.' },
      ],
      butir: [
        {
          id: 'semua-jujur',
          teks: 'All of us tell the truth.',
          kunci: 'ada-p',
          umpanBalik: {
            'semua-p': 'Most people pick this, because “all liars” sounds like the opposite of “all truth-tellers”. But if just one person is a Liar, “all of us tell the truth” is already false, and “all of us are liars” is false too.',
            'semua-j': 'When is “all of us tell the truth” false? One exception is enough.',
            'bukan-satu': 'When is “all of us tell the truth” false? One exception is enough.',
          },
        },
        {
          id: 'ada-jujur',
          teks: 'At least one of us tells the truth.',
          kunci: 'semua-p',
          umpanBalik: {
            'ada-p': '“At least one tells the truth” and “at least one is a liar” can both be true at once, say with one Truth-teller and two Liars. An opposite can never be true together with the original.',
            'semua-j': 'When is “at least one tells the truth” false? When nobody does.',
            'bukan-satu': 'When is “at least one tells the truth” false? When nobody does.',
          },
        },
        {
          id: 'tidak-semua',
          teks: 'Not all of us tell the truth.',
          kunci: 'semua-j',
          umpanBalik: {
            'ada-p': 'The opposite of a sentence that starts with “not” is the same sentence without the “not”. Two flips bring you back.',
            'semua-p': 'The opposite of a sentence that starts with “not” is the same sentence without the “not”. Two flips bring you back.',
            'bukan-satu': 'The opposite of a sentence that starts with “not” is the same sentence without the “not”. Two flips bring you back.',
          },
        },
        {
          id: 'tepat-satu',
          teks: 'Exactly one of us tells the truth.',
          kunci: 'bukan-satu',
          umpanBalik: {
            'ada-p': '“Exactly one” is false when zero, two or three tell the truth. Its opposite has to cover all three cases.',
            'semua-p': '“Exactly one” is false when zero, two or three tell the truth. Its opposite has to cover all three cases.',
            'semua-j': '“Exactly one” is false when zero, two or three tell the truth. Its opposite has to cover all three cases.',
          },
        },
      ],
    },
    {
      kind: 'susun-topi',
      id: 'jp13-rosa-sandi-taufik',
      judul: '“At least one” on the island',
      prompt: 'Rosa says, “Sandi is a liar.” Sandi says, “Taufik is a liar.” Taufik says, “At least one of the three of us is a liar.” Set their hats, then check.',
      tekaTeki: 'u2.rosa-sandi-taufik',
      ucapan: { rosa: 'Sandi is a liar.', sandi: 'Taufik is a liar.', taufik: 'At least one of the three of us is a liar.' },
      pesanBenar: 'Correct! Taufik’s sentence is true because there is one Liar, and one is enough.',
      petunjuk: 'Suppose Taufik is a Liar. What does it mean if “at least one is a liar” is false?',
    },
  ],

  explanation:
    '“All”, “some” and “exactly one” are sentences about how many. “All” falls to a single exception, “some” is proved by a single example, and “exactly one” demands the precise number. The opposite of “all tell the truth” is “at least one is a liar”, and the opposite of “at least one tells the truth” is “all are liars”. In the next lesson you build your own sentences from the words you know, and the cards move every time you add a word.',

  jawabanTebakan: ['7', 'tujuh', 'seven'],
} as const satisfies TerjemahanLogika<KontenJP13>
