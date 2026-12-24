/**
 * Vektor dimensi SI (7 basis) + `rad` sebagai kuasi-dimensi yang dilacak terpisah.
 *
 * PENTING: `rad` BUKAN dimensi SI resmi — SI Brochure 2019 §2.3.4 menyatakan radian
 * tak berdimensi (rad = m/m). Kita tetap melacaknya sebagai tag pembeda karena itu
 * satu-satunya cara murah membedakan ω (rad/s) dari f (Hz = s⁻¹) DI PROTOTIPE INI —
 * lihat riset/research/fisika-kurikulum/2026-09-08-rantai-vertikal-dinamika-rotasi.md
 * node RD09. Korpus riset sendiri menyatakan kasus ini sebagai kegagalan DIM (karena
 * di akuntansi mereka radian dianggap murni tak berdimensi) — melacaknya di sini
 * adalah keputusan desain yang berbeda, bukan replikasi persis korpus. Lihat catatan
 * di README modul ini untuk penjelasan lengkap.
 *
 * BATASAN YANG DIKETAHUI DAN TIDAK DIPERBAIKI DI SINI: melacak `rad` TIDAK bisa
 * membedakan torsi (N·m) dari energi (J) — keduanya terbentuk tanpa sudut sama sekali
 * (F = gaya × lengan-jarak, bukan F × sudut), sehingga rad=0 di kedua sisi selalu.
 * Ini didokumentasikan eksplisit sebagai kegagalan DIM di
 * gaya-hukum-newton.md node F43 dan diadopsi verbatim di dinamika-rotasi.md node RD15.
 * Jangan coba "perbaiki" ini dengan menambah heuristik radian yang lebih canggih —
 * korpus riset sudah membuktikan batas ini terjadi persis ketika besaran dibentuk
 * dengan bilangan tak berdimensi yang bermakna (sudut, faktor 2π), dan torsi/energi
 * tidak melibatkan itu di kedua sisi.
 */
export interface DimVec {
  readonly m: number
  readonly kg: number
  readonly s: number
  readonly A: number
  readonly K: number
  readonly mol: number
  readonly cd: number
  readonly rad: number
}

export const DIMENSIONLESS: DimVec = {
  m: 0,
  kg: 0,
  s: 0,
  A: 0,
  K: 0,
  mol: 0,
  cd: 0,
  rad: 0,
}

const KEYS = ['m', 'kg', 's', 'A', 'K', 'mol', 'cd', 'rad'] as const

export function dimMul(a: DimVec, b: DimVec): DimVec {
  const out = { ...DIMENSIONLESS }
  for (const k of KEYS) {
    ;(out as Record<string, number>)[k] = a[k] + b[k]
  }
  return out
}

export function dimDiv(a: DimVec, b: DimVec): DimVec {
  const out = { ...DIMENSIONLESS }
  for (const k of KEYS) {
    ;(out as Record<string, number>)[k] = a[k] - b[k]
  }
  return out
}

export function dimPow(a: DimVec, n: number): DimVec {
  const out = { ...DIMENSIONLESS }
  for (const k of KEYS) {
    // `+ 0` menormalkan -0 (mis. 0 * -1) jadi 0, supaya perbandingan toEqual stabil.
    ;(out as Record<string, number>)[k] = a[k] * n + 0
  }
  return out
}

export function dimEqual(a: DimVec, b: DimVec): boolean {
  return KEYS.every((k) => a[k] === b[k])
}

/** Representasi teks ringkas untuk pesan error, mis. "kg·m²·s⁻²". */
export function dimToString(d: DimVec): string {
  const parts: string[] = []
  for (const k of KEYS) {
    const exp = d[k]
    if (exp === 0) continue
    parts.push(exp === 1 ? k : `${k}^${exp}`)
  }
  return parts.length > 0 ? parts.join('·') : '(tak berdimensi)'
}
