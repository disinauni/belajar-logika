import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { KontenJP17 } from '../jp17-bangku-berderet.js'

/** English for lesson #17. The Indonesian file stays the source of truth. No he/she (01 §6). */
export const lessonJP17En = {
  node: 'log.JP17',
  title: 'A Row of Seats',
  judulLatihan: 'Exercise: Who Sits Where?',
  description: 'Clues about two people at once.',
  pengait: 'Four people sit on a long bench. The clues do not name seats, only who is next to whom. From that, can the seating order be worked out?',

  peraga: {
    label: 'Demo: A Row of Seats',
    pemicu: 'One person per seat. "Next to" means their seats are side by side, left or right.',
    tanya: 'P3 mentions two people. There are 12 seat pairs for Mei and Bayu. How many fit P3?',
    opsiAngka: [1, 2, 3, 6],
    umpanBalikTebakan: {
      '1': 'Many people picture one spot straight away. But P3 only says "directly to the right", without saying where. Try sliding the pair along the bench.',
      '2': 'Close. Count every place Mei could sit with an empty seat directly to the right.',
      '3': 'Right: seats 1–2, 2–3 and 3–4.',
      '6': 'That is how many side-by-side seat pairs there are if left and right can swap. P3 fixes the direction: Bayu is on the right.',
    },
    jawab: 3,
    petunjuk: ['Mei is not sitting next to Yasmin.', 'Bayu is sitting at one of the ends.', 'Bayu is sitting directly to the right of Mei.'],
    judulPanel: 'pairs ({a}’s seat, {b}’s seat)',
    penghitung: 'arrangements still possible: {n}',
    ariaLepas: '{p} released. Seat pairs still possible for {a} and {b}: {daftar}. {n} arrangements left.',
    dan: 'and',
    tepat: 'Your guess was right.',
    meleset: 'Your guess missed.',
  },

  sesudahPeraga: [
    'P3 does not name any seat, yet it knocks down 9 of the 12 seat pairs for Mei and Bayu straight away. A clue like this does not cross out a single box. It filters pairs: Mei’s seat and Bayu’s seat have to fit each other. Once P2 puts Bayu at an end, only one of the three pairs is left: Mei in seat 3, Bayu in seat 4.',
    'P1 is also a two-person clue, for Mei and Yasmin. With Mei in seat 3, Yasmin cannot be in seat 2 or 4, so Yasmin is in seat 1. Ketut is not mentioned at all, but Ketut’s seat is certain too: the one left over. This is the "one left" rule from #16, now for seats.',
  ],

  latihan: [
    {
      kind: 'pilih-dunia',
      id: 'jp17-pasangan-lolos',
      judul: 'One: pairs that pass',
      prompt: 'Five seats. Tap every pair (Daud’s seat, Hamzah’s seat) that fits the clue "Daud is sitting next to Hamzah".',
      ruang: { pasanganKursi: 5, orang: ['daud', 'hamzah'] },
      petunjukKisi: { jenis: 'bersebelahan', a: 'daud', b: 'hamzah' },
      umpanBalik: {
        salahPilih: 'The pair {a}-{b} is {d} seats apart, so someone else sits between them.',
        terlewat: 'Some passing pairs are still missing. Next to can be on the left or on the right, because this clue does not give a direction. Also try sliding the pair all the way to the end of the bench.',
      },
    },
    {
      kind: 'isi-kisi',
      id: 'jp17-bangku-lima',
      judul: 'Two: a five-seat bench',
      prompt: 'Daud, Sabrina, Hamzah, Oktavia and Yohanes sit on five seats in a row (seat 1 is on the far left). Seat them, then check.',
      kisi: 'u3.latihan-17-bangku-lima',
      mode: 'bangku',
      teksPetunjuk: ['Sabrina is not in seat 4.', 'Daud is sitting directly to the right of Oktavia.', 'Oktavia is sitting at one of the ends.', 'Daud is sitting next to Hamzah.'],
      petunjuk: 'Put P2 and P3 together first: if Oktavia were at the right end, where would Daud sit?',
    },
    {
      kind: 'angka',
      id: 'jp17-hitung-pasangan',
      judul: 'Three: count the pairs',
      prompt: 'Five seats. How many seat pairs fit the clue "Ari is sitting directly to the right of Bela"?',
      kunci: 4,
      umpanBalik: {
        '8': 'That is for "next to", which can be left or right. "Directly to the right" goes one way only.',
        '5': 'Bela cannot sit in the rightmost seat, because there is no seat to the right of it.',
      },
      umpanBalikLain: 'Put Bela in seat 1, 2, 3, … and check whether there is a seat to the right.',
    },
  ],

  explanation:
    'A one-person clue crosses out boxes. A two-person clue filters pairs, and it is often stronger than it looks: "directly to the right" throws out three quarters of the seat pairs at once. In the next lesson there are slipperier two-person clues, in the form "if… then…", and a grid that gets stuck. To get it moving again you will use an old tool from #3 in a new way.',

  jawabanTebakan: ['3', 'three'],
} as const satisfies TerjemahanLogika<KontenJP17>
