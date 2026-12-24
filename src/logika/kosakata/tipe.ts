import type { FrasaAtom, Ubin } from '../lib/kalimat.js'

/**
 * Satu kosakata ubin (palet Penyusun Kalimat + frasa atom bukan tokoh).
 * Didaftarkan per unit di `kosakata/uN.ts` dengan id berawalan unit
 * (mis. 'u5-persimpangan'), lalu dirujuk instrumen `susun-kalimat`
 * lewat `kosakata: 'u5-persimpangan'`.
 *
 * Ubin `nama` tidak perlu didaftarkan: tokoh diambil dari registri tokoh
 * dan dari `tokoh` instrumen/teka-teki.
 */
export interface Kosakata {
  readonly ubin: readonly Ubin[]
  readonly atomLain?: Readonly<Record<string, FrasaAtom>>
  /** Label kecil di bawah ubin tertentu (mis. arti "sejenis dengan"), per bahasa. */
  readonly keterangan?: Readonly<Partial<Record<Ubin['k'], { readonly id: string; readonly en: string }>>>
}

export type RegistriKosakata = Readonly<Record<string, Kosakata>>
