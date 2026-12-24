import { duniaLolos, type TekaTeki, type Ucapan } from '../pulau.js'

/** Ucapan menurut urutan pengucap (default: urutan ucapan teka-teki). */
export function ucapanUrut(t: TekaTeki, urutan?: readonly string[]): Ucapan[] {
  if (!urutan) return [...t.ucapan]
  return urutan.map((x) => {
    const u = t.ucapan.find((v) => v.tokoh === x)
    if (!u) throw new Error(`${t.id}: ${x} tidak berucap`)
    return u
  })
}

/** Jejak sisa dunia untuk urutan tertentu: [2ⁿ, sesudah ucapan 1, …]. */
export function jejakUrutan(t: TekaTeki, urutan?: readonly string[]): number[] {
  const us = ucapanUrut(t, urutan)
  return [2 ** t.tokoh.length, ...us.map((_, k) => duniaLolos(t, us.slice(0, k + 1)).length)]
}

/** `tebak-sisa`: tebakan langkah ke-k (1 = sesudah ucapan pertama) benar ⇔ sama dengan jejak. */
export const periksaTebakSisa = (t: TekaTeki, urutan: readonly string[] | undefined, k: number, tebakan: number): boolean => jejakUrutan(t, urutan)[k] === tebakan
