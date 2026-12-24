import { atom, dan, jika, syss, tidak } from '../../lib/formula.js'
import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #28 (log.JP28) "Satu Kalimat untuk Seluruh Pulau" (05 #28,
 * proyek unit). Ani–Budi (#1, `u1.ani-budi`) dan Cici–Dodi–Euis (#5,
 * `u1.cici-dodi-euis`) dipanggil balik. L1 tahap khusus SyaratDodi.
 */
const C = atom('C')
const D = atom('D')
const E = atom('E')
export const ATOM_28 = ['C', 'D', 'E']
export const TOKOH_ATOM_28 = { C: 'cici', D: 'dodi', E: 'euis' }
export const SYARAT_28 = { cici: syss(C, tidak(D)), dodi: syss(D, syss(C, E)), euis: syss(E, D) }
export const KHUSUS_28 = { isiSaja: syss(C, E), dan: dan(D, syss(C, E)), panah: jika(D, syss(C, E)) }

export const lessonJP28 = {
  node: 'log.JP28',
  title: 'Satu Kalimat untuk Seluruh Pulau',
  judulLatihan: 'Latihan: Kalimat Besar',
  description: 'Teka-teki pertama, ditulis ulang.',
  pengait: 'Ani dan Budi, dua warga pertama yang kamu temui di #1, kembali. Kali ini kamu tidak menebak topi mereka. Kamu menulis seluruh teka-teki mereka sebagai satu kalimat.',

  peraga: {
    label: 'Peraga: Kalimat Besar',
    tebakTanya: 'Tabel kalimat besar ini punya 4 baris. Berapa baris yang benar (hijau)?',
    umpanBalikTebakan: {
      '0': 'Kalimat besar ini memuat semua ucapan sekaligus. Kalau tidak ada baris hijau, pulaunya mustahil. Ingat #1: teka-teki Ani dan Budi punya jawaban.',
      '2': 'Setiap syarat sendirian memang menyisakan dua baris. Tapi “dan” meminta keduanya benar di baris yang sama.',
      '4': 'Kalimat yang benar di semua baris adalah tautologi (#25). Kalimat besar ini menyaring.',
      '1': 'Tepat. Satu baris, satu jawaban, sama seperti di #1.',
    },
    tepat: 'Tebakanmu tepat.',
    meleset: 'Tebakanmu meleset.',
    pemicu: 'Tulis syarat pulau untuk setiap ucapan, lalu gabungkan.',
    keterangan: 'Syarat pulau: pengucap jujur tepat ketika ucapannya benar. “Sejenis dengan” berarti sama-sama benar atau sama-sama salah.',
    jujurDi: '{nama} jujur',
    sejenisDengan: 'sejenis dengan',
    slotKosong: 'ketuk untuk menaruh',
    kartu: [
      { id: 'budi-pembual', teks: 'Budi pembual', simbol: '¬B' },
      { id: 'budi-ani-sejenis', teks: 'Budi dan Ani sejenis', simbol: 'B ↔ A' },
      { id: 'ani-pembual', teks: 'Ani pembual', simbol: '¬A' },
      { id: 'budi-jujur', teks: 'Budi jujur', simbol: 'B' },
    ],
    bukanUcapan: 'Itu bukan ucapan {nama}. Lihat gelembungnya.',
    pilihKartu: 'Ketuk sebuah kartu isi, lalu ketuk slotnya.',
    gabungkan: 'Gabungkan dengan “dan”',
    kolomSyarat: 'syarat {nama}',
    kolomBesar: 'kalimat besar',
    labelTabel: 'Tabel kalimat besar Ani dan Budi',
    modeSimbol: 'Mode simbol',
    modeKata: 'Mode kata',
    kalimatKata: '(Ani jujur sejenis dengan Budi pembual) dan (Budi jujur sejenis dengan “Budi dan Ani sejenis”)',
    kalimatSimbol: '(A ↔ ¬B) ∧ (B ↔ (B ↔ A))',
    legendaSimbol: 'A = “Ani jujur”, B = “Budi jujur”',
    teksBenar: 'benar',
    teksSalah: 'salah',
    aria: 'Kalimat besar dibuat. Tabel 4 baris: hanya baris Ani Jujur, Budi Pembual yang benar.',
    syaratDodi: {
      prompt:
        'Teka-teki Cici, Dodi, dan Euis dari #5 dan #22. C = “Cici jujur”, D = “Dodi jujur”, E = “Euis jujur”. Syarat Cici dan Euis sudah terisi. Tulis syarat Dodi. Dodi berkata, “Cici dan Euis sejenis.”',
      petunjuk: 'Bentuknya sama dengan syarat Cici dan Euis: D ↔ ( isi ucapan Dodi ).',
      khususIsiSaja:
        'Itu isi ucapan Dodi saja. Syarat pulau masih kurang: Dodi jujur sejenis dengan isi itu. Di dunia Cici Jujur, Dodi Pembual, Euis Jujur, keduanya berbeda.',
      khususDan: 'Rumus ini memaksa Dodi jujur. Padahal Dodi boleh Pembual, asalkan ucapannya salah. Pakai ↔, bukan ∧.',
      khususPanah:
        'Panah hanya menjaga satu arah: kalau Dodi jujur, ucapannya benar. Syarat pulau juga meminta arah sebaliknya: kalau ucapannya benar, Dodi jujur.',
      namaCici: 'Cici',
      namaDodi: 'Dodi',
      namaEuis: 'Euis',
      labelTabel: 'Tabel 8 baris kalimat besar Cici, Dodi, Euis',
      kolomBesar: 'kalimat besar',
      teksBenar: 'benar',
      teksSalah: 'salah',
    },
  },

  sesudahPeraga: [
    'Seluruh teka-teki Ani dan Budi ternyata satu kalimat: syarat Ani dan syarat Budi. Setiap syarat berbunyi “pengucap jujur sejenis dengan ucapannya”. Jawaban teka-tekinya adalah baris yang membuat kalimat besar itu benar, dan hanya ada satu: Ani Jujur, Budi Pembual. Sama dengan yang kamu tebak di #1.',
    'Semua yang kamu kerjakan sejak #1 adalah kalimat ini. Periksa gelembung (#1) adalah memeriksa satu syarat di satu baris. Mesin dunia-dunia (#5) adalah tabel kalimat besar (#22). Tiga nasib (#6) adalah banyaknya baris hijau: nol, satu, atau lebih.',
    'Pemeriksa teka-teki di situs ini, yang menjatuhkan kartu-kartumu selama ini, menjalankan persis kalimat seperti ini di setiap baris. Tidak ada rahasia lain di dalamnya. Di unit berikutnya kamu akan melihat mesin itu bekerja, lalu memakainya untuk membuat teka-tekimu sendiri.',
  ],

  latihan: [
    { kind: 'khusus', id: 'jp28-syarat-dodi', judul: 'Satu: syarat Dodi' },
    {
      kind: 'angka',
      id: 'jp28-kalimat-dewi',
      judul: 'Dua: kalimat Dewi',
      prompt: 'Dewi dari #1 berkata, “Aku jujur.” Kalimat besarnya hanya satu syarat: D ↔ D. Tabelnya punya 2 baris. Berapa yang hijau?',
      kunci: 2,
      umpanBalik: {
        '1': 'Coba baris Dewi Pembual: D salah, dan D salah. Sama-sama salah berarti sejenis.',
        '0': 'Ingat #1: kalimat Dewi bisa diucapkan siapa saja.',
      },
      umpanBalikLain: 'Tabelnya hanya punya 2 baris: Dewi Jujur dan Dewi Pembual. Periksa D ↔ D di keduanya.',
    },
    {
      kind: 'pg',
      id: 'jp28-tanpa-hijau',
      judul: 'Tiga: tanpa baris hijau',
      prompt: 'Kalau tabel kalimat besar sebuah teka-teki tidak punya satu pun baris hijau, pulaunya…',
      opsi: [
        { id: 'mustahil', teks: 'mustahil, seperti pulau Citra di #1', benar: true },
        {
          id: 'bocor',
          teks: 'bocor, karena tidak ada jawaban yang pasti',
          benar: false,
          umpanBalik: 'Bocor artinya ada lebih dari satu baris hijau. Nol baris berarti tidak ada dunia yang cocok sama sekali (tiga nasib, #6).',
        },
        {
          id: 'tunggal',
          teks: 'punya tepat satu jawaban, yang belum ditemukan',
          benar: false,
          umpanBalik: 'Tabel memuat semua dunia tanpa terlewat (#4, #22). Kalau tidak ada yang hijau di sana, tidak ada jawaban yang tersembunyi di tempat lain.',
        },
      ],
    },
  ],

  explanation:
    'Sebuah teka-teki pulau adalah satu kalimat besar: syarat setiap ucapan, digabung dengan “dan”. Jawabannya adalah baris yang membuat kalimat itu benar. Nol baris berarti mustahil, satu baris berarti teka-teki bagus, lebih dari satu berarti bocor. Unit berikutnya membuka mesin yang menjalankan kalimat ini, menghitung kerjanya, lalu menyerahkannya kepadamu untuk memeriksa teka-teki buatanmu sendiri.',

  /** Tebakan peraga: 1 baris hijau. */
  jawabanTebakan: ['1 baris', 'satu baris hijau'],
} as const satisfies KontenLessonLogika

export type KontenJP28 = typeof lessonJP28
