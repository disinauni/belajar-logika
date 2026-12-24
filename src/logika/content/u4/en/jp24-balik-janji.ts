import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import { PEMBEDA_24, type KontenJP24 } from '../jp24-balik-janji.js'

const B23 = 'This is the promise turned around (or negated). Picture the shop closed but the light left on: Kak Wening’s promise is not broken, but this sentence is.'
const BOTH_KEPT = 'On the day “{kartu}”, both sentences are kept.'
const ONE_MORE = 'There is one more day. Check both sentences in every row, one at a time.'

/** English for lesson #24. No he/she (01 §6). */
export const lessonJP24En = {
  node: 'log.JP24',
  title: 'Turning a Promise Around',
  judulLatihan: 'Exercise: Promises Turned Around',
  description: 'One promise, four ways to say it.',
  pengait: 'Bu Ratna is back with the promise: “If it rains, I bring an umbrella.” The promise can be turned around and negated. That gives four sentences. Which is still the same promise?',

  peraga: {
    label: 'Demo: Four Promise Cards',
    namaRatna: 'Bu Ratna',
    tebakTanya: 'Which sentence says the same thing as Bu Ratna’s promise?',
    opsiTebakan: [
      { id: 'dibalik', teks: '“If I bring an umbrella, it means it is raining.”' },
      { id: 'ditidakkan', teks: '“If it does not rain, I do not bring an umbrella.”' },
      { id: 'dibalik-ditidakkan', teks: '“If I do not bring an umbrella, it means it is not raining.”' },
      { id: 'semua', teks: 'All three are the same' },
    ],
    umpanBalikTebakan: {
      dibalik:
        'Many people read a promise both ways. Compare the sunny day when Bu Ratna still brings an umbrella: the original promise is not broken (nothing was promised for sunny days), but this sentence is.',
      ditidakkan:
        'It sounds like a fair pairing, but Bu Ratna never promised anything for sunny days. On a sunny day with an umbrella, this sentence is broken; the original promise is not.',
      semua: 'All three are made of the same words. But compare them one by one with the original promise: only one is a twin.',
      'dibalik-ditidakkan': 'Right.',
    },
    tepat: 'Your guess was right.',
    meleset: 'Your guess missed.',
    pemicu: 'Tap two cards to compare them day by day. Remember #12: the promise is only broken if it rains and there is no umbrella.',
    kalimat: {
      asli: 'If it rains, I bring an umbrella.',
      dibalik: 'If I bring an umbrella, it means it is raining.',
      ditidakkan: 'If it does not rain, I do not bring an umbrella.',
      'dibalik-ditidakkan': 'If I do not bring an umbrella, it means it is not raining.',
    },
    kolom: {
      asli: 'original',
      dibalik: 'turned around',
      ditidakkan: 'negated',
      'dibalik-ditidakkan': 'turned + negated',
    },
    ditepati: 'kept',
    dilanggar: 'broken',
    kembar: 'twins',
    tidakKembar: 'not twins',
    hujan: 'rain',
    cerah: 'sunny',
    payung: 'umbrella',
    tanpaPayung: 'no umbrella',
    hari: 'day',
    labelTabel: 'The four days from #12',
    pilihDua: 'Tap one more card to compare.',
    ariaBanding: 'The {a} sentence and the {b} sentence: {status}.',
    ariaBeda: 'They differ on the day {hari}.',
    dan: 'and',
  },

  sesudahPeraga: [
    'Of the three sentences, only one is equivalent (the equivalence tool from #23) to Bu Ratna’s promise: “If I do not bring an umbrella, it means it is not raining.” That makes sense: if Bu Ratna is seen without an umbrella, and the promise is kept, that day cannot be rainy.',
    'The sentence that is only turned around (“if I bring an umbrella, it means it is raining”) is not equivalent. On a sunny day, Bu Ratna may bring an umbrella without breaking anything, because the promise from #12 only talks about rainy days. The turned-around sentence forbids exactly that.',
    'The sentence that is turned around and negated is called the contrapositive. It is always equivalent to the original promise. You already used one in #18 without its name: “If Lina picked red, then Rudi picked green. Rudi cannot be green, so Lina is not red.” That is the contrapositive, used as a backwards step.',
    'One small surprise: the two sentences that are not equivalent to the original promise turn out to be equivalent to each other.',
  ],

  latihan: [
    {
      kind: 'cocok',
      id: 'jp24-janji-wening',
      judul: 'One: Kak Wening’s promise',
      prompt: 'Kak Wening runs a small shop and says, “If the shop is open, the light is on.” Sort each sentence: the same as that promise, or not.',
      golongan: [
        { id: 'sama', teks: 'Same as the promise' },
        { id: 'tidak', teks: 'Not the same' },
      ],
      butir: [
        { id: 'b1', teks: 'If the light is not on, the shop is not open.', kunci: 'sama', umpanBalik: { tidak: 'This is the contrapositive: turned around and negated. It is broken on exactly the same day as the original: shop open, light off.' } },
        { id: 'b2', teks: 'If the light is on, the shop is open.', kunci: 'tidak', umpanBalik: { sama: B23 } },
        { id: 'b3', teks: 'If the shop is not open, the light is not on.', kunci: 'tidak', umpanBalik: { sama: B23 } },
        { id: 'b4', teks: 'The shop is not open, or the light is on.', kunci: 'sama', umpanBalik: { tidak: 'This “or” sentence is only false when the shop is open and the light is off. That is the only day Kak Wening’s promise is broken (#12).' } },
        { id: 'b5', teks: 'The shop is open and the light is not on.', kunci: 'tidak', umpanBalik: { sama: 'This is actually a picture of the promise being broken. It is true exactly when the promise is false.' } },
      ],
    },
    {
      kind: 'pg',
      id: 'jp24-jalan-basah',
      judul: 'Two: a wet road',
      prompt: 'It is a fact that if it rains, the road outside the house gets wet. This morning the road is wet. Can we conclude that it rained?',
      opsi: [
        {
          id: 'pasti-hujan',
          teks: 'Yes, it must have rained',
          benar: false,
          miskonsepsi: 'mis.implikasi-dibaca-dua-arah',
          umpanBalik:
            'That reads the promise from back to front, like the “turned-around” sentence in the demo. There is a world that fits both facts with no rain: a neighbour watering the plants. One world like that is enough.',
        },
        { id: 'belum-tentu', teks: 'Not necessarily: the road could be wet for another reason', benar: true },
        { id: 'pasti-tidak', teks: 'It definitely did not rain', benar: false, umpanBalik: 'A wet road also fits a world where it rained. We cannot rule rain out.' },
      ],
    },
    {
      kind: 'pilih-dunia',
      id: 'jp24-hari-pembeda',
      judul: 'Three: the telling days',
      prompt: 'Tap every row where Kak Wening’s promise and the sentence “If the light is on, the shop is open” give different results.',
      ruang: { atom: ['buka', 'nyala'], tampil: 'baris' },
      formula: PEMBEDA_24,
      labelAtom: { buka: 'shop open', nyala: 'light on' },
      umpanBalikKartu: { TT: BOTH_KEPT, FF: BOTH_KEPT, TF: ONE_MORE, FT: ONE_MORE },
      petunjuk: 'For each row, ask two things: is Kak Wening’s promise broken here? Is the second sentence broken here?',
    },
  ],

  explanation:
    'The promise “if A then B” has only one twin among its turned-around forms: “if not B, then not A”. Reading a promise from back to front is a very common mistake, and the table shows the day where it fails. In the next lesson you meet three even stranger sentences: sentences that do not need any particular world to decide whether they are true.',

  jawabanTebakan: ['contrapositive', 'negated', 'not bring an umbrella'],
} as const satisfies TerjemahanLogika<KontenJP24>
