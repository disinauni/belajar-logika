import { atau, atom, atomDi, dan, jika, syss, tepatSatu, tidak, type Formula } from '../../lib/formula.js'

/**
 * Ruang kalimat tertutup `u5-warga` (06 §0.2) sebagai bentuk + slot, model
 * Penyusun Warga (L-18 versi bengkel #31, #32, #34). Satu ucapan = satu
 * bentuk + isian slot; slot literal = (warga, jenis). Banyak kalimat per
 * pengucap: 44 / 104 / 190 untuk 2 / 3 / 4 warga (dihitung tes).
 *
 * `tepat1j`/`tepat1p` menyebut "kami" = semua warga pulau saat ini, jadi
 * formulanya dihitung ulang bila warga berubah (#34).
 */
export type NamaBentuk = 'satu' | 'dan' | 'atau' | 'kalau' | 'sejenis' | 'beda' | 'tepat1j' | 'tepat1p'

export const SEMUA_NAMA_BENTUK: readonly NamaBentuk[] = ['satu', 'dan', 'atau', 'kalau', 'sejenis', 'beda', 'tepat1j', 'tepat1p']

export interface Literal {
  readonly x: string
  readonly jujur: boolean
}

export type Bentuk =
  | { readonly b: 'satu'; readonly l1: Literal }
  | { readonly b: 'dan' | 'atau' | 'kalau'; readonly l1: Literal; readonly l2: Literal }
  | { readonly b: 'sejenis' | 'beda'; readonly x: string; readonly y: string }
  | { readonly b: 'tepat1j' | 'tepat1p' }

const lit = (l: Literal): Formula => (l.jujur ? atom(l.x) : tidak(atom(l.x)))

/** Formula bentuk atas warga pulau `tokoh` (urut). */
export function keFormula(s: Bentuk, tokoh: readonly string[]): Formula {
  switch (s.b) {
    case 'satu':
      return lit(s.l1)
    case 'dan':
      return dan(lit(s.l1), lit(s.l2))
    case 'atau':
      return atau(lit(s.l1), lit(s.l2))
    case 'kalau':
      return jika(lit(s.l1), lit(s.l2))
    case 'sejenis':
      return syss(atom(s.x), atom(s.y))
    case 'beda':
      return tidak(syss(atom(s.x), atom(s.y)))
    case 'tepat1j':
      return tepatSatu(tokoh.map(atom))
    case 'tepat1p':
      return tepatSatu(tokoh.map((x) => tidak(atom(x))))
  }
}

/** Bentuk sah? (06 §0.2: L1 ≠ L2 persis; x ≠ y; kalimat hitungan butuh ≥2 warga). */
export function alasanTakSah(s: Bentuk, tokoh: readonly string[]): 'sama' | 'warga-sama' | 'asing' | null {
  const kenal = (x: string) => tokoh.includes(x)
  switch (s.b) {
    case 'satu':
      return kenal(s.l1.x) ? null : 'asing'
    case 'dan':
    case 'atau':
    case 'kalau':
      if (!kenal(s.l1.x) || !kenal(s.l2.x)) return 'asing'
      return s.l1.x === s.l2.x && s.l1.jujur === s.l2.jujur ? 'sama' : null
    case 'sejenis':
    case 'beda':
      if (!kenal(s.x) || !kenal(s.y)) return 'asing'
      return s.x === s.y ? 'warga-sama' : null
    default:
      return tokoh.length >= 2 ? null : 'asing'
  }
}

/** Semua bentuk sah untuk satu pengucap di pulau `tokoh` (urutan baku; sejenis/beda tanpa urutan). */
export function semuaBentuk(tokoh: readonly string[]): Bentuk[] {
  const lits: Literal[] = tokoh.flatMap((x) => [
    { x, jujur: true },
    { x, jujur: false },
  ])
  const keluar: Bentuk[] = lits.map((l1) => ({ b: 'satu', l1 }))
  for (const b of ['dan', 'atau', 'kalau'] as const) for (const l1 of lits) for (const l2 of lits) if (!(l1.x === l2.x && l1.jujur === l2.jujur)) keluar.push({ b, l1, l2 })
  for (let i = 0; i < tokoh.length; i++)
    for (let k = i + 1; k < tokoh.length; k++) {
      keluar.push({ b: 'sejenis', x: tokoh[i] as string, y: tokoh[k] as string })
      keluar.push({ b: 'beda', x: tokoh[i] as string, y: tokoh[k] as string })
    }
  if (tokoh.length >= 2) keluar.push({ b: 'tepat1j' }, { b: 'tepat1p' })
  return keluar
}

/** Apakah bentuk menyebut warga x (kalimat hitungan menyebut semua warga). */
export const menyebut = (s: Bentuk, x: string, tokoh: readonly string[]): boolean => atomDi(keFormula(s, tokoh)).includes(x)

/** Warga yang disebut bentuk ini (untuk "keluarkan warga" #34). */
export function wargaDisebut(s: Bentuk): string[] {
  switch (s.b) {
    case 'satu':
      return [s.l1.x]
    case 'dan':
    case 'atau':
    case 'kalau':
      return [...new Set([s.l1.x, s.l2.x])]
    case 'sejenis':
    case 'beda':
      return [s.x, s.y]
    default:
      return []
  }
}

/** Bentuk awal yang wajar untuk penyusun: slot diisi pengucap dan warga lain pertama. */
export function bentukAwal(b: NamaBentuk, tokoh: readonly string[], pengucap: string): Bentuk {
  const lain = tokoh.find((x) => x !== pengucap) ?? pengucap
  switch (b) {
    case 'satu':
      return { b, l1: { x: lain, jujur: true } }
    case 'dan':
    case 'atau':
    case 'kalau':
      return { b, l1: { x: pengucap, jujur: true }, l2: { x: lain, jujur: false } }
    case 'sejenis':
    case 'beda':
      return { b, x: pengucap, y: lain }
    default:
      return { b }
  }
}
