import { kunciDunia, semuaValuasi } from '../dunia.js'
import { nilai, type Formula, type Valuasi } from '../formula.js'
import { formulaPetunjuk, kursi, orangDisebut, type PetunjukKisi } from '../kisi.js'
import { atomSel } from '../ruang-dunia.js'

/**
 * Kode dunia di konten boleh J/P (naskah: 'JPJ') atau T/F (`kunciDunia`):
 * keduanya dinormalkan ke T/F. Huruf lain dilempar (kesalahan konten).
 */
export function normalKode(kode: string): string {
  if (!/^[JPTF]*$/.test(kode)) throw new Error(`Kode dunia "${kode}" harus huruf J/P atau T/F`)
  return kode.replace(/J/g, 'T').replace(/P/g, 'F')
}

/** Valuasi dari kunci 'TF…' (urut atom). */
export const valuasiDariKunci = (kunci: string, atom: readonly string[]): Valuasi => Object.fromEntries(atom.map((a, i) => [a, normalKode(kunci)[i] === 'T']))

export type RuangPilihDunia =
  | { readonly atom: readonly string[] }
  | { readonly pasanganKursi: number; readonly orang: readonly [string, string] }

export interface SpekPilihDunia {
  readonly ruang: RuangPilihDunia
  readonly formula?: Formula
  readonly syarat?: { readonly hilangDari: readonly string[] }
  readonly petunjukKisi?: PetunjukKisi
}

export interface PasanganKursi {
  readonly a: number
  readonly b: number
}

/** Ruang pasangan kursi (#17 L1): (kursi orang pertama, kursi orang kedua), a ≠ b, urut baris lalu kolom. */
export function semuaPasangan(n: number): PasanganKursi[] {
  return Array.from({ length: n }, (_, i) => i + 1).flatMap((a) => Array.from({ length: n }, (_, j) => j + 1).filter((b) => b !== a).map((b) => ({ a, b })))
}
export const kunciPasangan = (p: PasanganKursi): string => `${p.a}-${p.b}`

/** Kunci semua dunia ruang, urutan baku. */
export function kunciRuang(r: RuangPilihDunia): string[] {
  if ('atom' in r) return semuaValuasi(r.atom).map((v) => kunciDunia(v, r.atom))
  return semuaPasangan(r.pasanganKursi).map(kunciPasangan)
}

/** Valuasi atom `orang:kursi` untuk satu pasangan (orang lain tidak duduk di mana pun). */
function valuasiPasangan(n: number, [x, y]: readonly [string, string], p: PasanganKursi): Valuasi {
  const v: Record<string, boolean> = {}
  for (const k of kursi(n)) {
    v[atomSel(x, k)] = k === String(p.a)
    v[atomSel(y, k)] = k === String(p.b)
  }
  return v
}

/** Kunci dunia yang seharusnya dipilih. Dihitung saat diperiksa, tidak disimpan di DOM (02 §D.2). */
export function sasaranPilihDunia(s: SpekPilihDunia): Set<string> {
  const r = s.ruang
  if ('pasanganKursi' in r) {
    const p = s.petunjukKisi
    if (!p) throw new Error('pilih-dunia pasangan kursi butuh petunjukKisi')
    const asing = orangDisebut(p).filter((o) => !r.orang.includes(o))
    if (asing.length) throw new Error(`petunjuk menyebut orang di luar pasangan: ${asing.join(', ')}`)
    const f = formulaPetunjuk(p, kursi(r.pasanganKursi))
    return new Set(semuaPasangan(r.pasanganKursi).filter((q) => nilai(f, valuasiPasangan(r.pasanganKursi, r.orang, q))).map(kunciPasangan))
  }
  const ws = semuaValuasi(r.atom)
  if (s.formula) return new Set(ws.filter((v) => nilai(s.formula as Formula, v)).map((v) => kunciDunia(v, r.atom)))
  if (s.syarat) {
    const ada = new Set(s.syarat.hilangDari.map(normalKode))
    return new Set(ws.map((v) => kunciDunia(v, r.atom)).filter((k) => !ada.has(k)))
  }
  throw new Error('pilih-dunia butuh formula atau syarat.hilangDari')
}

export interface HasilPilihDunia {
  readonly benar: boolean
  readonly salahPilih: number
  readonly terlewat: number
  /** kunci dunia salah pilih / terlewat pertama (urutan baku), untuk umpan balik */
  readonly contohSalah?: string
  readonly contohTerlewat?: string
}

export function periksaPilihDunia(s: SpekPilihDunia, pilihan: ReadonlySet<string>): HasilPilihDunia {
  const sasaran = sasaranPilihDunia(s)
  const urut = kunciRuang(s.ruang)
  const salah = urut.filter((k) => pilihan.has(k) && !sasaran.has(k))
  const lewat = urut.filter((k) => sasaran.has(k) && !pilihan.has(k))
  return {
    benar: salah.length === 0 && lewat.length === 0,
    salahPilih: salah.length,
    terlewat: lewat.length,
    ...(salah[0] ? { contohSalah: salah[0] } : {}),
    ...(lewat[0] ? { contohTerlewat: lewat[0] } : {}),
  }
}
