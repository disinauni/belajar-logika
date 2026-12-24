import { atau, atom, dan, jika, nilai, tidak, type Formula } from '../../lib/formula.js'
import { ketat } from '../../lib/teka-teki/u2.js'
import type { Benda } from './BarisanBenda.js'

/** #8 peraga: urutan tampil 04 #8 (tanpa kucing belang, 04 §0.1 butir 8). */
export const KUCING: readonly Benda[] = [
  { id: 'k1', warna: 'oranye' },
  { id: 'k2', warna: 'hitam' },
  { id: 'k3', warna: 'abu' },
  { id: 'k4', warna: 'krem' },
  { id: 'k5', warna: 'putih' },
  { id: 'k6', warna: 'oranye' },
  { id: 'k7', warna: 'cokelat' },
  { id: 'k8', warna: 'abu' },
]

/** Warna yang diucapkan Dimas dan "lawan kata"-nya. */
export const WARNA_DIMAS = 'hitam'
export const WARNA_LAWAN = 'putih'

/** Kucing yang mungkin milik Dimas (Pembual): yang BUKAN hitam. Dihitung, tidak ditulis. */
export const kucingMungkin = (): readonly Benda[] => KUCING.filter((k) => k.warna !== WARNA_DIMAS)

/** #8 L1: lemari Wati, urutan tampil 04 #8 L1. */
export const KAUS: readonly Benda[] = [
  { id: 's1', warna: 'merah' },
  { id: 's2', warna: 'biru' },
  { id: 's3', warna: 'hijau' },
  { id: 's4', warna: 'kuning' },
  { id: 's5', warna: 'biru' },
  { id: 's6', warna: 'putih' },
  { id: 's7', warna: 'hitam' },
  { id: 's8', warna: 'ungu' },
]
export const WARNA_WATI = 'biru'

export type HasilKaus = { readonly benar: true } | { readonly benar: false; readonly alasan: 'ada-biru' | 'kurang' }

/** Penilaian eksak L1: pilihan = himpunan kaus yang bukan biru (dihitung saat Periksa). */
export function periksaKaus(pilihan: ReadonlySet<string>): HasilKaus {
  if (KAUS.some((k) => k.warna === WARNA_WATI && pilihan.has(k.id))) return { benar: false, alasan: 'ada-biru' }
  if (KAUS.some((k) => k.warna !== WARNA_WATI && !pilihan.has(k.id))) return { benar: false, alasan: 'kurang' }
  return { benar: true }
}

/* ---------- #10 Kantin "Atau" ---------- */

export type Kasir = 'ketat' | 'longgar'
export type IdNampan = 'kosong' | 'teh' | 'kopi' | 'keduanya'
export const KASIR: readonly Kasir[] = ['ketat', 'longgar']
export const NAMPAN: readonly IdNampan[] = ['kosong', 'teh', 'kopi', 'keduanya']

export const idNampan = (teh: boolean, kopi: boolean): IdNampan => (teh && kopi ? 'keduanya' : teh ? 'teh' : kopi ? 'kopi' : 'kosong')
export const isiNampan = (n: IdNampan): { teh: boolean; kopi: boolean } => ({ teh: n === 'teh' || n === 'keduanya', kopi: n === 'kopi' || n === 'keduanya' })

/** Putusan kasir dihitung mesin: longgar = atau, ketat = tepat satu (bentuk `ketat` registri #10). */
export function kasirTerima(k: Kasir, n: IdNampan): boolean {
  const f = k === 'longgar' ? atau(atom('teh'), atom('kopi')) : ketat(atom('teh'), atom('kopi'))
  return nilai(f, isiNampan(n))
}

/* ---------- #12 Janji Payung (L-12, dipakai ulang #24) ---------- */

export interface Hari {
  readonly id: string
  /** syarat janji terjadi (mis. hujan) */
  readonly syarat: boolean
  /** akibat janji terjadi (mis. membawa payung) */
  readonly akibat: boolean
}

/** Empat hari Bu Ratna (04 #12): Senin hujan+payung … Kamis cerah tanpa. */
export const HARI_PAYUNG: readonly Hari[] = [
  { id: 'senin', syarat: true, akibat: true },
  { id: 'selasa', syarat: false, akibat: true },
  { id: 'rabu', syarat: true, akibat: false },
  { id: 'kamis', syarat: false, akibat: false },
]

/** Janji "kalau syarat, maka akibat" sebagai formula mesin. */
export const JANJI: Formula = jika(atom('syarat'), atom('akibat'))

/** Janji ditepati di hari ini? Dihitung `nilai(jika)`, bukan ditulis. */
export const janjiDitepati = (h: Hari, janji: Formula = JANJI): boolean => nilai(janji, { syarat: h.syarat, akibat: h.akibat })

/* ---------- #13 Dua Kalimat Kembar ---------- */

const J3 = ['andre', 'puspa', 'rizal'] as const
/** k1 "Tidak semua dari kami jujur." */
export const K1_TIDAK_SEMUA: Formula = tidak(dan(dan(atom(J3[0]), atom(J3[1])), atom(J3[2])))
/** k2 "Kami semua tidak jujur." */
export const K2_SEMUA_TIDAK: Formula = dan(dan(tidak(atom(J3[0])), tidak(atom(J3[1]))), tidak(atom(J3[2])))

/** "Tepat dua di antara a, b, c jujur" disusun dari atau tiga suku dan (04 #13 L1). */
export const tepatDua = (a: string, b: string, c: string): Formula =>
  atau(atau(dan(dan(atom(a), atom(b)), tidak(atom(c))), dan(dan(atom(a), tidak(atom(b))), atom(c))), dan(dan(tidak(atom(a)), atom(b)), atom(c)))
