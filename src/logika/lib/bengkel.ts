import { jenisFormula, type Jenis } from './dunia.js'
import { selesaikan, syaratUcapan, type StatusTekaTeki, type TekaTeki, type Ucapan } from './pulau.js'

/**
 * Bengkel teka-teki (#31–#34, 02 §B.4): pemeriksa yang dipakai pelajar
 * saat menambal, menyelamatkan, merapikan, dan membuat teka-teki.
 * Semua fungsi murni di atas `selesaikan()`.
 */

export const tanpaUcapan = (t: TekaTeki, i: number): TekaTeki => ({ ...t, id: `${t.id}#tanpa-${i}`, ucapan: t.ucapan.filter((_, j) => j !== i) })

/** Banyak solusi bila ucapan ke-i dihapus. Nilai 1 pada teka-teki tunggal = ucapan itu berlebih. */
export const ucapanPerlu = (t: TekaTeki): number[] => t.ucapan.map((_, i) => selesaikan(tanpaUcapan(t, i)).solusi.length)

/** Rapi = tepat satu jawaban DAN setiap ucapan perlu (01 #33). */
export function rapi(t: TekaTeki): boolean {
  return selesaikan(t).status === 'tunggal' && ucapanPerlu(t).every((n) => n > 1)
}

/** Indeks ucapan yang bila dihapus membuat teka-teki tepat satu jawaban (#32). */
export const biang = (t: TekaTeki): number[] => t.ucapan.flatMap((_, i) => (selesaikan(tanpaUcapan(t, i)).status === 'tunggal' ? [i] : []))

/** Indeks ucapan yang bisa dibuang tanpa mengubah "tepat satu" (#33). Kosong bila teka-teki bukan tunggal. */
export function berlebih(t: TekaTeki): number[] {
  if (selesaikan(t).status !== 'tunggal') return []
  return ucapanPerlu(t).flatMap((n, i) => (n === 1 ? [i] : []))
}

export interface HasilTambal {
  readonly ucapan: Ucapan
  readonly status: StatusTekaTeki
  readonly banyak: number
}

/**
 * Coba setiap calon ucapan sebagai tambahan (#31). `tokohBaru` ditambahkan
 * ke daftar tokoh bila belum ada (Joko yang datang membawa kalimat).
 */
export function calonTambal(t: TekaTeki, calon: readonly Ucapan[], tokohBaru?: string): HasilTambal[] {
  const tokoh = tokohBaru && !t.tokoh.includes(tokohBaru) ? [...t.tokoh, tokohBaru] : t.tokoh
  return calon.map((u) => {
    const h = selesaikan({ ...t, tokoh, ucapan: [...t.ucapan, u] })
    return { ucapan: u, status: h.status, banyak: h.solusi.length }
  })
}

export type Peringatan =
  /** isinya benar di semua dunia: hanya Jujur yang bisa mengucapkannya (#25) */
  | 'isi-selalu-benar'
  /** isinya salah di semua dunia: hanya Pembual yang bisa mengucapkannya */
  | 'isi-selalu-salah'
  /** tak seorang pun bisa mengucapkannya ("Aku pembual") */
  | 'mustahil'
  /** cocok di setiap dunia: tidak menyaring apa pun ("Aku jujur") */
  | 'tak-menyaring'

/** Peringatan ramah untuk satu ucapan di pembuat teka-teki (#34). */
export function peringatan(u: Ucapan): Peringatan[] {
  const keluar: Peringatan[] = []
  const jenisIsi: Jenis = jenisFormula(u.isi)
  if (jenisIsi === 'tautologi') keluar.push('isi-selalu-benar')
  if (jenisIsi === 'kontradiksi') keluar.push('isi-selalu-salah')
  const syarat = jenisFormula(syaratUcapan(u))
  if (syarat === 'kontradiksi') keluar.push('mustahil')
  if (syarat === 'tautologi') keluar.push('tak-menyaring')
  return keluar
}

export interface Vonis {
  readonly status: StatusTekaTeki
  readonly banyak: number
  readonly perlu: readonly number[]
  readonly rapi: boolean
}

/** Vonis lengkap untuk pembuat teka-teki: tiga nasib, lalu rapi. */
export function vonis(t: TekaTeki): Vonis {
  const h = selesaikan(t)
  const perlu = ucapanPerlu(t)
  return { status: h.status, banyak: h.solusi.length, perlu, rapi: h.status === 'tunggal' && perlu.every((n) => n > 1) }
}
