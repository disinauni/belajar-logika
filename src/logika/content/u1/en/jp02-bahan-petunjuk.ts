import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { KontenJP02 } from '../jp02-bahan-petunjuk.js'

/** English for lesson #2. The Indonesian file stays the source of truth. No he/she (01 §6). */
export const lessonJP02En = {
  node: 'log.JP02',
  title: 'Which Sentences Can Be Clues?',
  judulLatihan: 'Clue material',
  description: 'Not every sentence can set a hat.',
  pengait: 'On this island, everything an islander says is a clue to their hat. But can every sentence be a clue? Hand over a few sentences and see what the island judge does.',

  peraga: {
    label: 'Demo: The Island Judge',
    pemicu: 'Hendra is about to say this card: “Cats can fly.” What will the judge do?',
    opsiTebakan: [
      { id: 'jujur', teks: 'Put on the Truth-teller hat' },
      { id: 'pembual', teks: 'Put on the Liar hat' },
      { id: 'tolak', teks: 'Reject the card' },
    ],
    umpanBalikTebakan: {
      jujur:
        'Fair enough if you pictured Hendra just passing something on. But the judge looks only at what the sentence says: cats cannot fly, so the sentence is false. A Truth-teller never says something false.',
      tolak:
        'Almost everyone guesses that first: a sentence that is plainly wrong feels unfit to be a clue. But a false sentence can still be judged true or false. Precisely because it is surely false, it tells you Hendra’s hat straight away.',
      pembual: 'Right. A sentence that is surely false is a strong clue: only a Liar can say it.',
    },
    tepat: 'Your guess was right.',
    meleset: 'The judge ruled otherwise.',
    tebakDulu: 'Pick your guess first, then the card can be handed over.',
    serahkan: 'Hand it over',
    kartu: {
      k1: 'Seawater is salty.',
      k2: 'Cats can fly.',
      k3: 'Shut the door!',
      k4: 'How old are you?',
      k5: 'It will rain tomorrow.',
      k6: 'I am tall.',
    },
    lampu: {
      padam: 'waiting for a card',
      betul: 'true, so Truth-teller',
      salah: 'false, so Liar',
      tolak: 'cannot be true or false',
      besok: 'could be true or false, but we only find out tomorrow',
      kabur: 'how tall is “tall”?',
    },
    judulRak: 'More cards. Tap one, guess first, then hand it over.',
    oleh: 'said by {nama}',
    tebakMini: 'Your guess (not graded):',
    opsiMini: { jujur: 'Truth-teller', pembual: 'Liar', bukan: 'Can’t be used' },
    tebakanMiniTepat: 'your guess matches',
    tebakanMiniBeda: 'the judge ruled otherwise',
    tumpukanTolak: 'Rejected cards',
    kotakBesok: 'Sealed “tomorrow” box',
    isiKotak: '{n} card(s) waiting',
    bukaKotak: 'Open tomorrow’s box',
    hujan: 'Tomorrow comes: it rains.',
    sepakati: 'Agree on a measure',
    kesepakatan: 'Island agreement: tall = more than 170 cm',
    tinggiHendra: 'Hendra’s height: 158 cm',
    sisaKartu: '{n} card(s) still on the rack.',
    selesai: 'Every card has been judged. Gita ends up a Truth-teller, Hendra a Liar.',
    aria: {
      betul: '“{kalimat}” is true. {nama}’s hat: Truth-teller.',
      salah: '“{kalimat}” is false. {nama}’s hat: Liar.',
      tolak: 'Card rejected: “{kalimat}” cannot be true or false.',
      besok: '“{kalimat}” goes into tomorrow’s box.',
      kabur: '“{kalimat}” cannot be judged until “tall” is agreed.',
      sepakat: 'Tall is agreed: more than 170 cm. Hendra is 158 cm, so “{kalimat}” is false. Hendra’s hat: Liar.',
      buka: 'Tomorrow’s box is opened: rain. “{kalimat}” is true. Gita’s hat: Truth-teller.',
    },
  },

  sesudahPeraga: [
    'The island judge only accepts sentences that can be true or false. A sentence like that is called a statement. Commands (“Shut the door!”) and questions (“How old are you?”) are neither true nor false, so they cannot set anyone’s hat.',
    'A false sentence is still a statement. “Cats can fly” is plainly false, and that is exactly why it reveals Hendra’s hat at once: only a Liar says something false. The judge does the same bubble check as in Who Is Lying?, except that this time we already know whether the sentence is true.',
    '“It will rain tomorrow” is a statement too; we just cannot tell its value yet, so it waits in the box. “I am tall” is different: until we agree how tall counts as “tall”, the sentence cannot be judged. Once the measure is agreed, it becomes an ordinary statement.',
  ],

  latihan: [
    {
      kind: 'cocok',
      id: 'jp02-golongan',
      judul: 'One: what happens to the hat?',
      prompt: 'An islander says each sentence below. What happens to their hat?',
      golongan: [
        { id: 'jujur', teks: 'The hat becomes Truth-teller' },
        { id: 'pembual', teks: 'The hat becomes Liar' },
        { id: 'tunggu', teks: 'Could be true or false, but we can’t tell yet' },
        { id: 'bukan', teks: 'Cannot be true or false' },
      ],
      butir: [
        {
          id: 'seminggu',
          teks: 'A week has seven days.',
          kunci: 'jujur',
          umpanBalik: {
            pembual: 'This sentence can be judged, and we already know its value: true. Whoever says it must be a Truth-teller.',
            tunggu: 'This sentence can be judged, and we already know its value: true. Whoever says it must be a Truth-teller.',
            bukan: 'This sentence can be judged, and we already know its value: true. Whoever says it must be a Truth-teller.',
          },
        },
        {
          id: 'matahari',
          teks: 'The sun rises in the west.',
          kunci: 'pembual',
          umpanBalik: {
            bukan: 'The sentence is wrong, but it can still be judged: false. A false sentence sets the Liar hat, just like the flying cat.',
            jujur: 'The sun rises in the east, so this sentence is false. A Truth-teller would never say it.',
            tunggu: 'We already know where the sun rises. There is nothing to wait for.',
          },
        },
        {
          id: 'sepuluh',
          teks: 'Ten is bigger than twenty.',
          kunci: 'pembual',
          umpanBalik: {
            jujur: 'Ten is smaller than twenty, so this sentence can be judged at once: false.',
            tunggu: 'Ten is smaller than twenty, so this sentence can be judged at once: false.',
            bukan: 'Ten is smaller than twenty, so this sentence can be judged at once: false.',
          },
        },
        {
          id: 'garam',
          teks: 'Please pass the salt.',
          kunci: 'bukan',
          umpanBalik: {
            jujur: 'This is a request. A request can be granted or refused, but it cannot be true or false.',
            pembual: 'This is a request. A request can be granted or refused, but it cannot be true or false.',
            tunggu: 'This is a request. A request can be granted or refused, but it cannot be true or false.',
          },
        },
        {
          id: 'semoga',
          teks: 'Get well soon!',
          kunci: 'bukan',
          umpanBalik: {
            jujur: 'This is a wish. A wish is neither true nor false, so it cannot set a hat.',
            pembual: 'This is a wish. A wish is neither true nor false, so it cannot set a hat.',
            tunggu: 'This is a wish. A wish is neither true nor false, so it cannot set a hat.',
          },
        },
        {
          id: 'kotak',
          teks: 'There is a red marble inside this closed box.',
          kunci: 'tunggu',
          umpanBalik: {
            jujur: 'It might be true, it might be false, but nobody can see inside the box right now. Wait until it is opened.',
            pembual: 'It might be true, it might be false, but nobody can see inside the box right now. Wait until it is opened.',
            bukan: 'This sentence is definitely true or false: the red marble is either there or not. We just don’t know which yet.',
          },
        },
      ],
    },
    {
      kind: 'pg',
      id: 'jp02-sekarang',
      judul: 'Two: usable right now',
      prompt: 'Gita is about to say one of these sentences. Which one can set Gita’s hat right now?',
      opsi: [
        {
          id: 'kapal',
          teks: 'The boat arrives tomorrow morning.',
          benar: false,
          miskonsepsi: 'mis.belum-diketahui-bisa-dipakai',
          umpanBalik: 'This sentence can indeed be true or false, but we only find out tomorrow morning. The hat cannot be set yet.',
        },
        {
          id: 'ayo',
          teks: 'Let’s go to the beach!',
          benar: false,
          miskonsepsi: 'mis.semua-kalimat-pernyataan',
          umpanBalik: 'An invitation is neither true nor false, so the judge will reject it.',
        },
        { id: 'satu-tambah', teks: 'One plus one equals three.', benar: true },
        {
          id: 'rambut',
          teks: 'My hair is nice.',
          benar: false,
          miskonsepsi: 'mis.kalimat-kabur-pernyataan',
          umpanBalik: '“Nice” according to whom? Until there is an agreement, this sentence cannot be judged.',
        },
      ],
    },
    {
      kind: 'susun-topi',
      id: 'jp02-ratih-poltak-samuel',
      judul: 'Three: start from what you know',
      prompt: 'Ratih says, “Chickens have four legs.” Poltak says, “Ratih is a liar.” Samuel says, “Ratih and Poltak are the same kind.” Set their hats, then check.',
      tekaTeki: 'u1.ratih-poltak-samuel',
      ucapan: { ratih: 'Chickens have four legs.' },
      pesanBenar: 'Correct! Ratih’s words reveal Ratih’s own hat, and the rest follows.',
      petunjuk: 'Start with the sentence whose value you already know.',
    },
    {
      kind: 'pg',
      id: 'jp02-tinggi',
      judul: 'Four: why can’t it be judged yet?',
      prompt: 'Hendra says, “I am tall.” Before any agreement, why can’t the judge set Hendra’s hat?',
      opsi: [
        {
          id: 'diri-sendiri',
          teks: 'Because sentences about yourself are not allowed',
          benar: false,
          miskonsepsi: 'mis.kalimat-diri-terlarang',
          umpanBalik: 'Sentences about yourself are fine, like “Ani and I are the same kind” in the first lesson. The trouble is the word “tall”.',
        },
        { id: 'ukuran', teks: 'Because nobody has agreed how tall counts as “tall”', benar: true },
        {
          id: 'sudah-pembual',
          teks: 'Because Hendra is already known to be a Liar',
          benar: false,
          umpanBalik: 'The judge rules on each sentence by itself. Without a measure, “tall” could mean anything, whoever says it.',
        },
        {
          id: 'belum-diukur',
          teks: 'Because nobody has measured Hendra yet',
          benar: false,
          miskonsepsi: 'mis.kalimat-kabur-pernyataan',
          umpanBalik: 'Measuring is not enough on its own. If Hendra is 158 cm, is that tall? That depends on the agreement first.',
        },
      ],
    },
  ],

  explanation:
    'Clues on this island are always statements: sentences that can be true or false. A statement whose value is already known sets the speaker’s hat at once, Truth-teller or Liar. Questions, commands and wishes cannot be used. A statement whose value is not yet known has to wait, and a vague sentence needs an agreed measure first. In the next lesson Gita and Hendra are back. This time they talk about each other’s hats, and you will try one hat and watch the rest move.',

  jawabanTebakan: ['Liar', 'cats', 'fly', 'hat'],
} as const satisfies TerjemahanLogika<KontenJP02>
