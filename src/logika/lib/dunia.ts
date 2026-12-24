import { atomDi, jika, nilai, danSemua, type Formula, type Valuasi } from './formula.js'

/**
 * Mesin enumerasi dunia: semua 2ⁿ valuasi atas n atom, lalu keputusan
 * EKSAK (bukan sampling) untuk ekuivalensi, tautologi, keabsahan.
 *
 * Urutan dunia baku: baris tabel kebenaran buku teks, atom pertama
 * berganti paling lambat, dan BENAR sebelum SALAH (TT, TF, FT, FF).
 * Urutan ini dipakai juga oleh kartu Mesin Dunia-dunia, sehingga kartu
 * yang bertahan, dibaca baris demi baris, persis tabel kebenaran.
 */

/** Batas atas yang masuk akal untuk soal ajar (2¹² = 4096 baris). */
export const BATAS_ATOM = 12

export function semuaValuasi(atomList: readonly string[]): Valuasi[] {
  if (new Set(atomList).size !== atomList.length) throw new Error('Daftar atom berisi duplikat')
  if (atomList.length > BATAS_ATOM) throw new Error(`Lebih dari ${BATAS_ATOM} atom: tabel terlalu besar untuk soal ajar`)
  const n = atomList.length
  const keluar: Valuasi[] = []
  for (let i = 0; i < 2 ** n; i++) {
    const v: Record<string, boolean> = {}
    atomList.forEach((a, k) => {
      // bit paling kiri = atom pertama; bit 0 berarti BENAR supaya baris pertama semua benar
      v[a] = ((i >> (n - 1 - k)) & 1) === 0
    })
    keluar.push(v)
  }
  return keluar
}

/** Gabungan atom beberapa formula, urut kemunculan. */
export function atomGabungan(fs: readonly Formula[], tambahan: readonly string[] = []): string[] {
  const keluar = [...tambahan]
  for (const f of fs) for (const a of atomDi(f)) if (!keluar.includes(a)) keluar.push(a)
  return keluar
}

export interface BarisTabel {
  readonly valuasi: Valuasi
  readonly nilai: boolean
}

/** Tabel kebenaran: dihasilkan mesin, tidak pernah diisi tangan. */
export function tabelKebenaran(f: Formula, atomList: readonly string[] = atomDi(f)): BarisTabel[] {
  return semuaValuasi(atomList).map((v) => ({ valuasi: v, nilai: nilai(f, v) }))
}

/** Dunia (valuasi) yang membuat SEMUA formula benar. */
export function duniaMemenuhi(fs: readonly Formula[], atomList: readonly string[] = atomGabungan(fs)): Valuasi[] {
  return semuaValuasi(atomList).filter((v) => fs.every((f) => nilai(f, v)))
}

export type Jenis = 'tautologi' | 'kontradiksi' | 'kontingensi'

export function jenisFormula(f: Formula): Jenis {
  const t = tabelKebenaran(f)
  if (t.every((b) => b.nilai)) return 'tautologi'
  if (t.every((b) => !b.nilai)) return 'kontradiksi'
  return 'kontingensi'
}

export const tautologi = (f: Formula) => jenisFormula(f) === 'tautologi'

export type HasilSetara = { readonly setara: true } | { readonly setara: false; readonly penyangkal: Valuasi }

/**
 * Ekuivalensi eksak. Kalau tidak setara, kembalikan satu baris penyangkal
 * (dunia pertama tempat keduanya berbeda) sebagai umpan balik untuk pelajar.
 */
export function setara(a: Formula, b: Formula): HasilSetara {
  const atomList = atomGabungan([a, b])
  for (const v of semuaValuasi(atomList)) if (nilai(a, v) !== nilai(b, v)) return { setara: false, penyangkal: v }
  return { setara: true }
}

/** Argumen sah ⇔ (premis₁ ∧ … ∧ premisₖ) → kesimpulan adalah tautologi. */
export function argumenSah(premis: readonly Formula[], kesimpulan: Formula): HasilSetara {
  const f = jika(danSemua(premis), kesimpulan)
  const atomList = atomGabungan([f])
  for (const v of semuaValuasi(atomList)) if (!nilai(f, v)) return { setara: false, penyangkal: v }
  return { setara: true }
}

/** Kunci string stabil untuk satu valuasi atas daftar atom (mis. "TFF"). */
export const kunciDunia = (v: Valuasi, atomList: readonly string[]): string =>
  atomList.map((a) => (v[a] ? 'T' : 'F')).join('')
