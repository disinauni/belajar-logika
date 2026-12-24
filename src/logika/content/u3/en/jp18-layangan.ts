import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { KontenJP18 } from '../jp18-layangan.js'

/** English for lesson #18. The Indonesian file stays the source of truth. No he/she (01 §6). */
export const lessonJP18En = {
  node: 'log.JP18',
  title: 'Four Kite Colours',
  judulLatihan: 'Exercise: A Stuck Grid',
  description: 'When the grid gets stuck, use a pencil.',
  pengait: 'Ayu, Bima, Lina and Rudi are back, this time with kites in four colours. You will use every step you already know, and at some point the grid stops.',

  peraga: {
    label: 'Demo: The Suppose Pencil',
    pemicu: 'Run every clue first. If you get stuck, use the pencil: pencil means "suppose", and it can be rubbed out.',
    tanya: 'No clue forbids Ayu from picking yellow. Can the Ayu–yellow box be crossed out for certain?',
    opsiTebakan: [
      { id: 'bisa', teks: 'Yes, it can' },
      { id: 'tidak-ada-larangan', teks: 'No, because no clue forbids it' },
      { id: 'tebak', teks: 'Only if we guess' },
    ],
    umpanBalikTebakan: {
      bisa: 'Right. No direct ban is needed: it is enough to show that "Ayu is yellow" leads to something impossible.',
      'tidak-ada-larangan': 'Fair enough: so far every ✗ came from a clue that named that box. But a box can also be crossed out if filling it makes the grid impossible to finish.',
      tebak: 'Supposing does look like guessing, but there is a difference: a supposition that collapses is not just dropped. The collapse is the proof.',
    },
    jawab: 'bisa',
    petunjuk: ['Bima did not pick blue, and did not pick red.', 'Ayu picked yellow or green.', 'If Ayu picked yellow, then Lina picked red.', 'If Lina picked red, then Rudi picked green.'],
    labelBenda: { biru: 'blue', hijau: 'green', kuning: 'yellow', merah: 'red' },
    tombolPensil: 'Pencil',
    pilihSel: 'Tap one empty box to suppose a ✓ there.',
    macet: 'Stuck. No row or column has only one box left.',
    runtuh: 'Collapsed: {nama} has no colour left.',
    bertahan: 'It held. But holding up proves nothing yet: remember Jefri and Kadek in #3. Try the other side.',
    macetLagi: 'Still stuck. Rub out the pencil and try another box.',
    andaikan: 'Suppose {nama} picked {benda}.',
    pastiBukan: 'definitely not {benda}, because the supposition collapsed.',
    ariaLepas: '{p} released.',
    tepat: 'Your guess was right.',
    meleset: 'Your guess missed.',
    akhir: 'The grid is full in ink: Ayu green, Bima yellow, Lina blue, Rudi red.',
  },

  sesudahPeraga: [
    'The Ayu–yellow box was crossed out in ink, even though no clue forbids it. The reason: the supposition "Ayu is yellow" leads to something impossible. Lina has to be red, Rudi has to be green, and Bima can only be green too. One colour cannot go to two people.',
    'This is the suppose tool from #3, with one extra step. In #3, a supposition about Jefri that held up proved nothing yet, so the other side had to be tried as well. Here the supposition collapses, and a supposition that collapses proves its opposite: Ayu is definitely not yellow. Since Ayu has only green or yellow, Ayu has to be green.',
    'Look at the last step. P4 says "if Lina picked red, then Rudi picked green". Rudi cannot be green, so Lina cannot be red. The promise was used backwards. This backwards step has a name, and you will meet it in #24.',
  ],

  latihan: [
    {
      kind: 'isi-kisi',
      id: 'jp18-kebun',
      judul: 'One: a four-plot garden',
      prompt: 'Arum, Benny, Laila and Petrus each grow a different plant: chilli, tomato, aubergine or water spinach. Fill in the grid. If you get stuck, use the pencil.',
      kisi: 'u3.latihan-18-kebun',
      mode: 'kisi',
      pensil: true,
      teksPetunjuk: ['Laila does not grow chillies, and does not grow water spinach.', 'Petrus grows tomatoes or aubergines.', 'If Petrus grows aubergines, then Arum grows chillies.', 'If Arum grows chillies, then Benny grows tomatoes.'],
      labelBenda: { cabai: 'chilli', tomat: 'tomato', terong: 'aubergine', kangkung: 'water spinach' },
      petunjuk: 'Petrus has only two options. Put the pencil in one of them, then follow P3 and P4.',
    },
    {
      kind: 'pg',
      id: 'jp18-arti-runtuh',
      judul: 'Two: what a collapse means',
      prompt: 'In the garden puzzle, you put a pencil ✓ in the Benny–tomato box. The steps ended in a collapse. What does that mean?',
      opsi: [
        { id: 'pasti-bukan', teks: 'Benny definitely does not grow tomatoes', benar: true, umpanBalik: 'Right. A supposition that collapses proves its opposite, so the Benny–tomato box can be crossed out in ink.' },
        { id: 'pasti-ya', teks: 'Benny definitely grows tomatoes', benar: false, umpanBalik: 'A collapse means the supposition led to something impossible. So what is impossible is "Benny grows tomatoes", not the other way round.' },
        {
          id: 'belum',
          teks: 'Nothing can be concluded yet',
          benar: false,
          umpanBalik: 'That is true for a supposition that holds up. A supposition that collapses gives certainty: the box can be crossed out in ink.',
          miskonsepsi: 'mis.andaian-sama-dengan-tebakan',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'jp18-kalau-bertahan',
      judul: 'Three: if it holds',
      prompt: 'In the demo, a pencil in Ayu–green held up until the grid was full. Does that alone prove this is the only answer?',
      opsi: [
        {
          id: 'ya',
          teks: 'Yes, the grid filled up with no trouble',
          benar: false,
          umpanBalik: 'A full grid proves the answer is possible. But remember Jefri and Kadek in #3: both suppositions can hold up. The only way to be sure is to make the other side collapse.',
        },
        { id: 'sisi-lain', teks: 'Not yet. It also has to be shown that the other side (Ayu–yellow) collapses', benar: true, umpanBalik: 'Right. Holding up only shows the answer is possible. The collapse of the other side is what makes it certain.' },
        { id: 'bertahan-salah', teks: 'No, holding up means the supposition is wrong', benar: false, umpanBalik: 'Holding up means no clue is broken. That is not a sign of being wrong; it is just not enough as proof.' },
      ],
    },
  ],

  explanation:
    'Direct steps sometimes get stuck. The suppose pencil keeps them going: put in one possibility, follow its consequences, and if it collapses, that possibility can be crossed out for good. A proof like this needs no direct ban. Up to now, every puzzle had clues that were surely true. In the next lesson that changes: some people tell the truth, some do not, and you do not know who. All you know is how many.',

  jawabanTebakan: ['yes, it can', 'crossed out'],
} as const satisfies TerjemahanLogika<KontenJP18>
