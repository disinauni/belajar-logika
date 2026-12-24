import type { Kisi, Sel } from '../kisi.js'
import type { StatusTekaTeki, TekaTeki } from '../pulau.js'
import type { Kasus } from '../ruang-dunia.js'

/**
 * Entri teka-teki jujur–pembual dengan klaim penulis (`harapan` dan
 * kawan-kawannya). Klaim TIDAK dipakai untuk menilai; tes fondasi
 * memaksa mesin setuju dengan setiap klaim yang ditulis (02 §G).
 *
 * Id wajib berawalan unit (`u1.`, `u2.`, …) supaya unik lintas unit.
 */
export interface EntriTekaTeki {
  readonly tekaTeki: TekaTeki
  readonly harapan: StatusTekaTeki
  /** Untuk 'tunggal': id tokoh yang jujur di satu-satunya solusi. */
  readonly jujurDiSolusi?: readonly string[]
  /** Kunci setiap solusi (`kunciDunia`, urut tokoh, mis. 'TF'), urutan baku. */
  readonly solusi?: readonly string[]
  /** Jejak penyaringan menurut urutan ucapan (`jejakSaring`). */
  readonly jejak?: readonly number[]
  /** Banyak solusi bila ucapan ke-i dihapus (`ucapanPerlu`). 1 = berlebih. */
  readonly tanpaTiap?: readonly number[]
  /** Boleh dipakai ulang unit lain (01 §6: #1→#28/#34, #5→#22/#32, #12→#24). */
  readonly panggilanBalik?: true
}

/** Entri kisi (#15–#18, #21) dengan klaim yang diuji mesin. Id berawalan unit. */
export interface EntriKisi {
  readonly kisi: Kisi
  readonly harapan: StatusTekaTeki
  /** Untuk 'tunggal': benda tiap orang di satu-satunya solusi. */
  readonly solusi?: Readonly<Record<string, string>>
  /** Banyak solusi bila petunjuk ke-i dihapus. */
  readonly tanpaTiap?: readonly number[]
  /** Klaim langkah langsung (tanpa andaikan): 'selesai' (#16) atau 'macet' (#18). */
  readonly langkahLangsung?: 'selesai' | 'macet'
  /** Klaim sel yang andaiannya runtuh sesudah langkah langsung macet (#18). */
  readonly andaikanRuntuh?: readonly Sel[]
}

/** Entri kasus detektif (#19–#21) dengan klaim yang diuji mesin. Id berawalan unit. */
export interface EntriKasus {
  readonly kasus: Kasus
  readonly harapan: StatusTekaTeki
  /** Kunci dunia solusi (`ruangKasus(k).kunci`). */
  readonly solusi?: readonly string[]
  readonly total?: number
  readonly tanpaTiapUcapan?: readonly number[]
  readonly tanpaAturan?: number
}
