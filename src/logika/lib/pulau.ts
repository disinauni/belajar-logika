import { semuaValuasi } from './dunia.js'
import { atom, nilai, syss, tepatSatu, tidak, type Formula, type Valuasi } from './formula.js'

/**
 * Model teka-teki Pulau Jujur–Pembual di atas mesin enumerasi dunia.
 *
 * Atom = id tokoh, dibaca "tokoh ini Jujur". Setiap ucapan adalah formula
 * atas atom-atom itu. Syarat konsistensi satu ucapan:
 *
 *     (pengucap jujur) ↔ (isi ucapannya benar)
 *
 * Jujur hanya boleh berkata benar, Pembual hanya boleh berkata salah.
 * Sebuah dunia (siapa jujur, siapa pembual) MUNGKIN kalau setiap ucapan
 * memenuhi syarat itu. Solver mencoba semua 2ⁿ dunia, tidak menebak.
 */

export interface Ucapan {
  readonly tokoh: string
  readonly isi: Formula
  /**
   * Ucapan fakta (#2: "Air laut asin."): isi = BENAR/SALAH, teks gelembung
   * tulisan tangan di konten (parafrasa wajib), dikecualikan dari tes putar
   * balik kalimat.ts (04 §0.1 butir 9). Mesin tetap menilainya.
   */
  readonly fakta?: true
}

export interface TekaTeki {
  readonly id: string
  /** Urutan tokoh = urutan atom = urutan wajah di kartu dunia. */
  readonly tokoh: readonly string[]
  readonly ucapan: readonly Ucapan[]
}

export type StatusTekaTeki = 'tunggal' | 'nol' | 'banyak'

export interface HasilSolver {
  readonly solusi: readonly Valuasi[]
  readonly status: StatusTekaTeki
}

/* Kalimat-kalimat yang biasa diucapkan warga, sebagai formula. */
export const jujur = (x: string): Formula => atom(x)
export const pembual = (x: string): Formula => tidak(atom(x))
export const sejenis = (x: string, y: string): Formula => syss(atom(x), atom(y))
export const tepatSatuJujur = (xs: readonly string[]): Formula => tepatSatu(xs.map(atom))

/** Formula konsistensi satu ucapan: pengucap jujur ↔ isinya benar. */
export const syaratUcapan = (u: Ucapan): Formula => syss(atom(u.tokoh), u.isi)

/** Tolak teka-teki yang menyebut tokoh tak terdaftar (kesalahan penulis konten). */
export function validasi(t: TekaTeki): void {
  if (new Set(t.tokoh).size !== t.tokoh.length) throw new Error(`${t.id}: tokoh duplikat`)
  const kenal = (x: string) => t.tokoh.includes(x)
  for (const u of t.ucapan) {
    if (!kenal(u.tokoh)) throw new Error(`${t.id}: pengucap "${u.tokoh}" tak terdaftar`)
    const v = Object.fromEntries(t.tokoh.map((x) => [x, true]))
    // nilai() melempar kalau isi menyebut atom yang tidak ada
    try {
      nilai(u.isi, v)
    } catch {
      throw new Error(`${t.id}: ucapan ${u.tokoh} menyebut tokoh tak terdaftar`)
    }
  }
}

/** Apakah satu ucapan cocok dengan jenis pengucapnya di dunia `v`. */
export const ucapanCocok = (u: Ucapan, v: Valuasi): boolean => nilai(syaratUcapan(u), v)

export const semuaDunia = (t: TekaTeki): Valuasi[] => semuaValuasi(t.tokoh)

/** Dunia yang lolos ucapan-ucapan tertentu (default: semua ucapan). */
export function duniaLolos(t: TekaTeki, ucapan: readonly Ucapan[] = t.ucapan): Valuasi[] {
  return semuaDunia(t).filter((v) => ucapan.every((u) => ucapanCocok(u, v)))
}

export function selesaikan(t: TekaTeki): HasilSolver {
  validasi(t)
  const solusi = duniaLolos(t)
  return { solusi, status: solusi.length === 0 ? 'nol' : solusi.length === 1 ? 'tunggal' : 'banyak' }
}

/**
 * Jejak penyaringan Mesin Dunia-dunia: banyak dunia yang tersisa sesudah
 * ucapan ke-0, ke-1, …, ke-k dilepas berurutan. Elemen pertama selalu 2ⁿ.
 */
export function jejakSaring(t: TekaTeki): number[] {
  const keluar = [semuaDunia(t).length]
  for (let k = 1; k <= t.ucapan.length; k++) keluar.push(duniaLolos(t, t.ucapan.slice(0, k)).length)
  return keluar
}

/** Ganti ucapan satu tokoh (untuk tombol "ganti satu kalimat"). */
export function gantiUcapan(t: TekaTeki, tokoh: string, isi: Formula, idBaru: string): TekaTeki {
  return { ...t, id: idBaru, ucapan: t.ucapan.map((u) => (u.tokoh === tokoh ? { tokoh, isi } : u)) }
}
