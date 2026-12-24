import { DIMENSIONLESS, dimMul, dimPow, type DimVec } from './dimensi.js'

/**
 * Pembaca satuan (ditulis ulang dari input-numerik-satuan/unit-parser.ts,
 * issue #102). Prinsip yang dipertahankan dari prototipe lama: registri
 * hanya berisi ATOM; satuan majemuk (km/jam, N·m) disusun dari atom lewat
 * aritmetika dimensi, sehingga N·m ≡ J MUNCUL dari hitungan, bukan tabel.
 *
 * Yang baru:
 *  - spasi, `·`, `*`, dan `.` di antara huruf berarti KALI (prototipe lama
 *    menghapus spasi, sehingga `N m` jadi `Nm`; begitu prefiks ada, `m s`
 *    akan terbaca `ms` = milidetik);
 *  - prefiks SI (G M k h d c m μ µ u n p) hanya pada atom `bisaDiprefiks`,
 *    dengan aturan "cocok persis dulu, baru prefiks + atom";
 *  - pangkat gaya ketik HP: `m/s2`, `s^-1`, `s⁻¹`, `m/s/s`, `J/(kg·K)`;
 *  - huruf besar yang salah (`M/S`) -> `ambigu` dengan saran, tidak
 *    diterima diam-diam (M = mega);
 *  - ejaan lokal yang bertabrakan (`km/j`: j bisa joule) -> `ambigu`.
 *
 * Suhu Celsius SENGAJA belum ada: skalanya afin (K = °C + 273,15) dan butuh
 * deklarasi `mutlak | selisih` di soal. v1 (optika) tidak membutuhkannya.
 */
export interface AtomSatuan {
  readonly simbol: string
  /** Kata yang dicocokkan tanpa peka huruf ('Meter', 'DETIK'). */
  readonly alias: readonly string[]
  readonly dim: DimVec
  readonly faktor: number
  readonly bisaDiprefiks: boolean
}

const d = (parsial: Partial<DimVec>): DimVec => ({ ...DIMENSIONLESS, ...parsial })

export const ATOM_SATUAN: readonly AtomSatuan[] = [
  { simbol: 'm', alias: ['meter', 'metre'], dim: d({ m: 1 }), faktor: 1, bisaDiprefiks: true },
  { simbol: 's', alias: ['sekon', 'detik', 'second', 'seconds', 'sec'], dim: d({ s: 1 }), faktor: 1, bisaDiprefiks: true },
  { simbol: 'kg', alias: ['kilogram'], dim: d({ kg: 1 }), faktor: 1, bisaDiprefiks: false },
  { simbol: 'g', alias: ['gram'], dim: d({ kg: 1 }), faktor: 1e-3, bisaDiprefiks: true },
  { simbol: 'A', alias: ['ampere'], dim: d({ A: 1 }), faktor: 1, bisaDiprefiks: true },
  { simbol: 'K', alias: ['kelvin'], dim: d({ K: 1 }), faktor: 1, bisaDiprefiks: false },
  { simbol: 'rad', alias: ['radian'], dim: d({ rad: 1 }), faktor: 1, bisaDiprefiks: true },
  { simbol: '°', alias: ['derajat', 'deg', 'degree', 'degrees'], dim: d({ rad: 1 }), faktor: Math.PI / 180, bisaDiprefiks: false },
  { simbol: 'jam', alias: ['h', 'hour', 'hours', 'hr'], dim: d({ s: 1 }), faktor: 3600, bisaDiprefiks: false },
  { simbol: 'menit', alias: ['min', 'minute', 'minutes'], dim: d({ s: 1 }), faktor: 60, bisaDiprefiks: false },
  { simbol: 'L', alias: ['l', 'liter', 'litre'], dim: d({ m: 3 }), faktor: 1e-3, bisaDiprefiks: true },
  { simbol: 'Hz', alias: ['hertz'], dim: d({ s: -1 }), faktor: 1, bisaDiprefiks: true },
  { simbol: 'N', alias: ['newton'], dim: d({ kg: 1, m: 1, s: -2 }), faktor: 1, bisaDiprefiks: true },
  // J SENGAJA berdimensi sama dengan N·m (torsi): batasan DIM yang terdokumentasi.
  { simbol: 'J', alias: ['joule'], dim: d({ kg: 1, m: 2, s: -2 }), faktor: 1, bisaDiprefiks: true },
  { simbol: 'W', alias: ['watt'], dim: d({ kg: 1, m: 2, s: -3 }), faktor: 1, bisaDiprefiks: true },
  { simbol: 'Pa', alias: ['pascal'], dim: d({ kg: 1, m: -1, s: -2 }), faktor: 1, bisaDiprefiks: true },
  // Dioptri: kekuatan lensa, 1 D = 1 m⁻¹ (optika #26).
  { simbol: 'D', alias: ['dioptri', 'dioptre', 'diopter', 'dpt'], dim: d({ m: -1 }), faktor: 1, bisaDiprefiks: false },
]

export const PREFIKS: Readonly<Record<string, number>> = {
  G: 1e9, M: 1e6, k: 1e3, h: 1e2, d: 1e-1, c: 1e-2, m: 1e-3, μ: 1e-6, µ: 1e-6, u: 1e-6, n: 1e-9, p: 1e-12,
}

/** Ejaan lokal yang lazim tapi bertabrakan: tanyakan, jangan tebak. */
const EJAAN_LOKAL: Readonly<Record<string, string>> = {
  kmh: 'km/jam',
  kpj: 'km/jam',
  'km/j': 'km/jam',
  mps: 'm/s',
  'm/dt': 'm/s',
}

export type HasilSatuan =
  | { readonly ok: true; readonly dim: DimVec; readonly faktor: number; readonly kanonik: string }
  | { readonly ok: false; readonly kode: 'satuan-kosong' | 'satuan-tak-dikenal'; readonly token?: string }
  | { readonly ok: 'ambigu'; readonly saran: string; readonly alasan: 'huruf' | 'ejaan-lokal' }

interface AtomTerbaca {
  readonly dim: DimVec
  readonly faktor: number
  readonly kanonik: string
}

function cariAtom(simbol: string): AtomTerbaca | null {
  const persis = ATOM_SATUAN.find((a) => a.simbol === simbol)
  if (persis) return { dim: persis.dim, faktor: persis.faktor, kanonik: persis.simbol }
  const kecil = simbol.toLowerCase()
  const alias = ATOM_SATUAN.find((a) => a.alias.includes(simbol) || (simbol.length > 2 && a.alias.includes(kecil)))
  if (alias) return { dim: alias.dim, faktor: alias.faktor, kanonik: alias.simbol }
  for (const [p, f] of Object.entries(PREFIKS)) {
    if (!simbol.startsWith(p) || simbol.length <= p.length) continue
    const sisa = simbol.slice(p.length)
    const atom = ATOM_SATUAN.find((a) => a.bisaDiprefiks && (a.simbol === sisa || (sisa.length === 1 && a.alias.includes(sisa))))
    if (atom) return { dim: atom.dim, faktor: f * atom.faktor, kanonik: `${p === 'µ' || p === 'u' ? 'μ' : p}${atom.simbol}` }
  }
  return null
}

const SUPER: Readonly<Record<string, string>> = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' }

/** Satu token: simbol + pangkat opsional (^n, ², ⁻¹, atau digit menempel: s2). */
function bacaToken(token: string): { readonly atom: AtomTerbaca; readonly pangkat: number } | null {
  const m = /^(.*?)(?:\^\(?([+-]?\d+)\)?|([⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)|(\d+))?$/.exec(token)
  if (!m) return null
  const simbol = m[1] ?? ''
  let pangkat = 1
  if (m[2] !== undefined) pangkat = Number(m[2])
  else if (m[3] !== undefined) pangkat = Number(m[3].replace(/./g, (c) => SUPER[c] ?? c))
  else if (m[4] !== undefined) pangkat = Number(m[4])
  if (simbol.length === 0 || !Number.isFinite(pangkat) || pangkat === 0) return null
  const atom = cariAtom(simbol)
  return atom ? { atom, pangkat } : null
}

interface Faktor {
  readonly teks: string
  readonly penyebut: boolean
}

/** Memecah teks satuan menjadi token berpenanda pembilang/penyebut. */
function pecah(teks: string): Faktor[] | null {
  const hasil: Faktor[] = []
  let penyebut = false
  let dalamKurung = false
  let kurungPenyebut = false
  let buf = ''
  const dorong = () => {
    if (buf.length > 0) hasil.push({ teks: buf, penyebut: dalamKurung ? kurungPenyebut : penyebut })
    buf = ''
  }
  for (let i = 0; i < teks.length; i++) {
    const c = teks[i] ?? ''
    const sebelum = teks[i - 1] ?? ''
    const sesudah = teks[i + 1] ?? ''
    if (c === '/') {
      dorong()
      if (dalamKurung) return null
      penyebut = true
      continue
    }
    if (c === '(') {
      dorong()
      if (dalamKurung) return null
      dalamKurung = true
      kurungPenyebut = penyebut
      continue
    }
    if (c === ')') {
      dorong()
      if (!dalamKurung) return null
      dalamKurung = false
      penyebut = false
      continue
    }
    const titikKali = c === '.' && /\p{L}/u.test(sebelum) && /\p{L}/u.test(sesudah)
    if (c === ' ' || c === '·' || c === '*' || c === '⋅' || titikKali) {
      dorong()
      // Sesudah "/" satu token saja yang dibalik (m/s s = m·s⁰); kecuali di kurung.
      if (!dalamKurung && hasil.length > 0 && hasil[hasil.length - 1]?.penyebut) penyebut = false
      continue
    }
    buf += c
  }
  dorong()
  if (dalamKurung) return null
  return hasil
}

function susun(teks: string): HasilSatuan {
  const faktor = pecah(teks)
  if (faktor === null || faktor.length === 0) return { ok: false, kode: 'satuan-tak-dikenal', token: teks }
  let dim = DIMENSIONLESS
  let skala = 1
  const atas: string[] = []
  const bawah: string[] = []
  for (const f of faktor) {
    // "1/m": angka 1 di pembilang hanya penanda, bukan satuan.
    if (f.teks === '1' && !f.penyebut) continue
    const t = bacaToken(f.teks)
    if (t === null) return { ok: false, kode: 'satuan-tak-dikenal', token: f.teks }
    const p = f.penyebut ? -t.pangkat : t.pangkat
    dim = dimMul(dim, dimPow(t.atom.dim, p))
    skala *= t.atom.faktor ** p
    const k = Math.abs(p) === 1 ? t.atom.kanonik : `${t.atom.kanonik}^${Math.abs(p)}`
    ;(p > 0 ? atas : bawah).push(k)
  }
  atas.sort()
  bawah.sort()
  const kanonik = (atas.join('·') || '1') + (bawah.length > 0 ? `/${bawah.join('·')}` : '')
  return { ok: true, dim, faktor: skala, kanonik }
}

/** Membaca teks satuan. String kosong -> `satuan-kosong`. */
export function bacaSatuan(raw: string): HasilSatuan {
  const teks = raw.trim().replace(/\s*\/\s*/g, '/').replace(/\s+/g, ' ')
  if (teks.length === 0) return { ok: false, kode: 'satuan-kosong' }
  const lokal = EJAAN_LOKAL[teks.toLowerCase()]
  if (lokal !== undefined) return { ok: 'ambigu', saran: lokal, alasan: 'ejaan-lokal' }
  const hasil = susun(teks)
  if (hasil.ok !== false) return hasil
  // Huruf besar/kecil berbeda arti (M = mega). Kalau versi huruf kecil
  // terbaca, tanyakan; pemanggil yang memutuskan apakah saran itu cocok.
  const kecil = teks.toLowerCase()
  if (kecil !== teks && susun(kecil).ok === true) return { ok: 'ambigu', saran: kecil, alasan: 'huruf' }
  return hasil
}
