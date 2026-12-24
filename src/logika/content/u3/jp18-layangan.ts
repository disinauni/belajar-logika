import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #18 (log.JP18) "Layangan Empat Warna", 05 #18. Alat baru A18:
 * andaian yang runtuh membuktikan kebalikannya. Latihan L1 memakai versi
 * cadangan isomorfik (keputusan pemimpin butir 1); teks petunjuk dan
 * petunjuk alat ditulis untuk versi itu.
 */
export const lessonJP18 = {
  node: 'log.JP18',
  title: 'Layangan Empat Warna',
  judulLatihan: 'Latihan: Kisi yang Macet',
  description: 'Bila kisi macet, pasang pensil.',
  pengait: 'Ayu, Bima, Lina, dan Rudi kembali, kali ini dengan layangan empat warna. Kamu akan memakai semua langkah yang sudah kamu kenal, dan suatu saat kisinya berhenti.',

  peraga: {
    label: 'Peraga: Pensil Andaikan',
    pemicu: 'Jalankan semua petunjuk dulu. Kalau macet, pakai pensil: pensil berarti "andaikan", dan bisa dihapus.',
    tanya: 'Tidak ada petunjuk yang melarang Ayu memilih kuning. Bisakah sel Ayu–kuning disilang dengan pasti?',
    opsiTebakan: [
      { id: 'bisa', teks: 'Bisa' },
      { id: 'tidak-ada-larangan', teks: 'Tidak, karena tidak ada petunjuk yang melarangnya' },
      { id: 'tebak', teks: 'Hanya kalau kita menebak' },
    ],
    umpanBalikTebakan: {
      bisa: 'Tepat. Tidak perlu larangan langsung: cukup tunjukkan bahwa "Ayu kuning" berujung pada kemustahilan.',
      'tidak-ada-larangan': 'Wajar, sejauh ini setiap ✗ datang dari petunjuk yang menyebut kotak itu. Tapi sebuah kotak juga bisa disilang kalau mengisinya membuat kisi tidak mungkin diselesaikan.',
      tebak: 'Andaikan memang mirip menebak, tapi ada bedanya: tebakan yang runtuh tidak dibiarkan begitu saja. Runtuhnya adalah bukti.',
    },
    jawab: 'bisa',
    petunjuk: ['Bima tidak memilih biru, dan tidak memilih merah.', 'Ayu memilih kuning atau hijau.', 'Kalau Ayu memilih kuning, maka Lina memilih merah.', 'Kalau Lina memilih merah, maka Rudi memilih hijau.'],
    labelBenda: { biru: 'biru', hijau: 'hijau', kuning: 'kuning', merah: 'merah' },
    tombolPensil: 'Pensil',
    pilihSel: 'Ketuk satu kotak kosong untuk diandaikan ✓.',
    macet: 'Macet. Tidak ada baris atau kolom yang tinggal satu.',
    runtuh: 'Runtuh: {nama} tidak punya warna tersisa.',
    bertahan: 'Bertahan. Tapi bertahan belum membuktikan apa-apa: ingat Jefri dan Kadek di #3. Coba sisi lainnya.',
    macetLagi: 'Masih macet. Hapus pensil dan coba sel lain.',
    andaikan: 'Andaikan {nama} memilih {benda}.',
    pastiBukan: 'pasti bukan {benda}, karena andaiannya runtuh.',
    ariaLepas: '{p} dilepas.',
    tepat: 'Tebakanmu tepat.',
    meleset: 'Tebakanmu meleset.',
    akhir: 'Kisi penuh dengan tinta: Ayu hijau, Bima kuning, Lina biru, Rudi merah.',
  },

  sesudahPeraga: [
    'Sel Ayu–kuning disilang dengan tinta, padahal tidak ada petunjuk yang melarangnya. Alasannya: andaian "Ayu kuning" berujung pada kemustahilan. Lina harus merah, Rudi harus hijau, dan Bima juga hanya bisa hijau. Satu warna tidak bisa untuk dua orang.',
    'Ini alat andaikan dari #3, dengan satu langkah tambahan. Di #3, andaian Jefri yang bertahan belum membuktikan apa pun, jadi sisi lain harus dicoba juga. Di sini andaiannya runtuh, dan andaian yang runtuh membuktikan kebalikannya: Ayu pasti bukan kuning. Karena Ayu hanya punya hijau atau kuning, Ayu pasti hijau.',
    'Perhatikan langkah terakhir. P4 berkata "kalau Lina merah, maka Rudi hijau". Rudi tidak bisa hijau, jadi Lina tidak mungkin merah. Janji itu dipakai mundur. Langkah mundur ini punya nama, dan kamu akan menemuinya di #24.',
  ],

  latihan: [
    {
      kind: 'isi-kisi',
      id: 'jp18-kebun',
      judul: 'Satu: kebun empat petak',
      prompt: 'Arum, Benny, Laila, dan Petrus masing-masing menanam satu tanaman yang berbeda: cabai, tomat, terong, atau kangkung. Isi kisinya. Kalau macet, pakai pensil.',
      kisi: 'u3.latihan-18-kebun',
      mode: 'kisi',
      pensil: true,
      teksPetunjuk: ['Laila tidak menanam cabai, dan tidak menanam kangkung.', 'Petrus menanam tomat atau terong.', 'Kalau Petrus menanam terong, maka Arum menanam cabai.', 'Kalau Arum menanam cabai, maka Benny menanam tomat.'],
      labelBenda: { cabai: 'cabai', tomat: 'tomat', terong: 'terong', kangkung: 'kangkung' },
      petunjuk: 'Petrus hanya punya dua pilihan. Pasang pensil di salah satunya, lalu ikuti P3 dan P4.',
    },
    {
      kind: 'pg',
      id: 'jp18-arti-runtuh',
      judul: 'Dua: arti runtuh',
      prompt: 'Di kebun tadi, kamu memasang pensil ✓ di sel Benny–tomat. Langkah-langkahnya berakhir runtuh. Apa artinya?',
      opsi: [
        { id: 'pasti-bukan', teks: 'Benny pasti tidak menanam tomat', benar: true, umpanBalik: 'Tepat. Andaian yang runtuh membuktikan kebalikannya, jadi sel Benny–tomat boleh disilang dengan tinta.' },
        { id: 'pasti-ya', teks: 'Benny pasti menanam tomat', benar: false, umpanBalik: 'Runtuh artinya andaian itu membawa ke kemustahilan. Jadi yang mustahil adalah "Benny tomat", bukan sebaliknya.' },
        {
          id: 'belum',
          teks: 'Belum ada yang bisa disimpulkan',
          benar: false,
          umpanBalik: 'Itu benar untuk andaian yang bertahan. Andaian yang runtuh justru memberi kepastian: kotak itu boleh disilang dengan tinta.',
          miskonsepsi: 'mis.andaian-sama-dengan-tebakan',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'jp18-kalau-bertahan',
      judul: 'Tiga: kalau bertahan',
      prompt: 'Di peraga, pensil di Ayu–hijau bertahan sampai kisi penuh. Apakah itu saja sudah membuktikan bahwa jawabannya hanya ini?',
      opsi: [
        {
          id: 'ya',
          teks: 'Ya, kisinya penuh tanpa masalah',
          benar: false,
          umpanBalik: 'Kisi penuh membuktikan bahwa jawaban itu mungkin. Tapi ingat Jefri dan Kadek di #3: kedua andaian bisa sama-sama bertahan. Satu-satunya cara yakin adalah meruntuhkan sisi lainnya.',
        },
        { id: 'sisi-lain', teks: 'Belum. Perlu juga ditunjukkan bahwa sisi lainnya (Ayu–kuning) runtuh', benar: true, umpanBalik: 'Tepat. Bertahan hanya menunjukkan bahwa jawaban itu mungkin. Runtuhnya sisi lain yang membuatnya pasti.' },
        { id: 'bertahan-salah', teks: 'Tidak, bertahan berarti andaiannya salah', benar: false, umpanBalik: 'Bertahan artinya tidak ada petunjuk yang dilanggar. Itu bukan tanda salah; hanya belum cukup sebagai bukti.' },
      ],
    },
  ],

  explanation:
    'Langkah langsung kadang macet. Pensil andaikan melanjutkannya: pasang satu kemungkinan, ikuti akibatnya, dan kalau runtuh, kemungkinan itu boleh disilang selamanya. Bukti seperti ini tidak butuh larangan langsung. Sampai sini, setiap teka-teki punya petunjuk yang pasti benar. Di lesson berikutnya tidak lagi: beberapa orang berkata benar, beberapa tidak, dan kamu tidak tahu siapa. Yang kamu tahu hanya berapa.',

  /** Tebakan: "bisa disilang". Judul hanya menyebut benda. */
  jawabanTebakan: ['bisa', 'disilang'],
} as const satisfies KontenLessonLogika

export type KontenJP18 = typeof lessonJP18
