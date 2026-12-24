import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { lessonJP29 } from '../jp29-mesin-tak-lelah.js'

export const lessonJP29En = {
  node: 'log.JP29',
  title: 'The Machine That Never Tires',
  judulLatihan: 'Exercise: Counting the Machine’s Work',
  description: 'Three islanders first, then twenty, then sixty.',
  pengait: 'The machine never guesses and never gets bored. It tries every possible world, one by one, until none are left. How far can that approach go?',

  ucapan: {
    badu: 'Dayu and I are the same kind.',
    dayu: 'Farhan is a liar.',
    farhan: 'Badu is a liar.',
  },

  peraga: {
    label: 'Demo: The Step Machine',
    pemicu: 'This machine will try every world card for Badu, Dayu and Farhan.',
    jalankan: 'Run the machine',
    langkah: 'Step',
    jeda: 'Pause',
    lanjut: 'Resume',
    kartuDicoba: 'cards tried: {k}/{n}',
    gelembungDiperiksa: 'bubbles checked: {g}',
    labelKartu: 'Card {k}',
    ariaJalan: 'The machine tried 8 cards and checked 24 bubbles. One card survives: {solusi}.',
    pemicuTebak: 'The machine just tried 8 worlds for 3 islanders. Now the island has 20 islanders. How many worlds must the machine try?',
    opsiTebakan: [
      { id: 'empat-puluh', teks: 'About 40' },
      { id: 'empat-ratus', teks: 'About 400' },
      { id: 'sejuta', teks: 'About 1 million' },
      { id: 'semiliar', teks: 'About 1 billion' },
    ],
    umpanBalikTebakan: {
      'empat-puluh':
        'That makes sense: each person has two hats, so 2 × 20. But remember the World Factory in #4: a new person does not add two cards, they double every card already there. Doubling twenty times gives 1,048,576.',
      'empat-ratus': '20 × 20 does feel big. But doubling grows much faster: after just 10 islanders there are already 1,024 worlds, and every islander after that doubles it again.',
      semiliar: 'Right direction: the number really does explode. But a billion is only reached at 30 islanders. At 20 it is “only” about a million. Slide it yourself and see.',
      sejuta: 'Exactly. Two multiplied by itself 20 times: 1,048,576.',
    },
    tepat: 'Your guess was right.',
    meleset: 'It turns out to be very different.',
    labelPenggeser: 'Number of islanders',
    panel: '{w} islanders · {dunia} possible worlds · about {waktu} for the machine',
    asumsi: 'The machine in this demo tries one million worlds every second. A faster computer only knocks off a few zeros.',
    ariaGeser: '{w} islanders: {dunia} possible worlds, about {waktu}.',
    tumpukan: 'possible worlds',
    geserLagi: 'Slide to 40 islanders or more to unlock the race.',
    lomba: 'Race: supposing against the machine',
    kalimatRantai: 'Islanders 1 to 19 each say, “The islander after me is a liar.” Islander 20 says, “Islander 1 and I are the same kind.”',
    warga: 'Islander {k}',
    sisiAndaikan: 'Supposing (tool #3)',
    sisiMesin: 'Machine',
    andaikanJ: 'Suppose Islander 1 is a Truth-teller',
    andaikanP: 'Suppose Islander 1 is a Liar',
    bertahan: 'survives',
    runtuh: 'collapses',
    capingDipasang: 'hats placed: {k}',
    akhirLomba: 'Same answer: Islander 1 is a Truth-teller, then they alternate. Supposing took 40 steps; the machine, more than 20 million checks.',
    ariaLomba: 'Supposing finished in 40 steps. The machine tried 1,048,576 worlds and checked 20,971,520 bubbles. Same answer.',
    bacaanJudul: 'Machines like this in a programming language',
    bacaanTeks: 'The machine in this lesson is a loop inside a loop: for every card, check every bubble. To see how to write it as a program, have a look at:',
  },

  sesudahPeraga: [
    'The machine did not guess. It tried every world card and checked every bubble: the list of all worlds from #4, plus checking the bubbles from #1. This is called brute force: try everything. The result is always right, and the machine never tires.',
    'The price shows on the slider. Every new islander doubles the cards, so the machine’s work doubles too. Twenty islanders: about a million worlds, roughly one second. Forty islanders: almost two weeks. Sixty islanders: tens of thousands of years. Adding one more statement does not add any cards. It only adds one more bubble to check on every card.',
    'The race showed the other side. On the chain of twenty islanders, the suppose tool from #3 finished in 40 steps, because each hat immediately forces the next one. The machine never tires, but it is never clever either. For the small islands in this unit, it is the perfect checker.',
  ],

  latihan: [
    {
      kind: 'angka',
      id: 'jp29-sepuluh-warga',
      judul: 'One: ten islanders',
      prompt: 'An island of 10 islanders, nobody has spoken yet. How many worlds must the machine try?',
      kunci: 1024,
      umpanBalik: {
        '20': 'That is 2 × 10: two cards per person. But each new person doubles all the old cards.',
        '100': 'That is 10 × 10. Try counting the doubling: 2, 4, 8, … ten times.',
        '512': 'Almost! That is for 9 islanders. Double once more.',
      },
      umpanBalikLain: 'Start from 1 card, then double it for each islander.',
    },
    {
      kind: 'pg',
      id: 'jp29-tambah-warga',
      judul: 'Two: one more islander',
      prompt: 'The island already has 25 islanders. One more arrives. The number of worlds the machine must try becomes…',
      opsi: [
        { id: 'tambah-satu', teks: '1 more', benar: false, umpanBalik: 'There is only one new person, but they appear in every old world, with two possible hats.' },
        { id: 'tambah-dua', teks: '2 more', benar: false, umpanBalik: 'Two hats for the new person, yes. But those two hats go on every old card, not just on one.' },
        { id: 'dua-kali', teks: 'twice as many', benar: true },
        { id: 'tambah-26', teks: '26 more', benar: false, umpanBalik: 'The number of people does rise to 26, but the number of worlds does not follow the number of people. Every old card splits in two.' },
      ],
    },
    {
      kind: 'pg',
      id: 'jp29-tambah-ucapan',
      judul: 'Three: one more statement',
      prompt: 'On the island of Badu, Dayu and Farhan, Badu says one more sentence. How many cards must the machine try now?',
      opsi: [
        { id: 'enam-belas', teks: '16, because there is a new statement', benar: false, umpanBalik: 'What doubles the cards is a new person, not a new sentence. Badu is already on every card.' },
        { id: 'delapan', teks: 'Still 8; only the bubbles to check go up (to 32)', benar: true },
        {
          id: 'empat',
          teks: 'Fewer, because statements knock cards down',
          benar: false,
          umpanBalik: 'Statements do knock cards down, but the machine still has to try every card to find out which ones fall. The fallen cards are the result, not what gets tried.',
        },
        { id: 'sembilan', teks: '9', benar: false, umpanBalik: 'A sentence does not become a card. A card is an arrangement of hats; three people still have 8 arrangements.' },
      ],
    },
    {
      kind: 'angka',
      id: 'jp29-gelembung-empat',
      judul: 'Four: bubbles for four islanders',
      prompt: 'An island of 4 islanders, and each islander says one sentence. A machine like the one above checks every bubble on every card. How many bubbles does it check?',
      kunci: 64,
      umpanBalik: {
        '16': 'That is the number of cards. Each card has 4 bubbles.',
        '8': 'That is 4 × 2. There are 16 cards for 4 islanders, and each has 4 bubbles.',
        '32': 'That is 8 cards × 4 bubbles. Four islanders make 16 cards, not 8.',
      },
      umpanBalikLain: 'Cards × bubbles per card.',
    },
    {
      kind: 'angka',
      id: 'jp29-bangku-lima',
      judul: 'Five: five seats',
      prompt: 'Five people and five seats in a row, like in A Row of Seats (#17). How many seating arrangements must the machine try?',
      kunci: 120,
      umpanBalik: {
        '32': 'That is 2⁵, the number of truth-teller–liar worlds. With seats, the first person has 5 choices, the second only 4, then 3, 2, 1.',
        '25': 'That is 5 × 5. A seat already taken cannot be chosen again: 5 × 4 × 3 × 2 × 1.',
        '15': 'That is adding. The next person’s choices multiply, like the layered worlds in #20.',
        '10': 'That is adding. The next person’s choices multiply, like the layered worlds in #20.',
      },
      umpanBalikLain: '5 × 4 × 3 × 2 × 1.',
    },
  ],

  explanation:
    'Trying every world always gives the right answer, at a price that doubles with every new islander. For islands of up to 4 islanders, that price is almost nothing: 16 cards, done in an instant. So until the end of this unit, the machine will be the checker. From the next lesson on, you design something, and the machine tests it in every world.',

  jawabanTebakan: ['million', '1 million', 'a million', 'explode'],

  lihatJuga: [
    { href: 'https://belajar-python.disinauni.my.id/{lang}/learn/unit-3/05-nested-loops', teks: 'Belajar Python: Nested Loops' },
    { href: 'https://belajar-golang.disinauni.my.id/{lang}/learn/unit-3/04-nested-loops', teks: 'Belajar Go: Nested Loops' },
    { href: 'https://belajar-rust.disinauni.my.id/{lang}/learn/unit-3/05-nested-loops', teks: 'Belajar Rust: Nested Loops' },
    { href: 'https://belajar-cpp.disinauni.my.id/{lang}/learn/unit-3/05-nested-loops', teks: 'Belajar C++: Nested Loops' },
  ],
} as const satisfies TerjemahanLogika<typeof lessonJP29>
