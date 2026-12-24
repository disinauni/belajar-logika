import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #4 (log.JP04) "Berapa Banyak Kemungkinan Dunia?" (04 #4).
 * Peraga L-07 Pabrik Dunia: kartu membelah dua per warga baru (urutan
 * baku `semuaValuasi`), lalu daftar tangan Yanti diperiksa dengan urutan
 * pabrik. Kartu dan selisih daftar dihitung mesin; di sini hanya teks.
 */
export const lessonJP04 = {
  node: 'log.JP04',
  title: 'Berapa Banyak Kemungkinan Dunia?',
  judulLatihan: 'Daftar semua dunia',
  description: 'Setiap warga baru mengubah banyaknya dunia.',
  pengait: 'Satu warga bisa Jujur atau Pembual: dua kemungkinan dunia. Bagaimana kalau warganya bertambah? Datangkan mereka satu per satu dan perhatikan kartu-kartunya.',

  peraga: {
    label: 'Peraga: Pabrik Dunia',
    pemicu: 'Empat warga menunggu di dermaga. Datangkan satu per satu dan perhatikan apa yang terjadi pada kartu.',
    kosong: '1 dunia: pulau masih kosong',
    penghitung: '{n} kartu',
    dermaga: 'Di dermaga',
    datangkan: 'Datangkan warga',
    tebakNur: 'Nur masih menunggu di dermaga. Berapa kartu sesudah Nur datang?',
    umpanBalikTebakan: {
      '4': 'Itu banyaknya orang. Tapi setiap orang tidak menambah satu kartu: ia membelah setiap kartu yang sudah ada.',
      '8': 'Itu banyaknya kartu sekarang, untuk tiga orang. Begitu Nur datang, Nur membelah setiap kartu lama menjadi dua.',
      '12': 'Masuk akal kalau kamu melihat kartu bertambah 4 di langkah terakhir dan mengira akan bertambah 4 lagi. Tapi tambahannya selalu sebanyak kartu lama, karena setiap kartu membelah dua.',
      '16': 'Tepat. Delapan kartu, masing-masing membelah dua.',
    },
    tepat: 'Tebakanmu tepat.',
    meleset: 'Ternyata {n} kartu.',
    tebakDulu: 'Tebak dulu, baru Nur bisa datang.',
    ariaDatang: '{nama} datang. Setiap kartu membelah dua: sekarang {n} kartu.',
    tahapYanti: 'Yanti menulis daftar dunia untuk tiga orang dengan tangan.',
    judulDaftar: 'Daftar tangan Yanti',
    tanyaLengkap: 'Daftar Yanti berisi delapan kartu. Apakah lengkap?',
    jawabLengkap: 'Lengkap',
    jawabHilang: 'Ada yang hilang',
    susunUlang: 'Susun ulang dengan urutan pabrik',
    hasilSusun: 'Satu kartu tertulis dua kali, satu kartu terlewat.',
    urutanBaku: 'Urutan pabrik: Kartika berganti paling lambat (empat kartu pertama Jujur, empat terakhir Pembual), Lukas berganti tiap dua kartu, Made di setiap kartu.',
    ganda: 'ganda',
    hilang: 'hilang',
    ariaSusun: 'Daftar Yanti disusun ulang: satu kartu ganda, satu kartu hilang, yaitu {kartu}.',
    daftarLatihan: 'Daftar yang ditulis:',
  },

  sesudahPeraga: [
    'Warga baru tidak menambah satu kartu. Ia membelah setiap kartu yang sudah ada: satu salinan dengan topi Jujur, satu dengan topi Pembual. Karena itu banyaknya dunia berlipat dua setiap kali: 1, 2, 4, 8, 16.',
    'Daftar Yanti berisi delapan kartu, tapi tetap tidak lengkap: satu kartu tertulis dua kali, menutupi satu kartu yang terlewat. Menghitung kartu saja tidak cukup. Yang membuat daftar pasti lengkap adalah urutannya: orang pertama berganti paling lambat, orang terakhir berganti di setiap kartu. Dengan urutan itu, tidak ada kartu yang bisa terlewat atau tertulis dua kali.',
    'Kartu-kartu ini adalah semua dunia yang mungkin sebelum ada yang bicara. Di lesson berikutnya, ucapan warga mulai menjatuhkannya.',
  ],

  latihan: [
    {
      kind: 'pilih-dunia',
      id: 'jp04-kartu-hilang',
      judul: 'Satu: kartu yang hilang',
      prompt: 'Fadli, Gendis, dan Hamdan tinggal di satu pulau. Seseorang menulis daftar dunia untuk mereka. Ketuk setiap kartu di rak yang belum ada di daftar itu.',
      ruang: { atom: ['fadli', 'gendis', 'hamdan'] },
      syarat: { hilangDari: ['PJP', 'JJJ', 'PPP', 'JPJ', 'PJJ', 'JJP'] },
      umpanBalik: {
        salahPilih: 'Kartu {kartu} sudah ada di daftar. Cocokkan kartu rak satu per satu dengan daftar.',
        terlewat: 'Semua kartu yang kamu ketuk memang belum ada, tapi masih ada yang belum ketemu.',
      },
      petunjuk: 'Ikuti urutan pabrik: empat kartu pertama Fadli Jujur. Periksa keempatnya di daftar, lalu empat sisanya.',
    },
    {
      kind: 'angka',
      id: 'jp04-lima-warga',
      judul: 'Dua: lima warga',
      prompt: 'Sebuah pulau punya lima warga. Sebelum ada yang bicara, ada berapa kemungkinan dunia?',
      kunci: 32,
      umpanBalik: {
        '10': 'Itu 2 × 5, seolah setiap orang menambah dua kartu. Padahal setiap orang membelah semua kartu yang sudah ada.',
        '16': 'Itu untuk empat orang. Orang kelima membelah keenam belas kartu itu.',
        '25': 'Itu 5 × 5. Setiap orang punya dua pilihan, bukan lima.',
        '64': 'Itu untuk enam orang. Hitung lagi dari satu kartu: gandakan sekali untuk setiap orang.',
      },
      umpanBalikLain: 'Mulai dari satu kartu, lalu gandakan sekali untuk setiap orang.',
    },
    {
      kind: 'pg',
      id: 'jp04-salah-hitung',
      judul: 'Tiga: di mana salahnya?',
      prompt: 'Seorang teman menghitung: “Lima orang, masing-masing punya dua pilihan, jadi 2 × 5 = 10 dunia.” Di mana salahnya?',
      opsi: [
        {
          id: 'diam',
          teks: 'Ada orang yang diam, jadi pilihannya bukan dua.',
          benar: false,
          umpanBalik: 'Orang yang diam tetap punya topi, Jujur atau Pembual. Diam tidak mengurangi pilihan topinya.',
        },
        { id: 'belah', teks: 'Setiap orang baru menggandakan setiap kartu lama, jadi dua-nya dikalikan lima kali: 2 × 2 × 2 × 2 × 2.', benar: true },
        {
          id: 'urutan',
          teks: 'Urutan orang bisa ditukar, jadi harus dikali lagi dengan banyaknya urutan.',
          benar: false,
          miskonsepsi: 'mis.urutan-tokoh-dihitung',
          umpanBalik: 'Di kartu dunia, urutan orang selalu sama. Yang berbeda dari kartu ke kartu hanya topinya.',
        },
        {
          id: 'boleh',
          teks: '10 juga benar, tergantung cara menghitung.',
          benar: false,
          miskonsepsi: 'mis.ilusi-linearitas',
          umpanBalik: 'Coba dengan cara itu untuk tiga orang: 2 × 3 = 6, padahal pabrik menghasilkan 8. Untuk dua orang hasilnya kebetulan cocok, tapi sesudah itu tidak lagi.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'jp04-pasti-lengkap',
      judul: 'Empat: pasti lengkap?',
      prompt: 'Sebuah daftar dunia untuk tiga orang berisi tepat delapan kartu. Apakah daftar itu pasti lengkap?',
      opsi: [
        {
          id: 'pasti',
          teks: 'Ya, karena tiga orang memang punya delapan dunia.',
          benar: false,
          miskonsepsi: 'mis.jumlah-pas-berarti-lengkap',
          umpanBalik: 'Daftar Yanti juga berisi delapan kartu, tapi satu ganda dan satu hilang. Jumlah yang pas belum menjamin isinya.',
        },
        {
          id: 'tidak',
          teks: 'Tidak mungkin lengkap, karena daftar tulisan tangan selalu salah.',
          benar: false,
          umpanBalik: 'Daftar tulisan tangan bisa lengkap, asal ditulis dengan urutan yang tidak bisa melewatkan kartu, seperti urutan pabrik.',
        },
        {
          id: 'sembilan',
          teks: 'Tidak, seharusnya sembilan.',
          benar: false,
          umpanBalik: 'Tiga orang memberi 2 × 2 × 2 = 8 dunia. Masalahnya bukan jumlahnya, tapi apakah kedelapan kartu itu berbeda semua.',
        },
        { id: 'belum', teks: 'Belum tentu. Bisa ada kartu ganda yang menutupi kartu yang hilang.', benar: true },
      ],
    },
  ],

  explanation:
    'Banyaknya dunia berlipat dua untuk setiap warga baru, karena warga itu membelah setiap kartu lama menjadi dua. Daftar dunia baru bisa dipercaya kalau ditulis dengan urutan yang tetap: orang pertama berganti paling lambat, orang terakhir paling cepat. Urutan ini akan muncul lagi berkali-kali di situs ini. Sekarang semua dunia sudah ada di atas meja. Di lesson berikutnya, ucapan para warga dilepas ke kartu-kartu ini, dan kamu akan menebak berapa yang masih berdiri.',

  lihatJuga: [{ href: 'https://belajar-matematika.disinauni.my.id/id/learn/unit-5/38-himpunan-bagian', teks: 'Lihat juga: Himpunan Bagian di belajar-matematika' }],

  /** Tebakan: 16 (04 #4, cek judul). */
  jawabanTebakan: ['16', 'enam belas'],
} as const satisfies KontenLessonLogika

export type KontenJP04 = typeof lessonJP04
