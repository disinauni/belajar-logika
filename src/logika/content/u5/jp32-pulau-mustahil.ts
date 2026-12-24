import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #32 (log.JP32) "Menyelamatkan Pulau Mustahil", 06 #32. Peraga
 * L-21 BengkelTekaTeki mode `bungkam` atas pulau Cici–Dodi–Euis dari #5
 * (panggilan balik `u1.cici-dodi-euis-mustahil`). L1/L2 `pilih-biang`
 * mode biang dengan umpan balik per tanda; L3 pg; L4 tahap khusus ganti
 * kalimat Yohana (Penyusun Warga). Nama naskah Markus → Martin,
 * Rahmat → Rusdi, Bagas → Bimo, Kezia → Kemala (bentrok Unit 1–4).
 * Penutup memakai versi "di ketiga pulau tadi" (keputusan pemimpin).
 */
export const lessonJP32 = {
  node: 'log.JP32',
  title: 'Menyelamatkan Pulau Mustahil',
  judulLatihan: 'Latihan: Cari Biangnya',
  description: 'Bungkam satu warga, lalu biarkan mesin menghitung.',
  pengait: 'Kamu pernah melihat pulau ini di #5: kalimat Euis diganti, dan tidak satu dunia pun bertahan. Kamu boleh membungkam satu warga. Siapa yang harus diam supaya teka-tekinya punya tepat satu jawaban?',

  ucapan: {
    cici: 'Dodi pembual.',
    dodi: 'Cici dan Euis sejenis.',
    euis: 'Di antara kami bertiga, tepat satu yang jujur.',
  },

  peraga: {
    label: 'Peraga: Bungkam Satu Warga',
    pemicu: 'Bungkam siapa supaya pulau ini punya tepat satu jawaban?',
    opsiTebakan: [
      { id: 'cici', teks: 'Cici' },
      { id: 'dodi', teks: 'Dodi' },
      { id: 'euis', teks: 'Euis' },
      { id: 'tidak-ada', teks: 'Tidak ada yang bisa' },
    ],
    umpanBalikTebakan: {
      euis: 'Hampir semua orang memilih Euis, karena kalimat dialah yang diganti. Membungkamnya memang menghapus kemustahilan, tapi kebablasan: 2 dunia kembali, teka-tekinya bocor.',
      dodi: 'Masuk akal mencoba yang di tengah. Tapi tanpa Dodi pun, Cici dan Euis tetap bertabrakan: tidak ada dunia yang cocok dengan kalimat mereka berdua.',
      'tidak-ada': 'Wajar curiga, karena tiga kalimat ini terasa saling mengunci. Tapi membungkam tidak pernah menjatuhkan kartu; ia hanya bisa mengembalikan. Lihat apa yang terjadi saat Cici dibungkam.',
      cici: 'Tepat, dan ini jarang ditebak. Kalimat Cici tidak pernah diubah, tapi justru dialah biangnya: tanpa Cici, tinggal satu dunia.',
    },
    tepat: 'Tebakanmu tepat.',
    meleset: 'Belum tepat satu.',
    bungkam: 'Bungkam {nama}',
    suarakan: 'Suarakan lagi {nama}',
    dibungkam: 'dibungkam',
    tabrakan: 'berdua saja sudah bertabrakan',
    ketuk: 'Ketuk gelembung untuk membungkam atau menyuarakan. Paling banyak satu warga dibungkam sekaligus.',
    aria: '{nama} dibungkam. {n} dunia kembali: {keranjang}.',
    ariaSuara: 'Semua warga bicara. {n} dunia tersisa: {keranjang}.',
    tahap: {
      gantiYohana: {
        prompt: 'Jangan bungkam siapa pun. Ganti kalimat Yohana supaya pulau Bimo, Kemala, dan Yohana punya tepat satu jawaban.',
        tekaTeki: 'u5.bimo-kemala-yohana',
        tokoh: 'yohana',
        mode: 'ganti',
        nol: 'Masih mustahil. Kalimat baru Yohana bertabrakan dengan Bimo dan Kemala.',
        banyakTanpa: 'Kemustahilannya hilang, tapi {n} dunia tersisa. Pilih kalimat yang menjatuhkan semua kecuali satu.',
        banyakDengan: 'Kemustahilannya hilang, tapi {n} dunia tersisa. Pilih kalimat yang menjatuhkan semua kecuali satu.',
        pesanBenar: 'Tepat satu dunia: {solusi}. Pulau terselamatkan tanpa membungkam siapa pun.',
        petunjuk: 'Tanpa Yohana tersisa 2 dunia. Kalimat apa yang cocok di salah satunya saja, dengan topi Yohana di dunia itu?',
      },
    },
  },

  sesudahPeraga: [
    'Membungkam tidak pernah menjatuhkan kartu. Ia hanya bisa mengembalikan kartu yang jatuh, kebalikan dari penyaring di #6. Pertanyaannya: kartu mana yang kembali, dan berapa banyak.',
    'Bungkam Dodi, dan tidak ada yang kembali. Berdua saja, Cici dan Euis sudah bertabrakan: setiap andaian tentang mereka runtuh, seperti andaikan yang runtuh di #18. Mereka adalah pasangan yang bertabrakan. Membungkam salah satunya memecah tabrakan itu, tapi hasilnya berbeda. Tanpa Euis, 2 dunia kembali. Tanpa Cici, tepat satu. Ucapan yang bila dibungkam menyisakan tepat satu dunia disebut kalimat biang.',
    'Biangnya bukan kalimat yang terakhir diubah. Untuk menemukannya, jangan menebak dari cerita. Bungkam satu per satu, dan biarkan mesin menghitung. Kadang membungkam tidak perlu: mengganti satu kalimat juga bisa menyelamatkan pulau, seperti menambal di #31. Tapi kalimat di luar tabrakan tidak bisa menolong, diganti apa pun.',
  ],

  latihan: [
    {
      kind: 'pilih-biang',
      id: 'jp32-martin',
      judul: 'Satu: pulau Martin',
      prompt: 'Pulau ini mustahil. Ketuk setiap ucapan yang, bila dibungkam sendirian, menyisakan tepat satu dunia. Lalu periksa.',
      tekaTeki: 'u5.martin-neneng-rusdi',
      mode: 'biang',
      umpanBalik: {
        martin: 'Tanpa Martin, pulau tetap mustahil: Neneng dan Rusdi bertabrakan berdua.',
        rusdi: 'Kalimat Rusdi memang mirip Citra, tapi tanpa Rusdi 2 dunia kembali: bocor, bukan tepat satu.',
        kurang: 'Masih ada ucapan biang yang belum kamu tandai.',
      },
      petunjuk: 'Bayangkan setiap ucapan dicoret satu per satu, lalu hitung dunia yang kembali.',
    },
    {
      kind: 'pilih-biang',
      id: 'jp32-bimo',
      judul: 'Dua: pulau Bimo',
      prompt: 'Pulau mustahil yang lain. Biangnya bisa lebih dari satu. Ketuk semuanya, lalu periksa.',
      tekaTeki: 'u5.bimo-kemala-yohana',
      mode: 'biang',
      umpanBalik: {
        yohana: 'Tanpa Yohana, 2 dunia kembali.',
        kurang: 'Satu biang ketemu. Coba bungkam yang lain juga.',
      },
      pesanBenar: 'Dua biang, dua jawaban berbeda: tanpa Bimo, Bimo dan Yohana pembual; tanpa Kemala, ketiganya jujur. Pulau mustahil bisa diselamatkan dengan lebih dari satu cara.',
      petunjuk: 'Bayangkan setiap ucapan dicoret satu per satu, lalu hitung dunia yang kembali.',
    },
    {
      kind: 'pg',
      id: 'jp32-martin-tak-tertolong',
      judul: 'Tiga: kalimat yang tak tertolong',
      prompt: 'Kembali ke pulau Martin, Neneng, dan Rusdi. Kali ini kamu boleh mengganti kalimat satu orang dengan kalimat apa saja. Kalimat siapa yang, diganti dengan apa pun, tidak akan pernah menyelamatkan pulau?',
      opsi: [
        { id: 'martin', teks: 'Martin', benar: true, umpanBalik: 'Tepat. Martin berada di luar tabrakan, jadi kalimatnya tidak bisa memecahkannya.' },
        {
          id: 'neneng',
          teks: 'Neneng',
          benar: false,
          umpanBalik: 'Tanpa Neneng sudah tersisa tepat satu dunia, jadi banyak kalimat pengganti untuk Neneng yang berhasil: cukup yang cocok dengan dunia itu.',
        },
        { id: 'rusdi', teks: 'Rusdi', benar: false, umpanBalik: 'Tanpa Rusdi tersisa 2 dunia. Kalimat pengganti yang tepat bisa memilih salah satunya, seperti tambalan di #31.' },
        {
          id: 'tidak-ada',
          teks: 'Tidak ada; kalimat siapa pun bisa diganti sampai berhasil',
          benar: false,
          umpanBalik: 'Lihat pasangan Neneng dan Rusdi: berdua saja mereka sudah mustahil. Apa pun yang diucapkan Martin hanya bisa menyaring, dan penyaring tidak pernah mengembalikan kartu (#6).',
        },
      ],
    },
    { kind: 'khusus', id: 'jp32-ganti-yohana', judul: 'Empat: ganti kalimat Yohana' },
  ],

  explanation:
    'Pulau mustahil punya pasangan yang bertabrakan. Di ketiga pulau tadi, biangnya selalu salah satu anggota pasangan itu, dan bisa ditemukan dengan membungkam satu per satu. Di lesson berikutnya masalahnya kebalikan lagi: teka-teki yang jawabannya sudah tepat satu, tapi membawa kalimat yang sebenarnya tidak diperlukan.',

  /** Tebakan "Cici" (06 #32 cek judul): judul tidak menyebut tokoh. */
  jawabanTebakan: ['Cici', 'Euis', 'Dodi', 'biang'],
} as const satisfies KontenLessonLogika

export type KontenJP32 = typeof lessonJP32
