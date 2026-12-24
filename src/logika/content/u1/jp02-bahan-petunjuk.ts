import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #2 (log.JP02) "Kalimat Apa yang Bisa Jadi Petunjuk?" (04 #2).
 * Peraga L-05 Hakim Pulau: kartu kalimat diserahkan ke warga, hakim
 * memasang topi atau menolak kartu. Topi dihitung mesin dari teka-teki
 * fakta `u1.hakim-gita` / `u1.hakim-hendra`; teks kartu ada di sini.
 */
export const lessonJP02 = {
  node: 'log.JP02',
  title: 'Kalimat Apa yang Bisa Jadi Petunjuk?',
  judulLatihan: 'Bahan petunjuk',
  description: 'Tidak semua kalimat bisa memasang topi.',
  pengait: 'Di pulau ini, setiap ucapan warga adalah petunjuk tentang topinya. Tapi apakah semua kalimat bisa jadi petunjuk? Serahkan beberapa kalimat dan lihat apa yang dilakukan hakim pulau.',

  peraga: {
    label: 'Peraga: Hakim Pulau',
    pemicu: 'Hendra akan mengucapkan kartu ini: “Kucing bisa terbang.” Apa yang dilakukan hakim?',
    opsiTebakan: [
      { id: 'jujur', teks: 'Memasang topi Jujur' },
      { id: 'pembual', teks: 'Memasang topi Pembual' },
      { id: 'tolak', teks: 'Menolak kartunya' },
    ],
    umpanBalikTebakan: {
      jujur:
        'Masuk akal kalau kamu membayangkan Hendra sekadar menyampaikan sesuatu apa adanya. Tapi hakim hanya melihat isi kalimatnya: kucing tidak bisa terbang, jadi kalimat ini salah. Orang Jujur tidak pernah mengucapkan kalimat salah.',
      tolak:
        'Hampir semua orang menebak begitu dulu: kalimat yang jelas keliru terasa tidak pantas jadi petunjuk. Tapi kalimat salah tetap bisa dinilai benar atau salah. Justru karena pasti salah, ia langsung memberi tahu topi Hendra.',
      pembual: 'Tepat. Kalimat yang pasti salah adalah petunjuk yang kuat: hanya Pembual yang bisa mengucapkannya.',
    },
    tepat: 'Tebakanmu tepat.',
    meleset: 'Hakim memutuskan lain.',
    tebakDulu: 'Pilih tebakanmu dulu, baru kartunya bisa diserahkan.',
    serahkan: 'Serahkan',
    kartu: {
      k1: 'Air laut asin.',
      k2: 'Kucing bisa terbang.',
      k3: 'Tutup pintunya!',
      k4: 'Berapa umurmu?',
      k5: 'Besok hujan.',
      k6: 'Aku tinggi.',
    },
    lampu: {
      padam: 'menunggu kartu',
      betul: 'benar, jadi Jujur',
      salah: 'salah, jadi Pembual',
      tolak: 'tidak bisa benar atau salah',
      besok: 'bisa benar atau salah, tapi baru ketahuan besok',
      kabur: '“tinggi” itu setinggi apa?',
    },
    judulRak: 'Kartu lain. Ketuk satu kartu, tebak dulu, lalu serahkan.',
    oleh: 'diucapkan {nama}',
    tebakMini: 'Tebakanmu (tidak dinilai):',
    opsiMini: { jujur: 'Jujur', pembual: 'Pembual', bukan: 'Tidak bisa dipakai' },
    tebakanMiniTepat: 'tebakanmu cocok',
    tebakanMiniBeda: 'hakim memutus lain',
    tumpukanTolak: 'Kartu yang ditolak',
    kotakBesok: 'Kotak bersegel “besok”',
    isiKotak: '{n} kartu menunggu',
    bukaKotak: 'Buka kotak besok',
    hujan: 'Besok tiba: hujan turun.',
    sepakati: 'Sepakati ukuran',
    kesepakatan: 'Kesepakatan pulau: tinggi = lebih dari 170 cm',
    tinggiHendra: 'Tinggi Hendra: 158 cm',
    sisaKartu: 'Masih ada {n} kartu di rak.',
    selesai: 'Semua kartu sudah dinilai. Gita berakhir Jujur, Hendra Pembual.',
    aria: {
      betul: '“{kalimat}” benar. Topi {nama}: Jujur.',
      salah: '“{kalimat}” salah. Topi {nama}: Pembual.',
      tolak: 'Kartu ditolak: “{kalimat}” tidak bisa benar atau salah.',
      besok: '“{kalimat}” disimpan dalam kotak besok.',
      kabur: '“{kalimat}” belum bisa dinilai sampai “tinggi” disepakati.',
      sepakat: 'Tinggi disepakati: lebih dari 170 cm. Hendra 158 cm, jadi “{kalimat}” salah. Topi Hendra: Pembual.',
      buka: 'Kotak besok dibuka: hujan. “{kalimat}” benar. Topi Gita: Jujur.',
    },
  },

  sesudahPeraga: [
    'Hakim pulau hanya menerima kalimat yang bisa benar atau salah. Kalimat seperti itu disebut pernyataan. Perintah (“Tutup pintunya!”) dan pertanyaan (“Berapa umurmu?”) tidak benar dan tidak salah, jadi tidak bisa memasang topi siapa pun.',
    'Kalimat yang salah tetap pernyataan. “Kucing bisa terbang” jelas salah, dan justru karena itu ia langsung membuka topi Hendra: hanya Pembual yang mengucapkan kalimat salah. Hakim melakukan pemeriksaan gelembung yang sama dengan di Siapa yang Berbohong?, hanya kali ini isi kalimatnya sudah diketahui.',
    '“Besok hujan” juga pernyataan, hanya nilainya belum diketahui sekarang, jadi ia menunggu di kotak. “Aku tinggi” berbeda: sebelum disepakati seberapa tinggi itu “tinggi”, kalimat ini belum bisa dinilai. Begitu ukurannya disepakati, ia menjadi pernyataan biasa.',
  ],

  latihan: [
    {
      kind: 'cocok',
      id: 'jp02-golongan',
      judul: 'Satu: apa yang terjadi pada topinya?',
      prompt: 'Seorang warga pulau mengucapkan setiap kalimat di bawah ini. Apa yang terjadi pada topinya?',
      golongan: [
        { id: 'jujur', teks: 'Topinya jadi Jujur' },
        { id: 'pembual', teks: 'Topinya jadi Pembual' },
        { id: 'tunggu', teks: 'Bisa benar atau salah, tapi belum ketahuan sekarang' },
        { id: 'bukan', teks: 'Tidak bisa benar atau salah' },
      ],
      butir: [
        {
          id: 'seminggu',
          teks: 'Seminggu ada tujuh hari.',
          kunci: 'jujur',
          umpanBalik: {
            pembual: 'Kalimat ini bisa dinilai, dan nilainya sudah kita ketahui: benar. Siapa yang mengucapkannya pasti Jujur.',
            tunggu: 'Kalimat ini bisa dinilai, dan nilainya sudah kita ketahui: benar. Siapa yang mengucapkannya pasti Jujur.',
            bukan: 'Kalimat ini bisa dinilai, dan nilainya sudah kita ketahui: benar. Siapa yang mengucapkannya pasti Jujur.',
          },
        },
        {
          id: 'matahari',
          teks: 'Matahari terbit di sebelah barat.',
          kunci: 'pembual',
          umpanBalik: {
            bukan: 'Kalimat ini keliru, tapi tetap bisa dinilai: salah. Kalimat salah memasang topi Pembual, seperti kucing yang terbang.',
            jujur: 'Matahari terbit di timur, jadi kalimat ini salah. Orang Jujur tidak akan mengucapkannya.',
            tunggu: 'Kita sudah tahu sekarang dari arah mana matahari terbit. Tidak perlu menunggu.',
          },
        },
        {
          id: 'sepuluh',
          teks: 'Sepuluh lebih besar daripada dua puluh.',
          kunci: 'pembual',
          umpanBalik: {
            jujur: 'Sepuluh lebih kecil daripada dua puluh, jadi kalimat ini bisa langsung dinilai: salah.',
            tunggu: 'Sepuluh lebih kecil daripada dua puluh, jadi kalimat ini bisa langsung dinilai: salah.',
            bukan: 'Sepuluh lebih kecil daripada dua puluh, jadi kalimat ini bisa langsung dinilai: salah.',
          },
        },
        {
          id: 'garam',
          teks: 'Tolong ambilkan garam.',
          kunci: 'bukan',
          umpanBalik: {
            jujur: 'Ini permintaan. Permintaan bisa dituruti atau tidak, tapi tidak bisa benar atau salah.',
            pembual: 'Ini permintaan. Permintaan bisa dituruti atau tidak, tapi tidak bisa benar atau salah.',
            tunggu: 'Ini permintaan. Permintaan bisa dituruti atau tidak, tapi tidak bisa benar atau salah.',
          },
        },
        {
          id: 'semoga',
          teks: 'Semoga kamu cepat sembuh!',
          kunci: 'bukan',
          umpanBalik: {
            jujur: 'Ini harapan. Harapan tidak benar dan tidak salah, jadi tidak bisa memasang topi.',
            pembual: 'Ini harapan. Harapan tidak benar dan tidak salah, jadi tidak bisa memasang topi.',
            tunggu: 'Ini harapan. Harapan tidak benar dan tidak salah, jadi tidak bisa memasang topi.',
          },
        },
        {
          id: 'kotak',
          teks: 'Di dalam kotak tertutup ini ada kelereng merah.',
          kunci: 'tunggu',
          umpanBalik: {
            jujur: 'Bisa jadi benar, bisa jadi salah, tapi tak seorang pun bisa melihat isi kotak sekarang. Tunggu sampai kotaknya dibuka.',
            pembual: 'Bisa jadi benar, bisa jadi salah, tapi tak seorang pun bisa melihat isi kotak sekarang. Tunggu sampai kotaknya dibuka.',
            bukan: 'Kalimat ini pasti benar atau salah: kelereng merah itu ada atau tidak ada. Kita hanya belum tahu yang mana.',
          },
        },
      ],
    },
    {
      kind: 'pg',
      id: 'jp02-sekarang',
      judul: 'Dua: yang bisa dipakai sekarang',
      prompt: 'Gita akan mengucapkan salah satu kalimat ini. Kalimat mana yang bisa langsung memasang topinya sekarang?',
      opsi: [
        {
          id: 'kapal',
          teks: 'Besok pagi kapal datang.',
          benar: false,
          miskonsepsi: 'mis.belum-diketahui-bisa-dipakai',
          umpanBalik: 'Kalimat ini memang bisa benar atau salah, tapi baru ketahuan besok pagi. Sekarang topinya belum bisa dipasang.',
        },
        {
          id: 'ayo',
          teks: 'Ayo kita ke pantai!',
          benar: false,
          miskonsepsi: 'mis.semua-kalimat-pernyataan',
          umpanBalik: 'Ajakan tidak benar dan tidak salah, jadi hakim akan menolaknya.',
        },
        { id: 'satu-tambah', teks: 'Satu tambah satu sama dengan tiga.', benar: true },
        {
          id: 'rambut',
          teks: 'Rambutku bagus.',
          benar: false,
          miskonsepsi: 'mis.kalimat-kabur-pernyataan',
          umpanBalik: '“Bagus” menurut siapa? Sebelum ada kesepakatan, kalimat ini belum bisa dinilai.',
        },
      ],
    },
    {
      kind: 'susun-topi',
      id: 'jp02-ratih-poltak-samuel',
      judul: 'Tiga: mulai dari yang sudah diketahui',
      prompt: 'Ratih berkata, “Ayam berkaki empat.” Poltak berkata, “Ratih pembual.” Samuel berkata, “Ratih dan Poltak sejenis.” Susun topi mereka, lalu periksa.',
      tekaTeki: 'u1.ratih-poltak-samuel',
      ucapan: { ratih: 'Ayam berkaki empat.' },
      pesanBenar: 'Tepat! Ucapan Ratih membuka topinya sendiri, lalu sisanya mengikuti.',
      petunjuk: 'Mulailah dari kalimat yang nilainya sudah kamu ketahui.',
    },
    {
      kind: 'pg',
      id: 'jp02-tinggi',
      judul: 'Empat: kenapa belum bisa dinilai?',
      prompt: 'Hendra berkata, “Aku tinggi.” Sebelum ada kesepakatan, kenapa hakim belum bisa memasang topinya?',
      opsi: [
        {
          id: 'diri-sendiri',
          teks: 'Karena kalimat tentang diri sendiri tidak boleh dipakai',
          benar: false,
          miskonsepsi: 'mis.kalimat-diri-terlarang',
          umpanBalik: 'Kalimat tentang diri sendiri boleh, seperti “Aku dan Ani sejenis” di lesson pertama. Masalahnya ada di kata “tinggi”.',
        },
        { id: 'ukuran', teks: 'Karena belum disepakati setinggi apa yang disebut “tinggi”', benar: true },
        {
          id: 'sudah-pembual',
          teks: 'Karena Hendra sudah pasti Pembual',
          benar: false,
          umpanBalik: 'Hakim menilai setiap kalimat sendiri-sendiri. Tanpa ukuran, “tinggi” bisa berarti apa saja, siapa pun pengucapnya.',
        },
        {
          id: 'belum-diukur',
          teks: 'Karena belum ada yang mengukur tinggi Hendra',
          benar: false,
          miskonsepsi: 'mis.kalimat-kabur-pernyataan',
          umpanBalik: 'Mengukur saja belum cukup. Kalau tingginya 158 cm, apakah itu tinggi? Itu tergantung kesepakatan dulu.',
        },
      ],
    },
  ],

  explanation:
    'Petunjuk di pulau ini selalu berupa pernyataan: kalimat yang bisa benar atau salah. Pernyataan yang nilainya sudah diketahui langsung memasang topi pengucapnya, entah Jujur entah Pembual. Pertanyaan, perintah, dan harapan tidak bisa dipakai. Pernyataan yang nilainya belum diketahui harus menunggu, dan kalimat kabur harus disepakati dulu ukurannya. Di lesson berikutnya Gita dan Hendra kembali. Kali ini mereka saling membicarakan topi, dan kamu akan mencoba satu topi lalu melihat sisanya bergerak.',

  /** Tebakan: "memasang topi Pembual" (04 #2, cek judul). */
  jawabanTebakan: ['Pembual', 'kucing', 'terbang', 'topi'],
} as const satisfies KontenLessonLogika

export type KontenJP02 = typeof lessonJP02
