/**
 * Instrumen PG berdistraktor-miskonsepsi (disalin dari peraga-daftar-
 * diskret). Perluasan fisika: setiap opsi salah boleh membawa `umpanBalik`
 * yang menamai miskonsepsinya (protokol konflik kognitif: akui dulu dasar
 * pengamatan pelajar, baru tunjukkan batasnya), dan id miskonsepsi korpus.
 */
export interface OpsiPG {
  readonly id: string
  readonly teks: string
  readonly benar: boolean
  readonly umpanBalik?: string
  readonly miskonsepsi?: string
}

/** id tak dikenal -> false (bukan exception). */
export function periksaPilihanPG(opsi: readonly OpsiPG[], idDipilih: string): boolean {
  return opsi.some((o) => o.id === idDipilih && o.benar)
}
