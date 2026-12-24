import { atau, atauSalahSatu, BENAR, dan, danSemua, jika, tidak, atom, type Formula } from './formula.js'
import { atomSel, ruangPermutasi, saring, statusDari, tanpaTiap, type Penempatan, type RuangAtom } from './ruang-dunia.js'
import type { StatusTekaTeki } from './pulau.js'

/**
 * Teka-teki kisi (#15–#18, #21) sebagai DATA (02 §B.4). Petunjuk ditulis
 * sebagai objek bertag, diterjemahkan ke formula atas atom `orang:benda`
 * di ruang permutasi, sehingga kisi bisa dilapis dengan topi (#21).
 *
 * Untuk bangku berderet (#17), "benda" adalah kursi dan urutannya adalah
 * posisi dari kiri: petunjuk hubungan (`bersebelahan`, `tepatKanan`,
 * `diUjung`) memakai indeks benda.
 */
export interface Sel {
  readonly orang: string
  readonly benda: string
}

export type PetunjukKisi =
  /** orang tidak memiliki benda mana pun dari daftar */
  | { readonly jenis: 'bukan'; readonly orang: string; readonly benda: readonly string[] }
  /** orang memiliki salah satu benda dari daftar */
  | { readonly jenis: 'salahSatu'; readonly orang: string; readonly benda: readonly string[] }
  /** kalau `syarat` maka `akibat` */
  | { readonly jenis: 'jika'; readonly syarat: Sel; readonly akibat: Sel }
  /** posisi a dan b berselisih satu (atau tidak, bila `tidak`) */
  | { readonly jenis: 'bersebelahan'; readonly a: string; readonly b: string; readonly tidak?: true }
  /** a dan b TIDAK bersebelahan (05 D11, #17 P1); sama dengan `bersebelahan` + `tidak`, jenisnya eksplisit */
  | { readonly jenis: 'tidakBersebelahan'; readonly a: string; readonly b: string }
  /** a duduk tepat di sebelah kanan b: posisi(a) = posisi(b) + 1 */
  | { readonly jenis: 'tepatKanan'; readonly a: string; readonly b: string }
  /** orang di posisi pertama atau terakhir (atau tidak, bila `tidak`) */
  | { readonly jenis: 'diUjung'; readonly orang: string; readonly tidak?: true }

export interface Kisi {
  readonly id: string
  readonly orang: readonly string[]
  /** Benda, atau kursi urut dari kiri. */
  readonly benda: readonly string[]
  readonly petunjuk: readonly PetunjukKisi[]
}

export function orangDisebut(p: PetunjukKisi): string[] {
  switch (p.jenis) {
    case 'bukan':
    case 'salahSatu':
    case 'diUjung':
      return [p.orang]
    case 'jika':
      return p.syarat.orang === p.akibat.orang ? [p.syarat.orang] : [p.syarat.orang, p.akibat.orang]
    case 'bersebelahan':
    case 'tidakBersebelahan':
    case 'tepatKanan':
      return [p.a, p.b]
  }
}

const A = (o: string, b: string): Formula => atom(atomSel(o, b))

/** Formula petunjuk atas atom `orang:benda` (dibaca di ruang permutasi). */
export function formulaPetunjuk(p: PetunjukKisi, benda: readonly string[]): Formula {
  const pos = (o: string, i: number) => (i >= 0 && i < benda.length ? A(o, benda[i] as string) : null)
  switch (p.jenis) {
    case 'bukan':
      return danSemua(p.benda.map((b) => tidak(A(p.orang, b))))
    case 'salahSatu':
      return atauSalahSatu(p.benda.map((b) => A(p.orang, b)))
    case 'jika':
      return jika(A(p.syarat.orang, p.syarat.benda), A(p.akibat.orang, p.akibat.benda))
    case 'bersebelahan': {
      const f = atauSalahSatu(
        benda.map((_, i) => dan(pos(p.a, i) as Formula, atauSalahSatu([pos(p.b, i - 1), pos(p.b, i + 1)].filter((x): x is Formula => x !== null)))),
      )
      return p.tidak ? tidak(f) : f
    }
    case 'tidakBersebelahan':
      return formulaPetunjuk({ jenis: 'bersebelahan', a: p.a, b: p.b, tidak: true }, benda)
    case 'tepatKanan':
      return atauSalahSatu(benda.slice(1).map((_, k) => dan(pos(p.a, k + 1) as Formula, pos(p.b, k) as Formula)))
    case 'diUjung': {
      const f = benda.length === 0 ? BENAR : atau(A(p.orang, benda[0] as string), A(p.orang, benda[benda.length - 1] as string))
      return p.tidak ? tidak(f) : f
    }
  }
}

/** Ruang permutasi kisi; petunjuknya adalah `formulaPetunjuk(p, benda)`. */
export const ruangKisi = (k: Pick<Kisi, 'orang' | 'benda'>): RuangAtom<Penempatan> => ruangPermutasi(k.orang, k.benda)

/** Bangku berderet: kursi '1'..'n' dari kiri. */
export const kursi = (n: number): string[] => Array.from({ length: n }, (_, i) => String(i + 1))

export const formulaKisi = (k: Kisi): Formula[] => k.petunjuk.map((p) => formulaPetunjuk(p, k.benda))

export function memenuhi(w: Penempatan, p: PetunjukKisi, k: Pick<Kisi, 'orang' | 'benda'>): boolean {
  return ruangKisi(k).lolos(w, formulaPetunjuk(p, k.benda))
}

export interface HasilKisi {
  readonly solusi: readonly Penempatan[]
  readonly status: StatusTekaTeki
  /** Banyak susunan sebelum petunjuk (n!). */
  readonly total: number
}

export function selesaikanKisi(k: Kisi): HasilKisi {
  validasiKisi(k)
  const r = ruangKisi(k)
  const solusi = saring(r, formulaKisi(k))
  return { solusi, status: statusDari(solusi.length), total: r.semua().length }
}

/** Banyak solusi bila petunjuk ke-i dihapus. */
export const petunjukPerlu = (k: Kisi): number[] => tanpaTiap(ruangKisi(k), formulaKisi(k))

export function validasiKisi(k: Kisi): void {
  if (new Set(k.orang).size !== k.orang.length || new Set(k.benda).size !== k.benda.length) throw new Error(`${k.id}: orang/benda duplikat`)
  if (k.orang.length !== k.benda.length) throw new Error(`${k.id}: banyak orang ≠ banyak benda`)
  for (const p of k.petunjuk) {
    for (const o of orangDisebut(p)) if (!k.orang.includes(o)) throw new Error(`${k.id}: orang "${o}" tak terdaftar`)
    const bs = p.jenis === 'bukan' || p.jenis === 'salahSatu' ? p.benda : p.jenis === 'jika' ? [p.syarat.benda, p.akibat.benda] : []
    for (const b of bs) if (!k.benda.includes(b)) throw new Error(`${k.id}: benda "${b}" tak terdaftar`)
  }
}

/* ---------- Langkah langsung (model penalaran manusia) ---------- */

/** Benda yang masih mungkin per orang. */
export type Domain = Readonly<Record<string, readonly string[]>>

export type SebabLangkah =
  | { readonly jenis: 'petunjuk'; readonly indeks: number }
  /** baris orang tinggal satu benda → benda itu disilang dari orang lain */
  | { readonly jenis: 'baris'; readonly orang: string }
  /** kolom benda tinggal satu orang → orang itu dicentang */
  | { readonly jenis: 'kolom'; readonly benda: string }

export interface Langkah {
  readonly sebab: SebabLangkah
  readonly aksi: 'silang' | 'centang'
  readonly orang: string
  readonly benda: string
}

export interface HasilLangkah {
  readonly domain: Domain
  readonly langkah: readonly Langkah[]
  /** selesai = setiap baris tinggal satu; runtuh = ada baris kosong; macet = berhenti tanpa keduanya */
  readonly keadaan: 'selesai' | 'macet' | 'runtuh'
}

const kombinasi = (lists: readonly (readonly string[])[]): string[][] =>
  lists.reduce<string[][]>((acc, l) => acc.flatMap((a) => l.map((x) => [...a, x])), [[]])

export const domainPenuh = (k: Pick<Kisi, 'orang' | 'benda'>): Domain => Object.fromEntries(k.orang.map((o) => [o, [...k.benda]]))

/**
 * Langkah langsung (01 §10): setiap petunjuk hanya melihat orang yang
 * disebutnya (benda mereka harus berbeda), lalu dua aturan satu-satu:
 * baris tinggal satu dan kolom tinggal satu. Diulang sampai tidak ada
 * yang berubah. Tanpa andaikan. Urutan langkah deterministik, sehingga
 * bisa diputar ulang sebagai animasi (L-14).
 */
export function langkahLangsung(k: Kisi, domainAwal: Domain = domainPenuh(k)): HasilLangkah {
  const dom: Record<string, Set<string>> = Object.fromEntries(k.orang.map((o) => [o, new Set(domainAwal[o] ?? [])]))
  const langkah: Langkah[] = []
  let ubah = true
  /** baris yang ✓-nya sudah dicatat sebagai langkah (atau sudah tunggal sejak awal, mis. andaikan) */
  const dicentang = new Set<string>()
  const fs = formulaKisi(k)
  const r = ruangKisi(k)
  for (const o of k.orang) if (dom[o]?.size === 1) dicentang.add(o)
  /** silang satu sel; bila barisnya tinggal satu, sel sisa langsung dicatat ✓ (05 §0.1: "✗6 + ✓1") */
  const silang = (o: string, b: string, sebab: SebabLangkah) => {
    const d = dom[o] as Set<string>
    if (!d.delete(b)) return
    ubah = true
    langkah.push({ sebab, aksi: 'silang', orang: o, benda: b })
    const sisa = [...d][0]
    if (d.size === 1 && sisa !== undefined && !dicentang.has(o)) {
      dicentang.add(o)
      langkah.push({ sebab: { jenis: 'baris', orang: o }, aksi: 'centang', orang: o, benda: sisa })
    }
  }
  const lengkapi = (sebagian: Record<string, string>): Penempatan => {
    // nilai formula petunjuk hanya bergantung pada orang yang disebutnya;
    // orang lain diberi benda sisa sembarang supaya valuasi lengkap
    const sisa = k.benda.filter((b) => !Object.values(sebagian).includes(b))
    const lain = k.orang.filter((o) => !(o in sebagian))
    return { ...sebagian, ...Object.fromEntries(lain.map((o, i) => [o, sisa[i] as string])) }
  }
  while (ubah) {
    ubah = false
    k.petunjuk.forEach((p, indeks) => {
      const vs = orangDisebut(p)
      const ok = kombinasi(vs.map((o) => [...(dom[o] as Set<string>)]))
        .filter((nilaiBenda) => new Set(nilaiBenda).size === vs.length)
        .map((nilaiBenda) => Object.fromEntries(vs.map((o, i) => [o, nilaiBenda[i] as string])))
        .filter((w) => r.lolos(lengkapi(w), fs[indeks] as Formula))
      for (const o of vs)
        for (const b of [...(dom[o] as Set<string>)])
          if (!ok.some((w) => w[o] === b)) silang(o, b, { jenis: 'petunjuk', indeks })
    })
    for (const o of k.orang)
      if (dom[o]?.size === 1) {
        const b = [...(dom[o] as Set<string>)][0] as string
        for (const q of k.orang) if (q !== o) silang(q, b, { jenis: 'baris', orang: o })
      }
    for (const b of k.benda) {
      const ps = k.orang.filter((o) => dom[o]?.has(b))
      const satu = ps[0]
      if (ps.length === 1 && satu !== undefined && (dom[satu]?.size ?? 0) > 1) {
        dom[satu] = new Set([b])
        dicentang.add(satu)
        ubah = true
        langkah.push({ sebab: { jenis: 'kolom', benda: b }, aksi: 'centang', orang: satu, benda: b })
      }
    }
  }
  const domain = Object.fromEntries(k.orang.map((o) => [o, k.benda.filter((b) => dom[o]?.has(b))]))
  const keadaan = k.orang.some((o) => domain[o]?.length === 0) ? 'runtuh' : k.orang.every((o) => domain[o]?.length === 1) ? 'selesai' : 'macet'
  return { domain, langkah, keadaan }
}

/**
 * Pensil andaikan (#18): pasang satu sel sebagai ✓, lalu jalankan langkah
 * langsung. `runtuh` berarti sel itu PASTI salah (bukti dengan kontradiksi).
 */
export function andaikan(k: Kisi, sel: Sel, domain: Domain = langkahLangsung(k).domain): HasilLangkah {
  return langkahLangsung(k, { ...domain, [sel.orang]: [sel.benda] })
}

/** Sel yang masih terbuka dan andaiannya runtuh lewat langkah langsung. */
export function selRuntuh(k: Kisi, domain: Domain = langkahLangsung(k).domain): Sel[] {
  return k.orang.flatMap((o) =>
    (domain[o] ?? []).length < 2 ? [] : (domain[o] ?? []).filter((b) => andaikan(k, { orang: o, benda: b }, domain).keadaan === 'runtuh').map((b) => ({ orang: o, benda: b })),
  )
}
