import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { KontenJP28 } from '../jp28-satu-kalimat.js'

/** English for lesson #28. No he/she (01 §6). */
export const lessonJP28En = {
  node: 'log.JP28',
  title: 'One Sentence for the Whole Island',
  judulLatihan: 'Exercise: The Big Sentence',
  description: 'The first puzzle, written again.',
  pengait: 'Ani and Budi, the first two islanders you met in #1, are back. This time you do not guess their hats. You write their whole puzzle as one sentence.',

  peraga: {
    label: 'Demo: The Big Sentence',
    tebakTanya: 'The table of this big sentence has 4 rows. How many rows are true (green)?',
    umpanBalikTebakan: {
      '0': 'This big sentence holds every set of words at once. If no row were green, the island would be impossible. Remember #1: the Ani and Budi puzzle had an answer.',
      '2': 'Each condition on its own does leave two rows. But “and” needs both to be true in the same row.',
      '4': 'A sentence true in every row is a tautology (#25). This big sentence filters.',
      '1': 'Right. One row, one answer, just like in #1.',
    },
    tepat: 'Your guess was right.',
    meleset: 'Your guess missed.',
    pemicu: 'Write the island rule for each set of words, then join them.',
    keterangan: 'The island rule: a speaker tells the truth exactly when their words are true. “Same kind as” means both true or both false.',
    jujurDi: '{nama} tells the truth',
    sejenisDengan: 'same kind as',
    slotKosong: 'tap to place',
    kartu: [
      { id: 'budi-pembual', teks: 'Budi is a Liar', simbol: '¬B' },
      { id: 'budi-ani-sejenis', teks: 'Budi and Ani are the same kind', simbol: 'B ↔ A' },
      { id: 'ani-pembual', teks: 'Ani is a Liar', simbol: '¬A' },
      { id: 'budi-jujur', teks: 'Budi tells the truth', simbol: 'B' },
    ],
    bukanUcapan: 'Those are not {nama}’s words. Look at the speech bubble.',
    pilihKartu: 'Tap a content card, then tap its slot.',
    gabungkan: 'Join with “and”',
    kolomSyarat: '{nama}’s condition',
    kolomBesar: 'big sentence',
    labelTabel: 'Table of the big sentence for Ani and Budi',
    modeSimbol: 'Symbol mode',
    modeKata: 'Word mode',
    kalimatKata: '(Ani tells the truth same kind as Budi is a Liar) and (Budi tells the truth same kind as “Budi and Ani are the same kind”)',
    kalimatSimbol: '(A ↔ ¬B) ∧ (B ↔ (B ↔ A))',
    legendaSimbol: 'A = “Ani tells the truth”, B = “Budi tells the truth”',
    teksBenar: 'true',
    teksSalah: 'false',
    aria: 'Big sentence built. 4-row table: only the row Ani Truth-teller, Budi Liar is true.',
    syaratDodi: {
      prompt:
        'The Cici, Dodi and Euis puzzle from #5 and #22. C = “Cici tells the truth”, D = “Dodi tells the truth”, E = “Euis tells the truth”. Cici’s and Euis’s conditions are already filled in. Write Dodi’s condition. Dodi says, “Cici and Euis are the same kind.”',
      petunjuk: 'It has the same shape as Cici’s and Euis’s conditions: D ↔ ( what Dodi says ).',
      khususIsiSaja:
        'That is only what Dodi says. The island rule is still missing: Dodi tells the truth same kind as what Dodi says. In the world Cici a Truth-teller, Dodi a Liar, Euis a Truth-teller, the two differ.',
      khususDan: 'This formula forces Dodi to be a Truth-teller. But Dodi may be a Liar, as long as the words are false. Use ↔, not ∧.',
      khususPanah:
        'An arrow only covers one direction: if Dodi tells the truth, the words are true. The island rule also needs the other direction: if the words are true, Dodi tells the truth.',
      namaCici: 'Cici',
      namaDodi: 'Dodi',
      namaEuis: 'Euis',
      labelTabel: '8-row table of the big sentence for Cici, Dodi, Euis',
      kolomBesar: 'big sentence',
      teksBenar: 'true',
      teksSalah: 'false',
    },
  },

  sesudahPeraga: [
    'The whole Ani and Budi puzzle turns out to be one sentence: Ani’s condition and Budi’s condition. Each condition says “the speaker tells the truth, same kind as their words”. The answer to the puzzle is the row that makes the big sentence true, and there is only one: Ani a Truth-teller, Budi a Liar. The same as what you guessed in #1.',
    'Everything you have done since #1 is this sentence. The bubble check (#1) is checking one condition in one row. The world machine (#5) is the table of the big sentence (#22). The three fates (#6) are the number of green rows: none, one, or more.',
    'The puzzle checker on this site, the one that has been knocking down your cards all along, runs exactly a sentence like this on every row. There is no other secret inside. In the next unit you will watch that machine at work, then use it to make puzzles of your own.',
  ],

  latihan: [
    { kind: 'khusus', id: 'jp28-syarat-dodi', judul: 'One: Dodi’s condition' },
    {
      kind: 'angka',
      id: 'jp28-kalimat-dewi',
      judul: 'Two: Dewi’s sentence',
      prompt: 'Dewi from #1 says, “I am a Truth-teller.” The big sentence is just one condition: D ↔ D. Its table has 2 rows. How many are green?',
      kunci: 2,
      umpanBalik: {
        '1': 'Try the row where Dewi is a Liar: D is false, and D is false. Both false means same kind.',
        '0': 'Remember #1: anyone could say Dewi’s sentence.',
      },
      umpanBalikLain: 'The table has only 2 rows: Dewi a Truth-teller and Dewi a Liar. Check D ↔ D in both.',
    },
    {
      kind: 'pg',
      id: 'jp28-tanpa-hijau',
      judul: 'Three: no green rows',
      prompt: 'If the table of a puzzle’s big sentence has no green rows at all, the island is…',
      opsi: [
        { id: 'mustahil', teks: 'impossible, like Citra’s island in #1', benar: true },
        {
          id: 'bocor',
          teks: 'leaky, because no answer is certain',
          benar: false,
          umpanBalik: 'Leaky means more than one green row. Zero rows means no world fits at all (the three fates, #6).',
        },
        {
          id: 'tunggal',
          teks: 'has exactly one answer, not yet found',
          benar: false,
          umpanBalik: 'The table holds every world with none missed (#4, #22). If nothing there is green, no answer is hiding anywhere else.',
        },
      ],
    },
  ],

  explanation:
    'An island puzzle is one big sentence: the condition for each set of words, joined with “and”. Its answer is the row that makes the sentence true. Zero rows means impossible, one row means a good puzzle, more than one means leaky. The next unit opens up the machine that runs this sentence, counts how much work it does, then hands it to you to check puzzles you make yourself.',

  jawabanTebakan: ['1 row', 'one green row'],
} as const satisfies TerjemahanLogika<KontenJP28>
