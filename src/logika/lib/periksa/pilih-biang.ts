import { berlebih, biang } from '../bengkel.js'
import type { TekaTeki } from '../pulau.js'

/** Indeks ucapan yang seharusnya ditandai. */
export const sasaranPilihBiang = (t: TekaTeki, mode: 'biang' | 'berlebih'): number[] => (mode === 'biang' ? biang(t) : berlebih(t))

/**
 * `pilih-biang`: himpunan pilihan = biang() (#32) atau ucapan berlebih (#33).
 * Himpunan kosong sah ("Tidak ada yang berlebih", #33 L3): benar ⇔ sasarannya kosong.
 */
export function periksaPilihBiang(t: TekaTeki, mode: 'biang' | 'berlebih', pilihan: ReadonlySet<number>): boolean {
  const s = sasaranPilihBiang(t, mode)
  return s.length === pilihan.size && s.every((i) => pilihan.has(i))
}
