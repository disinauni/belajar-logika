import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import { atau, tidak } from '../../../lib/formula.js'
import { jujur, pembual } from '../../../lib/pulau.js'
import type { KontenJP10 } from '../jp10-atau.js'

/** English for lesson #10. The Indonesian file stays the source of truth. No he/she (01 §6). */
export const lessonJP10En = {
  node: 'log.JP10',
  title: 'Tea or Coffee?',
  judulLatihan: 'Practising “or”',
  description: 'One word, two ways to read it.',
  pengait: 'The canteen menu says: “Set A: tea or coffee.” If you take tea and coffee together, is that still Set A? Ask two different cashiers.',

  ucapan: { fikri: 'I am a liar or Hesti tells the truth.' },

  peraga: {
    label: 'Demo: The “Or” Canteen',
    pemicu: 'Which tray will make the two cashiers disagree?',
    opsiTebakan: [
      { id: 'kosong', teks: 'An empty tray' },
      { id: 'teh', teks: 'Tea only' },
      { id: 'kopi', teks: 'Coffee only' },
      { id: 'keduanya', teks: 'Tea and coffee' },
    ],
    umpanBalikTebakan: {
      kosong: 'An empty tray does not match the menu, but both cashiers agree on that: with no tea and no coffee, “tea or coffee” is not met.',
      teh: 'A single drink fits both ways of reading the menu. Both cashiers nod.',
      kopi: 'A single drink fits both ways of reading the menu. Both cashiers nod.',
      keduanya: 'Right. Only the tray with tea and coffee makes them disagree.',
    },
    tepat: 'Your guess was right.',
    meleset: 'In fact, only the tray with tea and coffee.',
    menu: 'Set A: tea or coffee.',
    tebakDulu: 'Guess first. The tray and the cashiers open once your guess is locked in.',
    petunjukMain: 'Fill the tray, then tap a cashier to hand it over. Try all four trays with both cashiers.',
    teh: 'Tea',
    kopi: 'Coffee',
    nampan: 'Tray',
    nampanIsi: {
      kosong: 'empty',
      teh: 'tea only',
      kopi: 'coffee only',
      keduanya: 'tea and coffee',
    },
    kasir: {
      ketat: 'Strict Cashier',
      longgar: 'Easy-going Cashier',
    },
    serahkan: 'Hand to the {kasir}',
    angguk: 'nods',
    geleng: 'shakes their head',
    terima: 'accepted',
    tolak: 'refused',
    judulTabel: 'Tried so far',
    belumDicoba: 'not tried yet',
    livePutusan: 'Tray with {nampan}. The {kasir} {aksi}.',
    sisipan: '“Would you like tea or coffee?” “Yes.”',
    sisipanKet: '“Yes” is a fair answer for the Easy-going Cashier: they do want one, or both.',
    pulauJudul: 'Now on the island: Fikri and Hesti.',
    bacaSeperti: 'Read “or” like:',
    lepaskan: 'Release the statement',
    duaDunia: 'Two worlds: a leaky puzzle.',
    satuDunia: 'One world survives: {solusi}.',
    liveLepas: 'Read like the {kasir}: {n} cards left.',
    kesepakatan: 'Island agreement: here “or” is always read like the Easy-going Cashier: one of them, or both.',
  },

  sesudahPeraga: [
    'The word “or” can be read two ways. The Easy-going Cashier accepts one of them, or both. The Strict Cashier accepts only one. They disagree about just one tray: tea and coffee together.',
    'Everyday talk uses both meanings, and context usually decides. A puzzle must not depend on guessing the context. Read strictly, Fikri’s sentence leaves two worlds: the puzzle is leaky, like the third basket in Three Fates of a Puzzle. That is why this island makes a word agreement: “or” is always easy-going. A sentence that can be read two ways can only be used once its meaning is agreed, just like the word “tall” with the Island Judge.',
  ],

  latihan: [
    {
      kind: 'cocok',
      id: 'jp10-cara-baca',
      judul: 'Two readings',
      prompt: 'How is “or” read in each of these sentences?',
      golongan: [
        { id: 'longgar', teks: 'Like the Easy-going Cashier (both is fine)' },
        { id: 'ketat', teks: 'Like the Strict Cashier (only one)' },
        { id: 'kabur', teks: 'Unclear from the sentence alone' },
      ],
      butir: [
        {
          id: 'kartu',
          teks: 'Applicants must bring an ID card or a student card.',
          kunci: 'longgar',
          umpanBalik: {
            ketat: 'Bringing both breaks no rule. Nobody turns away an applicant who brings an ID card and a student card.',
            kabur: 'Bringing both breaks no rule. Nobody turns away an applicant who brings an ID card and a student card.',
          },
        },
        {
          id: 'diskon',
          teks: 'The discount applies to students or seniors.',
          kunci: 'longgar',
          umpanBalik: {
            ketat: 'A senior who is still studying gets the discount all the same. Both is fine.',
            kabur: 'A senior who is still studying gets the discount all the same. Both is fine.',
          },
        },
        {
          id: 'hadiah',
          teks: 'Grand prize: a bicycle or one million rupiah in cash. Choose one.',
          kunci: 'ketat',
          umpanBalik: {
            longgar: '“Choose one” rules out taking both.',
            kabur: '“Choose one” rules out taking both.',
          },
        },
        {
          id: 'permen',
          teks: 'Each child may take one: a sweet or a chocolate.',
          kunci: 'ketat',
          umpanBalik: {
            longgar: 'The word “one” already limits it. Taking a sweet and a chocolate means taking two.',
            kabur: 'The word “one” already limits it. Taking a sweet and a chocolate means taking two.',
          },
        },
        {
          id: 'sore',
          teks: 'This afternoon I’ll go to the library or the playing field.',
          kunci: 'kabur',
          umpanBalik: {
            longgar: 'The speaker might go to both places one after the other, or to just one. The sentence itself doesn’t say.',
            ketat: 'The speaker might go to both places one after the other, or to just one. The sentence itself doesn’t say.',
          },
        },
      ],
    },
    {
      kind: 'susun-topi',
      id: 'jp10-arman-benita-clara',
      judul: '“Or” on the island',
      prompt: 'Arman says, “Benita is a liar.” Benita says, “Arman tells the truth or I tell the truth.” Clara says, “Arman tells the truth or Benita is a liar.” Remember the island agreement: “or” is always easy-going. Set their hats, then check.',
      tekaTeki: 'u2.arman-benita-clara',
      ucapan: { arman: 'Benita is a liar.', benita: 'Arman tells the truth or I tell the truth.', clara: 'Arman tells the truth or Benita is a liar.' },
      pesanBenar: 'Correct! Clara’s sentence is false because both its parts are false, and only that makes “or” false.',
      petunjuk: 'Suppose Benita is a Truth-teller and follow Arman’s words. Then check Clara’s sentence: when is “or” false?',
    },
    {
      kind: 'pilih-dunia',
      id: 'jp10-kapan-salah',
      judul: 'When is “or” false?',
      prompt: 'Tap every card on which the sentence “Darto tells the truth or Elsa is a liar” is false.',
      ruang: { atom: ['darto', 'elsa'] },
      formula: tidak(atau(jujur('darto'), pembual('elsa'))),
      umpanBalikKartu: {
        PP: 'On this card Elsa is a Liar, so the second part is true, and one true part is enough to make “or” true.',
        JJ: 'Darto is a Truth-teller on this card, so the first part is already true.',
        JP: 'Darto is a Truth-teller on this card, so the first part is already true.',
      },
      petunjuk: 'An easy-going “or” is false only when both parts are false. How many cards meet that?',
    },
    {
      kind: 'pg',
      id: 'jp10-kenapa-sepakat',
      judul: 'Why agree?',
      prompt: 'Why does this island need to agree that “or” is always read the easy-going way?',
      opsi: [
        { id: 'bocor', teks: 'So that one sentence can’t be read two ways, and a puzzle doesn’t suddenly have two answers', benar: true },
        {
          id: 'lebih-benar',
          teks: 'Because the easy-going way is more correct than the strict way',
          benar: false,
          umpanBalik: 'Both are proper readings in conversation. The agreement just picks one so everyone reads the same sentence.',
          miskonsepsi: 'mis.atau-eksklusif',
        },
        { id: 'pembual', teks: 'Because Liars always use the strict “or”', benar: false, umpanBalik: 'An islander’s kind does not decide what words mean. Truth-tellers and Liars use the same words with the same meanings.' },
        { id: 'tak-ada', teks: 'Because everyday language has no strict “or”', benar: false, umpanBalik: '“Choose one: tea or coffee” uses a strict “or”. Language has both, so the island has to choose.' },
      ],
    },
  ],

  explanation:
    'In island puzzles “or” is always easy-going: the sentence is true when at least one part is true, and false only when every part is false. This is not because the strict way is wrong, but because a puzzle needs one agreed meaning. A sentence that can be read two ways makes a puzzle leaky. In the next lesson it is the turn of “the same kind”, which you have been hearing since the very first puzzle.',

  jawabanTebakan: ['dan kopi', 'keduanya', 'and coffee', 'both'],
} as const satisfies TerjemahanLogika<KontenJP10>
