import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { lessonJP34 } from '../jp34-teka-teki-buatanmu.js'

export const lessonJP34En = {
  node: 'log.JP34',
  title: 'Your Own Puzzle',
  judulLatihan: 'Project: Your Own Puzzle',
  description: 'Pick islanders, give them sentences, let the machine check.',
  pengait: 'Until now you have solved puzzles made by someone else. Now it is your turn: pick islanders, give them sentences, then let the machine check whether your puzzle has exactly one answer.',

  ucapan: {
    ani: 'Budi is a liar.',
    budi: 'Ani and I are the same kind.',
  },

  peraga: {
    label: 'Demo: The Puzzle Maker',
    pemicu: 'Give each islander one sentence, or let them stay quiet. Then check.',
    sentuhan: 'Start with Gusti, who is still quiet: tap “Gusti’s sentence”.',
    pemicuTebakan: 'Before the machine checks: do you think your puzzle is…',
    opsiTebakan: [
      { id: 'mustahil', teks: 'An impossible island' },
      { id: 'bocor', teks: 'A leaky puzzle' },
      { id: 'tepat-satu', teks: 'Exactly one answer' },
    ],
    cocok: 'Your guess matches the machine: {vonis}.',
    tunggalBocor: 'The machine found {n} worlds that fit. Almost every puzzle maker runs into this at first: sentences that feel decisive still leave more than one world (#31).',
    tunggalMustahil: 'No world fits. Look for the clashing pair, as in #32.',
    hatiHati: 'You were more cautious than your puzzle: it already has exactly one answer.',
    nolBanyak: 'The machine found {n} worlds. Zero and many both miss exactly one, but they are fixed differently: silence or replace (#32), or patch (#31).',
    tepat: 'Your guess matches.',
    meleset: 'The machine says otherwise.',
    judulPanel: 'Your first puzzle',
    jejakPanel: 'Trail: {jejak}',
    panelRapi: 'The first puzzle you met in #1 turns out to be made in exactly the same way as yours: exactly one world, and no sentence that can be dropped.',
    panelBelumRapi: 'The first puzzle you met in #1 passes the same checks: exactly one world, and tidy. Yours already has exactly one; can you make it tidy too?',
    panelBelumTunggal: 'This is the first puzzle you met in #1, checked by the same machine. Two sentences are enough for exactly one world.',
  },

  sesudahPeraga: [
    'The checker that judged your puzzle is the same machine you have used since #5: write down every world, let each statement knock down the ones that don’t fit, then count what is left. The three fates from #6 have become three verdicts on your own creation. The second check, tidy, is the switches from #33.',
    'Then Ani and Budi’s puzzle appeared beside it and passed the same checks. The first puzzle in this chain was not magic after all. Someone picked two islanders, gave them sentences, and checked that only one world survives and that no sentence is wasted. Exactly what you just did.',
    'If your puzzle is leaky, you know how to patch it (#31). If it is impossible, you know how to find the culprit (#32). If a sentence is redundant, you know how to find it (#33). You have moved from solving puzzles to making them.',
  ],

  latihan: [
    {
      kind: 'cocok',
      id: 'jp34-empat-nasib',
      judul: 'One: four fates',
      prompt: 'You have met all five of these puzzles in this unit. Match each one to its fate.',
      golongan: [
        { id: 'mustahil', teks: 'Impossible island' },
        { id: 'bocor', teks: 'Leaky puzzle' },
        { id: 'belum-rapi', teks: 'Exactly one, not tidy yet' },
        { id: 'rapi', teks: 'Exactly one and tidy' },
      ],
      butir: [
        {
          id: "hana-ivan",
          teks: "Hana: “Ivan tells the truth.” · Ivan: “Hana tells the truth.”",
          kunci: "bocor",
          umpanBalik: {"mustahil": "The two islanders stick up for each other; two worlds (both honest, both liars) fit.", "belum-rapi": "The two islanders stick up for each other; two worlds (both honest, both liars) fit.", "rapi": "The two islanders stick up for each other; two worlds (both honest, both liars) fit."},
        },
        {
          id: "cici-dodi-euis",
          teks: "Cici: “Dodi is a liar.” · Dodi: “Cici and Euis are the same kind.” · Euis: “Exactly one of the three of us tells the truth.”",
          kunci: "mustahil",
          umpanBalik: {"bocor": "Cici and Euis clash on their own; no world is left.", "belum-rapi": "Cici and Euis clash on their own; no world is left.", "rapi": "Cici and Euis clash on their own; no world is left."},
        },
        {
          id: "hana-ivan-joko",
          teks: "Hana: “Ivan tells the truth.” · Ivan: “Hana tells the truth.” · Joko: “Hana and I are both liars.”",
          kunci: "belum-rapi",
          umpanBalik: {"mustahil": "Exactly one world, but Hana’s (or Ivan’s) statement can be dropped.", "bocor": "Exactly one world, but Hana’s (or Ivan’s) statement can be dropped.", "rapi": "Exactly one world, but Hana’s (or Ivan’s) statement can be dropped."},
        },
        {
          id: "badu-dayu-farhan",
          teks: "Badu: “Dayu and I are the same kind.” · Dayu: “Farhan is a liar.” · Farhan: “Badu is a liar.”",
          kunci: "rapi",
          umpanBalik: {"mustahil": "Exactly one world, and without any statement 2 are left: tidy.", "bocor": "Exactly one world, and without any statement 2 are left: tidy.", "belum-rapi": "Exactly one world, and without any statement 2 are left: tidy."},
        },
        {
          id: "kevin-laras-mona",
          teks: "Kevin: “Laras is a liar.” · Laras: “Kevin and I are both liars.” · Mona: “Laras is a liar.”",
          kunci: "belum-rapi",
          umpanBalik: {"mustahil": "Exactly one world, but Kevin’s statement is redundant.", "bocor": "Exactly one world, but Kevin’s statement is redundant.", "rapi": "Exactly one world, but Kevin’s statement is redundant."},
        },
      ],
    },
    {
      kind: 'pg',
      id: 'jp34-warga-diam',
      judul: 'Two: the silent islander',
      prompt: 'On the Island of Four (#7), Wulan says nothing. Can that puzzle still be tidy?',
      opsi: [
        {
          id: 'tidak-semua',
          teks: 'No; tidy means every islander speaks.',
          benar: false,
          umpanBalik: 'The tidy check switches statements off one at a time. Wulan has no statement to switch off, and every other statement turns out to be needed.',
        },
        { id: 'ya', teks: 'Yes; tidy only asks that every statement that exists is needed, and that puzzle is like that.', benar: true },
        { id: 'bocor', teks: 'No; a silent islander always makes a puzzle leaky.', benar: false, umpanBalik: 'In #7, Tigor says “Umar and Wulan are the same kind”, so Wulan’s hat gets fixed even though Wulan says nothing.' },
        {
          id: 'kalau-jujur',
          teks: 'Only if Wulan is a Truth-teller.',
          benar: false,
          umpanBalik: 'Tidy is a property of the puzzle, not of one islander. In the only remaining world Wulan is a Liar, and the puzzle is still tidy.',
        },
      ],
    },
    {
      kind: 'rancang-teka-teki',
      id: 'jp34-buatanmu',
      judul: 'Three: your own puzzle',
      prompt: 'Make a puzzle with 3 or more islanders that has exactly one answer. If you can, make it tidy too.',
      syarat: { minTokoh: 3 },
      tokoh: ['arini', 'elang', 'gusti', 'mutia', 'oskar', 'salma'],
    },
  ],

  explanation:
    'In the first lesson, you were given a puzzle and asked to guess who was lying. In the last lesson, you supplied the sentences and the machine checked what you made. In between, you gathered tools: supposing, listing every world, words as filters, grids, tables, and the workshop. You can pose the puzzle you made to anyone. They won’t need a machine to solve it, just the same tools.',

  jawabanTebakan: ['impossible', 'leaky', 'exactly one'],
} as const satisfies TerjemahanLogika<typeof lessonJP34>
