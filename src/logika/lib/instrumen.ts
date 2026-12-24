import type { Instrumen as InstrumenInti } from '../../inti/lib/latihan.js'
import type { OpsiTebakan } from './konten-tipe.js'
import type { Formula } from './formula.js'
import type { KonteksKalimat, Ubin } from './kalimat.js'
import type { PetunjukKisi } from './kisi.js'
import type { AturanKasus } from './ruang-dunia.js'

/**
 * Union instrumen logika (02 §D.1, §D.3). Inti tidak tahu instrumen ini:
 * lesson mengubahnya menjadi tahap `khusus` lewat `latihanBergerbang()`
 * (components/bersama/instrumen/RenderInstrumen.tsx), dan setiap `kind`
 * dirender komponen bernama sama (`instrumen/<kind>.tsx`).
 *
 * Semua instrumen dinilai EKSAK oleh fungsi murni di `lib/periksa/`.
 * Data mesin (id teka-teki, formula, sasaran, ubin) memakai kunci tetap
 * (`bahasa-logika.ts`), sehingga EN tidak bisa mengubahnya.
 */
interface Dasar {
  readonly id: string
  readonly judul: string
  readonly prompt: string
  /** Petunjuk alat sesudah 3 kali meleset (02 §D.2). Bukan jawaban. */
  readonly petunjuk?: string
}

/** Parafrasa ucapan per tokoh (bila tidak memakai kalimat render). Diuji terbaca balik. */
type ParafrasaUcapan = Readonly<Record<string, string>>

export type SasaranKalimat =
  /**
   * dunia yang harus dibenarkan kalimat, tidak lebih dan tidak kurang. Kode
   * 'JP…' atau 'TF…' urut `atom` (bawaan: `tokoh` instrumen), mis. ['JP'] (#14 L1).
   */
  | { readonly dunia: readonly string[]; readonly atom?: readonly string[] }
  | { readonly setaraDengan: Formula }
  /**
   * kalimat diucapkan `tokoh` di teka-teki itu, hasilnya harus tepat satu jawaban.
   * mode 'tambah' (default, #31): `tokoh` belum berucap (diam atau warga baru);
   * mode 'ganti' (#32 L4): ucapan lama `tokoh` dicoret dan diganti kalimat baru.
   */
  | { readonly tunggalUntuk: { readonly tekaTeki: string; readonly tokoh: string; readonly mode?: 'tambah' | 'ganti' } }
  /**
   * pertanyaan ya/tidak (#30, 06 §0.3): penjawab jujur menjawab "ya" ⇔ isi
   * benar, pembual sebaliknya, jadi "ya" ⇔ syss(penjawab, Q). Benar bila di
   * setiap dunia atas `ruang`, "ya" ⇔ `sasaran` (Formula, mis. tidak(atom('kiri'))).
   */
  | { readonly jawabYaJika: { readonly sasaran: Formula; readonly penjawab: string; readonly ruang: readonly string[] } }

export type InstrumenLogika =
  | (Dasar & {
      readonly kind: 'susun-topi'
      readonly tekaTeki: string
      readonly ucapan?: ParafrasaUcapan
      /** pesan sesudah benar (bawaan: teks umum) */
      readonly pesanBenar?: string
    })
  | (Dasar & {
      readonly kind: 'tebak-sisa'
      readonly tekaTeki: string
      /** urutan tokoh yang ucapannya dilepas; 'pilih' = pelajar memilih (#7); default urutan ucapan */
      readonly urutan?: readonly string[] | 'pilih'
      readonly ucapan?: ParafrasaUcapan
    })
  | (Dasar & {
      readonly kind: 'pilih-dunia'
      /**
       * Ruang: valuasi atas `atom` (id tokoh atau atom lain), atau pasangan
       * kursi (#17 L1): dunia = (kursi orang[0], kursi orang[1]) di deret
       * `pasanganKursi` kursi, kunci 'i-j', tampil sebagai kisi n×n tanpa diagonal.
       */
      readonly ruang:
        | { readonly atom: readonly string[]; readonly tampil?: 'kartu' | 'baris' }
        | { readonly pasanganKursi: number; readonly orang: readonly [string, string] }
      /** pilih tepat dunia tempat formula ini benar … */
      readonly formula?: Formula
      /** … atau tepat dunia yang TIDAK ada di daftar ini (#4: kartu yang hilang; kode 'JPJ' atau 'TFT') … */
      readonly syarat?: { readonly hilangDari: readonly string[] }
      /** … atau (ruang pasangan kursi) tepat pasangan yang lolos petunjuk kisi ini */
      readonly petunjukKisi?: PetunjukKisi
      /** label atom bukan tokoh, per bahasa (mis. { hujan: 'hujan' }) */
      readonly labelAtom?: Readonly<Record<string, string>>
      /**
       * Umpan balik sesudah Periksa (menimpa bawaan). Placeholder: {kartu}
       * (dunia salah pertama); pasangan kursi juga {a} {b} {d} (jarak).
       */
      readonly umpanBalik?: { readonly salahPilih?: string; readonly terlewat?: string }
      /** umpan balik khusus bila kartu tertentu salah dipilih atau terlewat (kunci kode dunia, J/P atau T/F) */
      readonly umpanBalikKartu?: Readonly<Record<string, string>>
    })
  | (Dasar & {
      readonly kind: 'angka'
      readonly kunci: number
      readonly akhiran?: string
      /** umpan balik khusus untuk jawaban salah tertentu (kunci = bilangan sebagai teks, mis. '512'); lainnya memakai teks bawaan */
      readonly umpanBalik?: Readonly<Record<string, string>>
      /** umpan balik untuk jawaban salah lain (pengganti teks bawaan) */
      readonly umpanBalikLain?: string
    })
  | (Dasar & {
      readonly kind: 'susun-kalimat'
      /** palet ubin (kosakata tertutup); atau rujuk kosakata terdaftar lewat `kosakata` */
      readonly ubin?: readonly Ubin[]
      /** id kosakata di `kosakata/uN.ts` (palet + atomLain), mis. 'u5-persimpangan' */
      readonly kosakata?: string
      readonly tokoh: readonly string[]
      readonly pengucap?: string
      readonly atomLain?: KonteksKalimat['atomLain']
      readonly sasaran: SasaranKalimat
      /** umpan balik per alasan gagal (menimpa teks bawaan), mis. { 'tidak-tunggal': '…{n}…' } */
      readonly umpanBalik?: Readonly<Partial<Record<'dunia-beda' | 'tidak-setara' | 'tidak-tunggal' | 'jawaban-salah', string>>>
    })
  | (Dasar & {
      readonly kind: 'tulis-formula'
      readonly formula: Formula
      readonly atom: readonly string[]
      /**
       * (Tambahan Unit 4, opsional.) Umpan balik khusus untuk jawaban keliru
       * yang sudah diduga: dipakai bila jawaban pelajar setara dengan
       * `formula` entri (05 #27 L1–L3, #28 L1). Urutan = prioritas.
       */
      readonly umpanBalik?: readonly { readonly formula: Formula; readonly teks: string }[]
      /**
       * (Tambahan Unit 4, opsional.) Tokoh per atom (mis. { R: 'raka' }),
       * supaya dunia penyangkal dirender "Raka Jujur, Tika Pembual".
       */
      readonly tokohAtom?: Readonly<Record<string, string>>
    })
  | (Dasar & {
      readonly kind: 'isi-kisi'
      readonly kisi: string
      /** (aditif, Unit 3) teks petunjuk P1..Pn, urut `kisi.petunjuk`; tanpa ini kartu petunjuk tidak tampil */
      readonly teksPetunjuk?: readonly string[]
      /** (aditif, Unit 3) label benda per id (bawaan: id); tidak dipakai untuk kursi */
      readonly labelBenda?: Readonly<Record<string, string>>
      /** (aditif, Unit 3) tampilan: 'meja' L-13, 'kisi' L-14 (bawaan), 'bangku' L-15 */
      readonly mode?: 'meja' | 'kisi' | 'bangku'
      /** (aditif, Unit 3) pensil andaikan di kisi (#18): tanda pensil tidak ikut dinilai */
      readonly pensil?: true
    })
  | (Dasar & {
      readonly kind: 'pilih-pelaku'
      readonly kasus: string
      /**
       * Aturan pengganti untuk latihan "aturannya dibalik" (#19 L2), mis.
       * [{ jenis: 'banyakBenar', n: 2 }]. "tepat k benar" = banyakBenar,
       * "tepat k pembual" = banyakPembual.
       */
      readonly aturan?: readonly AturanKasus[]
      /** (aditif, Unit 3) teks ucapan per tokoh kasus (formula kasus memuat atom pelaku/kisi, jadi tidak di-render kalimat.ts) */
      readonly ucapan?: ParafrasaUcapan
      /** (aditif, Unit 3) label benda kasus kisi (#21) per id */
      readonly labelBenda?: Readonly<Record<string, string>>
    })
  | (Dasar & {
      readonly kind: 'tandai-pasti'
      readonly tekaTeki: string
      readonly keping: readonly Formula[]
      /** teks keping per indeks (bawaan: kalimat render) */
      readonly labelKeping?: readonly string[]
    })
  | (Dasar & {
      readonly kind: 'pilih-biang'
      readonly tekaTeki: string
      readonly mode: 'biang' | 'berlebih'
      /** label tombol jawaban himpunan kosong ("Tidak ada yang berlebih", #33 L3); tanpa ini tombolnya tidak ada */
      readonly kosong?: string
      /**
       * Umpan balik sesudah Periksa (opsional, tambahan Unit 5; tanpa ini
       * komponen memakai teks bawaan mesin). Kunci: id tokoh yang salah
       * ditandai; `salah` = templat untuk tanda salah lainnya; `kurang` =
       * tanda benar tapi belum semua; `kosong` = memilih tombol himpunan
       * kosong padahal sasarannya ada. Placeholder: {nama}, {n} (banyak
       * dunia bila ucapan itu dihapus sendirian).
       */
      readonly umpanBalik?: Readonly<Record<string, string>>
      /** Pesan sesudah benar (opsional; tanpa ini teks bawaan). */
      readonly pesanBenar?: string
    })
  | (Dasar & { readonly kind: 'rancang-teka-teki'; readonly syarat: { readonly minTokoh: number; readonly rapi?: boolean }; readonly tokoh: readonly string[] })

export type KindLogika = InstrumenLogika['kind']

export const KIND_LOGIKA = [
  'susun-topi',
  'tebak-sisa',
  'pilih-dunia',
  'angka',
  'susun-kalimat',
  'tulis-formula',
  'isi-kisi',
  'pilih-pelaku',
  'tandai-pasti',
  'pilih-biang',
  'rancang-teka-teki',
] as const satisfies readonly KindLogika[]

/** Tahap latihan lesson logika: instrumen inti (pg, cocok, bebas, khusus) atau logika. */
export type InstrumenLesson = Exclude<InstrumenInti, { readonly kind: 'num-satuan' }> | InstrumenLogika

export const adalahLogika = (t: InstrumenLesson): t is InstrumenLogika => (KIND_LOGIKA as readonly string[]).includes(t.kind)

export type { OpsiTebakan }
