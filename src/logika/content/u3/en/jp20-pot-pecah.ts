import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { KontenJP20 } from '../jp20-pot-pecah.js'

/** English for lesson #20. The Indonesian file stays the source of truth. No he/she (01 §6). */
export const lessonJP20En = {
  node: 'log.JP20',
  title: 'The Broken Flowerpot',
  judulLatihan: 'Exercise: The Culprit and the Hats',
  description: 'Who did it, and who is lying.',
  pengait: 'The flowerpot on the porch is broken. Three islanders were there, and each says one sentence. This time there are two things we do not know at once.',

  peraga: {
    label: 'Demo: The Two-Layer Rack',
    pemicu: 'Two things are unknown: who broke the pot, and who is a Truth-teller or a Liar. Each small card is one world: one culprit and one set of hats.',
    tanya: 'Before anyone speaks and before the rule is used: there are 3 possible culprits and 8 sets of hats. How many possible worlds are there altogether?',
    opsiAngka: [6, 11, 24, 48],
    umpanBalikTebakan: {
      '11': 'Almost everyone adds first: 3 + 8. But each possible culprit can come with every set of hats. For Agus as the culprit alone there are already 8 worlds.',
      '6': 'You may have counted 3 × 2. But the hats are not two options: three people with two hats each make 8 sets (#4).',
      '48': 'That is twice too many. The culprit is one of three, not one of six.',
      '24': 'Right: 3 columns × 8 cards.',
    },
    jawab: 24,
    ucapan: { agus: 'I didn’t break the pot.', nyoman: 'Siti broke it.', siti: 'Agus tells the truth.' },
    papanAturan: 'Exactly one of them is a Liar.',
    kolomPelaku: 'culprit: {nama}',
    lepasAturan: 'Release the rule',
    lepasUcapan: 'Release {nama}’s words',
    kolomMustahil: 'this culprit is impossible',
    ariaAturan: 'Rule released. {n} of 24 worlds left; per culprit: {rinci}.',
    ariaUcapan: '{nama}’s words released. {n} worlds left.',
    ariaSeragam: 'The same pattern falls in all three columns.',
    pelaku: 'culprit',
    tepat: 'Your guess was right.',
    meleset: 'Your guess missed.',
  },

  sesudahPeraga: [
    'It was Nyoman, and Nyoman is also the only Liar. Agus and Siti tell the truth.',
    'There are 24 worlds, not 11, because the two unknowns multiply. Each possible culprit can come with each set of hats: 3 × 8. This is the same doubling as in #4, now for two different things.',
    'This rack has two layers, and each sentence filters its own layer. Siti’s sentence, "Agus tells the truth", is only about hats, so the same pattern falls in all three columns. Agus’s and Nyoman’s sentences are about the culprit, but they are checked through the speaker’s hat, as in the bubble check from #1: if Nyoman is a Liar, "Siti broke it" has to be false.',
    'The rule "exactly one Liar" comes from the counting phrases of #13 and #19. Without that rule, three worlds are left. That is a leaky puzzle from #6.',
  ],

  latihan: [
    {
      kind: 'pilih-pelaku',
      id: 'jp20-susu',
      judul: 'One: the spilled milk',
      prompt: 'A glass of milk has been spilled on the dining table. Ita, Darma and Kurnia are islanders. The rule: exactly two of them are Liars. Choose who did it and set all three hats, then check.',
      kasus: 'u3.latihan-20-susu',
      ucapan: { ita: 'Kurnia didn’t spill it.', darma: 'Kurnia spilled it.', kurnia: 'Darma is a Liar.' },
      petunjuk: 'Ita and Darma said two sentences that contradict each other. How many of them can be telling the truth?',
    },
    {
      kind: 'angka',
      id: 'jp20-empat-tersangka',
      judul: 'Two: four suspects',
      prompt: 'Four islanders, and one of them broke a window. Before anyone speaks, how many possible worlds are there?',
      kunci: 64,
      umpanBalik: {
        '20': 'You added 4 + 16. Each possible culprit comes with every set of hats.',
        '16': 'That is only the hat layer. There is still the culprit layer: four possibilities.',
        '32': 'The culprit layer has four options, not two.',
      },
      umpanBalikLain: 'Count the hat layer first (four people), then multiply by the number of possible culprits.',
    },
    {
      kind: 'pg',
      id: 'jp20-lapis-mana',
      judul: 'Three: which layer?',
      prompt: 'In the demo, which layer does Siti’s sentence "Agus tells the truth" filter?',
      opsi: [
        { id: 'topi', teks: 'Only the hat layer', benar: true, umpanBalik: 'Right. Siti’s sentence does not name a culprit, so the falling pattern is the same in all three columns.' },
        {
          id: 'pelaku',
          teks: 'Only the culprit layer',
          benar: false,
          umpanBalik: 'Siti’s sentence does not mention who broke the pot at all. It is only about Agus’s hat and, through the island rule, Siti’s own hat.',
        },
        {
          id: 'dua',
          teks: 'Both',
          benar: false,
          umpanBalik: 'Look at the falling pattern again: it is exactly the same in all three culprit columns. If the culprit layer were being filtered too, the pattern would differ between columns.',
        },
      ],
    },
  ],

  explanation:
    'Two unknowns make a layered rack, and the number of worlds multiplies. Each sentence filters the layer it talks about. The next lesson is this unit’s project: a case at the night market that uses everything at once: a pairing grid, hat-wearing islanders, and the rule "exactly one Liar". There are 48 worlds. You will filter them down to one.',

  lihatJuga: [{ href: 'https://belajar-matematika.disinauni.my.id/{lang}/learn/unit-1/03-aturan-perkalian', teks: 'See also: The Multiplication Rule on belajar-matematika' }],

  jawabanTebakan: ['24', 'Nyoman'],
} as const satisfies TerjemahanLogika<KontenJP20>
