import { atom, tidak, type Formula } from '../formula.js'
import { kursi, type Kisi, type PetunjukKisi } from '../kisi.js'
import { jujur, pembual } from '../pulau.js'
import { atomPelaku, atomSel, type Kasus } from '../ruang-dunia.js'
import type { EntriKasus, EntriKisi, EntriTekaTeki } from './tipe.js'

/**
 * Teka-teki Unit 3 "Para Detektif" (#15–#21), data dari 05 §0 dengan
 * nama final. Netral bahasa: id tokoh, id benda, petunjuk bertag. Teks
 * petunjuk dan label benda ada di konten (`teksPetunjuk`, `labelBenda`).
 *
 * Nama yang bentrok dengan Unit 1–2 (aturan nama: unit belakang mengalah)
 * diganti; solusi tidak bergantung nama, tes registri memeriksa ulang:
 *   intan → yasmin (#17), bonar → togar, made → nengah, rosa → juwita
 *   (#15 L1), tiur → riris (#16 L1), danu → daud, elsa → sabrina (#17 L2),
 *   lukas → kemal, wawan → halim (#19 L1), johan → darma (#20 L1).
 *
 * Latihan #18 memakai versi cadangan yang isomorfik dengan peraga
 * (keputusan pemimpin 05 butir 1), bukan versi tiga kalau–maka.
 */
const bukan = (orang: string, benda: readonly string[]): PetunjukKisi => ({ jenis: 'bukan', orang, benda })
const salahSatu = (orang: string, benda: readonly string[]): PetunjukKisi => ({ jenis: 'salahSatu', orang, benda })
const jikaK = (a: readonly [string, string], m: readonly [string, string]): PetunjukKisi => ({
  jenis: 'jika',
  syarat: { orang: a[0], benda: a[1] },
  akibat: { orang: m[0], benda: m[1] },
})
const K = (id: string, orang: readonly string[], benda: readonly string[], petunjuk: readonly PetunjukKisi[]): Kisi => ({ id, orang, benda, petunjuk })
const pel = (x: string): Formula => atom(atomPelaku(x))
const sel = (o: string, b: string): Formula => atom(atomSel(o, b))

/* ---------- #15 Di Angkringan ---------- */

export const ANGKRINGAN: EntriKisi = {
  kisi: K('u3.angkringan', ['sekar', 'yosef', 'zahra'], ['esteh', 'kopi', 'jahe'], [bukan('sekar', ['kopi']), bukan('yosef', ['esteh', 'kopi'])]),
  harapan: 'tunggal',
  solusi: { sekar: 'esteh', yosef: 'jahe', zahra: 'kopi' },
  tanpaTiap: [2, 4],
  langkahLangsung: 'selesai',
}

export const LATIHAN_15: EntriKisi = {
  kisi: K('u3.latihan-15-angkringan', ['togar', 'nengah', 'juwita'], ['nasi', 'sate', 'tempe'], [
    bukan('togar', ['sate']),
    salahSatu('nengah', ['tempe', 'nasi']),
    salahSatu('togar', ['tempe', 'sate']),
  ]),
  harapan: 'tunggal',
  solusi: { togar: 'tempe', nengah: 'nasi', juwita: 'sate' },
  tanpaTiap: [3, 2, 2],
  langkahLangsung: 'selesai',
}

/* ---------- #16 Kisi Silang ---------- */

export const WARUNG: EntriKisi = {
  kisi: K('u3.warung', ['ayu', 'bima', 'lina', 'rudi'], ['bakso', 'sate', 'soto', 'gado'], [
    salahSatu('bima', ['sate', 'gado']),
    bukan('ayu', ['sate']),
    bukan('ayu', ['gado', 'soto']),
    bukan('lina', ['sate', 'soto']),
  ]),
  harapan: 'tunggal',
  solusi: { ayu: 'bakso', bima: 'sate', lina: 'gado', rudi: 'soto' },
  tanpaTiap: [2, 2, 5, 4],
  langkahLangsung: 'selesai',
}

export const LATIHAN_16: EntriKisi = {
  kisi: K('u3.latihan-16-jajanan', ['hendrik', 'nurul', 'panji', 'riris'], ['klepon', 'lemper', 'onde', 'serabi'], [
    bukan('panji', ['lemper', 'onde']),
    salahSatu('hendrik', ['klepon', 'onde']),
    bukan('nurul', ['serabi']),
    bukan('nurul', ['onde', 'lemper']),
  ]),
  harapan: 'tunggal',
  solusi: { hendrik: 'onde', nurul: 'klepon', panji: 'serabi', riris: 'lemper' },
  tanpaTiap: [2, 2, 2, 5],
  langkahLangsung: 'selesai',
}

/* ---------- #17 Bangku Berderet ---------- */

export const BANGKU: EntriKisi = {
  kisi: K('u3.bangku', ['bayu', 'yasmin', 'ketut', 'mei'], kursi(4), [
    { jenis: 'tidakBersebelahan', a: 'mei', b: 'yasmin' },
    { jenis: 'diUjung', orang: 'bayu' },
    { jenis: 'tepatKanan', a: 'bayu', b: 'mei' },
  ]),
  harapan: 'tunggal',
  solusi: { bayu: '4', yasmin: '1', ketut: '2', mei: '3' },
  tanpaTiap: [2, 4, 4],
  langkahLangsung: 'selesai',
}

export const LATIHAN_17: EntriKisi = {
  kisi: K('u3.latihan-17-bangku-lima', ['daud', 'sabrina', 'hamzah', 'oktavia', 'yohanes'], kursi(5), [
    bukan('sabrina', ['4']),
    { jenis: 'tepatKanan', a: 'daud', b: 'oktavia' },
    { jenis: 'diUjung', orang: 'oktavia' },
    { jenis: 'bersebelahan', a: 'daud', b: 'hamzah' },
  ]),
  harapan: 'tunggal',
  solusi: { daud: '2', sabrina: '5', hamzah: '3', oktavia: '1', yohanes: '4' },
  tanpaTiap: [2, 18, 5, 4],
  langkahLangsung: 'selesai',
}

/* ---------- #18 Layangan Empat Warna ---------- */

export const LAYANGAN: EntriKisi = {
  kisi: K('u3.layangan', ['ayu', 'bima', 'lina', 'rudi'], ['biru', 'hijau', 'kuning', 'merah'], [
    bukan('bima', ['biru', 'merah']),
    salahSatu('ayu', ['kuning', 'hijau']),
    jikaK(['ayu', 'kuning'], ['lina', 'merah']),
    jikaK(['lina', 'merah'], ['rudi', 'hijau']),
  ]),
  harapan: 'tunggal',
  solusi: { ayu: 'hijau', bima: 'kuning', lina: 'biru', rudi: 'merah' },
  tanpaTiap: [5, 8, 2, 3],
  langkahLangsung: 'macet',
  andaikanRuntuh: [{ orang: 'ayu', benda: 'kuning' }],
}

/** Versi cadangan isomorfik (05 "Yang perlu diputuskan" butir 1, keputusan pemimpin butir 1). */
export const LATIHAN_18: EntriKisi = {
  kisi: K('u3.latihan-18-kebun', ['arum', 'benny', 'laila', 'petrus'], ['cabai', 'tomat', 'terong', 'kangkung'], [
    bukan('laila', ['cabai', 'kangkung']),
    salahSatu('petrus', ['tomat', 'terong']),
    jikaK(['petrus', 'terong'], ['arum', 'cabai']),
    jikaK(['arum', 'cabai'], ['benny', 'tomat']),
  ]),
  harapan: 'tunggal',
  solusi: { arum: 'kangkung', benny: 'cabai', laila: 'terong', petrus: 'tomat' },
  tanpaTiap: [5, 8, 2, 3],
  langkahLangsung: 'macet',
  andaikanRuntuh: [
    { orang: 'petrus', benda: 'terong' },
    { orang: 'benny', benda: 'tomat' },
  ],
}

/* ---------- #19 Siapa yang Menghabiskan Kue? ---------- */

const KUE_KASUS: Kasus = {
  id: 'u3.kue',
  tersangka: ['dinda', 'melati', 'vina'],
  ucapan: [
    { tokoh: 'dinda', isi: pel('melati') },
    { tokoh: 'melati', isi: tidak(pel('melati')) },
    { tokoh: 'vina', isi: tidak(pel('vina')) },
  ],
  aturan: [{ jenis: 'banyakBenar', n: 1 }],
}

export const KUE: EntriKasus = { kasus: KUE_KASUS, harapan: 'tunggal', solusi: ['vina'], total: 3 }

export const LATIHAN_19: EntriKasus = {
  kasus: {
    id: 'u3.latihan-19-kandang',
    tersangka: ['butet', 'kemal', 'rahma', 'halim'],
    ucapan: [
      { tokoh: 'butet', isi: tidak(pel('butet')) },
      { tokoh: 'kemal', isi: pel('butet') },
      { tokoh: 'rahma', isi: pel('kemal') },
      { tokoh: 'halim', isi: tidak(pel('rahma')) },
    ],
    aturan: [{ jenis: 'banyakBenar', n: 1 }],
  },
  harapan: 'tunggal',
  solusi: ['rahma'],
  total: 4,
}

/* ---------- #20 Pot yang Pecah ---------- */

export const POT: EntriKasus = {
  kasus: {
    id: 'u3.pot',
    tersangka: ['agus', 'nyoman', 'siti'],
    tokoh: ['agus', 'nyoman', 'siti'],
    ucapan: [
      { tokoh: 'agus', isi: tidak(pel('agus')) },
      { tokoh: 'nyoman', isi: pel('siti') },
      { tokoh: 'siti', isi: jujur('agus') },
    ],
    aturan: [{ jenis: 'tepatSatuPembual' }],
  },
  harapan: 'tunggal',
  solusi: ['nyoman/TFT'],
  total: 24,
  tanpaTiapUcapan: [2, 2, 2],
  tanpaAturan: 3,
}

export const LATIHAN_20: EntriKasus = {
  kasus: {
    id: 'u3.latihan-20-susu',
    tersangka: ['ita', 'darma', 'kurnia'],
    tokoh: ['ita', 'darma', 'kurnia'],
    ucapan: [
      { tokoh: 'ita', isi: tidak(pel('kurnia')) },
      { tokoh: 'darma', isi: pel('kurnia') },
      { tokoh: 'kurnia', isi: pembual('darma') },
    ],
    aturan: [{ jenis: 'banyakPembual', n: 2 }],
  },
  harapan: 'tunggal',
  solusi: ['kurnia/FTF'],
  total: 24,
  tanpaTiapUcapan: [3, 2, 3],
  tanpaAturan: 3,
}

/* ---------- #21 Kasus Pasar Malam ---------- */

export const PASAR_MALAM: EntriKasus = {
  kasus: {
    id: 'u3.pasar-malam',
    kisi: { orang: ['asep', 'ilham', 'yoga'], benda: ['balon', 'kerupuk', 'jagung'] },
    tokoh: ['asep', 'ilham', 'yoga'],
    ucapan: [
      { tokoh: 'asep', isi: tidak(sel('asep', 'balon')) },
      { tokoh: 'ilham', isi: sel('yoga', 'kerupuk') },
      { tokoh: 'yoga', isi: sel('asep', 'jagung') },
    ],
    aturan: [{ jenis: 'tepatSatuPembual' }],
  },
  harapan: 'tunggal',
  solusi: ['jagung|kerupuk|balon/TFT'],
  total: 48,
  tanpaTiapUcapan: [3, 4, 5],
  tanpaAturan: 6,
}

export const LATIHAN_21: EntriKasus = {
  kasus: {
    id: 'u3.latihan-21-warung-tenda',
    kisi: { orang: ['fadil', 'ningsih', 'sammy'], benda: ['nasgor', 'bakmi', 'pecel'] },
    tokoh: ['fadil', 'ningsih', 'sammy'],
    ucapan: [
      { tokoh: 'fadil', isi: tidak(sel('fadil', 'nasgor')) },
      { tokoh: 'ningsih', isi: sel('ningsih', 'nasgor') },
      { tokoh: 'sammy', isi: tidak(sel('ningsih', 'bakmi')) },
    ],
    aturan: [{ jenis: 'tepatSatuPembual' }],
  },
  harapan: 'tunggal',
  solusi: ['bakmi|pecel|nasgor/TFT'],
  total: 48,
  tanpaTiapUcapan: [4, 5, 4],
  tanpaAturan: 6,
}

/** Teka-teki jujur–pembual murni Unit 3: tidak ada (pulau #20–#21 adalah kasus berlapis). */
export const TEKA_TEKI: readonly EntriTekaTeki[] = []

export const KISI: readonly EntriKisi[] = [ANGKRINGAN, LATIHAN_15, WARUNG, LATIHAN_16, BANGKU, LATIHAN_17, LAYANGAN, LATIHAN_18]

export const KASUS: readonly EntriKasus[] = [KUE, LATIHAN_19, POT, LATIHAN_20, PASAR_MALAM, LATIHAN_21]

/** Ayu, Bima, Lina, Rudi kembali di #18 (kelanjutan #16, 01 §6). */
export const KELANJUTAN: readonly (readonly string[])[] = [['u3.warung', 'u3.layangan']]

export const PANGGILAN_BALIK: readonly string[] = []

export const TOKOH_PANGGILAN_BALIK: readonly string[] = []
