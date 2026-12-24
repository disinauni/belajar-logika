import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { KontenJP14 } from '../jp14-kamus-pulau.js'

/** English for lesson #14. The Indonesian file stays the source of truth. No he/she (01 §6). */
export const lessonJP14En = {
  node: 'log.JP14',
  title: 'The Island Dictionary',
  judulLatihan: 'Project: building sentences',
  description: 'Build your own sentence and see which worlds it picks.',
  pengait: 'Now you are the islander. Build sentences from words you already know, and see which world cards light up. Can you hit the target exactly?',

  ucapan: { raka: 'Tika is a liar.' },

  peraga: {
    label: 'Demo: The Sentence Builder',
    pemicu: 'Light up exactly the three marked cards. The only tiles available are names, truth-teller, liar, “and” and “it is not true that”. Can it be done?',
    opsiTebakan: [
      { id: 'bisa', teks: 'Yes, it can' },
      { id: 'perlu-atau', teks: 'No, it needs “or”' },
      { id: 'perlu-sejenis', teks: 'Only if “the same kind” is added' },
    ],
    umpanBalikTebakan: {
      'perlu-atau': 'Fair enough, since the target sounds like “Raka is a liar or Tika is a liar”. But “it is not true that” can wrap a whole “and” sentence and flip it. Try it yourself.',
      'perlu-sejenis': '“The same kind” lights up the Truth-teller–Truth-teller card, which is exactly the one that must stay dark. The tiles you have are enough.',
      bisa: 'Right. Now build the sentence.',
    },
    tepat: 'Your guess was right: it can.',
    meleset: 'In fact it can, with the tiles you have.',
    tebakDulu: 'Guess first. The tiles open once your guess is locked in.',
    petunjukTidak: 'The “not” tile in front of brackets means “it is not true that (…)”.',
    labelSasaran: 'target',
    judulRak: 'World cards for Raka and Tika',
    terkunci: 'Locked tiles',
    belumLengkap: 'sentence not finished',
    kena: 'Hit!',
    menyalaN: '{n} cards light up.',
    liveKalimat: 'Your sentence: “{kalimat}” {n} cards light up. {kena}',
    liveKena: 'Target hit.',
    liveBelumKena: 'Target not hit yet.',
    lanjut: 'Unlock “or” and “at least one”',
    tahap2: 'Now build a different sentence for the same target, using “or” or “at least one of them”.',
    tahap2Sama: 'This is still the same as your first sentence. Use “or” or “at least one”.',
    berdampingan: 'Two sentences that sound different light up exactly the same cards.',
    kalimat1: 'First sentence',
    kalimat2: 'Second sentence',
  },

  sesudahPeraga: [
    'Every sentence is a filter: it lights up the worlds where it is true. Building a sentence for a target turns around the direction you have used so far. Before, the sentence was given and you looked for its worlds. Now the worlds are given and you look for the sentence.',
    '“It is not true that Raka and Tika both tell the truth” and “At least one of them is a liar” sound very different, yet they light up exactly the same cards. The word from The Word “Not” flips the sentence from The Word “And”, and the result matches the “or” from Tea or Coffee?. When two different sentences really say the same thing is for the fourth unit.',
  ],

  latihan: [
    {
      kind: 'susun-kalimat',
      id: 'jp14-satu-kartu',
      judul: 'Just one card',
      prompt: 'Build a sentence that is true only on the card “Raka Truth-teller, Tika Liar”.',
      kosakata: 'u2-kamus',
      tokoh: ['raka', 'tika'],
      sasaran: { dunia: ['JP'] },
      umpanBalik: { 'dunia-beda': 'Not yet. Your sentence lights up another card too, or leaves the target card dark. Check Raka’s and Tika’s hats on that card.' },
      petunjuk: 'Start with Raka’s hat on the target card, then add a condition for Tika with “and”.',
    },
    {
      kind: 'susun-kalimat',
      id: 'jp14-dua-kembar',
      judul: 'Two matching cards',
      prompt: 'Build a sentence that is true exactly on the cards “Raka Truth-teller, Tika Truth-teller” and “Raka Liar, Tika Liar”.',
      kosakata: 'u2-kamus',
      tokoh: ['raka', 'tika'],
      sasaran: { dunia: ['JJ', 'PP'] },
      umpanBalik: { 'dunia-beda': 'Not yet. Your sentence must be true on both matching cards and false on the other two.' },
      petunjuk: 'What do the two target cards have in common? One tile says exactly that.',
    },
    {
      kind: 'susun-kalimat',
      id: 'jp14-kecuali-satu',
      judul: 'All but one',
      prompt: 'Build a sentence that is true on every card except “Raka Liar, Tika Truth-teller”.',
      kosakata: 'u2-kamus',
      tokoh: ['raka', 'tika'],
      sasaran: { dunia: ['JJ', 'JP', 'PP'] },
      umpanBalik: { 'dunia-beda': 'Not yet. Only the card “Raka Liar, Tika Truth-teller” may stay dark; the other three must light up.' },
      petunjuk: 'Try “it is not true that” to flip the one card that must stay dark.',
    },
    {
      kind: 'susun-kalimat',
      id: 'jp14-ucapan-tika',
      judul: 'Words for Tika',
      prompt: 'Raka says, “Tika is a liar.” This puzzle is leaky: two worlds survive. Build something for Tika to say so that the puzzle has exactly one answer.',
      kosakata: 'u2-kamus-aku',
      tokoh: ['raka', 'tika'],
      pengucap: 'tika',
      sasaran: { tunggalUntuk: { tekaTeki: 'u2.raka-tika', tokoh: 'tika' } },
      umpanBalik: {
        'tidak-tunggal': 'With this sentence, {n} worlds survive. Exactly one world must survive: Tika’s sentence has to match one world and not the other, without knocking them all down.',
      },
      petunjuk: 'Remember the half rule from The Island of Four: a sentence that does not mention its speaker is rarely enough. Try using “I”.',
    },
  ],

  explanation:
    'This unit gave every small word its rule: “not” flips, “and” needs every part true, “or” needs just one, “the same kind” compares two hats, “if…then” is broken only when its condition happens, and counting sentences count islanders. In this project you used them all to build your own sentences, and found that different sentences can pick the same worlds. In the next unit the worlds are no longer about Truth-tellers and Liars: who ordered what, who sits where, and who did it.',

  jawabanTebakan: ['Bisa', 'Yes, it can'],
} as const satisfies TerjemahanLogika<KontenJP14>
