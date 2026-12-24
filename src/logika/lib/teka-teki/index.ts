import type { TekaTeki } from '../pulau.js'
import type { EntriKasus, EntriKisi, EntriTekaTeki } from './tipe.js'

/**
 * Gabungan teka-teki semua unit (`teka-teki/uN.ts`, dimuat lewat
 * `import.meta.glob`). Agen unit hanya menyunting berkas unitnya;
 * berkas ini fondasi (dibekukan). Id ganda lintas unit dilempar saat
 * dimuat, dan tes fondasi menolak id tanpa awalan unitnya.
 */
export type { EntriKasus, EntriKisi, EntriTekaTeki }

interface ModulUnit {
  readonly TEKA_TEKI?: readonly EntriTekaTeki[]
  readonly KISI?: readonly EntriKisi[]
  readonly KASUS?: readonly EntriKasus[]
  /** Kelompok id (unit ini) yang boleh berbagi tokoh: kelanjutan/varian. */
  readonly KELANJUTAN?: readonly (readonly string[])[]
  /** Id teka-teki unit LAIN yang dipakai ulang di unit ini. */
  readonly PANGGILAN_BALIK?: readonly string[]
  /** Tokoh unit lebih awal yang dipakai di teka-teki baru unit ini. */
  readonly TOKOH_PANGGILAN_BALIK?: readonly string[]
}

export type { ModulUnit }

const modul = import.meta.glob<ModulUnit>('./u*.ts', { eager: true })

/** [nama berkas, modul] urut unit. */
export const MODUL_UNIT: readonly (readonly [string, ModulUnit])[] = Object.entries(modul)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([jalur, m]) => [jalur.replace(/^.*\/|\.ts$/g, ''), m] as const)

function kumpul<T>(ambil: (m: ModulUnit) => readonly T[] | undefined, idDari: (x: T) => string, jenis: string): ReadonlyMap<string, T> {
  const peta = new Map<string, T>()
  for (const [, m] of MODUL_UNIT)
    for (const x of ambil(m) ?? []) {
      const id = idDari(x)
      if (peta.has(id)) throw new Error(`Id ${jenis} ganda: ${id}`)
      peta.set(id, x)
    }
  return peta
}

export const SEMUA_TEKA_TEKI: ReadonlyMap<string, EntriTekaTeki> = kumpul((m) => m.TEKA_TEKI, (e) => e.tekaTeki.id, 'teka-teki')

/** Entri teka-teki menurut id; melempar bila tidak ada (kesalahan konten). */
export function entriTekaTeki(id: string): EntriTekaTeki {
  const e = SEMUA_TEKA_TEKI.get(id)
  if (!e) throw new Error(`Teka-teki "${id}" tidak terdaftar`)
  return e
}

export const cariTekaTeki = (id: string): TekaTeki => entriTekaTeki(id).tekaTeki

export const SEMUA_KISI: ReadonlyMap<string, EntriKisi> = kumpul((m) => m.KISI, (e) => e.kisi.id, 'kisi')
export const SEMUA_KASUS: ReadonlyMap<string, EntriKasus> = kumpul((m) => m.KASUS, (e) => e.kasus.id, 'kasus')

export function entriKisi(id: string): EntriKisi {
  const e = SEMUA_KISI.get(id)
  if (!e) throw new Error(`Kisi "${id}" tidak terdaftar`)
  return e
}

export function entriKasus(id: string): EntriKasus {
  const e = SEMUA_KASUS.get(id)
  if (!e) throw new Error(`Kasus "${id}" tidak terdaftar`)
  return e
}
