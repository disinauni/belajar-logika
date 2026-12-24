import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { KontenJP21 } from '../jp21-pasar-malam.js'

/** English for lesson #21. The Indonesian file stays the source of truth. No he/she (01 §6). */
export const lessonJP21En = {
  node: 'log.JP21',
  title: 'The Night Market Case',
  judulLatihan: 'Exercise: The Tent Stall Case',
  description: 'A grid, hats and one Liar.',
  pengait: 'Three sellers at the night market, three kinds of goods. Each says one sentence, and one of them is lying. From those three sentences, you will find out who sells what, and who is lying.',

  peraga: {
    label: 'Demo: The Night Market Case',
    pemicu: 'Each seller sells a different kind of goods. Each small card is one arrangement of goods; its strip holds every possible set of hats.',
    tanya: 'Who is lying?',
    opsiTebakan: [
      { id: 'asep', teks: 'Asep' },
      { id: 'ilham', teks: 'Ilham' },
      { id: 'yoga', teks: 'Yoga' },
    ],
    umpanBalikTebakan: {
      asep: 'Asep’s sentence is about Asep, so it feels like the easiest one to lie with. But if Asep were the Liar, Asep would sell balloons, and Yoga’s sentence ("Asep sells grilled corn") would be false too. That makes two Liars.',
      yoga: 'If Yoga were the Liar, Asep would sell neither grilled corn nor balloons, so Asep would sell crackers. Then Ilham’s sentence "Yoga sells crackers" would be false as well. Two Liars again.',
      ilham: 'Right.',
    },
    jawab: 'ilham',
    ucapan: { asep: 'I don’t sell balloons.', ilham: 'Yoga sells crackers.', yoga: 'Asep sells grilled corn.' },
    labelBenda: { balon: 'balloons', kerupuk: 'crackers', jagung: 'grilled corn' },
    papanAturan: 'Exactly one of them is a Liar.',
    lepasAturan: 'Release the rule',
    lepasUcapan: 'Release {nama}’s words',
    kartuMustahil: 'this arrangement is impossible',
    ariaAturan: 'Rule released. {n} of 48 worlds left.',
    ariaUcapan: '{nama}’s words released. {n} of 48 worlds left.',
    catatan: 'You can use this grid to take your own notes; they are not checked.',
    bohong: 'a lie, and Ilham is a Liar',
    jadi: 'So: Yoga does not sell crackers.',
    tepat: 'Your guess was right.',
    meleset: 'Your guess missed.',
  },

  sesudahPeraga: [
    'Ilham is the one lying. Asep sells grilled corn, Ilham sells crackers, Yoga sells balloons.',
    'This case uses every tool in Unit 3. Its worlds are one-to-one pairings (#15) that can be written as a grid (#16). Each arrangement comes with 8 sets of hats, so 6 × 8 = 48 layered worlds (#20). The rule "exactly one Liar" (#19, #20) cuts that to 18. Then each sentence knocks down the worlds that do not match the speaker’s hat, until one is left.',
    'Look at what Ilham’s lie gives us. A Liar who says "Yoga sells crackers" tells us the opposite: Yoga does not sell crackers. That is the word "not" from #8. A Liar’s sentence is not rubbish. It is a clue turned upside down.',
    'If you want to try it another way: suppose one person is the Liar, then check whether the others can all be telling the truth (the suppose tool from #3).',
  ],

  latihan: [
    {
      kind: 'pilih-pelaku',
      id: 'jp21-warung-tenda',
      judul: 'One: the tent stalls',
      prompt: 'Fadil, Ningsih and Sammy run three tent stalls: bakmi, fried rice and pecel lele, one stall each. Exactly one of them is a Liar. Fill in the grid and set the hats, then check.',
      kasus: 'u3.latihan-21-warung-tenda',
      ucapan: { fadil: 'I don’t sell fried rice.', ningsih: 'I sell fried rice.', sammy: 'Ningsih doesn’t sell bakmi.' },
      labelBenda: { nasgor: 'fried rice', bakmi: 'bakmi', pecel: 'pecel lele' },
      petunjuk: 'Suppose Ningsih tells the truth. Who sells the fried rice? Then check Fadil’s and Sammy’s sentences.',
    },
    {
      kind: 'pg',
      id: 'jp21-mulai-dari-mana',
      judul: 'Two: where to start?',
      prompt: 'In the tent stall case, once the rule is applied, whose words knock down the most worlds if released first?',
      opsi: [
        {
          id: 'fadil',
          teks: 'Fadil',
          benar: false,
          umpanBalik: 'Fadil is also talking about Fadil, but "doesn’t sell fried rice" fits two of the three stalls. A sentence that names one stall for certain filters more.',
        },
        {
          id: 'ningsih',
          teks: 'Ningsih',
          benar: true,
          umpanBalik: 'Right. "I sell fried rice" names one stall and also mentions its speaker. That is the sharpest kind of sentence (the half rule, #7).',
        },
        { id: 'sammy', teks: 'Sammy', benar: false, umpanBalik: '"Doesn’t sell bakmi" still leaves Ningsih two possibilities. One sentence leaves only one.' },
      ],
    },
    {
      kind: 'pg',
      id: 'jp21-kalimat-pembual',
      judul: 'Three: a Liar’s sentence',
      prompt: 'In the tent stall case, Ningsih is a Liar and says "I sell fried rice." What do we learn from that sentence alone?',
      opsi: [
        { id: 'bukan-nasgor', teks: 'Ningsih does not sell fried rice', benar: true, umpanBalik: 'Right. A Liar’s sentence is always false, so its opposite is surely true.' },
        {
          id: 'bakmi',
          teks: 'Ningsih sells bakmi',
          benar: false,
          umpanBalik: 'The opposite of "sells fried rice" is "does not sell fried rice", and that still leaves two stalls: bakmi or pecel lele (like the "not black" cats in #8).',
          miskonsepsi: 'mis.negasi-sebagai-antonim',
        },
        { id: 'tidak-ada', teks: 'Nothing; a Liar’s sentence is useless', benar: false, umpanBalik: 'A Liar’s sentence is always false, so its opposite is always true. It is just as strong a clue, only upside down.' },
      ],
    },
  ],

  explanation:
    'One case, six tools: pairings, grids, two-person clues, supposing, counting rules and layered worlds. They all work the same way: write down every world, then let each sentence knock down the ones that do not fit. The next unit takes a step back and looks closely at those world cards. Line them up neatly in rows, and it turns out you have been reading something for a long time without noticing.',

  jawabanTebakan: ['Ilham'],
} as const satisfies TerjemahanLogika<KontenJP21>
