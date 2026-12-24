import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { lessonJP32 } from '../jp32-pulau-mustahil.js'

export const lessonJP32En = {
  node: 'log.JP32',
  title: 'Rescuing an Impossible Island',
  judulLatihan: 'Exercise: Find the Culprit',
  description: 'Silence one islander, then let the machine count.',
  pengait: 'You saw this island in #5: Euis’s sentence was changed, and not a single world survived. You may silence one islander. Who should stay quiet so the puzzle has exactly one answer?',

  ucapan: {
    cici: 'Dodi is a liar.',
    dodi: 'Cici and Euis are the same kind.',
    euis: 'Exactly one of the three of us tells the truth.',
  },

  peraga: {
    label: 'Demo: Silence One Islander',
    pemicu: 'Whom should you silence so this island has exactly one answer?',
    opsiTebakan: [
      { id: 'cici', teks: 'Cici' },
      { id: 'dodi', teks: 'Dodi' },
      { id: 'euis', teks: 'Euis' },
      { id: 'tidak-ada', teks: 'Nobody would work' },
    ],
    umpanBalikTebakan: {
      euis: 'Almost everyone picks Euis, because Euis’s sentence is the one that was changed. Silencing Euis does remove the impossibility, but goes too far: 2 worlds come back, and the puzzle is leaky.',
      dodi: 'Trying the one in the middle makes sense. But even without Dodi, Cici and Euis still clash: no world fits both of their sentences.',
      'tidak-ada': 'Fair to be suspicious: these three sentences feel locked together. But silencing never knocks cards down; it can only bring them back. Watch what happens when Cici is silenced.',
      cici: 'Exactly, and few people guess it. Cici’s sentence was never changed, yet Cici is the culprit: without Cici, one world is left.',
    },
    tepat: 'Your guess was right.',
    meleset: 'Not exactly one yet.',
    bungkam: 'Silence {nama}',
    suarakan: 'Let {nama} speak again',
    dibungkam: 'silenced',
    tabrakan: 'already clash on their own',
    ketuk: 'Tap a bubble to silence or unsilence it. At most one islander is silenced at a time.',
    aria: '{nama} is silenced. {n} worlds come back: {keranjang}.',
    ariaSuara: 'Everyone speaks. {n} worlds left: {keranjang}.',
    tahap: {
      gantiYohana: {
        prompt: 'Don’t silence anyone. Replace Yohana’s sentence so that the island of Bimo, Kemala and Yohana has exactly one answer.',
        tekaTeki: 'u5.bimo-kemala-yohana',
        tokoh: 'yohana',
        mode: 'ganti',
        nol: 'Still impossible. Yohana’s new sentence clashes with Bimo and Kemala.',
        banyakTanpa: 'The impossibility is gone, but {n} worlds are left. Choose a sentence that knocks down all but one.',
        banyakDengan: 'The impossibility is gone, but {n} worlds are left. Choose a sentence that knocks down all but one.',
        pesanBenar: 'Exactly one world: {solusi}. The island is rescued without silencing anyone.',
        petunjuk: 'Without Yohana, 2 worlds are left. Which sentence fits only one of them, given Yohana’s hat in that world?',
      },
    },
  },

  sesudahPeraga: [
    'Silencing never knocks a card down. It can only bring fallen cards back, the opposite of the filter in #6. The question is: which cards come back, and how many?',
    'Silence Dodi, and nothing comes back. On their own, Cici and Euis already clash: every supposition about them collapses, like the collapsing suppositions in #18. They are a clashing pair. Silencing either one breaks the clash, but the results differ. Without Euis, 2 worlds come back. Without Cici, exactly one. A statement that leaves exactly one world when silenced is called the culprit sentence.',
    'The culprit is not the sentence that was changed last. To find it, don’t guess from the story. Silence them one at a time and let the machine count. Sometimes silencing isn’t needed: changing one sentence can also rescue the island, like patching in #31. But a sentence outside the clash cannot help, whatever you change it to.',
  ],

  latihan: [
    {
      kind: 'pilih-biang',
      id: 'jp32-martin',
      judul: 'One: Martin’s island',
      prompt: 'This island is impossible. Tap every statement that, if silenced on its own, leaves exactly one world. Then check.',
      tekaTeki: 'u5.martin-neneng-rusdi',
      mode: 'biang',
      umpanBalik: {
        martin: 'Without Martin the island stays impossible: Neneng and Rusdi clash on their own.',
        rusdi: 'Rusdi’s sentence does look like Citra’s, but without Rusdi 2 worlds come back: leaky, not exactly one.',
        kurang: 'There is still a culprit you haven’t marked.',
      },
      petunjuk: 'Imagine crossing out each statement in turn, then count the worlds that come back.',
    },
    {
      kind: 'pilih-biang',
      id: 'jp32-bimo',
      judul: 'Two: Bimo’s island',
      prompt: 'Another impossible island. There may be more than one culprit. Tap them all, then check.',
      tekaTeki: 'u5.bimo-kemala-yohana',
      mode: 'biang',
      umpanBalik: {
        yohana: 'Without Yohana, 2 worlds come back.',
        kurang: 'One culprit found. Try silencing the others too.',
      },
      pesanBenar: 'Two culprits, two different answers: without Bimo, Bimo and Yohana are Liars; without Kemala, all three tell the truth. An impossible island can be rescued in more than one way.',
      petunjuk: 'Imagine crossing out each statement in turn, then count the worlds that come back.',
    },
    {
      kind: 'pg',
      id: 'jp32-martin-tak-tertolong',
      judul: 'Three: the sentence that can’t help',
      prompt: 'Back to the island of Martin, Neneng and Rusdi. This time you may replace one person’s sentence with any sentence at all. Whose sentence, whatever you replace it with, can never rescue the island?',
      opsi: [
        { id: 'martin', teks: 'Martin', benar: true, umpanBalik: 'Exactly. Martin is outside the clash, so Martin’s sentence cannot break it.' },
        {
          id: 'neneng',
          teks: 'Neneng',
          benar: false,
          umpanBalik: 'Without Neneng exactly one world is already left, so many replacements for Neneng work: any that fits that world.',
        },
        { id: 'rusdi', teks: 'Rusdi', benar: false, umpanBalik: 'Without Rusdi, 2 worlds are left. The right replacement can pick one of them, like a patch in #31.' },
        {
          id: 'tidak-ada',
          teks: 'Nobody; anyone’s sentence can be replaced until it works',
          benar: false,
          umpanBalik: 'Look at the pair Neneng and Rusdi: on their own they are already impossible. Whatever Martin says can only filter, and a filter never brings cards back (#6).',
        },
      ],
    },
    { kind: 'khusus', id: 'jp32-ganti-yohana', judul: 'Four: replace Yohana’s sentence' },
  ],

  explanation:
    'An impossible island has a clashing pair. On all three islands here, the culprit was always one member of that pair, and you can find it by silencing them one at a time. In the next lesson the problem flips again: a puzzle that already has exactly one answer, but carries a sentence it doesn’t really need.',

  jawabanTebakan: ['Cici', 'Euis', 'Dodi', 'culprit'],
} as const satisfies TerjemahanLogika<typeof lessonJP32>
