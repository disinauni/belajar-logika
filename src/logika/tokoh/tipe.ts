/**
 * Bentuk data registri tokoh per unit. Berkas `tokoh/uN.ts` milik agen
 * unit N dan hanya mengekspor `TOKOH: RegistriTokoh`; `lib/tokoh.ts`
 * menggabungkan semuanya lewat `import.meta.glob`.
 *
 * Nama tokoh TIDAK diterjemahkan (01 §6, 02 §E.2): satu `nama` untuk
 * ID dan EN. `warnaBaju` opsional; tanpa itu warna dihitung
 * deterministik dari id (palet yang lolos kontras di terang dan gelap).
 */
export interface DataTokoh {
  readonly nama: string
  readonly warnaBaju?: string
}

export type RegistriTokoh = Readonly<Record<string, DataTokoh>>
