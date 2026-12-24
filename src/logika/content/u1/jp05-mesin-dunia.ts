import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #5 (log.JP05) "Mesin Dunia-dunia" (04 #5). Peraga: mesin
 * urut-tetap + ganti atas `u1.cici-dodi-euis` lalu
 * `u1.cici-dodi-euis-mustahil` (keduanya panggilan balik, dipakai lagi
 * #22 dan #32). Teks blok `mesin` R01 dipakai apa adanya; kunci yang
 * pindah ke #22 (susun, kolomBertahan, ya, tidak) tidak ada di sini.
 * Sisa kartu dihitung mesin (`jejakSaring`), bukan ditulis.
 */
export const lessonJP05 = {
  node: 'log.JP05',
  title: 'Mesin Dunia-dunia',
  judulLatihan: 'Ucapan sebagai penyaring',
  description: 'Lepaskan ucapan dan lihat kartu mana yang bertahan.',
  pengait: 'Delapan kartu dunia berdiri di rak, untuk tiga orang. Setiap ucapan yang kamu lepas akan menjatuhkan sebagian kartu. Berapa yang akan tersisa?',

  /** Parafrasa kalimat baru Euis (`euisBaru` R01, milik `u1.cici-dodi-euis-mustahil`); diuji terbaca balik. */
  ucapan: {
    euis: 'Di antara kami bertiga, tepat satu yang jujur.',
  },

  peraga: {
    label: 'Peraga: Mesin Dunia-dunia',
    pemicu: 'Tiga orang, masing-masing jujur atau pembual. Ada delapan kemungkinan dunia. Lepaskan ucapan mereka dan lihat dunia mana yang bertahan.',
    tebak: 'Berapa dunia akan tersisa sesudah ucapan {nama}? Pilih, dan ucapannya langsung dilepas.',
    tersisa: 'dunia tersisa',
    tepat: 'Tepat, {n} dunia bertahan.',
    meleset: 'Ternyata {n} dunia bertahan.',
    alasan: 'Yang jatuh adalah dunia tempat topi {nama} tidak cocok dengan kalimatnya.',
    satu: 'Hanya satu dunia berdiri: {solusi}. Itulah jawaban teka-teki ini.',
    ganti: 'Ganti kalimat Euis',
    tebakGanti: 'Euis kini berkata, “{kalimat}” Ketiga ucapan dilepas lagi ke delapan dunia. Berapa yang akan bertahan? Pilih untuk menjalankan ulang.',
    mustahilJudul: 'Pulau ini tidak mungkin ada.',
    mustahilBadan: 'Satu kalimat mengubah teka-teki yang bagus menjadi kemustahilan: tidak ada satu dunia pun yang cocok dengan ketiga ucapan.',
    labelKartu: 'Dunia: {isi}. {status}.',
    /** Umpan balik tebakan pertama (ucapan Cici), menurut tebakan dibanding kunci mesin. */
    umpanBalikPertama: {
      kurang: 'Ucapan Cici hanya bicara tentang Cici dan Dodi. Topi Euis bebas, jadi setiap dunia yang bertahan punya kembaran dengan topi Euis yang lain.',
      lebih: 'Lihat kartu yang jatuh: di setiap kartu itu, Cici Jujur padahal Dodi juga Jujur, atau Cici Pembual padahal Dodi juga Pembual.',
    },
    umpanBalikGanti: {
      ada: 'Hampir semua orang menebak paling sedikit satu dunia bertahan: rasanya selalu ada jawaban. Kali ini tidak. Sesudah ucapan Cici dan Dodi tersisa dua dunia, dan kalimat baru Euis tidak cocok di keduanya.',
      nol: 'Tepat. Tidak ada satu dunia pun yang bertahan.',
    },
    tebakanmu: 'Tebakanmu: {n}',
    dilepas: 'dilepas',
    belumDilepas: 'menunggu',
    ariaLepas: 'Ucapan {nama} dilepas. {jatuh} dunia jatuh, {sisa} dunia tersisa.',
    ariaMustahil: 'Semua kartu jatuh. Pulau ini tidak mungkin ada.',
  },

  sesudahPeraga: [
    'Mesin ini tidak menebak. Ia memegang kedelapan dunia dari Pabrik Dunia, lalu setiap ucapan menjadi penyaring: dunia tempat topi pengucap tidak cocok dengan kalimatnya jatuh, sisanya tetap berdiri. Di setiap kartu, mesin melakukan pemeriksaan gelembung yang sama dengan yang kamu lakukan di Siapa yang Berbohong?. Yang berdiri di akhir adalah jawabannya.',
    'Satu kalimat bisa mengubah segalanya. Kalimat baru Euis tidak cocok dengan kedua dunia yang tersisa, jadi semua kartu jatuh. Teka-tekinya tidak sulit; pulau dengan ketiga ucapan itu memang tidak mungkin ada.',
  ],

  latihan: [
    {
      kind: 'susun-topi',
      id: 'jp05-oki-putri-rani',
      judul: 'Satu: tanpa kartu',
      prompt: 'Oki berkata, “Rani pembual.” Putri berkata, “Oki dan Rani sejenis.” Rani berkata, “Aku dan Oki beda jenis.” Susun topi mereka, lalu periksa.',
      tekaTeki: 'u1.oki-putri-rani',
      pesanBenar: 'Tepat! Hanya dunia ini yang lolos ketiga penyaring.',
      petunjuk: 'Bayangkan delapan kartu, lalu jatuhkan dengan ucapan Oki lebih dulu. Mana yang tersisa?',
    },
    {
      kind: 'tebak-sisa',
      id: 'jp05-hitung-sisa',
      judul: 'Dua: hitung yang tersisa',
      prompt: 'Sekarang lepaskan ucapan mereka ke delapan kartu, satu per satu. Sebelum setiap ucapan dilepas, tebak berapa kartu yang akan tersisa.',
      tekaTeki: 'u1.oki-putri-rani',
      urutan: ['oki', 'putri', 'rani'],
    },
    {
      kind: 'pg',
      id: 'jp05-urutan-terbalik',
      judul: 'Tiga: urutan terbalik',
      prompt: 'Ucapan Oki, Putri, dan Rani dilepas lagi, tapi dengan urutan terbalik: Rani dulu, lalu Putri, lalu Oki. Kartu yang tersisa di akhir…',
      opsi: [
        {
          id: 'beda',
          teks: 'bisa berbeda, karena kartu yang jatuh duluan berbeda',
          benar: false,
          miskonsepsi: 'mis.urutan-mengubah-hasil',
          umpanBalik: 'Kartu yang jatuh di tengah jalan memang bisa berbeda. Tapi kartu yang berdiri di akhir adalah kartu yang cocok dengan ketiga ucapan, dan itu tidak bergantung pada siapa yang dilepas duluan.',
        },
        { id: 'sama', teks: 'sama persis dengan tadi', benar: true },
        {
          id: 'lebih',
          teks: 'bisa lebih banyak, karena ucapan terakhir hanya menyaring sisa yang sedikit',
          benar: false,
          umpanBalik: 'Setiap kartu tetap harus lolos ketiga ucapan. Urutan hanya mengubah kapan sebuah kartu jatuh, bukan apakah ia jatuh.',
        },
        {
          id: 'nol',
          teks: 'tidak ada, karena urutan terbalik membuat ucapan saling bertentangan',
          benar: false,
          umpanBalik: 'Ucapan yang sama tidak menjadi bertentangan hanya karena urutannya berubah. Dunia yang cocok dengan ketiganya tetap cocok.',
        },
      ],
    },
  ],

  explanation:
    'Mesin Dunia-dunia memakai dua alat yang sudah kamu kenal: daftar semua dunia dari Pabrik Dunia dan pemeriksaan gelembung dari Siapa yang Berbohong?. Gabungannya menjadi alat baru: setiap ucapan adalah penyaring yang menjatuhkan dunia yang tidak cocok, dan urutan pelepasan tidak mengubah hasil akhir. Kadang yang tersisa satu dunia, kadang tidak ada sama sekali. Di lesson berikutnya kamu akan melihat bahwa setiap teka-teki hanya punya tiga kemungkinan nasib.',

  /** Tebakan: angka sisa (4, 2, 1, 0); judul netral (04 #5, cek judul). */
  jawabanTebakan: ['mustahil'],
} as const satisfies KontenLessonLogika

export type KontenJP05 = typeof lessonJP05
