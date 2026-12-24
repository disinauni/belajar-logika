import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import { salahSemua, SYARAT_GEDE, type KontenJP22 } from '../jp22-kartu-jadi-baris.js'

const HINT_L3 = 'Start with the first person: a Truth-teller means rows 1–4, a Liar means rows 5–8. Then the second person splits it in two again.'
const GEDE_TRUE = 'Row “{kartu}”: Gede is a Truth-teller but the sentence is false, because Indah or Ruth is a Liar (“and” from #9).'
const GEDE_MISSED = 'A row where Gede is a Truth-teller and the sentence is true does match. But a Liar matches too, as long as the sentence is false. Look for rows where Gede is a Liar and Indah or Ruth is a Liar.'

/** English for lesson #22. The Indonesian file stays the source of truth. No he/she (01 §6). */
export const lessonJP22En = {
  node: 'log.JP22',
  title: 'Cards Become Rows',
  judulLatihan: 'Exercise: Reading Rows',
  description: 'Eight cards you already know, rearranged.',
  pengait: 'Remember the puzzle with Cici, Dodi and Euis? Its eight cards are back. This time the cards will not fall first. They will line up.',

  ucapan: {
    cici: 'Dodi is a liar.',
    dodi: 'Cici and Euis are the same kind.',
    euis: 'Dodi tells the truth.',
  },

  peraga: {
    label: 'Demo: Cards Become Rows',
    tebakTanya:
      'From #5 you know the answer: Cici is a Truth-teller, Dodi a Liar, Euis a Liar. If the cards are lined up in the standard order, which row will survive?',
    opsiTebakan: [
      { id: '1', teks: 'Row 1' },
      { id: '4', teks: 'Row 4' },
      { id: '5', teks: 'Row 5' },
      { id: '8', teks: 'Row 8' },
    ],
    umpanBalikTebakan: {
      '1': 'Row 1 is the world “everyone a Truth-teller”. The standard order starts there, and then the last person changes fastest.',
      '4': 'Right. The top half because Cici is a Truth-teller, then the last row of that half because Dodi and Euis are both Liars.',
      '5': 'Row 5 is the first row where Cici becomes a Liar. Our Cici is a Truth-teller, so the row is in the top half.',
      '8': 'Row 8 is “everyone a Liar”. In our answer, Cici is a Truth-teller.',
    },
    tepat: 'Your guess was right.',
    meleset: 'Your guess missed.',
    dariLima: 'the puzzle from #5',
    pemicu: 'The cards are in the standard order from #4: the first person changes most slowly.',
    tombolSusun: 'Line the cards up into rows',
    ketukKolom: 'Tap the heading of a words column to fill it from top to bottom.',
    kolomUcapan: '{nama}’s words',
    kolomBertahan: 'survives?',
    bertahan: 'survives',
    jatuh: 'falls',
    labelTabel: 'Table of the eight worlds for Cici, Dodi, Euis',
    labelKartu: 'Card {n}: {isi}',
    ariaBaris: 'Cards lined up into 8 rows.',
    ariaKolom: '{nama}’s column filled: matches in rows {baris}.',
    ariaSelesai: 'Only row {baris} matches in all three columns: {dunia}.',
    namaBanner: 'You have just read a truth table.',
    badanBanner: 'You did not fill it in: the cards lined themselves up.',
    dan: 'and',
  },

  sesudahPeraga: [
    'The world cards you have been using since #4 turn out to be the rows of a table. Their standard order (the first person changes most slowly) gives every world a fixed row number. That is why you could guess where this puzzle’s answer sits without looking: row 4.',
    'Each set of words becomes one column of ✓ and ✗. The row that survives is the row where every column is ✓. That is the filter from #5, written sideways instead of downwards.',
    'A layout like this is called a truth table. People usually learn to fill one in row by row. You have been reading them again and again since Unit 1, every time a card fell or stayed standing, without ever filling one in. From this lesson on, the table becomes a tool for asking new questions: when do two sentences actually say the same thing?',
  ],

  latihan: [
    {
      kind: 'pilih-dunia',
      id: 'jp22-gede',
      judul: 'One: tap the rows',
      prompt: 'Gede says, “Indah and Ruth both tell the truth.” Tap every row where Gede’s words match Gede’s hat.',
      ruang: { atom: ['gede', 'indah', 'ruth'], tampil: 'baris' },
      formula: SYARAT_GEDE,
      umpanBalikKartu: {
        JJP: GEDE_TRUE,
        JPJ: GEDE_TRUE,
        JPP: GEDE_TRUE,
        PJJ: 'Row “{kartu}”: Gede is a Liar but the sentence is true. A Liar cannot say something true.',
        JJJ: 'A row is missing: “{kartu}”. There Gede is a Truth-teller and the sentence is true, so it matches.',
        PJP: GEDE_MISSED,
        PPJ: GEDE_MISSED,
        PPP: GEDE_MISSED,
      },
      petunjuk: 'Check the rows one by one: where Gede is a Truth-teller the sentence must be true, where Gede is a Liar it must be false.',
    },
    {
      kind: 'angka',
      id: 'jp22-tanpa-melihat',
      judul: 'Two: without looking',
      prompt: 'A table for four people has 16 rows, in the standard order. In which row is the pattern T, L, L, T (first person to fourth)?',
      kunci: 7,
      umpanBalik: {
        '10': 'Row 10 is L, T, T, L: every hat flipped. In the standard order, Truth-teller always comes first, so a first person who is a Truth-teller means the top half (1–8).',
        '6': 'Close. Count again from row 1 (TTTT), and remember the first row is number 1, not 0.',
      },
      umpanBalikLain: 'The first person is a Truth-teller, so the row is in the top half (1–8). The second is a Liar, so it is in the second quarter (5–8). Keep going.',
    },
    {
      kind: 'cocok',
      id: 'jp22-kartu-ke-baris',
      judul: 'Three: cards to rows',
      prompt: 'A table for three people, standard order. Match each card with its row number.',
      golongan: [
        { id: 'b1', teks: 'row 1' },
        { id: 'b2', teks: 'row 2' },
        { id: 'b3', teks: 'row 3' },
        { id: 'b4', teks: 'row 4' },
        { id: 'b5', teks: 'row 5' },
        { id: 'b6', teks: 'row 6' },
        { id: 'b7', teks: 'row 7' },
        { id: 'b8', teks: 'row 8' },
      ],
      butir: [
        { id: 'jjp', teks: 'Card T-T-L', kunci: 'b2', umpanBalik: salahSemua('b2', HINT_L3) },
        { id: 'pjj', teks: 'Card L-T-T', kunci: 'b5', umpanBalik: salahSemua('b5', HINT_L3) },
        { id: 'jpj', teks: 'Card T-L-T', kunci: 'b3', umpanBalik: salahSemua('b3', HINT_L3) },
        { id: 'ppp', teks: 'Card L-L-L', kunci: 'b8', umpanBalik: salahSemua('b8', HINT_L3) },
      ],
    },
  ],

  explanation:
    'A truth table is not a new thing. It is the world cards lined up in an order that cannot miss any, with one column for each sentence. Now the table can be used to compare. In the next lesson two sentences that sound alike are placed side by side. Do they knock down the same cards?',

  jawabanTebakan: ['4', 'four', 'truth table'],
} as const satisfies TerjemahanLogika<KontenJP22>
