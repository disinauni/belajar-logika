import { atom, tidak } from '../../lib/formula.js'
import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #30 (log.JP30) "Satu Pertanyaan di Persimpangan", 06 #30. Peraga
 * L-20 Persimpangan: empat dunia mini (jenis penjawab × arah desa), empat
 * kartu pertanyaan. L1/L2 tahap khusus Unit 5 (LatihanPersimpangan):
 * penyusun ubin `u5-persimpangan` + kisi dunia mini sesudah Periksa +
 * umpan balik per kategori (kebalikan / tetap / sebagian), yang tidak
 * bisa diberikan instrumen `susun-kalimat` bersama. Penilaian tetap
 * eksak lewat `periksaSusunKalimat` sasaran `jawabYaJika`.
 */
export const lessonJP30 = {
  node: 'log.JP30',
  title: 'Satu Pertanyaan di Persimpangan',
  judulLatihan: 'Latihan: Rancang Pertanyaanmu',
  description: 'Satu warga, dua jalan, empat kemungkinan dunia.',
  pengait: 'Kamu tersesat di persimpangan. Satu jalan menuju desa, satu lagi ke hutan. Seorang warga pulau berdiri di sana, entah jujur entah pembual. Kamu boleh bertanya sekali, dan jawabannya hanya ya atau tidak.',

  peraga: {
    label: 'Peraga: Persimpangan',
    pemicu: 'Kamu bertanya langsung, “Apakah jalan kiri menuju desa?” Bisakah jawabannya dipercaya?',
    opsiTebakan: [
      { id: 'bisa', teks: 'Bisa. Ikuti saja jawabannya.' },
      { id: 'selalu-balik', teks: 'Tidak, tapi cukup lakukan kebalikannya.' },
      { id: 'tergantung', teks: 'Tidak bisa: benar kalau ia jujur, terbalik kalau ia pembual, dan kamu tidak tahu yang mana.' },
    ],
    umpanBalikTebakan: {
      bisa: 'Kebanyakan orang memang bertanya begitu. Lihat baris Pembual: di sana jawabannya menunjuk ke hutan. Kamu tidak tahu sedang berada di baris yang mana.',
      'selalu-balik': 'Itu cocok kalau kamu yakin ia pembual. Lihat baris Jujur: kebalikan dari jawaban yang jujur juga menyesatkan.',
      tergantung: 'Tepat. Pertanyaan langsung hanya bekerja di dua dari empat dunia. Masih ada tiga pertanyaan lain untuk diperiksa.',
    },
    tepat: 'Tebakanmu tepat.',
    meleset: 'Lihat keempat dunia.',
    jenisTakDiketahui: 'jenis tidak diketahui',
    warga: 'Warga pulau',
    jalanKiri: 'jalan kiri',
    jalanKanan: 'jalan kanan',
    desaAtauHutan: 'desa atau hutan?',
    aturanPakai: 'Aturan: kalau jawabannya “ya”, ambil jalan kiri; kalau “tidak”, ambil jalan kanan.',
    barisJujur: 'Jujur',
    barisPembual: 'Pembual',
    desaKiri: 'desa di kiri',
    desaKanan: 'desa di kanan',
    isiPertanyaan: 'isi',
    isiBenar: 'benar',
    isiSalah: 'salah',
    jawaban: 'jawab',
    ya: 'ya',
    tidak: 'tidak',
    menunjukDesa: 'menunjuk desa',
    menunjukHutan: 'menunjuk hutan',
    tanpaArah: 'tidak memberi arah',
    dibalik: 'dibalik',
    sesuaiSasaran: 'sesuai sasaran',
    tidakSesuai: 'tidak sesuai sasaran',
    pertanyaan: {
      q1: 'Apakah jalan kiri menuju desa?',
      q2: 'Apakah kamu jujur?',
      q3: 'Apakah “kamu jujur” sejenis dengan “jalan kiri menuju desa”?',
      q4: 'Kalau aku bertanya “Apakah jalan kiri menuju desa?”, apakah kamu akan menjawab “ya”?',
    },
    keteranganSejenis: 'sejenis = sama-sama benar atau sama-sama salah',
    tanya: 'Tanyakan',
    kembarQ3: '= pertanyaan 3',
    hasilSebagian: 'Menunjuk desa di {k} dari 4 dunia.',
    hasilSemua: 'Menunjuk desa di keempat dunia.',
    hasilTetap: 'Jawaban sama di semua dunia: tidak memberi tahu apa-apa.',
    aria: 'Jawaban di empat dunia: Jujur dan desa di kiri, {j1}. Jujur dan desa di kanan, {j2}. Pembual dan desa di kiri, {j3}. Pembual dan desa di kanan, {j4}. {hasil}',
    tahap: {
      keKanan: {
        prompt: 'Kali ini kamu ingin jawaban “ya” berarti desa ada di jalan kanan. Susun pertanyaannya dari ubin, lalu periksa.',
        sasaran: tidak(atom('kiri')),
        pesanBenar: 'Tepat. Di keempat dunia, “ya” berarti desa di kanan.',
        kebalikan: 'Pertanyaan ini bekerja sempurna, tapi untuk jalan kiri: “ya” berarti kiri. Ubah satu bagian dengan ubin “tidak”.',
        tetap: 'Semua dunia menjawab sama, jadi jawabannya tidak memberi tahu arah, seperti “Apakah kamu jujur?”.',
        sebagian: 'Menunjuk ke kanan dengan benar di {k} dari 4 dunia. Lihat dunia bertanda ✗: apa yang berbeda di sana?',
        samaPeraga: 'Semua dunia menjawab sama, jadi jawabannya tidak memberi tahu arah, seperti “Apakah kamu jujur?”.',
        petunjuk: 'Pertanyaan ketiga di peraga bekerja untuk kiri. Apa yang harus dibalik supaya bekerja untuk kanan?',
        tepatLabel: 'ya = desa di kanan',
      },
      siapaKamu: {
        prompt: 'Sekarang desanya tidak penting. Kamu ingin tahu jenis penjawab: “ya” berarti ia jujur, “tidak” berarti ia pembual. Susun pertanyaannya.',
        sasaran: atom('jujur'),
        pesanBenar: 'Tepat. Isi pertanyaanmu selalu benar, jadi yang jujur menjawab “ya” dan pembual menjawab “tidak”.',
        kebalikan: 'Hampir! Isi pertanyaanmu selalu salah, jadi yang jujur menjawab “tidak” dan pembual menjawab “ya”. Kamu butuh kebalikannya.',
        tetap: 'Semua dunia menjawab sama, jadi jawabannya tidak memberi tahu jenis penjawab.',
        sebagian: 'Menunjuk jenis penjawab dengan benar di {k} dari 4 dunia. Lihat dunia bertanda ✗: apa yang berbeda di sana?',
        samaPeraga: 'Peraga tadi sudah menunjukkan: semua warga menjawab “ya” untuk ini.',
        petunjuk: 'Tanyakan sesuatu yang pasti benar, apa pun dunianya. Jujur akan menjawab ya; pembual?',
        tepatLabel: 'ya = penjawab jujur',
      },
    },
  },

  sesudahPeraga: [
    'Pertanyaan langsung hanya bisa dipercaya kalau penjawabnya jujur, dan justru itu yang tidak kamu ketahui. “Apakah kamu jujur?” lebih buruk lagi: semua warga menjawab ya, seperti Dewi di #1 yang bisa berkata “aku jujur” apa pun jenisnya.',
    'Pertanyaan ketiga bekerja di keempat dunia. Kuncinya kata sejenis dari #11, kini dipakai untuk dua kalimat: sama-sama benar atau sama-sama salah. Di dunia pembual, isi pertanyaan itu ikut terbalik, lalu pembual membalik jawabannya sekali lagi. Dua kali dibalik sama dengan tidak dibalik. Pertanyaan keempat, yang terdengar seperti teka-teki di dalam teka-teki, ternyata setara dengan yang ketiga (#23): keduanya dijawab sama di setiap dunia.',
    'Yang baru di sini adalah arahnya. Kamu tidak mencari dunia yang benar. Kamu merancang satu pertanyaan, lalu mengujinya di semua dunia sekaligus: jenis penjawab × arah desa, dunia berlapis dari #20.',
  ],

  latihan: [
    { kind: 'khusus', id: 'jp30-ke-kanan', judul: 'Satu: pertanyaan untuk jalan kanan' },
    { kind: 'khusus', id: 'jp30-siapa-kamu', judul: 'Dua: siapa kamu?' },
    {
      kind: 'pg',
      id: 'jp30-kenapa-sejenis',
      judul: 'Tiga: kenapa “sejenis” bekerja?',
      prompt: 'Kenapa pertanyaan dengan “sejenis” tetap bekerja walaupun penjawabnya pembual?',
      opsi: [
        {
          id: 'tak-bisa-bohong',
          teks: 'Pembual tidak bisa berbohong tentang kalimat yang memakai “sejenis”.',
          benar: false,
          umpanBalik: 'Pembual tetap berbohong tentang apa pun. Lihat dunia Pembual di peraga: jawabannya memang terbalik dari isi pertanyaan.',
        },
        { id: 'dua-kali', teks: 'Di dunia pembual, isi pertanyaannya ikut terbalik, lalu pembual membalik jawabannya sekali lagi.', benar: true },
        {
          id: 'bingung',
          teks: 'Pertanyaannya panjang, jadi pembual bingung dan menjawab jujur.',
          benar: false,
          umpanBalik: 'Warga pulau tidak pernah bingung; aturannya mesin. Yang terjadi adalah dua pembalikan yang saling meniadakan.',
        },
        {
          id: 'selalu-tidak',
          teks: 'Pembual selalu menjawab “tidak”.',
          benar: false,
          umpanBalik: 'Lihat pertanyaan 1: pembual menjawab “ya” di satu dunia dan “tidak” di dunia lain. Jawabannya bergantung pada isi pertanyaan.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'jp30-jujur-dan-kiri',
      judul: 'Empat: usul seseorang',
      prompt: 'Seseorang mengusulkan: “Apakah kamu jujur dan jalan kiri menuju desa?” Di dunia mana pertanyaan ini menyesatkan?',
      opsi: [
        {
          id: 'tidak-ada',
          teks: 'Tidak di mana pun; pertanyaan ini bekerja.',
          benar: false,
          umpanBalik: 'Coba dunia pembual dengan desa di kanan. Isi pertanyaannya salah (ia tidak jujur), jadi pembual menjawab “ya”, dan “ya” membawamu ke kiri, ke hutan.',
        },
        { id: 'p-kanan', teks: 'Hanya di dunia: penjawab pembual, desa di kanan.', benar: true },
        {
          id: 'semua-p',
          teks: 'Di semua dunia yang penjawabnya pembual.',
          benar: false,
          umpanBalik: 'Di dunia pembual, isi pertanyaan selalu salah, jadi jawabannya selalu “ya”. Itu kebetulan benar saat desa di kiri.',
        },
        {
          id: 'semua-kanan',
          teks: 'Di semua dunia yang desanya di kanan.',
          benar: false,
          umpanBalik: 'Kalau penjawabnya jujur dan desa di kanan, isinya salah dan ia menjawab “tidak”: benar, ke kanan.',
        },
      ],
    },
  ],

  explanation:
    'Merancang lalu menguji di semua dunia adalah kebiasaan yang kamu pakai sampai akhir unit ini. Pertanyaan yang bagus tidak bergantung pada keberuntungan: ia bekerja di setiap dunia yang mungkin. Lesson berikutnya membawa masalah yang mirip: teka-teki yang bocor, dan satu kalimat yang bisa menambalnya.',

  /** Tebakan "tidak bisa dipercaya, tergantung jenis penjawab" (06 #30 cek judul). */
  jawabanTebakan: ['sejenis', 'tergantung', 'dipercaya', 'tidak bisa'],
} as const satisfies KontenLessonLogika

export type KontenJP30 = typeof lessonJP30
