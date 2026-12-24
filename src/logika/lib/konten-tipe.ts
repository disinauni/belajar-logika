import type { InstrumenLesson } from './instrumen.js'

/**
 * Bentuk konten lesson logika (02 §E.1), dipakai dengan
 * `as const satisfies KontenLessonLogika`. EN ditulis di `content/uN/en/`
 * dengan `satisfies TerjemahanLogika<typeof lessonJPnn>`.
 *
 * Kotak alat (field `alat`) DITUNDA dari v1 (keputusan pemimpin 01 §11
 * butir 4), jadi tidak ada di sini.
 */
export interface OpsiTebakan {
  readonly id: string
  readonly teks: string
}

export interface KontenLessonLogika {
  readonly node: string
  readonly title: string
  readonly judulLatihan: string
  /** ≤40 kata, tanpa istilah target dan tanpa jawaban (03 P4). */
  readonly pengait: string
  readonly description: string
  /**
   * Teks gelembung peraga per tokoh (parafrasa). Tanpa ini gelembung memakai
   * kalimat render `kalimat.ts`. Diuji terbaca balik ke formula registri.
   */
  readonly ucapan?: Readonly<Record<string, string>>
  /** Wajib di logika: setiap lesson punya panggung. Teks khusus komponen bebas bentuk. */
  readonly peraga: {
    readonly label: string
    readonly opsiTebakan?: readonly OpsiTebakan[]
    readonly umpanBalikTebakan?: Readonly<Record<string, string>>
    readonly [k: string]: unknown
  }
  readonly sesudahPeraga: readonly string[]
  readonly latihan: readonly InstrumenLesson[]
  readonly explanation: string
  /**
   * Kata kunci jawaban tebakan peraga yang TIDAK boleh muncul di judul
   * lesson (aturan PR #114 fisika, 02 §G). Diperiksa tes judul.
   */
  readonly jawabanTebakan: readonly string[]
  /** Tautan saran ke situs lain (kom.C38 dll.), tanpa pelacakan progres. */
  readonly lihatJuga?: readonly { readonly href: string; readonly teks: string }[]
}
