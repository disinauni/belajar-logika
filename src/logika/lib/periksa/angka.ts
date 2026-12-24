/**
 * `angka`: bilangan bulat tanpa satuan. Pemisah ribuan "." "," atau
 * spasi diterima ("1.024", "1,024", "1 024"); desimal ditolak.
 */
export function bacaBilangan(masukan: string): number | null {
  const s = masukan.trim().replace(/\s+/g, '')
  if (!/^-?\d{1,3}([.,]\d{3})*$|^-?\d+$/.test(s)) return null
  return Number(s.replace(/[.,]/g, ''))
}

export interface HasilAngka {
  readonly valid: boolean
  readonly benar: boolean
}

/** Umpan balik jawaban salah: khusus per nilai bila ada, lalu `lain`, lalu bawaan. */
export function umpanBalikAngka(n: number, khusus: Readonly<Record<string, string>> | undefined, lain: string | undefined, bawaan: string): string {
  return khusus?.[String(n)] ?? lain ?? bawaan
}

export function periksaAngka(kunci: number, masukan: string): HasilAngka {
  const n = bacaBilangan(masukan)
  return { valid: n !== null, benar: n === kunci }
}
