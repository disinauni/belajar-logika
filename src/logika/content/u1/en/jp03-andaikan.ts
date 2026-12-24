import type { TerjemahanLogika } from '../../../lib/bahasa-logika.js'
import type { KontenJP03 } from '../jp03-andaikan.js'

/** English for lesson #3. The Indonesian file stays the source of truth. No he/she (01 §6). */
export const lessonJP03En = {
  node: 'log.JP03',
  title: 'Suppose Gita Tells the Truth…',
  judulLatihan: 'Following a supposition',
  description: 'Set one hat, then follow what happens.',
  pengait: 'Three people talk about each other’s hats. You only need to set one hat, and the others will set themselves, one by one. But will the trail survive to the end?',

  peraga: {
    label: 'Demo: The Supposition Trail',
    pemicu: 'Suppose Gita is a Truth-teller. If we follow the consequences all the way, the trail will…',
    opsiTebakan: [
      { id: 'bertahan', teks: 'Survive: every bubble matches' },
      { id: 'runtuh', teks: 'Collapse: some bubble does not match' },
    ],
    umpanBalikTebakan: {
      bertahan:
        'Fair enough: Gita’s own words do match if Gita is a Truth-teller. But this supposition also decides Hendra’s hat, then Intan’s, and Intan’s words no longer match. A supposition has to survive every statement, not just the words of the person you started with.',
      runtuh: 'Right. This supposition brings itself down three steps later.',
    },
    tepat: 'Your guess was right.',
    meleset: 'The trail collapses.',
    pita: 'Suppose: {jenis}',
    andaikan: 'Suppose {nama} is a {jenis}.',
    templat: {
      isi: 'Because {pengucap} is a {jenisPengucap}, those words must be {nilai}, so {x} is a {jenisX}.',
      diri: '{pengucap}’s words are {nilai}, so {pengucap} is a {jenisPengucap}.',
      runtuh: '{pengucap}’s words are {nilai}, yet {pengucap} is a {jenisPengucap}: no match. The trail collapses.',
    },
    kataBenar: 'true',
    kataSalah: 'false',
    bertahan: 'The trail survives.',
    macet: 'The trail stops: no hat is forced.',
    hasilSisi: 'The answer: {solusi}.',
    cobaSisi: 'Try the other side: suppose Gita is a Liar',
    bebas: 'Now tap anyone’s hat to start a supposition from there. Tap again for the other side.',
    gantiPanggung: 'Change the stage: Jefri and Kadek',
    tahapDua: 'Jefri and Kadek take over the stage.',
    sudahSelesai: 'Are we done?',
    ya: 'Yes, that’s the answer',
    sisiLain: 'Try the other side first',
    yaBalas: 'Almost everyone stops here at first. See what happens on the other side.',
    bertahanJuga: 'It survives too.',
    duaBertahan: 'Both suppositions survive. This puzzle has two answers, so the first surviving supposition proved nothing.',
    jeda: 'Pause',
    lanjut: 'Resume',
    satuLangkah: 'Step',
    langkahBerikut: 'Next step',
    judulJejak: 'The trail, step by step',
    karena: 'because of {nama}’s words',
    ariaMaka: 'Then {x} is a {jenisX}, because of {pengucap}’s words.',
    ariaRuntuh: '{pengucap}’s words do not match: the trail collapses.',
  },

  sesudahPeraga: [
    'Supposing is a way to check without guessing everything at once. Set one hat, follow what each statement forces, and see whether every bubble still matches. It is still the bubble check from Who Is Lying?, only now the bubbles are checked one at a time as you go.',
    'The supposition “Gita is a Truth-teller” collapsed, so Gita is surely not a Truth-teller. Since there are only two kinds of islander, the other side has to be tried: “Gita is a Liar” survives, and that is the answer.',
    'Jefri and Kadek show the opposite case. The first supposition survived, but so did the reverse one. One surviving supposition is not enough. You can only be sure once the other side has been tried and has collapsed.',
  ],

  latihan: [
    {
      kind: 'susun-topi',
      id: 'jp03-kinan-yusuf-bonar',
      judul: 'One: suppose, then try the other side',
      prompt: 'Kinan says, “Yusuf tells the truth.” Yusuf says, “Bonar is a liar.” Bonar says, “Kinan and I are the same kind.” Set their hats, then check.',
      tekaTeki: 'u1.kinan-yusuf-bonar',
      pesanBenar: 'Correct! “Kinan is a Truth-teller” survives, and “Kinan is a Liar” collapses.',
      petunjuk: 'Suppose Kinan is a Truth-teller and follow the consequences. Then try the other side.',
    },
    {
      kind: 'pg',
      id: 'jp03-sebelum-yakin',
      judul: 'Two: before you can be sure',
      prompt: 'On some island, you suppose someone is a Truth-teller, and the trail survives. What must you do before you can be sure?',
      opsi: [
        {
          id: 'selesai',
          teks: 'Nothing. The surviving trail is the answer.',
          benar: false,
          miskonsepsi: 'mis.satu-contoh-cukup',
          umpanBalik: 'That is what happened with Jefri and Kadek: the first supposition survived, but so did its reverse. One surviving trail may be just one of several answers.',
        },
        {
          id: 'orang-lain',
          teks: 'Suppose someone else is a Truth-teller and follow that too.',
          benar: false,
          umpanBalik: 'A supposition about someone else may also survive without ruling anything out. What needs ruling out is the opposite possibility for the same person.',
        },
        { id: 'sebaliknya', teks: 'Suppose the same person is a Liar. If that trail collapses, then you can be sure.', benar: true },
        {
          id: 'ulang',
          teks: 'Run the same trail once more.',
          benar: false,
          umpanBalik: 'The same trail will run exactly the same way. Repeating it tells you nothing about the other side.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'jp03-dua-runtuh',
      judul: 'Three: both collapse',
      prompt: 'On some island, the supposition “the first person is a Truth-teller” collapses, and “the first person is a Liar” collapses too. What does that mean?',
      opsi: [
        {
          id: 'jujur',
          teks: 'The first person must be a Truth-teller',
          benar: false,
          umpanBalik: 'The “Truth-teller” supposition has already collapsed, so the first person cannot be one.',
        },
        {
          id: 'pembual',
          teks: 'The first person must be a Liar',
          benar: false,
          umpanBalik: 'The “Liar” supposition has collapsed too. Both possibilities for this person are used up.',
        },
        { id: 'mustahil', teks: 'No arrangement of hats works at all', benar: true },
        {
          id: 'lanjut',
          teks: 'You must suppose something about the second person before concluding',
          benar: false,
          miskonsepsi: 'mis.andaian-belum-lengkap',
          umpanBalik: 'Every arrangement of hats puts the first person in one of the two kinds. Both kinds have collapsed, so every arrangement collapses with them. The second person cannot rescue it.',
        },
      ],
    },
  ],

  explanation:
    'Supposing is a tool for checking without blind guessing: set one hat, follow what each statement forces, then try the other side. If one side collapses and the other survives, the answer is certain. If both survive, the puzzle has more than one answer. If both collapse, no arrangement of hats works. A supposition always checks one world at a time. In the next lesson you will see how many worlds there really are, and how to write them all down without missing any.',

  jawabanTebakan: ['collapse', 'Liar'],
} as const satisfies TerjemahanLogika<KontenJP03>
