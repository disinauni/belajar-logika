import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #20 (log.JP20) "Pot yang Pecah", 05 #20. Alat baru A20: dunia
 * berlapis, dua ketidaktahuan dikalikan. Nama latihan: Johan → Darma
 * (bentrok Unit 1–2). Aturan "tepat dua pembual" di L1 dikonfirmasi
 * pemimpin (butir 6). `lihatJuga` ke kom.C03 (butir 2); `{lang}` diisi
 * saat render.
 */
export const lessonJP20 = {
  node: 'log.JP20',
  title: 'Pot yang Pecah',
  judulLatihan: 'Latihan: Pelaku dan Topinya',
  description: 'Siapa pelakunya, dan siapa yang berbohong.',
  pengait: 'Pot bunga di teras pecah. Tiga warga pulau ada di sana, dan masing-masing berkata satu kalimat. Kali ini kita tidak tahu dua hal sekaligus.',

  peraga: {
    label: 'Peraga: Rak Dua Lapis',
    pemicu: 'Dua hal belum diketahui: siapa yang memecahkan pot, dan siapa Jujur atau Pembual. Setiap kartu kecil adalah satu dunia: satu pelaku dan satu susunan topi.',
    tanya: 'Sebelum ada yang bicara dan sebelum aturan dipakai: ada 3 calon pelaku, dan 8 susunan topi. Berapa kemungkinan dunia seluruhnya?',
    opsiAngka: [6, 11, 24, 48],
    umpanBalikTebakan: {
      '11': 'Hampir semua orang menjumlahkan dulu: 3 + 8. Tapi setiap calon pelaku bisa datang bersama setiap susunan topi. Untuk pelaku Agus saja sudah ada 8 dunia.',
      '6': 'Mungkin kamu menghitung 3 × 2. Tapi topi bukan dua pilihan: tiga orang, masing-masing dua topi, jadi 8 susunan (#4).',
      '48': 'Itu dua kali terlalu banyak. Pelakunya satu dari tiga, bukan dari enam.',
      '24': 'Tepat: 3 kolom × 8 kartu.',
    },
    jawab: 24,
    ucapan: { agus: 'Bukan aku yang memecahkan pot.', nyoman: 'Siti yang memecahkan.', siti: 'Agus jujur.' },
    papanAturan: 'Tepat satu dari mereka pembual.',
    kolomPelaku: 'pelaku: {nama}',
    lepasAturan: 'Lepaskan aturan',
    lepasUcapan: 'Lepaskan ucapan {nama}',
    kolomMustahil: 'pelaku ini tidak mungkin',
    ariaAturan: 'Aturan dilepas. Tersisa {n} dari 24 dunia; per pelaku: {rinci}.',
    ariaUcapan: 'Ucapan {nama} dilepas. Tersisa {n} dunia.',
    ariaSeragam: 'Pola yang sama jatuh di ketiga kolom.',
    pelaku: 'pelaku',
    tepat: 'Tebakanmu tepat.',
    meleset: 'Tebakanmu meleset.',
  },

  sesudahPeraga: [
    'Pelakunya Nyoman, dan Nyoman pula satu-satunya pembual. Agus dan Siti jujur.',
    'Ada 24 dunia, bukan 11, karena dua ketidaktahuan dikalikan. Setiap calon pelaku bisa datang bersama setiap susunan topi: 3 × 8. Ini penggandaan yang sama dengan #4, sekarang untuk dua hal yang berbeda.',
    'Rak ini punya dua lapis, dan setiap kalimat menyaring lapisnya sendiri. Kalimat Siti, "Agus jujur", hanya bicara soal topi, jadi pola yang jatuh sama di ketiga kolom. Kalimat Agus dan Nyoman bicara soal pelaku, tapi diperiksa lewat topi pengucapnya, seperti di alat periksa gelembung #1: kalau Nyoman Pembual, "Siti yang memecahkan" pasti salah.',
    'Aturan "tepat satu pembual" datang dari kalimat hitungan #13 dan #19. Tanpa aturan itu, tiga dunia tersisa. Itu teka-teki bocor dari #6.',
  ],

  latihan: [
    {
      kind: 'pilih-pelaku',
      id: 'jp20-susu',
      judul: 'Satu: susu tumpah',
      prompt: 'Segelas susu tumpah di meja makan. Ita, Darma, dan Kurnia warga pulau. Aturannya: tepat dua dari mereka pembual. Pilih pelakunya dan pasang topi ketiganya, lalu periksa.',
      kasus: 'u3.latihan-20-susu',
      ucapan: { ita: 'Bukan Kurnia yang menumpahkan.', darma: 'Kurnia yang menumpahkan.', kurnia: 'Darma pembual.' },
      petunjuk: 'Ita dan Darma mengucapkan dua kalimat yang saling berlawanan. Berapa dari mereka yang bisa jujur?',
    },
    {
      kind: 'angka',
      id: 'jp20-empat-tersangka',
      judul: 'Dua: empat tersangka',
      prompt: 'Empat warga pulau, dan salah satu dari mereka memecahkan jendela. Sebelum ada yang bicara, ada berapa kemungkinan dunia?',
      kunci: 64,
      umpanBalik: {
        '20': 'Kamu menjumlahkan 4 + 16. Setiap calon pelaku datang bersama setiap susunan topi.',
        '16': 'Itu baru lapis topi. Masih ada lapis pelaku: empat kemungkinan.',
        '32': 'Lapis pelaku punya empat pilihan, bukan dua.',
      },
      umpanBalikLain: 'Hitung lapis topi dulu (empat orang), lalu kalikan dengan banyak calon pelaku.',
    },
    {
      kind: 'pg',
      id: 'jp20-lapis-mana',
      judul: 'Tiga: lapis mana?',
      prompt: 'Di peraga, kalimat Siti "Agus jujur" menyaring lapis yang mana?',
      opsi: [
        { id: 'topi', teks: 'Hanya lapis topi', benar: true, umpanBalik: 'Tepat. Kalimat Siti tidak menyebut pelaku, jadi pola jatuhnya sama di ketiga kolom.' },
        {
          id: 'pelaku',
          teks: 'Hanya lapis pelaku',
          benar: false,
          umpanBalik: 'Kalimat Siti tidak menyebut siapa yang memecahkan pot sama sekali. Ia hanya bicara soal topi Agus dan, lewat syarat pulau, topi Siti sendiri.',
        },
        {
          id: 'dua',
          teks: 'Dua-duanya',
          benar: false,
          umpanBalik: 'Lihat lagi pola jatuhnya: sama persis di ketiga kolom pelaku. Kalau lapis pelaku ikut tersaring, polanya akan berbeda antarkolom.',
        },
      ],
    },
  ],

  explanation:
    'Dua ketidaktahuan membuat rak berlapis, dan banyak dunianya dikalikan. Setiap kalimat menyaring lapis yang disebutnya. Lesson berikutnya adalah proyek unit ini: sebuah kasus di pasar malam yang memakai semuanya sekaligus, yaitu kisi pasangan, warga bercaping, dan aturan "tepat satu pembual". Dunianya ada 48. Kamu akan menyaringnya sampai tinggal satu.',

  lihatJuga: [{ href: 'https://belajar-matematika.disinauni.my.id/{lang}/learn/unit-1/03-aturan-perkalian', teks: 'Lihat juga: Aturan Perkalian di belajar-matematika' }],

  /** Tebakan: angka 24 (dan pelaku Nyoman). Judul hanya menyebut benda. */
  jawabanTebakan: ['24', 'Nyoman'],
} as const satisfies KontenLessonLogika

export type KontenJP20 = typeof lessonJP20
