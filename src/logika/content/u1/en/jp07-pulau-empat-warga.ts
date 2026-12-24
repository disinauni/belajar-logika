import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { KontenJP07 } from '../jp07-pulau-empat-warga.js'

/** English for lesson #7. The Indonesian file stays the source of truth. No he/she (01 §6). */
export const lessonJP07En = {
  node: 'log.JP07',
  title: 'The Island of Four',
  judulLatihan: 'Project: four islanders',
  description: 'You choose which statement to release first.',
  pengait: 'Four islanders, sixteen possible worlds, three statements, and one person who says nothing. This time you choose which statement is released first.',

  ucapan: {
    sari: 'Tigor and I are both liars.',
    tigor: 'Umar and Wulan are the same kind.',
    umar: 'Sari tells the truth.',
  },

  peraga: {
    label: 'Demo: The Island of Four',
    pemicu: 'Whose statement will knock down the most cards if it is released first?',
    opsiTebakan: [
      { id: 'sari', teks: 'Sari' },
      { id: 'tigor', teks: 'Tigor' },
      { id: 'umar', teks: 'Umar' },
      { id: 'sama', teks: 'All the same' },
    ],
    umpanBalikTebakan: {
      tigor: 'Tigor’s statement names two people, so it feels the most decisive. But it only knocks down half: of every pair of cards that differ only in Tigor’s hat, exactly one matches.',
      umar: 'Umar’s statement is short and direct. But short does not mean strong: it too knocks down exactly half, eight cards.',
      sama: 'Tigor’s and Umar’s statements are indeed equally strong, exactly half each. Sari’s is different, because it mentions its own speaker.',
      sari: 'Right. Sari’s statement knocks down twelve of the sixteen cards.',
    },
    tepat: 'Your guess was right.',
    meleset: 'Sari’s statement knocks down the most.',
    ketukUcapan: 'Tap anyone’s bubble to release it.',
    lepaskan: 'Release {nama}’s statement',
    jatuh: '{k} of {n} fell',
    tersisa: 'worlds left',
    mulaiLagi: 'Start again from 16 cards',
    judulPanel: 'Released first',
    barisPanel: '{nama}: {k} fell',
    belumPanel: '{nama}: not yet',
    lengkapiPanel: 'Start again and release a different statement first until all three are in this panel.',
    satu: 'Only one world is still standing: {solusi}. That is the answer to this puzzle.',
    dilepas: 'released',
    ariaLepas: '{nama}’s statement is released: {k} of {n} cards fall, {sisa} remain.',
  },

  sesudahPeraga: [
    'Tigor’s and Umar’s statements do not mention the speaker, and both always knock down exactly half the cards, whenever they are released: 16 become 8, 4 become 2, 2 become 1. The reason is simple. Whether Umar’s sentence is true or false does not depend on Umar’s hat. So of every pair of cards that differ only in Umar’s hat, exactly one matches.',
    'Sari’s statement mentions the speaker (“Tigor and I…”), so what it says changes when the speaker’s hat changes. Statements like this are not bound by the half rule, and here it knocks down twelve of sixteen. If you want the World Machine to filter fast, start with a statement that mentions its speaker. Wulan says nothing, yet Wulan’s hat is still certain: Tigor’s statement settles it.',
  ],

  latihan: [
    {
      kind: 'susun-topi',
      id: 'jp07-galuh-hasan-irene-jaka',
      judul: 'One: four hats',
      prompt: 'Galuh says, “Hasan tells the truth.” Hasan says, “Jaka is a liar.” Irene says, “Galuh and I are both liars.” Jaka says nothing. Set all four hats, then check.',
      tekaTeki: 'u1.galuh-hasan-irene-jaka',
      pesanBenar: 'Correct! Irene’s statement reveals two hats at once, and the rest follow.',
      petunjuk: 'Start with the statement that mentions its own speaker.',
    },
    {
      kind: 'tebak-sisa',
      id: 'jp07-urutanmu',
      judul: 'Two: your own order',
      prompt: 'Choose your own order for Galuh’s, Hasan’s and Irene’s statements. Before each one is released, guess how many cards will be left.',
      tekaTeki: 'u1.galuh-hasan-irene-jaka',
      urutan: 'pilih',
    },
    {
      kind: 'pg',
      id: 'jp07-pulau-lastri',
      judul: 'Three: Lastri’s island',
      prompt: 'Lastri’s island has five islanders, so 32 possible worlds. Lastri says, “Danu is a liar.” After this statement is released, how many worlds are left?',
      opsi: [
        {
          id: '8',
          teks: '8',
          benar: false,
          umpanBalik: 'Lastri’s statement does not mention the speaker. Remember what statements like that always do, such as Tigor’s and Umar’s.',
        },
        { id: '16', teks: '16', benar: true },
        {
          id: '31',
          teks: '31',
          benar: false,
          miskonsepsi: 'mis.satu-ucapan-satu-dunia',
          umpanBalik: 'Lastri’s statement does not knock down just one world. Of every pair of cards that differ only in Lastri’s hat, one card falls.',
        },
        {
          id: 'hitung',
          teks: 'Can’t be known without checking every card',
          benar: false,
          umpanBalik: 'You could check all 32 cards one by one. But there is a shortcut: a statement that does not mention its speaker always knocks down the same share.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'jp07-kenapa-sari',
      judul: 'Four: why Sari?',
      prompt: 'Why can Sari’s statement knock down more than half the cards, while Tigor’s cannot?',
      opsi: [
        {
          id: 'dua-orang',
          teks: 'Because Sari’s statement names two people',
          benar: false,
          miskonsepsi: 'mis.dua-nama-lebih-kuat',
          umpanBalik: 'Tigor’s statement also names two people (Umar and Wulan), and it still knocks down only half. The difference is that Sari is inside Sari’s own sentence.',
        },
        { id: 'diri', teks: 'Because Sari’s statement mentions its own speaker', benar: true },
        {
          id: 'pertama',
          teks: 'Because Sari’s statement was released first',
          benar: false,
          umpanBalik: 'If Umar goes first, Sari’s statement still knocks down more than half of what is left: from 8 down to 2.',
        },
        {
          id: 'pembual',
          teks: 'Because Sari is a liar',
          benar: false,
          umpanBalik: 'The machine does not know Sari’s hat before filtering. The statement knocks down cards in every world, whatever Sari’s hat.',
        },
      ],
    },
  ],

  explanation:
    'This unit began with two people and one sentence. Now you hold six tools: the bubble check, sentences that can be clues, supposing, listing every world, statements as filters, and the three fates of a puzzle. This project adds one more: a statement that does not mention its speaker always knocks down exactly half, so start with a statement that does. In the next unit, the islanders start using small words like “not”, “and” and “or”. Each word turns out to be a filter with its own rule.',

  jawabanTebakan: ['Sari'],
} as const satisfies TerjemahanLogika<KontenJP07>
