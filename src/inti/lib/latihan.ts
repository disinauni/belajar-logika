import type { SoalBesaran } from './besaran/periksa.js'
import type { ButirCocok, GolonganCocok } from './cocok.js'
import type { OpsiPG } from './pilihan-ganda.js'

/**
 * Instrumen latihan sebagai DATA (union bertag), dijalankan satu runner
 * (LatihanBergerbang). Di matematika setiap lesson menulis *Exercise
 * sendiri dengan gerbangnya; fisika menyeragamkannya supaya konten ID/EN
 * cukup dijaga tipe `Terjemahan` + tes angka, tanpa fungsi di konten.
 *
 * `khusus` adalah pintu darurat: instrumen yang hanya dimiliki satu node
 * (mis. diagram sinar M12) dirender oleh komponen lesson lewat slot.
 */
export type Instrumen =
  | {
      readonly kind: 'pg'
      readonly id: string
      readonly judul: string
      readonly prompt: string
      readonly opsi: readonly OpsiPG[]
    }
  | {
      readonly kind: 'num-satuan'
      readonly id: string
      readonly judul: string
      readonly prompt: string
      readonly soal: SoalBesaran
      readonly placeholder?: string
    }
  | {
      readonly kind: 'cocok'
      readonly id: string
      readonly judul: string
      readonly prompt: string
      readonly golongan: readonly GolonganCocok[]
      readonly butir: readonly ButirCocok[]
    }
  | {
      readonly kind: 'bebas'
      readonly id: string
      readonly judul: string
      readonly prompt: string
    }
  | {
      readonly kind: 'khusus'
      readonly id: string
      readonly judul: string
    }

/** Bentuk longgar untuk `satisfies` (memeriksa tanpa melebarkan literal). */
export interface KontenLesson {
  readonly node: string
  readonly title: string
  readonly judulLatihan: string
  readonly pengait: string
  /** Teks peraga khusus node; bentuknya bebas, dijaga Terjemahan. */
  readonly peraga?: unknown
  readonly description: string
  readonly sesudahPeraga: readonly string[]
  readonly latihan: readonly Instrumen[]
  readonly explanation: string
  readonly eksperimenRumah?: { readonly langkah: string; readonly keselamatan: string }
}
