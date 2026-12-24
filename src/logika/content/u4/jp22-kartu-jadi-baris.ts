import { atom, dan, syss } from '../../lib/formula.js'
import type { KontenLessonLogika } from '../../lib/konten-tipe.js'

/**
 * Lesson #22 (log.JP22) "Kartu Menjadi Baris" (05 #22). Kartu dunia
 * teka-teki Cici–Dodi–Euis (#5, panggilan balik `u1.cici-dodi-euis`)
 * meluncur menjadi baris tabel; kolom ucapan diisi mesin.
 *
 * Penyimpangan: Yanti (naskah L1) diganti Indah karena Yanti dipakai
 * Unit 1 (#4). Teks dengan `{kunci}` diisi komponen.
 */

/** Syarat ucapan Gede (L1): Gede jujur ⇔ Indah dan Ruth jujur. Dipakai juga oleh EN. */
export const SYARAT_GEDE = syss(atom('gede'), dan(atom('indah'), atom('ruth')))

const BARIS = ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8'] as const
/** Umpan balik yang sama untuk setiap golongan salah satu butir cocok. */
export const salahSemua = (kunci: string, teks: string): Readonly<Record<string, string>> => Object.fromEntries(BARIS.filter((b) => b !== kunci).map((b) => [b, teks]))

const HINT_L3 = 'Mulai dari orang pertama: Jujur berarti baris 1–4, Pembual berarti 5–8. Lalu orang kedua membagi lagi menjadi dua.'

export const lessonJP22 = {
  node: 'log.JP22',
  title: 'Kartu Menjadi Baris',
  judulLatihan: 'Latihan: Membaca Baris',
  description: 'Delapan kartu yang sudah kamu kenal, disusun ulang.',
  pengait: 'Ingat teka-teki Cici, Dodi, dan Euis? Delapan kartunya kembali. Kali ini kartu-kartu itu tidak akan jatuh dulu. Mereka akan berbaris.',

  ucapan: {
    cici: 'Dodi pembual.',
    dodi: 'Cici dan Euis sejenis.',
    euis: 'Dodi jujur.',
  },

  peraga: {
    label: 'Peraga: Kartu Menjadi Baris',
    tebakTanya:
      'Dari #5 kamu tahu jawabannya: Cici Jujur, Dodi Pembual, Euis Pembual. Kalau kartu disusun dalam urutan baku, baris ke berapa yang akan bertahan?',
    opsiTebakan: [
      { id: '1', teks: 'Baris 1' },
      { id: '4', teks: 'Baris 4' },
      { id: '5', teks: 'Baris 5' },
      { id: '8', teks: 'Baris 8' },
    ],
    umpanBalikTebakan: {
      '1': 'Baris 1 adalah dunia “semua Jujur”. Urutan baku dimulai dari situ, lalu orang terakhir berganti paling cepat.',
      '4': 'Tepat. Separuh atas karena Cici Jujur, lalu baris terakhir di separuh itu karena Dodi dan Euis sama-sama Pembual.',
      '5': 'Baris 5 adalah baris pertama tempat Cici menjadi Pembual. Cici kita Jujur, jadi barisnya di separuh atas.',
      '8': 'Baris 8 adalah “semua Pembual”. Di jawaban kita, Cici Jujur.',
    },
    tepat: 'Tebakanmu tepat.',
    meleset: 'Tebakanmu meleset.',
    dariLima: 'teka-teki dari #5',
    pemicu: 'Urutan kartunya urutan baku dari #4: orang pertama berganti paling lambat.',
    tombolSusun: 'Susun kartu menjadi baris',
    ketukKolom: 'Ketuk kepala kolom ucapan untuk mengisinya dari atas ke bawah.',
    kolomUcapan: 'ucapan {nama}',
    kolomBertahan: 'bertahan?',
    bertahan: 'bertahan',
    jatuh: 'jatuh',
    labelTabel: 'Tabel delapan dunia Cici, Dodi, Euis',
    labelKartu: 'Kartu {n}: {isi}',
    ariaBaris: 'Kartu disusun menjadi 8 baris.',
    ariaKolom: 'Kolom ucapan {nama} diisi: cocok di baris {baris}.',
    ariaSelesai: 'Hanya baris {baris} yang cocok di ketiga kolom: {dunia}.',
    namaBanner: 'Kamu baru saja membaca tabel kebenaran.',
    badanBanner: 'Kamu tidak mengisinya: kartu-kartunya yang berbaris.',
    dan: 'dan',
  },

  sesudahPeraga: [
    'Kartu-kartu dunia yang kamu pakai sejak #4 ternyata baris-baris sebuah tabel. Urutan bakunya (orang pertama berganti paling lambat) membuat setiap dunia punya nomor baris yang tetap. Karena itu jawaban teka-teki ini bisa ditebak letaknya tanpa melihat: baris 4.',
    'Setiap ucapan menjadi satu kolom ✓ dan ✗. Baris yang bertahan adalah baris yang semua kolomnya ✓. Itulah alat penyaring dari #5, ditulis ke samping, bukan ke bawah.',
    'Susunan seperti ini disebut tabel kebenaran. Orang biasanya belajar mengisinya baris demi baris. Kamu sudah membacanya berkali-kali sejak Unit 1, setiap kali sebuah kartu jatuh atau bertahan, tanpa pernah mengisinya. Mulai lesson ini, tabel itu menjadi alat untuk bertanya hal baru: kapan dua kalimat sebenarnya sama?',
  ],

  latihan: [
    {
      kind: 'pilih-dunia',
      id: 'jp22-gede',
      judul: 'Satu: ketuk barisnya',
      prompt: 'Gede berkata, “Indah dan Ruth dua-duanya jujur.” Ketuk semua baris tempat ucapan Gede cocok dengan topinya.',
      ruang: { atom: ['gede', 'indah', 'ruth'], tampil: 'baris' },
      formula: SYARAT_GEDE,
      umpanBalikKartu: {
        JJP: 'Baris “{kartu}”: Gede Jujur tapi kalimatnya salah, karena salah satu dari Indah atau Ruth Pembual (“dan” dari #9).',
        JPJ: 'Baris “{kartu}”: Gede Jujur tapi kalimatnya salah, karena salah satu dari Indah atau Ruth Pembual (“dan” dari #9).',
        JPP: 'Baris “{kartu}”: Gede Jujur tapi kalimatnya salah, karena salah satu dari Indah atau Ruth Pembual (“dan” dari #9).',
        PJJ: 'Baris “{kartu}”: Gede Pembual tapi kalimatnya benar. Pembual tidak boleh berkata benar.',
        JJJ: 'Ada baris yang terlewat: “{kartu}”. Di sana Gede Jujur dan kalimatnya benar, jadi cocok.',
        PJP: 'Baris tempat Gede Jujur dan kalimatnya benar memang cocok. Tapi Pembual juga cocok, asalkan kalimatnya salah. Cari baris tempat Gede Pembual dan Indah atau Ruth Pembual.',
        PPJ: 'Baris tempat Gede Jujur dan kalimatnya benar memang cocok. Tapi Pembual juga cocok, asalkan kalimatnya salah. Cari baris tempat Gede Pembual dan Indah atau Ruth Pembual.',
        PPP: 'Baris tempat Gede Jujur dan kalimatnya benar memang cocok. Tapi Pembual juga cocok, asalkan kalimatnya salah. Cari baris tempat Gede Pembual dan Indah atau Ruth Pembual.',
      },
      petunjuk: 'Periksa baris satu per satu: di baris tempat Gede Jujur kalimatnya harus benar, di baris tempat Gede Pembual kalimatnya harus salah.',
    },
    {
      kind: 'angka',
      id: 'jp22-tanpa-melihat',
      judul: 'Dua: tanpa melihat',
      prompt: 'Tabel untuk empat orang punya 16 baris, dalam urutan baku. Di baris ke berapa isinya J, P, P, J (orang pertama sampai keempat)?',
      kunci: 7,
      umpanBalik: {
        '10': 'Baris 10 berisi P, J, J, P: setiap topi terbalik. Di urutan baku, Jujur selalu datang lebih dulu, jadi orang pertama yang Jujur berarti separuh atas (1–8).',
        '6': 'Hampir. Hitung ulang dari baris 1 (JJJJ) dan ingat, baris pertama bernomor 1, bukan 0.',
      },
      umpanBalikLain: 'Orang pertama Jujur, jadi barisnya di separuh atas (1–8). Orang kedua Pembual, jadi di seperempat kedua (5–8). Lanjutkan.',
    },
    {
      kind: 'cocok',
      id: 'jp22-kartu-ke-baris',
      judul: 'Tiga: kartu ke baris',
      prompt: 'Tabel tiga orang, urutan baku. Pasangkan setiap kartu dengan nomor barisnya.',
      golongan: [
        { id: 'b1', teks: 'baris 1' },
        { id: 'b2', teks: 'baris 2' },
        { id: 'b3', teks: 'baris 3' },
        { id: 'b4', teks: 'baris 4' },
        { id: 'b5', teks: 'baris 5' },
        { id: 'b6', teks: 'baris 6' },
        { id: 'b7', teks: 'baris 7' },
        { id: 'b8', teks: 'baris 8' },
      ],
      butir: [
        { id: 'jjp', teks: 'Kartu J-J-P', kunci: 'b2', umpanBalik: salahSemua('b2', HINT_L3) },
        { id: 'pjj', teks: 'Kartu P-J-J', kunci: 'b5', umpanBalik: salahSemua('b5', HINT_L3) },
        { id: 'jpj', teks: 'Kartu J-P-J', kunci: 'b3', umpanBalik: salahSemua('b3', HINT_L3) },
        { id: 'ppp', teks: 'Kartu P-P-P', kunci: 'b8', umpanBalik: salahSemua('b8', HINT_L3) },
      ],
    },
  ],

  explanation:
    'Tabel kebenaran bukan benda baru. Ia adalah kartu-kartu dunia yang berbaris dalam urutan yang tidak bisa terlewat, dengan satu kolom untuk setiap kalimat. Sekarang tabel itu bisa dipakai untuk membandingkan. Di lesson berikutnya dua kalimat yang bunyinya mirip diletakkan bersebelahan. Apakah keduanya menjatuhkan kartu yang sama?',

  /** Tebakan peraga: baris 4 (05 #22, cek judul). */
  jawabanTebakan: ['4', 'empat', 'tabel kebenaran'],
} as const satisfies KontenLessonLogika

export type KontenJP22 = typeof lessonJP22
