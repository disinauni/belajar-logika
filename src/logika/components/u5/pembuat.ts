import { peringatan, type Peringatan } from '../../lib/bengkel.js'
import type { TekaTeki } from '../../lib/pulau.js'
import { keFormula, wargaDisebut, type Bentuk } from './ruang-warga.js'

/**
 * Model murni Pembuat Teka-teki (#34, 06 #34 "Batas ruang desain"):
 * 2–4 warga dari palet, setiap warga 0 atau 1 ucapan (bentuk + slot
 * `u5-warga`). Mengeluarkan warga menghapus ucapan yang menyebutnya
 * (pengucapnya jadi diam); kalimat hitungan tetap dan maknanya dihitung
 * ulang untuk warga yang tersisa.
 */
export const MIN_WARGA = 2
export const MAKS_WARGA = 4

export interface Rancangan {
  readonly tokoh: readonly string[]
  readonly ucapan: Readonly<Record<string, Bentuk | null>>
}

export const rancanganKosong = (tokoh: readonly string[]): Rancangan => ({ tokoh, ucapan: Object.fromEntries(tokoh.map((x) => [x, null])) })

export function keTekaTeki(r: Rancangan, id = 'pembuat'): TekaTeki {
  const ucapan = r.tokoh.flatMap((x) => {
    const s = r.ucapan[x]
    return s ? [{ tokoh: x, isi: keFormula(s, r.tokoh) }] : []
  })
  return { id: `${id}#${r.tokoh.join('-')}#${JSON.stringify(ucapan)}`, tokoh: [...r.tokoh], ucapan }
}

export function tambahWarga(r: Rancangan, x: string): Rancangan {
  if (r.tokoh.includes(x) || r.tokoh.length >= MAKS_WARGA) return r
  return { tokoh: [...r.tokoh, x], ucapan: { ...r.ucapan, [x]: null } }
}

/** Keluarkan x; kembalikan rancangan baru + daftar pengucap yang ucapannya dihapus. */
export function keluarkanWarga(r: Rancangan, x: string): { readonly r: Rancangan; readonly dihapus: readonly string[] } {
  if (!r.tokoh.includes(x) || r.tokoh.length <= MIN_WARGA) return { r, dihapus: [] }
  const tokoh = r.tokoh.filter((y) => y !== x)
  const dihapus: string[] = []
  const ucapan: Record<string, Bentuk | null> = {}
  for (const y of tokoh) {
    const s = r.ucapan[y] ?? null
    if (s && wargaDisebut(s).includes(x)) {
      dihapus.push(y)
      ucapan[y] = null
    } else ucapan[y] = s
  }
  return { r: { tokoh, ucapan }, dihapus }
}

export const pasangUcapan = (r: Rancangan, x: string, s: Bentuk | null): Rancangan => ({ ...r, ucapan: { ...r.ucapan, [x]: s } })

/** Peringatan urut tampil 06 #34: mustahil, tak-menyaring, isi-selalu-benar, isi-selalu-salah. */
const URUT_PERINGATAN: readonly Peringatan[] = ['mustahil', 'tak-menyaring', 'isi-selalu-benar', 'isi-selalu-salah']
export function peringatanWarga(r: Rancangan, x: string): Peringatan[] {
  const s = r.ucapan[x]
  if (!s) return []
  const p = peringatan({ tokoh: x, isi: keFormula(s, r.tokoh) })
  return URUT_PERINGATAN.filter((k) => p.includes(k))
}
