import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { KontenJP04 } from '../jp04-banyak-dunia.js'

/** English for lesson #4. The Indonesian file stays the source of truth. No he/she (01 §6). */
export const lessonJP04En = {
  node: 'log.JP04',
  title: 'How Many Possible Worlds?',
  judulLatihan: 'Listing every world',
  description: 'Every new islander changes the number of worlds.',
  pengait: 'One islander can be a Truth-teller or a Liar: two possible worlds. What if more islanders arrive? Bring them in one at a time and watch the cards.',

  peraga: {
    label: 'Demo: The World Factory',
    pemicu: 'Four islanders are waiting at the dock. Bring them in one at a time and watch what happens to the cards.',
    kosong: '1 world: the island is still empty',
    penghitung: '{n} cards',
    dermaga: 'At the dock',
    datangkan: 'Bring in an islander',
    tebakNur: 'Nur is still waiting at the dock. How many cards will there be once Nur arrives?',
    umpanBalikTebakan: {
      '4': 'That is the number of people. But each person does not add one card: they split every card already there.',
      '8': 'That is how many cards there are now, for three people. Once Nur arrives, Nur splits every old card in two.',
      '12': 'It makes sense if you saw the cards grow by 4 last time and expected another 4. But the increase is always as large as the old number of cards, because every card splits in two.',
      '16': 'Right. Eight cards, each splitting in two.',
    },
    tepat: 'Your guess was right.',
    meleset: 'In fact, {n} cards.',
    tebakDulu: 'Guess first, then Nur can come.',
    ariaDatang: '{nama} arrives. Every card splits in two: now {n} cards.',
    tahapYanti: 'Yanti wrote out a list of worlds for three people by hand.',
    judulDaftar: 'Yanti’s handwritten list',
    tanyaLengkap: 'Yanti’s list has eight cards. Is it complete?',
    jawabLengkap: 'Complete',
    jawabHilang: 'Something is missing',
    susunUlang: 'Rearrange in factory order',
    hasilSusun: 'One card was written twice, one card was missed.',
    urutanBaku: 'Factory order: Kartika changes slowest (the first four cards Truth-teller, the last four Liar), Lukas every two cards, Made on every card.',
    ganda: 'twice',
    hilang: 'missing',
    ariaSusun: 'Yanti’s list rearranged: one card twice, one card missing, namely {kartu}.',
    daftarLatihan: 'The list as written:',
  },

  sesudahPeraga: [
    'A new islander does not add one card. They split every card already there: one copy with a Truth-teller hat, one with a Liar hat. That is why the number of worlds doubles every time: 1, 2, 4, 8, 16.',
    'Yanti’s list has eight cards, yet it is not complete: one card was written twice, hiding a card that was missed. Counting the cards is not enough. What makes a list certainly complete is its order: the first person changes slowest, the last person changes on every card. In that order, no card can be missed or written twice.',
    'These cards are every possible world before anyone speaks. In the next lesson, the islanders’ words start knocking them down.',
  ],

  latihan: [
    {
      kind: 'pilih-dunia',
      id: 'jp04-kartu-hilang',
      judul: 'One: the missing cards',
      prompt: 'Fadli, Gendis and Hamdan live on one island. Someone wrote a list of worlds for them. Tap every card on the rack that is not on that list yet.',
      ruang: { atom: ['fadli', 'gendis', 'hamdan'] },
      syarat: { hilangDari: ['PJP', 'JJJ', 'PPP', 'JPJ', 'PJJ', 'JJP'] },
      umpanBalik: {
        salahPilih: 'Card {kartu} is already on the list. Match the rack cards against the list one by one.',
        terlewat: 'Every card you tapped is indeed missing, but there is still one you haven’t found.',
      },
      petunjuk: 'Follow factory order: in the first four cards Fadli is a Truth-teller. Look for those four on the list, then the other four.',
    },
    {
      kind: 'angka',
      id: 'jp04-lima-warga',
      judul: 'Two: five islanders',
      prompt: 'An island has five islanders. Before anyone speaks, how many possible worlds are there?',
      kunci: 32,
      umpanBalik: {
        '10': 'That is 2 × 5, as if each person added two cards. In fact each person splits every card already there.',
        '16': 'That is for four people. The fifth person splits all sixteen of those cards.',
        '25': 'That is 5 × 5. Each person has two choices, not five.',
        '64': 'That is for six people. Count again from one card: double once for each person.',
      },
      umpanBalikLain: 'Start from one card, then double once for each person.',
    },
    {
      kind: 'pg',
      id: 'jp04-salah-hitung',
      judul: 'Three: where is the mistake?',
      prompt: 'A friend works it out: “Five people, each with two choices, so 2 × 5 = 10 worlds.” Where is the mistake?',
      opsi: [
        {
          id: 'diam',
          teks: 'Someone stays silent, so they don’t have two choices.',
          benar: false,
          umpanBalik: 'Someone who stays silent still has a hat, Truth-teller or Liar. Silence does not reduce their hat choices.',
        },
        { id: 'belah', teks: 'Each new person doubles every old card, so the two is multiplied five times: 2 × 2 × 2 × 2 × 2.', benar: true },
        {
          id: 'urutan',
          teks: 'The people can be put in different orders, so you must also multiply by the number of orders.',
          benar: false,
          miskonsepsi: 'mis.urutan-tokoh-dihitung',
          umpanBalik: 'On a world card, the people are always in the same order. Only the hats differ from card to card.',
        },
        {
          id: 'boleh',
          teks: '10 is also right, depending on how you count.',
          benar: false,
          miskonsepsi: 'mis.ilusi-linearitas',
          umpanBalik: 'Try that method for three people: 2 × 3 = 6, yet the factory made 8. For two people it happens to match, but not after that.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'jp04-pasti-lengkap',
      judul: 'Four: certainly complete?',
      prompt: 'A list of worlds for three people has exactly eight cards. Is that list certainly complete?',
      opsi: [
        {
          id: 'pasti',
          teks: 'Yes, because three people do have eight worlds.',
          benar: false,
          miskonsepsi: 'mis.jumlah-pas-berarti-lengkap',
          umpanBalik: 'Yanti’s list had eight cards too, but one was repeated and one was missing. The right count does not guarantee the right contents.',
        },
        {
          id: 'tidak',
          teks: 'It can’t be complete, because handwritten lists are always wrong.',
          benar: false,
          umpanBalik: 'A handwritten list can be complete, as long as it follows an order that cannot skip a card, like factory order.',
        },
        {
          id: 'sembilan',
          teks: 'No, there should be nine.',
          benar: false,
          umpanBalik: 'Three people give 2 × 2 × 2 = 8 worlds. The question is not the count but whether all eight cards are different.',
        },
        { id: 'belum', teks: 'Not necessarily. A repeated card could be hiding a missing one.', benar: true },
      ],
    },
  ],

  explanation:
    'The number of worlds doubles with every new islander, because that islander splits every old card in two. A list of worlds can only be trusted if it follows a fixed order: the first person changes slowest, the last person fastest. You will meet this order many more times on this site. Now every world is on the table. In the next lesson, the islanders’ words are released onto these cards, and you will guess how many are still standing.',

  lihatJuga: [{ href: 'https://belajar-matematika.disinauni.my.id/id/learn/unit-5/38-himpunan-bagian', teks: 'See also: Subsets on belajar-matematika' }],

  jawabanTebakan: ['16', 'sixteen'],
} as const satisfies TerjemahanLogika<KontenJP04>
