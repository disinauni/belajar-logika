import { nilai, type Formula, type Valuasi } from '../../lib/formula.js'
import { syaratUcapan } from '../../lib/pulau.js'
import { petunjukKasus, ruangKasus, type AturanKasus, type DuniaKasus, type Kasus, type Penempatan } from '../../lib/ruang-dunia.js'

/**
 * Pembantu kasus detektif (#19–#21) untuk tampilan: kebenaran isi tiap
 * ucapan di satu dunia (tanpa mencocokkan topi), banyak yang benar, dan
 * banyak pembual. Semuanya dihitung dari formula kasus, bukan ditulis.
 */
export function benarPerUcapan(k: Kasus, w: DuniaKasus): boolean[] {
  const r = ruangKasus(k)
  const v = r.valuasi(w)
  return k.ucapan.map((u) => nilai(u.isi, v))
}

export const banyakBenar = (k: Kasus, w: DuniaKasus): number => benarPerUcapan(k, w).filter(Boolean).length

/** Dunia kasus tanpa topi dengan pelaku `x` (ruang pelaku: dunia = id). */
export const duniaPelaku = (x: string): DuniaKasus => x

/** Kunci petunjuk kasus berlapis yang bisa dilepas: 'aturan' atau indeks ucapan. */
export type KunciLepas = 'aturan' | number

/**
 * Dunia kasus yang masih hidup sesudah `dilepas` (aturan dan/atau syarat
 * ucapan pengucap ↔ isi). Urutan dunia = urutan `ruangKasus` (fakta di
 * luar, topi di dalam), jadi dapat dipetakan ke kolom × strip.
 */
export function hidupKasus(k: Kasus, dilepas: readonly KunciLepas[]): boolean[] {
  const r = ruangKasus(k)
  const p = petunjukKasus(k)
  const fs = dilepas.flatMap((d) => (d === 'aturan' ? p.aturan : [p.ucapan[d]].filter((f): f is Formula => f !== undefined)))
  return r.semua().map((w) => fs.every((f) => nilai(f, r.valuasi(w))))
}

/** Banyak pembual yang diminta aturan kasus (tepatSatuPembual = 1). */
export function targetPembual(aturan: readonly AturanKasus[]): number | null {
  for (const a of aturan) {
    if (a.jenis === 'tepatSatuPembual') return 1
    if (a.jenis === 'banyakPembual') return a.n
  }
  return null
}

/**
 * Penilaian satu dunia pilihan pelajar (fakta + topi): ucapan pertama yang
 * tidak cocok dengan topi pengucapnya, lalu banyak pembual vs aturan.
 */
export function nilaiPilihan(k: Kasus, fakta: string | Penempatan, topi: Valuasi): { kunci: string; ucapanSalah: string | null; pembual: number } {
  const r = ruangKasus(k)
  const w = { fakta, topi } as DuniaKasus
  const v = r.valuasi(w)
  const salah = k.ucapan.find((u) => !nilai(syaratUcapan(u), v))
  return { kunci: r.kunci(w), ucapanSalah: salah?.tokoh ?? null, pembual: (k.tokoh ?? []).filter((x) => !topi[x]).length }
}
