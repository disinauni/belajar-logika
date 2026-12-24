import { atom, tidak } from '../../../lib/formula.js'
import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { lessonJP30 } from '../jp30-persimpangan.js'

export const lessonJP30En = {
  node: 'log.JP30',
  title: 'One Question at the Crossroads',
  judulLatihan: 'Exercise: Design Your Question',
  description: 'One islander, two roads, four possible worlds.',
  pengait: 'You are lost at a crossroads. One road leads to the village, the other to the forest. An islander stands there, Truth-teller or Liar, you can’t tell. You may ask one question, answered only with yes or no.',

  peraga: {
    label: 'Demo: The Crossroads',
    pemicu: 'You ask straight out, “Does the left road lead to the village?” Can you trust the answer?',
    opsiTebakan: [
      { id: 'bisa', teks: 'Yes. Just follow the answer.' },
      { id: 'selalu-balik', teks: 'No, but just do the opposite.' },
      { id: 'tergantung', teks: 'No: it is right if they tell the truth, backwards if they lie, and you don’t know which.' },
    ],
    umpanBalikTebakan: {
      bisa: 'That is what most people would ask. Look at the Liar row: there, the answer points to the forest. You don’t know which row you are in.',
      'selalu-balik': 'That works if you are sure they are a Liar. Look at the Truth-teller row: doing the opposite of an honest answer also leads you astray.',
      tergantung: 'Exactly. The direct question works in only two of the four worlds. Three more questions are waiting to be checked.',
    },
    tepat: 'Your guess was right.',
    meleset: 'Look at all four worlds.',
    jenisTakDiketahui: 'kind unknown',
    warga: 'An islander',
    jalanKiri: 'left road',
    jalanKanan: 'right road',
    desaAtauHutan: 'village or forest?',
    aturanPakai: 'Rule: if the answer is “yes”, take the left road; if “no”, take the right road.',
    barisJujur: 'Truth-teller',
    barisPembual: 'Liar',
    desaKiri: 'village on the left',
    desaKanan: 'village on the right',
    isiPertanyaan: 'content',
    isiBenar: 'true',
    isiSalah: 'false',
    jawaban: 'answer',
    ya: 'yes',
    tidak: 'no',
    menunjukDesa: 'points to the village',
    menunjukHutan: 'points to the forest',
    tanpaArah: 'gives no direction',
    dibalik: 'flipped',
    sesuaiSasaran: 'matches the goal',
    tidakSesuai: 'misses the goal',
    pertanyaan: {
      q1: 'Does the left road lead to the village?',
      q2: 'Do you tell the truth?',
      q3: 'Is “you tell the truth” the same kind as “the left road leads to the village”?',
      q4: 'If I asked you “Does the left road lead to the village?”, would you answer “yes”?',
    },
    keteranganSejenis: 'same kind = both true or both false',
    tanya: 'Ask',
    kembarQ3: '= question 3',
    hasilSebagian: 'Points to the village in {k} of 4 worlds.',
    hasilSemua: 'Points to the village in all four worlds.',
    hasilTetap: 'Same answer in every world: it tells you nothing.',
    aria: 'Answers in four worlds: Truth-teller, village on the left, {j1}. Truth-teller, village on the right, {j2}. Liar, village on the left, {j3}. Liar, village on the right, {j4}. {hasil}',
    tahap: {
      keKanan: {
        prompt: 'This time you want the answer “yes” to mean the village is on the right road. Build the question from the tiles, then check it.',
        sasaran: tidak(atom('kiri')),
        pesanBenar: 'Correct. In all four worlds, “yes” means the village is on the right.',
        kebalikan: 'This question works perfectly, but for the left road: “yes” means left. Change one part with the “not” tile.',
        tetap: 'Every world gives the same answer, so it tells you nothing about the direction, just like “Do you tell the truth?”.',
        sebagian: 'Points correctly to the right in {k} of 4 worlds. Look at the worlds marked ✗: what is different there?',
        samaPeraga: 'Every world gives the same answer, so it tells you nothing about the direction, just like “Do you tell the truth?”.',
        petunjuk: 'The third question in the demo works for the left. What needs flipping to make it work for the right?',
        tepatLabel: 'yes = village on the right',
      },
      siapaKamu: {
        prompt: 'Now the village doesn’t matter. You want to know what kind the answerer is: “yes” means they tell the truth, “no” means they lie. Build the question.',
        sasaran: atom('jujur'),
        pesanBenar: 'Correct. Your question is always true, so the Truth-teller says “yes” and the Liar says “no”.',
        kebalikan: 'Almost! Your question is always false, so the Truth-teller says “no” and the Liar says “yes”. You need the opposite.',
        tetap: 'Every world gives the same answer, so it tells you nothing about the answerer’s kind.',
        sebagian: 'Points correctly to the answerer’s kind in {k} of 4 worlds. Look at the worlds marked ✗: what is different there?',
        samaPeraga: 'The demo already showed this: every islander answers “yes” to it.',
        petunjuk: 'Ask something that is certainly true in every world. A Truth-teller will say yes; a Liar?',
        tepatLabel: 'yes = Truth-teller answering',
      },
    },
  },

  sesudahPeraga: [
    'The direct question can only be trusted if the person answering tells the truth, and that is exactly what you don’t know. “Do you tell the truth?” is even worse: every islander answers yes, just like Dewi in #1, who could say “I tell the truth” whatever kind Dewi was.',
    'The third question works in all four worlds. The key is the word same kind from #11, now used for two sentences: both true or both false. In a Liar’s world, the content of that question flips too, and then the Liar flips the answer once more. Flipped twice is the same as not flipped. The fourth question, which sounds like a puzzle inside a puzzle, turns out to be equivalent to the third (#23): both get the same answer in every world.',
    'What is new here is the direction. You are not looking for the right world. You design one question, then test it in every world at once: kind of answerer × direction of the village, the layered worlds from #20.',
  ],

  latihan: [
    { kind: 'khusus', id: 'jp30-ke-kanan', judul: 'One: a question for the right road' },
    { kind: 'khusus', id: 'jp30-siapa-kamu', judul: 'Two: who are you?' },
    {
      kind: 'pg',
      id: 'jp30-kenapa-sejenis',
      judul: 'Three: why does “same kind” work?',
      prompt: 'Why does the “same kind” question still work even when the answerer is a Liar?',
      opsi: [
        {
          id: 'tak-bisa-bohong',
          teks: 'Liars cannot lie about sentences that use “same kind”.',
          benar: false,
          umpanBalik: 'A Liar still lies about everything. Look at the Liar worlds in the demo: the answer really is the opposite of the question’s content.',
        },
        { id: 'dua-kali', teks: 'In a Liar’s world, the content of the question flips too, and then the Liar flips the answer once more.', benar: true },
        {
          id: 'bingung',
          teks: 'The question is long, so the Liar gets confused and answers honestly.',
          benar: false,
          umpanBalik: 'Islanders never get confused; the rule is mechanical. What happens is two flips that cancel each other out.',
        },
        {
          id: 'selalu-tidak',
          teks: 'Liars always answer “no”.',
          benar: false,
          umpanBalik: 'Look at question 1: the Liar answers “yes” in one world and “no” in another. The answer depends on the question’s content.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'jp30-jujur-dan-kiri',
      judul: 'Four: someone’s suggestion',
      prompt: 'Someone suggests: “Do you tell the truth and does the left road lead to the village?” In which worlds does this question lead you astray?',
      opsi: [
        {
          id: 'tidak-ada',
          teks: 'Nowhere; this question works.',
          benar: false,
          umpanBalik: 'Try the Liar world with the village on the right. The question is false (they don’t tell the truth), so the Liar answers “yes”, and “yes” sends you left, into the forest.',
        },
        { id: 'p-kanan', teks: 'Only in the world: Liar answerer, village on the right.', benar: true },
        {
          id: 'semua-p',
          teks: 'In every world where the answerer is a Liar.',
          benar: false,
          umpanBalik: 'In a Liar’s world the question is always false, so the answer is always “yes”. That happens to be right when the village is on the left.',
        },
        {
          id: 'semua-kanan',
          teks: 'In every world where the village is on the right.',
          benar: false,
          umpanBalik: 'If the answerer tells the truth and the village is on the right, the question is false and they answer “no”: correct, go right.',
        },
      ],
    },
  ],

  explanation:
    'Designing, then testing in every world, is the habit you will use until the end of this unit. A good question doesn’t depend on luck: it works in every possible world. The next lesson brings a similar problem: a leaky puzzle, and one sentence that can patch it.',

  jawabanTebakan: ['same kind', 'depends', 'trust', 'cannot'],
} as const satisfies TerjemahanLogika<typeof lessonJP30>
