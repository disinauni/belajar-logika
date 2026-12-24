import { nilai, type Formula } from '../formula.js'
import { selesaikan, type TekaTeki } from '../pulau.js'

export type Laci = 'pasti' | 'mungkin' | 'mustahil'

/** Laci satu keping atas dunia yang tersisa (#26): benar di semua / sebagian / tidak satu pun. */
export function laciKeping(t: TekaTeki, f: Formula): Laci {
  const sisa = selesaikan(t).solusi
  if (sisa.length === 0) throw new Error(`tandai-pasti butuh teka-teki dengan dunia tersisa: ${t.id}`)
  const n = sisa.filter((v) => nilai(f, v)).length
  return n === sisa.length ? 'pasti' : n === 0 ? 'mustahil' : 'mungkin'
}

/** Per keping: apakah laci pilihan pelajar benar. */
export const periksaTandaiPasti = (t: TekaTeki, keping: readonly Formula[], jawaban: readonly (Laci | null)[]): boolean[] =>
  keping.map((f, i) => jawaban[i] === laciKeping(t, f))
