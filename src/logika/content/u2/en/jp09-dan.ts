import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import { dan, tidak } from '../../../lib/formula.js'
import { jujur } from '../../../lib/pulau.js'
import type { KontenJP09 } from '../jp09-dan.js'

/** English for lesson #9. The Indonesian file stays the source of truth. No he/she (01 §6). */
export const lessonJP09En = {
  node: 'log.JP09',
  title: 'The Word “And”',
  judulLatihan: 'Practising “and”',
  description: 'When does a sentence joined by “and” become false?',
  pengait: 'Tasya joins two sentences with one word: “I am a liar and Rara tells the truth.” Two switches and one lamp will show when a joined sentence like that is true.',

  ucapan: { tasya: 'I am a liar and Rara tells the truth.' },

  peraga: {
    label: 'Demo: Two Switches, One Lamp',
    pemicu: 'Out of the four world cards, on how many is Tasya’s sentence false?',
    opsiAngka: [1, 2, 3, 4],
    umpanBalikTebakan: {
      '1': 'Almost everyone guesses that first: “A and B” feels false only when both parts are false. In fact one false part is enough to switch the lamp off.',
      '2': 'You may have counted the cards where exactly one part is false and forgotten the card where both are. The lamp is off there too.',
      '3': 'Right. The lamp is on for only one card: Tasya a Liar and Rara a Truth-teller.',
      '4': 'The lamp is often off, but not always. There is one card where both switches are closed.',
    },
    tepat: 'Your guess was right: Tasya’s sentence is false on {n} cards.',
    meleset: 'In fact, Tasya’s sentence is false on {n} cards.',
    tebakDulu: 'Guess first. The hats can be tapped once your guess is locked in.',
    ketukTopi: 'Tap Tasya’s and Rara’s hats. Try all four arrangements, then filter.',
    bagian1: 'Tasya is a liar',
    bagian2: 'Rara tells the truth',
    lampu: 'Tasya’s sentence is true',
    tertutup: 'closed',
    terbuka: 'open',
    belum: 'not set',
    nyala: 'ON',
    padam: 'OFF',
    labelRangkaian: 'Circuit: switch “{b1}” {s1}, switch “{b2}” {s2}, lamp {lampu}.',
    judulRak: 'Four world cards',
    dikunjungi: 'already tried',
    saring: 'Filter every card',
    sisaSatu: 'Only one card survives: {solusi}. The first switch is closed (the first part is true), the second is open.',
    liveSusunan: '{dunia}. First part {b1}, second part {b2}. Lamp {lampu}: Tasya’s sentence is {nilai}, so it {cocok}.',
    kataBenar: 'true',
    kataSalah: 'false',
    cocokJenis: 'suits Tasya’s hat',
    tidakCocokJenis: 'does not suit Tasya’s hat',
    liveSaring: 'Cards filtered: 3 fall, 1 survives.',
  },

  sesudahPeraga: [
    'A sentence joined by “and” is true only when both parts are true, like a lamp that lights only when both switches are closed. One false part is enough to switch it off.',
    'That is why a Liar who says “A and B” does not have to be wrong about both parts. Tasya is actually right about the first part: Tasya is a Liar. The lie is in the second part, so Rara turns out to be a Liar too.',
    'The opposite of “A and B” is not “not A and not B”, but “not A, or not B, or both”. This is the “not” tool from The Word “Not”, used on a joined sentence.',
  ],

  latihan: [
    {
      kind: 'susun-topi',
      id: 'jp09-galih-nia-theo',
      judul: 'One part is enough',
      prompt: 'Galih says, “Nia and Theo both tell the truth.” Nia says, “Galih tells the truth.” Theo says, “Galih and Nia are both liars.” Set their hats, then check.',
      tekaTeki: 'u2.galih-nia-theo',
      ucapan: { galih: 'Nia and Theo both tell the truth.', nia: 'Galih tells the truth.', theo: 'Galih and Nia are both liars.' },
      pesanBenar: 'Correct! Galih’s sentence is false in only one part, and that is enough.',
      petunjuk: 'Suppose Galih is a Truth-teller, then follow Nia’s and Theo’s words.',
    },
    {
      kind: 'pg',
      id: 'jp09-tetapi',
      judul: 'The word “but”',
      prompt: 'An islander says, “I am hungry, but I don’t want to eat.” When is this sentence true?',
      opsi: [
        { id: 'keduanya', teks: 'When the speaker is hungry and doesn’t want to eat', benar: true },
        {
          id: 'belakang',
          teks: 'When the speaker doesn’t want to eat; the part before “but” doesn’t count',
          benar: false,
          umpanBalik: '“But” does make the second part feel more important. But as far as true or false goes, “but” works exactly like “and”: both parts must be true.',
          miskonsepsi: 'mis.tetapi-membatalkan',
        },
        { id: 'salah-satu', teks: 'When either part is true', benar: false, umpanBalik: 'That is how “or” works, not “and”. “But” joins two things that are both claimed to be true.' },
        {
          id: 'tak-mungkin',
          teks: 'Never, because the two parts contradict each other',
          benar: false,
          umpanBalik: 'It sounds odd, but it can happen: someone can be hungry and still not want to eat, say because the food isn’t cooked yet. “But” only marks a surprise, not a contradiction.',
        },
      ],
    },
    {
      kind: 'pilih-dunia',
      id: 'jp09-kapan-salah',
      judul: 'When is “and” false?',
      prompt: 'Tap every card on which the sentence “Hamid and Inge both tell the truth” is false.',
      ruang: { atom: ['hamid', 'inge', 'joni'] },
      formula: tidak(dan(jujur('hamid'), jujur('inge'))),
      umpanBalik: {
        terlewat: 'Cards where Hamid and Inge are both Liars do make the sentence false. But one false part is enough.',
      },
      umpanBalikKartu: {
        JJJ: 'On this card Hamid and Inge are both Truth-tellers, so the sentence is true.',
        JJP: 'On this card Hamid and Inge are both Truth-tellers, so the sentence is true.',
      },
      petunjuk: 'Joni’s hat is not mentioned in the sentence. Two cards that differ only in Joni’s hat must be treated the same.',
    },
    {
      kind: 'pg',
      id: 'jp09-kenapa-tasya',
      judul: 'Why is Tasya still a Liar?',
      prompt: 'Tasya is a Liar, yet the first part of Tasya’s sentence, “I am a liar”, is true. Why doesn’t that break the island rule?',
      opsi: [
        { id: 'utuh', teks: 'The island rule judges the whole sentence, and Tasya’s whole sentence is false because its second part is false', benar: true },
        { id: 'pertama', teks: 'Because only the first part is judged', benar: false, umpanBalik: 'If only the first part were judged, a Liar could never say “I am a liar” at all. What is judged is the whole sentence.' },
        {
          id: 'pengakuan',
          teks: 'Because statements about yourself don’t count',
          benar: false,
          umpanBalik: 'Sentences about yourself still count, like Citra’s “I am a liar” in the first lesson.',
          miskonsepsi: 'mis.kalimat-diri-terlarang',
        },
        {
          id: 'boleh',
          teks: 'Because a Liar is allowed to tell the truth now and then',
          benar: false,
          umpanBalik: 'On this island a Liar never says a true sentence. What needs checking is whether Tasya’s sentence as a whole is true or false.',
        },
      ],
    },
  ],

  explanation:
    'The word “and” makes a sentence true only when all its parts are true. As a result, an “and” sentence is easy to make false: one false part is enough. That is why a Liar can tuck a truth inside a sentence, as long as one part is false. The words “but” and “although” work like “and” as far as true and false go. In the next lesson it is the turn of “or”, a word that turns out to have two meanings in everyday talk.',

  jawabanTebakan: ['3', 'tiga', 'three'],
} as const satisfies TerjemahanLogika<KontenJP09>
