import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { KontenJP05 } from '../jp05-mesin-dunia.js'

/** English for lesson #5 (R01 `mesin` block, unchanged). The Indonesian file stays the source of truth. No he/she (01 §6). */
export const lessonJP05En = {
  node: 'log.JP05',
  title: 'The World Machine',
  judulLatihan: 'Statements as filters',
  description: 'Release statements and see which cards survive.',
  pengait: 'Eight world cards stand on the rack, for three people. Every statement you release will knock some of them down. How many will be left?',

  ucapan: {
    euis: 'Exactly one of the three of us tells the truth.',
  },

  peraga: {
    label: 'Demo: The World Machine',
    pemicu: 'Three people, each a truth-teller or a liar. That makes eight possible worlds. Release their words and watch which worlds survive.',
    tebak: 'How many worlds will be left after {nama}’s words? Pick one and the words are released.',
    tersisa: 'worlds left',
    tepat: 'Right, {n} worlds survive.',
    meleset: 'In fact, {n} worlds survive.',
    alasan: 'The worlds that fall are the ones where {nama}’s hat does not match the sentence.',
    satu: 'Only one world is still standing: {solusi}. That is the answer to this puzzle.',
    ganti: 'Change Euis’s sentence',
    tebakGanti: 'Euis now says, “{kalimat}” All three sentences are released again onto eight worlds. How many will survive? Pick one to run it again.',
    mustahilJudul: 'This island cannot exist.',
    mustahilBadan: 'One sentence turned a good puzzle into an impossibility: not a single world matches all three sentences.',
    labelKartu: 'World: {isi}. {status}.',
    umpanBalikPertama: {
      kurang: 'Cici’s words are only about Cici and Dodi. Euis’s hat is free, so every surviving world has a twin with Euis’s other hat.',
      lebih: 'Look at the fallen cards: on each one, Cici is a Truth-teller while Dodi is too, or Cici is a Liar while Dodi is too.',
    },
    umpanBalikGanti: {
      ada: 'Almost everyone guesses at least one world survives: it feels as if there is always an answer. Not this time. After Cici’s and Dodi’s words two worlds remain, and Euis’s new sentence matches neither.',
      nol: 'Right. Not a single world survives.',
    },
    tebakanmu: 'Your guess: {n}',
    dilepas: 'released',
    belumDilepas: 'waiting',
    ariaLepas: '{nama}’s words are released. {jatuh} worlds fall, {sisa} worlds remain.',
    ariaMustahil: 'Every card has fallen. This island cannot exist.',
  },

  sesudahPeraga: [
    'This machine does not guess. It holds all eight worlds from the World Factory, and each statement becomes a filter: the worlds where the speaker’s hat does not match the sentence fall, and the rest stay standing. On every card, the machine does the same bubble check you did in Who Is Lying?. Whatever is still standing at the end is the answer.',
    'One sentence can change everything. Euis’s new sentence matches neither of the two remaining worlds, so every card falls. The puzzle is not hard; an island with those three statements simply cannot exist.',
  ],

  latihan: [
    {
      kind: 'susun-topi',
      id: 'jp05-oki-putri-rani',
      judul: 'One: without the cards',
      prompt: 'Oki says, “Rani is a liar.” Putri says, “Oki and Rani are the same kind.” Rani says, “Oki and I are different kinds.” Set their hats, then check.',
      tekaTeki: 'u1.oki-putri-rani',
      pesanBenar: 'Correct! Only this world gets through all three filters.',
      petunjuk: 'Picture the eight cards, then knock them down with Oki’s words first. Which are left?',
    },
    {
      kind: 'tebak-sisa',
      id: 'jp05-hitung-sisa',
      judul: 'Two: count what’s left',
      prompt: 'Now release their words onto the eight cards, one at a time. Before each statement is released, guess how many cards will be left.',
      tekaTeki: 'u1.oki-putri-rani',
      urutan: ['oki', 'putri', 'rani'],
    },
    {
      kind: 'pg',
      id: 'jp05-urutan-terbalik',
      judul: 'Three: reverse order',
      prompt: 'Oki’s, Putri’s and Rani’s words are released again, but in reverse order: Rani first, then Putri, then Oki. The cards left at the end…',
      opsi: [
        {
          id: 'beda',
          teks: 'may differ, because different cards fall first',
          benar: false,
          miskonsepsi: 'mis.urutan-mengubah-hasil',
          umpanBalik: 'The cards that fall along the way may differ. But the cards standing at the end are the ones that match all three statements, and that does not depend on who goes first.',
        },
        { id: 'sama', teks: 'are exactly the same as before', benar: true },
        {
          id: 'lebih',
          teks: 'may be more, because the last statement only filters a few cards',
          benar: false,
          umpanBalik: 'Every card still has to get through all three statements. The order only changes when a card falls, not whether it falls.',
        },
        {
          id: 'nol',
          teks: 'none, because reversing the order makes the statements clash',
          benar: false,
          umpanBalik: 'The same statements do not start clashing just because their order changes. A world that matches all three still matches.',
        },
      ],
    },
  ],

  explanation:
    'The World Machine uses two tools you already know: the list of every world from the World Factory and the bubble check from Who Is Lying?. Together they make a new tool: each statement is a filter that knocks down the worlds that do not match, and the order of release does not change the final result. Sometimes one world is left, sometimes none at all. In the next lesson you will see that every puzzle has only three possible fates.',

  jawabanTebakan: ['impossible'],
} as const satisfies TerjemahanLogika<KontenJP05>
