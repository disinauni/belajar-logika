import type { DataTokoh, RegistriTokoh } from '../tokoh/tipe.js'

/**
 * Registri tokoh (02 §A7, §B.4): `id → { nama, warnaBaju }`, digabung dari
 * `src/logika/tokoh/uN.ts` lewat `import.meta.glob`, menggantikan
 * `WARNA_BAJU` prototipe (satu peta bersama = titik konflik lima agen).
 *
 * Id yang sama boleh muncul di dua unit hanya bila datanya identik
 * (mis. "Intan" di #3 dan #17). Data berbeda untuk id yang sama adalah
 * kesalahan dan dilempar saat modul dimuat, jadi tertangkap tes.
 */
export type { DataTokoh, RegistriTokoh }

/**
 * Delapan warna baju yang cukup kontras terhadap latar putih dan
 * slate-900 (elemen grafis ≥3:1 di salah satu tema, bukan pembawa makna:
 * warna baju hanya membedakan orang, 03 L5). Tidak ada hijau/merah murni
 * supaya tidak tertukar dengan warna caping.
 */
export const PALET_BAJU = ['#6366f1', '#0ea5e9', '#a855f7', '#f59e0b', '#14b8a6', '#f97316', '#ec4899', '#64748b'] as const

/** Hash FNV-1a 32 bit, cukup untuk memilih warna secara deterministik. */
function hash(s: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 0x01000193) >>> 0
  }
  return h
}

export const warnaDeterministik = (id: string): string => PALET_BAJU[hash(id) % PALET_BAJU.length] as string

/**
 * Gabung registri per unit. ATURAN NAMA (keputusan pemimpin, 04): satu id
 * dan satu nama tampil hanya boleh didefinisikan di SATU unit. Bila dua
 * unit bentrok, unit yang lebih belakang mengganti nama tokohnya. Tokoh
 * unit lain yang sengaja dipakai ulang (panggilan balik, mis. Jefri–Kadek
 * #3→#26) TIDAK didefinisikan ulang, tetapi didaftarkan di
 * `TOKOH_PANGGILAN_BALIK` berkas teka-teki unit pemakai (tes pemeran).
 */
export function gabungRegistri(daftar: readonly (readonly [string, RegistriTokoh])[]): Readonly<Record<string, DataTokoh & { readonly asal: string }>> {
  const keluar: Record<string, DataTokoh & { readonly asal: string }> = {}
  const pemilikNama = new Map<string, string>()
  for (const [asal, reg] of daftar)
    for (const [id, d] of Object.entries(reg)) {
      if (!/^[a-z][a-z0-9-]*$/.test(id)) throw new Error(`Id tokoh "${id}" (${asal}) harus huruf kecil tanpa spasi`)
      const lama = keluar[id]
      if (lama)
        throw new Error(
          `Tokoh "${id}" sudah didefinisikan di ${lama.asal}; ${asal} harus mengganti nama (unit yang lebih belakang mengalah) atau memakainya sebagai panggilan balik tanpa mendefinisikan ulang`,
        )
      const nama = d.nama.toLowerCase()
      const pemilik = pemilikNama.get(nama)
      if (pemilik) throw new Error(`Nama "${d.nama}" (${asal}: ${id}) sudah dipakai tokoh ${pemilik}; unit yang lebih belakang mengganti nama`)
      pemilikNama.set(nama, `${asal}: ${id}`)
      keluar[id] = { ...d, asal }
    }
  return keluar
}

/** Unit pemilik (berkas 'u1.ts' → 'u1') setiap tokoh terdaftar. */
export const unitTokoh = (id: string): string | undefined => TOKOH[id]?.asal.replace(/\.ts$/, '')

const modul = import.meta.glob<RegistriTokoh>('../tokoh/u*.ts', { eager: true, import: 'TOKOH' })

/** Semua tokoh semua unit. */
export const TOKOH = gabungRegistri(
  Object.entries(modul)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([jalur, reg]) => [jalur.replace(/^.*\//, ''), reg] as const),
)

export interface InfoTokoh {
  readonly id: string
  readonly nama: string
  readonly warnaBaju: string
}

/**
 * Data satu tokoh. Id yang tidak terdaftar tidak melempar (halaman tetap
 * tampil, nama = id berhuruf besar), tetapi tes konten menolaknya lewat `adaTokoh`.
 */
export function infoTokoh(id: string): InfoTokoh {
  const d = TOKOH[id]
  return { id, nama: d?.nama ?? id.charAt(0).toUpperCase() + id.slice(1), warnaBaju: d?.warnaBaju ?? warnaDeterministik(id) }
}

export const namaTokoh = (id: string): string => infoTokoh(id).nama
export const adaTokoh = (id: string): boolean => id in TOKOH
