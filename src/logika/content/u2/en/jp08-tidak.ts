import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { KontenJP08 } from '../jp08-tidak.js'

/** English for lesson #8. The Indonesian file stays the source of truth. No he/she (01 §6). */
export const lessonJP08En = {
  node: 'log.JP08',
  title: 'The Word “Not”',
  judulLatihan: 'Practising “not”',
  description: 'What does a lie actually tell you?',
  pengait: 'Dimas is a Liar, and everyone on the island knows it. This morning Dimas points at a row of cats and says, “My cat is black.” Which cats could be Dimas’s?',

  peraga: {
    label: 'Demo: The Row of Cats',
    pemicu: 'How many of the cats could be Dimas’s?',
    opsiAngka: [1, 3, 7, 8],
    umpanBalikTebakan: {
      '1': 'Almost everyone guesses that first: the opposite of black feels like white. But Dimas’s lie only tells you the cat is not black. The orange, grey, brown and cream cats are not black either.',
      '3': 'You may have picked the cats whose colours are “furthest” from black. But near or far does not matter here: every cat that is not black fits Dimas’s lie.',
      '7': 'Right. Every cat except the black one.',
      '8': 'Fair enough: a Liar can lie about anything. But a lie that has been spoken still gives a clue. Dimas’s sentence is false, so the cat is certainly not the black one.',
    },
    tepat: 'Your guess was right: {n} cats.',
    meleset: 'In fact, {n} cats.',
    ucapanDimas: 'My cat is black.',
    tebakDulu: 'Guess first. The switch opens once your guess is locked in.',
    saklarKata: 'NOT',
    saklarKet: 'Flip what Dimas said',
    lawanKata: 'Opposite word: white',
    labelLawan: 'This is the opposite word, not the opposite of the sentence: just 1 cat.',
    labelKalimat: 'Dimas’s sentence as spoken: only the black cat fits.',
    labelTidak: 'Dimas’s sentence flipped: every cat that is not black.',
    warna: {
      oranye: 'orange',
      hitam: 'black',
      abu: 'grey',
      krem: 'cream',
      putih: 'white',
      cokelat: 'brown',
    },
    labelKucing: '{warna} cat, {keadaan}',
    menyala: 'lit',
    redup: 'dim',
    liveKalimat: 'Dimas’s sentence as spoken: the black cat lights up.',
    liveTidak: 'Dimas’s sentence flipped: {n} cats light up, the black cat goes dark.',
    liveLawan: 'Opposite word white: 1 cat lights up.',
    tahap2Judul: 'On the island, every islander has only two possibilities.',
    tahap2Kalimat: 'Budi tells the truth.',
    tahap2Ket: 'Flip this sentence',
    jujur: 'Truth-teller',
    pembual: 'Liar',
    tahap2Hasil: 'With only two choices, “not a truth-teller” lands exactly on “liar”. For cats in many colours, “not black” covers seven cats.',
    liveT2Jujur: '“Budi tells the truth”: the Truth-teller box lights up.',
    liveT2Pembual: '“It is not true that Budi tells the truth”: the Liar box lights up.',
    kaus: {
      prompt: 'Wati is a Liar. Wati points at the wardrobe and says, “My shirt is blue.” Tap every shirt that could be Wati’s, then check.',
      ucapan: 'My shirt is blue.',
      belumPilih: 'Tap at least one shirt first.',
      warna: {
        merah: 'red',
        biru: 'blue',
        hijau: 'green',
        kuning: 'yellow',
        putih: 'white',
        hitam: 'black',
        ungu: 'purple',
      },
      labelKaus: '{warna} shirt',
      dipilih: 'selected',
      pesanBenar: 'Correct! The opposite of “blue” is every colour except blue.',
      adaBiru: 'Wati is a Liar, so the sentence is false: the shirt is not blue. A blue shirt cannot be Wati’s.',
      kurang: 'There are more shirts that aren’t blue either. The opposite of “blue” is not one particular colour.',
    },
  },

  sesudahPeraga: [
    'Dimas is a Liar, so the sentence is false. The opposite of “My cat is black” is “My cat is not black”, not “My cat is white”. The word “not” turns true into false and false into true. It does not pick one opposite colour; it lights up everything that was dark.',
    'On the island, “not” feels like an opposite word because there are only two kinds of islander: “Budi is not a liar” means the same as “Budi tells the truth”. That is a quirk of the island. In a world with many choices, like cat colours, tea temperatures or numbers of chickens, the opposite of a sentence is almost always wider than the opposite word.',
    'Since Who Is Lying? you have been using “not” without naming it: every time a Liar spoke, you flipped what was said.',
  ],

  latihan: [
    { kind: 'khusus', id: 'jp08-kaus-wati', judul: 'Wati’s wardrobe' },
    {
      kind: 'pg',
      id: 'jp08-teh-teguh',
      judul: 'Teguh’s tea',
      prompt: 'On this island tea comes in only three kinds: hot, warm or cold. There is a glass of tea in front of Teguh. Teguh, a Liar, says, “The tea in my glass is hot.” What is certainly true?',
      opsi: [
        {
          id: 'dingin',
          teks: 'The tea is cold',
          benar: false,
          umpanBalik: 'Cold is indeed the opposite word for hot, and most people think of it straight away. But warm tea is not hot either. Teguh’s lie only rules out “hot”.',
          miskonsepsi: 'mis.negasi-sebagai-antonim',
        },
        { id: 'tidak-panas', teks: 'The tea is not hot: it could be warm or cold', benar: true },
        { id: 'hangat', teks: 'The tea must be warm', benar: false, umpanBalik: 'Warm is indeed not hot, but cold is not hot either. Nothing settles which one.' },
        {
          id: 'apa-saja',
          teks: 'Nothing can be concluded, because a Liar can lie about anything',
          benar: false,
          umpanBalik: 'A Liar can choose any lie, but a lie once spoken is still false. So the tea is certainly not hot.',
          miskonsepsi: 'mis.pembual-tak-memberi-info',
        },
      ],
    },
    {
      kind: 'susun-topi',
      id: 'jp08-ilyas-wina-zaki',
      judul: '“Not” on the island',
      prompt: 'Ilyas says, “Wina is a liar.” Wina says, “Zaki is not a liar.” Zaki says, “Ilyas and I are not liars.” Set their hats, then check.',
      tekaTeki: 'u2.ilyas-wina-zaki',
      ucapan: { ilyas: 'Wina is a liar.', wina: 'Zaki is not a liar.', zaki: 'Ilyas and I are not liars.' },
      pesanBenar: 'Correct! On this island, “not a liar” means the same as “tells the truth”.',
      petunjuk: 'Replace every “not a liar” with “tells the truth”, then suppose Ilyas is a Truth-teller.',
    },
  ],

  explanation:
    'The word “not” flips the value of a sentence: true becomes false, false becomes true. It does not swap a word for its opposite. When a Liar speaks, what is certainly true is the opposite of the sentence, and that opposite is often much wider than the opposite word. Only in a world with two choices, like Truth-teller and Liar, do the two happen to coincide. In the next lesson, a Liar joins two sentences with “and”. What has to be false for the sentence to stay a lie?',

  jawabanTebakan: ['7', 'tujuh', 'seven', 'putih', 'white'],
} as const satisfies TerjemahanLogika<KontenJP08>
