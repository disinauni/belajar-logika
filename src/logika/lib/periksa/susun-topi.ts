import type { Valuasi } from '../formula.js'
import { selesaikan, ucapanCocok, type TekaTeki } from '../pulau.js'

export type Susunan = Readonly<Record<string, boolean | null | undefined>>

export interface HasilSusunTopi {
  readonly lengkap: boolean
  readonly benar: boolean
  /** Pengucap yang ucapannya tidak cocok dengan topinya di susunan ini. */
  readonly gagal: readonly string[]
}

/**
 * `susun-topi`: benar ⇔ susunan = satu-satunya solusi `selesaikan()`.
 * Teka-teki yang bukan 'tunggal' adalah kesalahan konten (dilempar).
 */
export function periksaSusunTopi(t: TekaTeki, susunan: Susunan): HasilSusunTopi {
  const h = selesaikan(t)
  if (h.status !== 'tunggal') throw new Error(`susun-topi butuh teka-teki tunggal: ${t.id} ${h.status}`)
  const lengkap = t.tokoh.every((x) => typeof susunan[x] === 'boolean')
  if (!lengkap) return { lengkap, benar: false, gagal: [] }
  const v = susunan as Valuasi
  const solusi = h.solusi[0] as Valuasi
  return { lengkap, benar: t.tokoh.every((x) => v[x] === solusi[x]), gagal: t.ucapan.filter((u) => !ucapanCocok(u, v)).map((u) => u.tokoh) }
}
