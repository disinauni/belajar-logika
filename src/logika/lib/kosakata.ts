import type { Kosakata, RegistriKosakata } from '../kosakata/tipe.js'
import type { KonteksKalimat } from './kalimat.js'

/**
 * Registri kosakata ubin per unit (pola sama dengan tokoh/teka-teki):
 * setiap `kosakata/uN.ts` mengekspor `KOSAKATA`, digabung di sini lewat
 * `import.meta.glob`. Id wajib berawalan unitnya ('u5-…') dan unik.
 */
const modul = import.meta.glob<RegistriKosakata>('../kosakata/u*.ts', { eager: true, import: 'KOSAKATA' })

export function gabungKosakata(daftar: readonly (readonly [string, RegistriKosakata])[]): Readonly<Record<string, Kosakata>> {
  const hasil: Record<string, Kosakata> = {}
  for (const [unit, reg] of daftar)
    for (const [id, k] of Object.entries(reg)) {
      if (!id.startsWith(`${unit}-`)) throw new Error(`Kosakata "${id}" di ${unit}.ts harus berawalan "${unit}-"`)
      if (hasil[id]) throw new Error(`Kosakata "${id}" terdaftar dua kali`)
      hasil[id] = k
    }
  return hasil
}

export const KOSAKATA = gabungKosakata(
  Object.entries(modul)
    .map(([jalur, reg]) => [jalur.replace(/^.*\/|\.ts$/g, ''), reg] as const)
    .sort(([a], [b]) => a.localeCompare(b)),
)

export function kosakata(id: string): Kosakata {
  const k = KOSAKATA[id]
  if (!k) throw new Error(`Kosakata "${id}" belum terdaftar (kosakata/uN.ts)`)
  return k
}

/** Konteks kalimat untuk kosakata ini: atomLain digabung dengan konteks tokoh. */
export const konteksKosakata = (k: Kosakata, ctx: Omit<KonteksKalimat, 'atomLain'>): KonteksKalimat => (k.atomLain ? { ...ctx, atomLain: k.atomLain } : ctx)
