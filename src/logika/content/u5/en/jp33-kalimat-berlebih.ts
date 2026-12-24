import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { lessonJP33 } from '../jp33-kalimat-berlebih.js'

export const lessonJP33En = {
  node: 'log.JP33',
  title: 'Which Sentence Can Go?',
  judulLatihan: 'Exercise: Check Every Sentence',
  description: 'Switch off one statement, then count the worlds.',
  pengait: 'Kevin and Mona say exactly the same sentence. Their puzzle has exactly one answer. Does one of them actually not need to speak?',

  ucapan: {
    kevin: 'Laras is a liar.',
    laras: 'Kevin and I are both liars.',
    mona: 'Laras is a liar.',
  },

  peraga: {
    label: 'Demo: Statement Switches',
    pemicu: 'Whose statement can be switched off without breaking the puzzle, so there is still exactly one answer?',
    opsiTebakan: [
      { id: 'kevin', teks: 'Only Kevin’s' },
      { id: 'mona', teks: 'Only Mona’s' },
      { id: 'dua-duanya', teks: 'Kevin’s or Mona’s, either one' },
      { id: 'tidak-satu-pun', teks: 'None of them' },
    ],
    umpanBalikTebakan: {
      kevin: 'Exactly. Laras’s statement already settles both Kevin’s hat and Laras’s. Kevin’s statement only repeats what is already certain.',
      mona: 'Understandable: Mona speaks last, so Mona’s statement feels least important. But only Mona’s statement tells us Mona’s own hat. Without it, that hat is free: 2 worlds.',
      'dua-duanya': 'The sentences are the same, so it seems natural that the result would be too. But each statement’s condition always includes the speaker’s own hat. The same sentence from a different speaker filters something different.',
      'tidak-satu-pun': 'Every statement does knock cards down when released in order. But knocking cards down doesn’t mean it is needed: the cards Kevin knocks down are also knocked down by Laras.',
    },
    tepat: 'Your guess was right.',
    meleset: 'Not quite.',
    saklar: '{nama}’s statement',
    memeriksa: 'The machine is checking every statement…',
    lewati: 'Skip',
    bebas: 'Now the switches are free. Try switching off several at once.',
    aria: '{nama}’s statement switched off. {n} worlds left. {nama}’s statement is {keperluan}.',
    ariaBebas: '{n} worlds left.',
    judulUrutan: 'Release the statements one at a time from 8 cards',
    urutanKevin: 'Release in order: Kevin first',
    urutanLaras: 'Release in order: Laras first',
    jejak: 'Trail: {jejak}',
    urutanSelesai: 'If Laras speaks first, Kevin’s statement knocks down nothing.',
  },

  sesudahPeraga: [
    'Kevin and Mona say the same sentence, but their statements fare differently. Kevin’s can be dropped: without it, there is still exactly one world. Mona’s cannot: without it, 2 worlds. The very same sentence can be needed from one speaker and redundant from another, because every statement’s condition always includes the speaker’s own hat.',
    'Why is Kevin’s statement redundant when it knocks down 4 cards if released first? Because Laras’s statement, which mentions Laras, like Sari’s in #7, already settles that Kevin tells the truth and Laras lies. Release Laras first, and Kevin’s statement knocks down nothing. Order doesn’t change what is left at the end (#5), but it changes who seems to be doing the work.',
    'The way to check is the same as silencing in #32: switch off one statement, then count the worlds. A puzzle with exactly one answer and every statement needed is called a tidy puzzle.',
  ],

  latihan: [
    {
      kind: 'pilih-biang',
      id: 'jp33-anggi',
      judul: 'One: Anggi’s puzzle',
      prompt: 'This puzzle has exactly one answer. Tap every statement that, if switched off on its own, doesn’t change the answer. If there are none, tap “Nothing is redundant”.',
      tekaTeki: 'u5.anggi-sigit-tuti-wira',
      mode: 'berlebih',
      kosong: 'Nothing is redundant',
      umpanBalik: {
        anggi: 'Without Anggi’s statement, 2 worlds are left.',
        tuti: 'Without Tuti’s statement, 3 worlds are left. A statement that mentions its own speaker is often the hardest to replace.',
        kurang: 'There is still a redundant statement you haven’t marked.',
        kosong: 'Try switching the statements off one by one. Some change nothing.',
      },
      petunjuk: 'Imagine switching off each statement in turn, then count the worlds that are left.',
    },
    {
      kind: 'pg',
      id: 'jp33-buang-dua',
      judul: 'Two: drop two at once',
      prompt: 'In the Hana–Ivan–Joko patch (#31), Hana’s statement is redundant, and so is Ivan’s. If both are dropped at once, how many worlds are left?',
      opsi: [
        {
          id: '1',
          teks: '1',
          benar: false,
          umpanBalik: 'It seems logical: each can be dropped, so both can. But redundancy is always checked one at a time. Hana and Ivan stand in for each other; one of them has to stay to settle Ivan’s hat.',
        },
        { id: '2', teks: '2', benar: true },
        { id: '4', teks: '4', benar: false, umpanBalik: 'Joko’s statement is still there, and on its own it settles Joko and Hana. Only Ivan’s hat comes loose.' },
        { id: '0', teks: '0', benar: false, umpanBalik: 'Dropping statements never knocks cards down (#32); cards can only come back.' },
      ],
    },
    {
      kind: 'pilih-biang',
      id: 'jp33-badu',
      judul: 'Three: Badu’s puzzle',
      prompt: 'The Badu, Dayu and Farhan puzzle from #29. Which statements are redundant?',
      tekaTeki: 'u5.badu-dayu-farhan',
      mode: 'berlebih',
      kosong: 'Nothing is redundant',
      umpanBalik: {
        salah: 'Without {nama}’s statement, {n} worlds are left: it is needed.',
      },
      pesanBenar: 'This puzzle is tidy. Not every puzzle carries a redundant sentence.',
      petunjuk: 'Imagine switching off each statement in turn, then count the worlds that are left.',
    },
    {
      kind: 'pg',
      id: 'jp33-arti-rapi',
      judul: 'Four: what tidy means',
      prompt: 'A puzzle is called tidy when…',
      opsi: [
        {
          id: 'tepat-satu',
          teks: 'it has exactly one answer',
          benar: false,
          umpanBalik: 'That is the first condition. Kevin–Laras–Mona has exactly one answer, but carries Kevin’s redundant statement.',
        },
        {
          id: 'semua-bicara',
          teks: 'every islander speaks',
          benar: false,
          umpanBalik: 'Wulan in #7 says nothing, and that puzzle can still be tidy. What gets checked is the statements that exist, not how many people speak.',
        },
        { id: 'keduanya', teks: 'it has exactly one answer and every statement is needed', benar: true },
        { id: 'tanpa-aku', teks: 'no statement mentions its own speaker', benar: false, umpanBalik: 'In fact, statements that mention their own speaker are often the most needed, like Laras’s.' },
      ],
    },
  ],

  explanation:
    'Now you have two checks. The machine counts worlds: is there exactly one? The switches check every statement: is each one needed? In the last lesson, both checks will be used on a puzzle that has never existed before, because you are the one who will make it.',

  jawabanTebakan: ['Kevin', 'Mona', 'Laras', 'redundant'],
} as const satisfies TerjemahanLogika<typeof lessonJP33>
