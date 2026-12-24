import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #29 (log.JP29) "Mesin yang Tak Pernah Lelah", 06 #29. Peraga L-19
 * MesinLangkah: jalan → tebak → geser (1–60 warga, asumsi satu juta dunia
 * per detik) → lomba (andaikan vs mesin di rantai 20 warga). Keputusan
 * pemimpin: penggeser 1–60, tautan belajar-sql dihapus dari bacaan opsional.
 * Nama naskah Bonar diganti Badu (bentrok Unit 1–4).
 */
export const lessonJP29 = {
  node: 'log.JP29',
  title: 'Mesin yang Tak Pernah Lelah',
  judulLatihan: 'Latihan: Menghitung Kerja Mesin',
  description: 'Tiga warga dulu, lalu dua puluh, lalu enam puluh.',
  pengait: 'Mesin tidak pernah menebak dan tidak pernah bosan. Ia mencoba setiap kemungkinan dunia, satu per satu, sampai habis. Seberapa jauh cara itu bisa dipakai?',

  ucapan: {
    badu: 'Aku dan Dayu sejenis.',
    dayu: 'Farhan pembual.',
    farhan: 'Badu pembual.',
  },

  peraga: {
    label: 'Peraga: Mesin Langkah',
    pemicu: 'Mesin ini akan mencoba setiap kartu dunia untuk Badu, Dayu, dan Farhan.',
    jalankan: 'Jalankan mesin',
    langkah: 'Langkah',
    jeda: 'Jeda',
    lanjut: 'Lanjut',
    kartuDicoba: 'kartu dicoba: {k}/{n}',
    gelembungDiperiksa: 'gelembung diperiksa: {g}',
    labelKartu: 'Kartu {k}',
    ariaJalan: 'Mesin mencoba 8 kartu dan memeriksa 24 gelembung. Satu kartu bertahan: {solusi}.',
    pemicuTebak: 'Mesin tadi mencoba 8 dunia untuk 3 warga. Sekarang pulaunya punya 20 warga. Berapa dunia yang harus dicoba mesin?',
    opsiTebakan: [
      { id: 'empat-puluh', teks: 'Sekitar 40' },
      { id: 'empat-ratus', teks: 'Sekitar 400' },
      { id: 'sejuta', teks: 'Sekitar 1 juta' },
      { id: 'semiliar', teks: 'Sekitar 1 miliar' },
    ],
    umpanBalikTebakan: {
      'empat-puluh':
        'Masuk akal: setiap orang punya dua topi, jadi 2 × 20. Tapi ingat Pabrik Dunia di #4: orang baru tidak menambah dua kartu, ia menggandakan setiap kartu yang sudah ada. Dua puluh kali menggandakan menghasilkan 1.048.576.',
      'empat-ratus': '20 × 20 memang terasa besar. Tapi menggandakan tumbuh jauh lebih cepat: sesudah 10 warga saja sudah ada 1.024 dunia, dan setiap warga sesudahnya menggandakan lagi.',
      semiliar: 'Arahnya benar, jumlahnya memang meledak. Tapi satu miliar baru tercapai di 30 warga. Di 20 warga, jumlahnya “baru” sekitar sejuta. Geser sendiri dan lihat.',
      sejuta: 'Tepat. Dua dikalikan dirinya sendiri 20 kali: 1.048.576.',
    },
    tepat: 'Tebakanmu tepat.',
    meleset: 'Ternyata jauh berbeda.',
    labelPenggeser: 'Banyak warga',
    panel: '{w} warga · {dunia} kemungkinan dunia · kira-kira {waktu} untuk mesin',
    asumsi: 'Mesin di peraga ini mencoba satu juta dunia setiap detik. Komputer yang lebih cepat hanya memangkas beberapa nol.',
    ariaGeser: '{w} warga: {dunia} kemungkinan dunia, kira-kira {waktu}.',
    tumpukan: 'kemungkinan dunia',
    geserLagi: 'Geser sampai 40 warga atau lebih untuk membuka lomba.',
    lomba: 'Lomba: andaikan melawan mesin',
    kalimatRantai: 'Warga 1 sampai 19 masing-masing berkata, “Warga sesudahku pembual.” Warga 20 berkata, “Aku dan Warga 1 sejenis.”',
    warga: 'Warga {k}',
    sisiAndaikan: 'Andaikan (alat #3)',
    sisiMesin: 'Mesin',
    andaikanJ: 'Andaikan Warga 1 Jujur',
    andaikanP: 'Andaikan Warga 1 Pembual',
    bertahan: 'bertahan',
    runtuh: 'runtuh',
    capingDipasang: 'caping dipasang: {k}',
    akhirLomba: 'Jawabannya sama: Warga 1 Jujur, lalu berselang-seling. Andaikan butuh 40 langkah, mesin lebih dari 20 juta pemeriksaan.',
    ariaLomba: 'Andaikan selesai dalam 40 langkah. Mesin mencoba 1.048.576 dunia dan memeriksa 20.971.520 gelembung. Jawabannya sama.',
    bacaanJudul: 'Mesin seperti ini dalam bahasa pemrograman',
    bacaanTeks: 'Mesin di lesson ini adalah perulangan di dalam perulangan: untuk setiap kartu, periksa setiap gelembung. Kalau ingin melihat cara menulisnya sebagai program, lihat:',
  },

  sesudahPeraga: [
    'Mesin tadi tidak menebak. Ia mencoba setiap kartu dunia dan memeriksa setiap gelembung: daftar semua dunia dari #4, ditambah periksa gelembung dari #1. Cara ini disebut brute force, coba semuanya. Hasilnya selalu benar, dan mesin tidak pernah lelah.',
    'Harganya terlihat di penggeser. Setiap warga baru menggandakan kartu, jadi kerja mesin ikut berlipat dua. Dua puluh warga: sekitar sejuta dunia, kira-kira satu detik. Empat puluh warga: hampir dua minggu. Enam puluh warga: puluhan ribu tahun. Menambah satu ucapan tidak menambah kartu. Ia hanya menambah satu gelembung yang diperiksa di setiap kartu.',
    'Lomba tadi menunjukkan sisi lain. Di rantai dua puluh warga, alat andaikan dari #3 selesai dalam 40 langkah, karena setiap caping langsung memaksa caping berikutnya. Mesin tidak pernah lelah, tapi juga tidak pernah cerdik. Untuk pulau kecil di unit ini, ia pemeriksa yang sempurna.',
  ],

  latihan: [
    {
      kind: 'angka',
      id: 'jp29-sepuluh-warga',
      judul: 'Satu: sepuluh warga',
      prompt: 'Pulau 10 warga, belum ada yang bicara. Berapa dunia yang harus dicoba mesin?',
      kunci: 1024,
      umpanBalik: {
        '20': 'Itu 2 × 10: dua kartu untuk setiap orang. Tapi setiap orang baru menggandakan semua kartu lama.',
        '100': 'Itu 10 × 10. Coba hitung penggandaannya: 2, 4, 8, … sepuluh kali.',
        '512': 'Hampir! Itu untuk 9 warga. Gandakan sekali lagi.',
      },
      umpanBalikLain: 'Mulai dari 1 kartu, lalu gandakan untuk setiap warga.',
    },
    {
      kind: 'pg',
      id: 'jp29-tambah-warga',
      judul: 'Dua: satu warga lagi',
      prompt: 'Pulau sudah punya 25 warga. Satu warga lagi datang. Banyak dunia yang harus dicoba mesin menjadi…',
      opsi: [
        { id: 'tambah-satu', teks: 'bertambah 1', benar: false, umpanBalik: 'Orang baru memang hanya satu, tapi ia muncul di setiap dunia lama, dengan dua kemungkinan topi.' },
        { id: 'tambah-dua', teks: 'bertambah 2', benar: false, umpanBalik: 'Dua topi untuk orang baru, betul. Tapi dua topi itu dipasang di setiap kartu lama, bukan hanya di satu kartu.' },
        { id: 'dua-kali', teks: 'dua kali lipat', benar: true },
        { id: 'tambah-26', teks: 'bertambah 26', benar: false, umpanBalik: 'Banyak orang memang naik jadi 26, tapi banyak dunia tidak mengikuti banyak orang. Setiap kartu lama membelah jadi dua.' },
      ],
    },
    {
      kind: 'pg',
      id: 'jp29-tambah-ucapan',
      judul: 'Tiga: satu ucapan lagi',
      prompt: 'Di pulau Badu, Dayu, dan Farhan, Badu mengucapkan satu kalimat lagi. Sekarang berapa kartu yang harus dicoba mesin?',
      opsi: [
        { id: 'enam-belas', teks: '16, karena ada ucapan baru', benar: false, umpanBalik: 'Yang menggandakan kartu adalah orang baru, bukan kalimat baru. Badu sudah ada di setiap kartu.' },
        { id: 'delapan', teks: 'Tetap 8; yang bertambah hanya gelembung yang diperiksa (32)', benar: true },
        {
          id: 'empat',
          teks: 'Lebih sedikit, karena ucapan menjatuhkan kartu',
          benar: false,
          umpanBalik: 'Ucapan memang menjatuhkan kartu, tapi mesin tetap harus mencoba setiap kartu untuk tahu mana yang jatuh. Yang jatuh adalah hasil, bukan yang dicoba.',
        },
        { id: 'sembilan', teks: '9', benar: false, umpanBalik: 'Kalimat tidak menjadi kartu. Kartu adalah susunan topi; tiga orang tetap punya 8 susunan.' },
      ],
    },
    {
      kind: 'angka',
      id: 'jp29-gelembung-empat',
      judul: 'Empat: gelembung di empat warga',
      prompt: 'Pulau 4 warga, dan setiap warga mengucapkan satu kalimat. Mesin seperti tadi memeriksa setiap gelembung di setiap kartu. Berapa gelembung yang diperiksanya?',
      kunci: 64,
      umpanBalik: {
        '16': 'Itu banyak kartunya. Setiap kartu punya 4 gelembung.',
        '8': 'Itu 4 × 2. Banyak kartu untuk 4 warga adalah 16, dan masing-masing punya 4 gelembung.',
        '32': 'Itu 8 kartu × 4 gelembung. Empat warga menghasilkan 16 kartu, bukan 8.',
      },
      umpanBalikLain: 'Kartu × gelembung per kartu.',
    },
    {
      kind: 'angka',
      id: 'jp29-bangku-lima',
      judul: 'Lima: lima bangku',
      prompt: 'Lima orang dan lima bangku berderet, seperti di Bangku Berderet (#17). Berapa susunan duduk yang harus dicoba mesin?',
      kunci: 120,
      umpanBalik: {
        '32': 'Itu 2⁵, banyak dunia jujur–pembual. Di bangku, orang pertama punya 5 pilihan kursi, orang kedua tinggal 4, lalu 3, 2, 1.',
        '25': 'Itu 5 × 5. Kursi yang sudah diduduki tidak bisa dipilih lagi: 5 × 4 × 3 × 2 × 1.',
        '15': 'Itu menjumlah. Pilihan orang berikutnya dikalikan, seperti dunia berlapis di #20.',
        '10': 'Itu menjumlah. Pilihan orang berikutnya dikalikan, seperti dunia berlapis di #20.',
      },
      umpanBalikLain: '5 × 4 × 3 × 2 × 1.',
    },
  ],

  explanation:
    'Mencoba semua dunia selalu memberi jawaban yang benar, dengan harga yang berlipat dua setiap ada warga baru. Untuk pulau sampai 4 warga, harga itu nyaris nol: 16 kartu, selesai seketika. Karena itu, sampai akhir unit ini mesin akan jadi pemeriksa. Mulai lesson berikutnya, kamu yang merancang sesuatu, dan mesin yang mengujinya di semua dunia.',

  /** Tebakan "sekitar 1 juta" (06 #29 cek judul): judul tanpa angka. */
  jawabanTebakan: ['juta', '1 juta', 'sejuta', 'meledak'],

  /** Bacaan opsional (tidak dinilai). Keputusan pemimpin: tanpa belajar-sql. */
  lihatJuga: [
    { href: 'https://belajar-python.disinauni.my.id/{lang}/learn/unit-3/05-nested-loops', teks: 'Belajar Python: Nested Loops' },
    { href: 'https://belajar-golang.disinauni.my.id/{lang}/learn/unit-3/04-nested-loops', teks: 'Belajar Go: Nested Loops' },
    { href: 'https://belajar-rust.disinauni.my.id/{lang}/learn/unit-3/05-nested-loops', teks: 'Belajar Rust: Nested Loops' },
    { href: 'https://belajar-cpp.disinauni.my.id/{lang}/learn/unit-3/05-nested-loops', teks: 'Belajar C++: Nested Loops' },
  ],
} as const satisfies KontenLessonLogika

export type KontenJP29 = typeof lessonJP29
