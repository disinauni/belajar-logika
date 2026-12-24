import type { KontenLessonLogika } from '../lib/konten-tipe.js'

/**
 * Daftar semua konten lesson (ID dan EN) untuk tes lintas lesson (tes
 * judul 02 §G, kunci tetap, placeholder). Dimuat otomatis dari
 * `content/uN/jpNN-*.ts` dan `content/uN/en/jpNN-*.ts`: agen unit tidak
 * perlu menyunting berkas ini. Setiap berkas mengekspor satu objek konten
 * (ekspor bernilai objek ber-`node`).
 */
const modulId = import.meta.glob<Record<string, unknown>>('./u*/jp*.ts', { eager: true })
const modulEn = import.meta.glob<Record<string, unknown>>('./u*/en/jp*.ts', { eager: true })

export interface EntriKonten {
  /** 'jp01' dsb., dari nama berkas */
  readonly id: string
  readonly unit: string
  readonly jalur: string
  readonly id_: KontenLessonLogika
  readonly en: KontenLessonLogika | undefined
}

const ambil = (m: Record<string, unknown>, jalur: string): KontenLessonLogika => {
  const k = Object.values(m).find((v): v is KontenLessonLogika => typeof v === 'object' && v !== null && 'node' in v && 'latihan' in v)
  if (!k) throw new Error(`${jalur}: tidak mengekspor objek konten`)
  return k
}

export const DAFTAR_KONTEN: readonly EntriKonten[] = Object.entries(modulId)
  .map(([jalur, m]) => {
    const [, unit, nama] = /\.\/(u\d)\/(jp\d+)[^/]*\.ts$/.exec(jalur) ?? []
    if (!unit || !nama) throw new Error(`Nama berkas konten tidak baku: ${jalur}`)
    const jalurEn = jalur.replace(`./${unit}/`, `./${unit}/en/`)
    const en = modulEn[jalurEn]
    return { id: nama, unit, jalur, id_: ambil(m, jalur), en: en ? ambil(en, jalurEn) : undefined }
  })
  .sort((a, b) => a.id.localeCompare(b.id))
