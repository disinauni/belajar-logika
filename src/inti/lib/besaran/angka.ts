import type { Lang } from '../bahasa.js'

/**
 * Pembaca angka untuk jawaban fisika (ditulis ulang dari
 * input-numerik-satuan/number-parser.ts, issue #102).
 *
 * Dua bug prototipe lama yang ditutup di sini:
 *  1. Regex `[\d.,]+` lama mundur satu karakter, sehingga `20` terbaca
 *     sebagai angka 2 dan satuan "0". Pembaca ini memakan tata bahasa
 *     angka SECARA SERAKAH dari depan; sisanya dikembalikan apa adanya
 *     sebagai teks satuan.
 *  2. `1.000` dibaca 1. Bentuk dengan SATU jenis pemisah yang diikuti
 *     tepat tiga digit ambigu lintas bahasa (seribu, atau satu koma nol),
 *     jadi hasilnya `ambigu` dan UI menanyakan maksud pelajar -- tidak
 *     pernah ditebak diam-diam.
 *
 * Konvensi per bahasa: `id` memakai koma desimal dan titik ribuan, `en`
 * kebalikannya. Bentuk dengan dua jenis pemisah (`1.000,5`, `1,000.5`)
 * tidak ambigu dan dibaca menurut urutannya, apa pun bahasanya.
 *
 * Notasi ilmiah: `3e8`, `3E-4`, `3×10^8`, `3x10^8`, `3*10^8`, `3·10⁸`,
 * `3 × 10 ^ -4`, dan `10^8` saja. Huruf `x` hanya dibaca sebagai kali bila
 * diikuti `10`; `2 x` (perbesaran) mengembalikan sisa "x".
 */
export type HasilAngka =
  | { readonly ok: true; readonly nilai: number; readonly angkaPenting: number; readonly sisa: string }
  | { readonly ok: false; readonly kode: 'angka-kosong' | 'angka-tak-terbaca' }
  | { readonly ok: 'ambigu'; readonly tafsiran: readonly [number, number]; readonly sisa: string }

const SUPERSKRIP: Readonly<Record<string, string>> = {
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+',
}

/** Minus Unicode, en dash, dan spasi aneh dari salinan PDF/HP dinormalkan. */
export function normalkanMasukan(raw: string): string {
  return raw
    .replace(/[−–‒﹣－]/g, '-')
    .replace(/[   ]/g, ' ')
    .trim()
}

/** Mantisa: digit berkelompok, pemisah . atau , atau spasi ribuan. */
const RE_MANTISA = /^(\d{1,3}(?:[ ]\d{3})+(?![\d])|\d+(?:[.,]\d+)*|[.,]\d+)/

function hitungAngkaPenting(digitSaja: string, adaDesimal: boolean): number {
  const tanpaNolDepan = digitSaja.replace(/^0+/, '')
  if (tanpaNolDepan.length === 0) return 1
  if (adaDesimal) return tanpaNolDepan.length
  // Nol di belakang bilangan bulat (1500) ambigu; dihitung minimal, memihak pelajar.
  const tanpaNolBelakang = tanpaNolDepan.replace(/0+$/, '')
  return Math.max(tanpaNolBelakang.length, 1)
}

interface Mantisa {
  readonly tafsiran: readonly [number, number] | readonly [number]
  readonly angkaPenting: number
}

function tafsirMantisa(teks: string, lang: Lang): Mantisa | null {
  if (/ /.test(teks)) {
    const digit = teks.replace(/ /g, '')
    return { tafsiran: [Number(digit)], angkaPenting: hitungAngkaPenting(digit, false) }
  }
  const titik = (teks.match(/\./g) ?? []).length
  const koma = (teks.match(/,/g) ?? []).length
  const desimalLokal = lang === 'id' ? ',' : '.'

  const baca = (desimal: string, ribuan: string): number | null => {
    const bagian = teks.split(desimal)
    if (bagian.length > 2) return null
    const bulat = bagian[0] ?? ''
    const kelompok = bulat.split(ribuan)
    if (kelompok.length > 1 && !kelompok.slice(1).every((k) => /^\d{3}$/.test(k))) return null
    if (kelompok.length > 1 && !/^\d{1,3}$/.test(kelompok[0] ?? '')) return null
    const s = kelompok.join('') + (bagian.length === 2 ? `.${bagian[1]}` : '')
    if (bagian.length === 2 && (bagian[1] ?? '').includes(ribuan)) return null
    const n = Number(s.startsWith('.') ? `0${s}` : s)
    return Number.isFinite(n) ? n : null
  }
  const ap = (desimal: string): number => {
    const [bulat = '', pecahan] = teks.split(desimal)
    const digit = bulat.replace(/[.,]/g, '') + (pecahan ?? '')
    return hitungAngkaPenting(digit, pecahan !== undefined)
  }

  if (titik === 0 && koma === 0) return { tafsiran: [Number(teks)], angkaPenting: hitungAngkaPenting(teks, false) }

  if (titik > 0 && koma > 0) {
    // Dua jenis pemisah: yang terakhir muncul adalah desimal.
    const desimal = teks.lastIndexOf('.') > teks.lastIndexOf(',') ? '.' : ','
    const ribuan = desimal === '.' ? ',' : '.'
    const n = baca(desimal, ribuan)
    return n === null ? null : { tafsiran: [n], angkaPenting: ap(desimal) }
  }

  // Satu jenis pemisah saja.
  const pemisah = titik > 0 ? '.' : ','
  const jumlah = titik > 0 ? titik : koma
  if (jumlah > 1) {
    // 1.000.000 -- hanya masuk akal sebagai pemisah ribuan.
    const n = baca(pemisah === '.' ? ',' : '.', pemisah)
    return n === null ? null : { tafsiran: [n], angkaPenting: ap(pemisah === '.' ? ',' : '.') }
  }
  const [kiri = '', kanan = ''] = teks.split(pemisah)
  const sebagaiDesimal = Number(`${kiri || '0'}.${kanan}`)
  const bisaRibuan = /^\d{1,3}$/.test(kiri) && /^\d{3}$/.test(kanan) && kiri !== '0'
  // Pemisah desimal bahasa lesson selalu desimal (2,500 di halaman ID = 2,5).
  // Pemisah ribuan bahasa lesson + tepat tiga digit ambigu: 1.000 di halaman
  // ID bisa seribu, bisa pula satu koma nol dari pelajar berkebiasaan EN.
  if (!bisaRibuan || pemisah === desimalLokal) return { tafsiran: [sebagaiDesimal], angkaPenting: ap(pemisah) }
  const sebagaiRibuan = Number(kiri + kanan)
  const pertama = sebagaiRibuan
  const kedua = sebagaiDesimal
  return { tafsiran: [pertama, kedua], angkaPenting: ap(pemisah) }
}

function bacaEksponen(teks: string): { readonly pangkat: number; readonly panjang: number } | null {
  // e/E langsung menempel pada mantisa: 3e8, 3E-4
  const e = /^[eE]([+-]?\d+)/.exec(teks)
  if (e) return { pangkat: Number(e[1]), panjang: e[0].length }
  // × 10 ^ n  atau  × 10ⁿ
  const kali = /^\s*[×xX*·]\s*10\s*(?:\^|\*\*)?\s*([+-]?\d+|[⁻⁺]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)/.exec(teks)
  if (kali) {
    const p = (kali[1] ?? '').replace(/./g, (c) => SUPERSKRIP[c] ?? c)
    return { pangkat: Number(p), panjang: kali[0].length }
  }
  return null
}

/**
 * Membaca angka dari depan `raw` (sudah atau belum dinormalkan) dan
 * mengembalikan sisanya sebagai teks satuan (di-trim).
 */
export function bacaAngka(raw: string, lang: Lang): HasilAngka {
  const s = normalkanMasukan(raw)
  if (s.length === 0) return { ok: false, kode: 'angka-kosong' }

  let i = 0
  let tanda = 1
  if (s[0] === '-' || s[0] === '+') {
    tanda = s[0] === '-' ? -1 : 1
    i = 1
    while (s[i] === ' ') i++
  }

  // "10^8" saja, tanpa mantisa.
  const pangkatSaja = /^10\s*(?:\^|\*\*)\s*([+-]?\d+)|^10([⁻⁺]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)/.exec(s.slice(i))
  if (pangkatSaja) {
    const p = (pangkatSaja[1] ?? pangkatSaja[2] ?? '').replace(/./g, (c) => SUPERSKRIP[c] ?? c)
    return { ok: true, nilai: tanda * 10 ** Number(p), angkaPenting: 1, sisa: s.slice(i + pangkatSaja[0].length).trim() }
  }

  const m = RE_MANTISA.exec(s.slice(i))
  if (!m) return { ok: false, kode: 'angka-tak-terbaca' }
  // Pemisah di ujung ("5." atau "5,") bukan bagian angka.
  const mantisaTeks = m[0]
  const mantisa = tafsirMantisa(mantisaTeks, lang)
  if (mantisa === null) return { ok: false, kode: 'angka-tak-terbaca' }
  i += mantisaTeks.length

  const eks = bacaEksponen(s.slice(i))
  let faktor = 1
  if (eks) {
    faktor = 10 ** eks.pangkat
    i += eks.panjang
  }
  const sisa = s.slice(i).trim()
  const bulatkan = (n: number) => Number((tanda * n * faktor).toPrecision(15))

  if (mantisa.tafsiran.length === 2) {
    return { ok: 'ambigu', tafsiran: [bulatkan(mantisa.tafsiran[0]), bulatkan(mantisa.tafsiran[1])], sisa }
  }
  return { ok: true, nilai: bulatkan(mantisa.tafsiran[0]), angkaPenting: mantisa.angkaPenting, sisa }
}
