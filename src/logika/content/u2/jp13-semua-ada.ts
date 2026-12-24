import { tepatDua } from '../../components/u2/data.js'
import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #13 (log.JP13) "Semua, Ada, Tepat Satu" (04 #13). Peraga: dua
 * kalimat kembar menyalakan kartu di rak 8 dunia (L-10), lalu Mesin
 * Dunia-dunia (L-03) untuk pulau Andre–Puspa–Rizal.
 */
export const lessonJP13 = {
  node: 'log.JP13',
  title: 'Semua, Ada, Tepat Satu',
  judulLatihan: 'Latihan kalimat hitungan',
  description: 'Kalimat yang menghitung warga.',
  pengait: 'Andre, Puspa, dan Rizal punya delapan kemungkinan dunia. Dua kalimat yang bunyinya hampir sama akan menyalakan kartu dunia tempat kalimat itu benar. Seberapa jauh bedanya?',

  ucapan: { andre: 'Kami bertiga semuanya pembual.', puspa: 'Tepat satu di antara kami bertiga jujur.' },

  peraga: {
    label: 'Peraga: Dua Kalimat Kembar',
    catatan: 'Kalimat di tombol ini tidak diucapkan siapa pun. Kartu menyala kalau kalimatnya benar di dunia itu.',
    pemicu: 'Berapa kartu yang akan menyala untuk “Tidak semua dari kami jujur”?',
    pemicu2: 'Dan untuk “Kami semua tidak jujur”?',
    opsiAngka: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    kalimat: {
      k1: 'Tidak semua dari kami jujur.',
      k2: 'Kami semua tidak jujur.',
    },
    umpanBalik1: {
      '1': 'Hampir semua orang menebak begitu dulu, karena “tidak semua jujur” terdengar seperti “semua tidak jujur”. Tapi cukup satu Pembual untuk membuat “tidak semua jujur” benar.',
      '7': 'Tepat.',
      lain: 'Kalimat ini benar di setiap kartu yang punya paling sedikit satu Pembual. Hanya satu kartu yang tidak punya.',
    },
    umpanBalik2: {
      '7': 'Kalimat ini jauh lebih keras: ketiganya harus Pembual. Hanya satu kartu yang memenuhinya.',
      '1': 'Tepat.',
      lain: 'Hitung kartu tempat Andre, Puspa, dan Rizal semuanya Pembual.',
    },
    tepat: 'Tebakanmu tepat: {n} kartu.',
    meleset: 'Ternyata {n} kartu.',
    tebakDulu: 'Tebak kedua angka dulu. Tombol kalimat terbuka sesudah keduanya terkunci.',
    ketukKalimat: 'Ketuk sebuah kalimat untuk menyalakan kartunya.',
    liveKalimat: '“{kalimat}”: {n} kartu menyala.',
    tampilkanBeda: 'Tampilkan bedanya',
    beda: 'Berbeda di {n} dari 8 dunia.',
    tandaBeda: 'berbeda',
    pulauJudul: 'Sekarang mereka bicara sendiri.',
    sesudahAndre: 'Ucapan Andre langsung memasang topinya sendiri: kalau Andre Jujur, kalimatnya membuat Andre Pembual.',
  },

  sesudahPeraga: [
    'Kalimat yang menghitung warga punya aturan sendiri. Semua jujur: tidak ada satu pun Pembual. Ada yang jujur: paling sedikit satu, mungkin lebih. Tepat satu: satu, tidak kurang dan tidak lebih.',
    '“Tidak semua dari kami jujur” dan “Kami semua tidak jujur” hanya bertukar tempat dua kata, tapi berbeda di enam dari delapan dunia. Yang pertama cukup dibuktikan oleh satu Pembual. Yang kedua butuh semuanya Pembual. Kebalikan dari “semua jujur” adalah “ada yang tidak jujur”, bukan “semua tidak jujur”, seperti kebalikan “hitam” di Kata “Tidak” bukan “putih”.',
    'Andre mengingatkan pada Citra: ucapan tentang kelompok yang memasukkan pengucapnya bisa langsung memasang topi pengucap itu.',
  ],

  latihan: [
    {
      kind: 'pilih-dunia',
      id: 'jp13-tepat-dua',
      judul: 'Tepat dua',
      prompt: 'Ketuk semua kartu tempat kalimat “Tepat dua di antara Vivi, Wawan, dan Yeni jujur” benar.',
      ruang: { atom: ['vivi', 'wawan', 'yeni'] },
      formula: tepatDua('vivi', 'wawan', 'yeni'),
      umpanBalik: {
        terlewat: 'Masih ada kartu lain dengan tepat dua topi Jujur. Periksa setiap kartu dan hitung topinya.',
      },
      umpanBalikKartu: {
        JJJ: 'Di kartu ini ketiganya Jujur. Itu tiga, bukan tepat dua.',
        JPP: 'Kartu ini hanya punya 1 topi Jujur.',
        PJP: 'Kartu ini hanya punya 1 topi Jujur.',
        PPJ: 'Kartu ini hanya punya 1 topi Jujur.',
        PPP: 'Kartu ini hanya punya 0 topi Jujur.',
      },
    },
    {
      kind: 'cocok',
      id: 'jp13-kebalikan',
      judul: 'Pasangan kebalikan',
      prompt: 'Di pulau tiga warga, pasangkan setiap kalimat dengan kebalikannya: kalimat yang benar tepat ketika kalimat aslinya salah.',
      golongan: [
        { id: 'ada-p', teks: 'Ada di antara kami yang pembual.' },
        { id: 'semua-p', teks: 'Kami semua pembual.' },
        { id: 'semua-j', teks: 'Kami semua jujur.' },
        { id: 'bukan-satu', teks: 'Banyaknya yang jujur di antara kami bukan satu: bisa nol, dua, atau tiga.' },
      ],
      butir: [
        {
          id: 'semua-jujur',
          teks: 'Kami semua jujur.',
          kunci: 'ada-p',
          umpanBalik: {
            'semua-p': 'Kebanyakan orang memilih ini, karena “semua pembual” terdengar seperti lawan “semua jujur”. Tapi kalau hanya satu orang Pembual, “kami semua jujur” sudah salah, padahal “kami semua pembual” juga salah.',
            'semua-j': 'Kapan “kami semua jujur” salah? Cukup satu pengecualian.',
            'bukan-satu': 'Kapan “kami semua jujur” salah? Cukup satu pengecualian.',
          },
        },
        {
          id: 'ada-jujur',
          teks: 'Ada di antara kami yang jujur.',
          kunci: 'semua-p',
          umpanBalik: {
            'ada-p': '“Ada yang jujur” dan “ada yang pembual” bisa benar bersamaan, misalnya kalau satu Jujur dan dua Pembual. Kebalikan tidak boleh benar bersamaan dengan aslinya.',
            'semua-j': 'Kapan “ada yang jujur” salah? Ketika tidak ada satu pun yang jujur.',
            'bukan-satu': 'Kapan “ada yang jujur” salah? Ketika tidak ada satu pun yang jujur.',
          },
        },
        {
          id: 'tidak-semua',
          teks: 'Tidak semua dari kami jujur.',
          kunci: 'semua-j',
          umpanBalik: {
            'ada-p': 'Kebalikan dari kalimat yang diawali “tidak” adalah kalimatnya tanpa “tidak”. Dua kali membalik kembali ke awal.',
            'semua-p': 'Kebalikan dari kalimat yang diawali “tidak” adalah kalimatnya tanpa “tidak”. Dua kali membalik kembali ke awal.',
            'bukan-satu': 'Kebalikan dari kalimat yang diawali “tidak” adalah kalimatnya tanpa “tidak”. Dua kali membalik kembali ke awal.',
          },
        },
        {
          id: 'tepat-satu',
          teks: 'Tepat satu dari kami jujur.',
          kunci: 'bukan-satu',
          umpanBalik: {
            'ada-p': '“Tepat satu” salah kalau yang jujur nol, dua, atau tiga orang. Kebalikannya harus mencakup ketiga keadaan itu.',
            'semua-p': '“Tepat satu” salah kalau yang jujur nol, dua, atau tiga orang. Kebalikannya harus mencakup ketiga keadaan itu.',
            'semua-j': '“Tepat satu” salah kalau yang jujur nol, dua, atau tiga orang. Kebalikannya harus mencakup ketiga keadaan itu.',
          },
        },
      ],
    },
    {
      kind: 'susun-topi',
      id: 'jp13-rosa-sandi-taufik',
      judul: '“Ada” di pulau',
      prompt: 'Rosa berkata, “Sandi pembual.” Sandi berkata, “Taufik pembual.” Taufik berkata, “Paling sedikit satu di antara kami bertiga pembual.” Susun topi mereka, lalu periksa.',
      tekaTeki: 'u2.rosa-sandi-taufik',
      ucapan: { rosa: 'Sandi pembual.', sandi: 'Taufik pembual.', taufik: 'Paling sedikit satu di antara kami bertiga pembual.' },
      pesanBenar: 'Tepat! Kalimat Taufik benar karena ada satu Pembual, dan satu sudah cukup.',
      petunjuk: 'Andaikan Taufik Pembual. Apa artinya kalau “ada yang pembual” salah?',
    },
  ],

  explanation:
    '“Semua”, “ada”, dan “tepat satu” adalah kalimat tentang banyaknya. “Semua” runtuh oleh satu pengecualian, “ada” cukup dibuktikan satu contoh, dan “tepat satu” menuntut jumlah yang persis. Kebalikan dari “semua jujur” adalah “ada yang pembual”, dan kebalikan dari “ada yang jujur” adalah “semua pembual”. Di lesson berikutnya kamu menyusun kalimat sendiri dari kata-kata yang sudah kamu kenal, dan kartu-kartu bergerak setiap kali kamu menambah satu kata.',

  /** Tebakan peraga: 7 dan 1. "satu/one" adalah nama kuantor di judul, bukan jawaban (04 #13, cek judul). */
  jawabanTebakan: ['7', 'tujuh', 'seven'],
} as const satisfies KontenLessonLogika

export type KontenJP13 = typeof lessonJP13
