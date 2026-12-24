import { selesaikanKisi, type Kisi } from '../kisi.js'
import type { Penempatan } from '../ruang-dunia.js'

/** `isi-kisi`: benar ⇔ susunan = satu-satunya permutasi yang lolos semua petunjuk. */
export function periksaIsiKisi(k: Kisi, susunan: Readonly<Record<string, string | undefined>>): { readonly lengkap: boolean; readonly benar: boolean } {
  const h = selesaikanKisi(k)
  if (h.status !== 'tunggal') throw new Error(`isi-kisi butuh kisi tunggal: ${k.id}`)
  const lengkap = k.orang.every((o) => susunan[o] !== undefined)
  const s = h.solusi[0] as Penempatan
  return { lengkap, benar: lengkap && k.orang.every((o) => susunan[o] === s[o]) }
}
