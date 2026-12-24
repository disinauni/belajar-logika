import type { KontenLessonLogika } from '../../lib/konten-tipe.js'
import { atau, tidak } from '../../lib/formula.js'
import { jujur, pembual } from '../../lib/pulau.js'

/**
 * Lesson #10 (log.JP10) "Teh atau Kopi?" (04 #10). Peraga L-11 Kantin
 * "Atau": dua kasir membaca menu yang sama dengan dua cara, lalu tahap
 * pulau menunjukkan bahwa cara baca ketat membuat teka-teki Fikri bocor,
 * sehingga pulau menyepakati "atau" yang longgar.
 */
export const lessonJP10 = {
  node: 'log.JP10',
  title: 'Teh atau Kopi?',
  judulLatihan: 'Latihan kata “atau”',
  description: 'Satu kata, dua cara membaca.',
  pengait: 'Menu kantin menulis: “Paket A: teh atau kopi.” Kalau kamu mengambil teh dan kopi sekaligus, apakah itu masih Paket A? Tanyakan pada dua kasir yang berbeda.',

  ucapan: { fikri: 'Aku pembual atau Hesti jujur.' },

  peraga: {
    label: 'Peraga: Kantin “Atau”',
    pemicu: 'Nampan mana yang akan membuat kedua kasir berbeda pendapat?',
    opsiTebakan: [
      { id: 'kosong', teks: 'Nampan kosong' },
      { id: 'teh', teks: 'Teh saja' },
      { id: 'kopi', teks: 'Kopi saja' },
      { id: 'keduanya', teks: 'Teh dan kopi' },
    ],
    umpanBalikTebakan: {
      kosong: 'Nampan kosong memang tidak sesuai menu, tapi kedua kasir sepakat soal itu: tanpa teh dan tanpa kopi, “teh atau kopi” tidak terpenuhi.',
      teh: 'Satu minuman saja cocok dengan kedua cara membaca menu. Kedua kasir mengangguk.',
      kopi: 'Satu minuman saja cocok dengan kedua cara membaca menu. Kedua kasir mengangguk.',
      keduanya: 'Tepat. Hanya nampan berisi teh dan kopi yang membuat mereka berbeda.',
    },
    tepat: 'Tebakanmu tepat.',
    meleset: 'Ternyata hanya nampan teh dan kopi.',
    menu: 'Paket A: teh atau kopi.',
    tebakDulu: 'Tebak dulu. Nampan dan kasir terbuka sesudah tebakanmu terkunci.',
    petunjukMain: 'Isi nampan, lalu ketuk kasir untuk menyerahkannya. Coba keempat nampan pada kedua kasir.',
    teh: 'Teh',
    kopi: 'Kopi',
    nampan: 'Nampan',
    nampanIsi: {
      kosong: 'kosong',
      teh: 'teh saja',
      kopi: 'kopi saja',
      keduanya: 'teh dan kopi',
    },
    kasir: {
      ketat: 'Kasir Ketat',
      longgar: 'Kasir Longgar',
    },
    serahkan: 'Serahkan ke {kasir}',
    angguk: 'mengangguk',
    geleng: 'menggeleng',
    terima: 'diterima',
    tolak: 'ditolak',
    judulTabel: 'Yang sudah dicoba',
    belumDicoba: 'belum dicoba',
    livePutusan: 'Nampan {nampan}. {kasir} {aksi}.',
    sisipan: '“Mau teh atau kopi?” “Iya.”',
    sisipanKet: 'Jawaban “iya” itu benar untuk Kasir Longgar: ia memang mau salah satu, atau dua-duanya.',
    pulauJudul: 'Sekarang di pulau: Fikri dan Hesti.',
    bacaSeperti: 'Baca “atau” seperti:',
    lepaskan: 'Lepaskan ucapan',
    duaDunia: 'Dua dunia: teka-teki bocor.',
    satuDunia: 'Satu dunia bertahan: {solusi}.',
    liveLepas: 'Dibaca seperti {kasir}: {n} kartu tersisa.',
    kesepakatan: 'Kesepakatan pulau: di sini “atau” selalu dibaca seperti Kasir Longgar: salah satu, atau dua-duanya.',
  },

  sesudahPeraga: [
    'Kata “atau” punya dua cara baca. Kasir Longgar menerima salah satu, atau dua-duanya. Kasir Ketat hanya menerima salah satu. Keduanya hanya berbeda pendapat di satu nampan: teh dan kopi sekaligus.',
    'Percakapan sehari-hari memakai kedua arti, dan biasanya konteks yang menentukan. Teka-teki tidak boleh bergantung pada tebakan konteks. Kalimat Fikri, kalau dibaca ketat, menyisakan dua dunia: teka-tekinya bocor, seperti keranjang ketiga di Tiga Nasib Sebuah Teka-teki. Karena itu pulau ini membuat kesepakatan kata: “atau” selalu longgar. Kalimat yang bisa dibaca dua cara baru bisa dipakai setelah artinya disepakati, persis seperti kata “tinggi” di Hakim Pulau.',
  ],

  latihan: [
    {
      kind: 'cocok',
      id: 'jp10-cara-baca',
      judul: 'Dua cara baca',
      prompt: 'Bagaimana “atau” dibaca di setiap kalimat ini?',
      golongan: [
        { id: 'longgar', teks: 'Seperti Kasir Longgar (dua-duanya boleh)' },
        { id: 'ketat', teks: 'Seperti Kasir Ketat (hanya salah satu)' },
        { id: 'kabur', teks: 'Tidak jelas dari kalimatnya saja' },
      ],
      butir: [
        {
          id: 'kartu',
          teks: 'Pendaftar wajib membawa KTP atau kartu pelajar.',
          kunci: 'longgar',
          umpanBalik: {
            ketat: 'Membawa dua-duanya tidak melanggar aturan. Petugas tidak akan menolak orang yang membawa KTP dan kartu pelajar.',
            kabur: 'Membawa dua-duanya tidak melanggar aturan. Petugas tidak akan menolak orang yang membawa KTP dan kartu pelajar.',
          },
        },
        {
          id: 'diskon',
          teks: 'Diskon berlaku untuk pelajar atau lansia.',
          kunci: 'longgar',
          umpanBalik: {
            ketat: 'Seorang lansia yang masih kuliah tetap mendapat diskon. Dua-duanya boleh.',
            kabur: 'Seorang lansia yang masih kuliah tetap mendapat diskon. Dua-duanya boleh.',
          },
        },
        {
          id: 'hadiah',
          teks: 'Hadiah utama: sepeda atau uang tunai satu juta rupiah. Pilih salah satu.',
          kunci: 'ketat',
          umpanBalik: {
            longgar: '“Pilih salah satu” menutup kemungkinan mengambil dua-duanya.',
            kabur: '“Pilih salah satu” menutup kemungkinan mengambil dua-duanya.',
          },
        },
        {
          id: 'permen',
          teks: 'Setiap anak boleh mengambil satu: permen atau cokelat.',
          kunci: 'ketat',
          umpanBalik: {
            longgar: 'Kata “satu” sudah membatasinya. Mengambil permen dan cokelat berarti mengambil dua.',
            kabur: 'Kata “satu” sudah membatasinya. Mengambil permen dan cokelat berarti mengambil dua.',
          },
        },
        {
          id: 'sore',
          teks: 'Sore nanti aku ke perpustakaan atau ke lapangan.',
          kunci: 'kabur',
          umpanBalik: {
            longgar: 'Bisa saja ia pergi ke dua tempat itu berurutan, bisa juga hanya ke satu. Kalimatnya sendiri tidak memberi tahu.',
            ketat: 'Bisa saja ia pergi ke dua tempat itu berurutan, bisa juga hanya ke satu. Kalimatnya sendiri tidak memberi tahu.',
          },
        },
      ],
    },
    {
      kind: 'susun-topi',
      id: 'jp10-arman-benita-clara',
      judul: '“Atau” di pulau',
      prompt: 'Arman berkata, “Benita pembual.” Benita berkata, “Arman jujur atau aku jujur.” Clara berkata, “Arman jujur atau Benita pembual.” Ingat kesepakatan pulau: “atau” selalu longgar. Susun topi mereka, lalu periksa.',
      tekaTeki: 'u2.arman-benita-clara',
      ucapan: { arman: 'Benita pembual.', benita: 'Arman jujur atau aku jujur.', clara: 'Arman jujur atau Benita pembual.' },
      pesanBenar: 'Tepat! Kalimat Clara salah karena kedua bagiannya salah, dan hanya itu yang membuat “atau” salah.',
      petunjuk: 'Andaikan Benita Jujur dan ikuti ucapan Arman. Lalu periksa kalimat Clara: kapan “atau” salah?',
    },
    {
      kind: 'pilih-dunia',
      id: 'jp10-kapan-salah',
      judul: 'Kapan “atau” salah?',
      prompt: 'Ketuk semua kartu tempat kalimat “Darto jujur atau Elsa pembual” salah.',
      ruang: { atom: ['darto', 'elsa'] },
      formula: tidak(atau(jujur('darto'), pembual('elsa'))),
      umpanBalikKartu: {
        PP: 'Di kartu ini Elsa Pembual, jadi bagian kedua benar, dan satu bagian benar sudah cukup membuat “atau” benar.',
        JJ: 'Darto Jujur di kartu ini, jadi bagian pertama sudah benar.',
        JP: 'Darto Jujur di kartu ini, jadi bagian pertama sudah benar.',
      },
      petunjuk: '“Atau” yang longgar hanya salah kalau kedua bagiannya salah. Berapa kartu yang memenuhi itu?',
    },
    {
      kind: 'pg',
      id: 'jp10-kenapa-sepakat',
      judul: 'Kenapa perlu sepakat?',
      prompt: 'Kenapa pulau ini perlu sepakat bahwa “atau” selalu dibaca longgar?',
      opsi: [
        { id: 'bocor', teks: 'Supaya satu kalimat tidak bisa dibaca dua cara, sehingga teka-tekinya tidak tiba-tiba punya dua jawaban', benar: true },
        {
          id: 'lebih-benar',
          teks: 'Karena cara longgar lebih benar daripada cara ketat',
          benar: false,
          umpanBalik: 'Dua-duanya cara baca yang sah dalam percakapan. Kesepakatan hanya memilih satu supaya semua orang membaca kalimat yang sama.',
          miskonsepsi: 'mis.atau-eksklusif',
        },
        { id: 'pembual', teks: 'Karena Pembual selalu memakai “atau” yang ketat', benar: false, umpanBalik: 'Jenis warga tidak menentukan arti kata. Jujur dan Pembual memakai kata yang sama dengan arti yang sama.' },
        { id: 'tak-ada', teks: 'Karena bahasa Indonesia tidak punya “atau” yang ketat', benar: false, umpanBalik: '“Pilih salah satu: teh atau kopi” memakai “atau” yang ketat. Bahasa punya keduanya, jadi pulau perlu memilih.' },
      ],
    },
  ],

  explanation:
    '“Atau” dalam teka-teki pulau selalu longgar: kalimatnya benar kalau paling sedikit satu bagiannya benar, dan hanya salah kalau semua bagiannya salah. Ini bukan karena cara ketat keliru, tetapi karena teka-teki butuh satu arti yang disepakati. Kalimat yang bisa dibaca dua cara membuat teka-teki bocor. Di lesson berikutnya, kata “sejenis”, yang sudah kamu dengar sejak teka-teki pertama, mendapat giliran.',

  /** Tebakan peraga: nampan "teh dan kopi" (04 #10, cek judul). */
  jawabanTebakan: ['dan kopi', 'keduanya', 'and coffee', 'both'],
} as const satisfies KontenLessonLogika

export type KontenJP10 = typeof lessonJP10
