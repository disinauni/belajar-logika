import { kunciDunia, semuaValuasi } from './dunia.js'
import { atauSalahSatu, atom, danSemua, nilai, tepatSatu, tidak, type Formula, type Valuasi } from './formula.js'
import { syaratUcapan, type StatusTekaTeki, type Ucapan } from './pulau.js'

/**
 * Ruang dunia generik (02 §B.4). Satu antarmuka untuk semua jenis dunia
 * v1: jujur–pembual (2ⁿ), pasangan satu-satu (n!), pelaku, dan dunia
 * berlapis (hasil kali). Semua penilaian, rak kartu (L-10), dan tes
 * konten memanggil fungsi di sini, bukan menghitung sendiri.
 *
 * Urutan `semua()` selalu baku dan deterministik (03 L4): kartu yang sama
 * muncul di tempat yang sama di setiap lesson.
 */
export interface Ruang<W, P> {
  readonly semua: () => readonly W[]
  /** Kunci string stabil untuk satu dunia (dipakai `data-*` dan pilihan). */
  readonly kunci: (w: W) => string
  readonly lolos: (w: W, p: P) => boolean
}

export const statusDari = (n: number): StatusTekaTeki => (n === 0 ? 'nol' : n === 1 ? 'tunggal' : 'banyak')

/** Dunia yang lolos semua petunjuk (default: semua dunia ruang). */
export function saring<W, P>(r: Ruang<W, P>, ps: readonly P[], ws: readonly W[] = r.semua()): W[] {
  return ws.filter((w) => ps.every((p) => r.lolos(w, p)))
}

export const status = <W, P>(r: Ruang<W, P>, ps: readonly P[]): StatusTekaTeki => statusDari(saring(r, ps).length)

/** Banyak dunia tersisa sesudah petunjuk ke-0..k dilepas berurutan; elemen pertama = semua dunia. */
export function jejak<W, P>(r: Ruang<W, P>, ps: readonly P[]): number[] {
  const keluar = [r.semua().length]
  let ws: readonly W[] = r.semua()
  for (const p of ps) {
    ws = ws.filter((w) => r.lolos(w, p))
    keluar.push(ws.length)
  }
  return keluar
}

/** Banyak dunia tersisa bila petunjuk ke-i dihapus (klaim "setiap petunjuk perlu"). */
export const tanpaTiap = <W, P>(r: Ruang<W, P>, ps: readonly P[]): number[] => ps.map((_, i) => saring(r, ps.filter((_p, j) => j !== i)).length)

/* ---------- Ruang berbasis atom ---------- */

/**
 * Petunjuk atas ruang atom: formula biasa (aturan cerita, mis. "tepat satu
 * pembual") atau ucapan warga (dibaca sebagai syarat pengucap ↔ isi).
 */
export type PetunjukAtom = Formula | Ucapan

export const keFormula = (p: PetunjukAtom): Formula => ('kind' in p ? p : syaratUcapan(p))

/** Ruang yang setiap dunianya bisa dibaca sebagai valuasi atas atom bernama. */
export interface RuangAtom<W> extends Ruang<W, PetunjukAtom> {
  readonly atom: readonly string[]
  readonly valuasi: (w: W) => Valuasi
}

function ruangAtom<W>(atom: readonly string[], semua: readonly W[], valuasi: (w: W) => Valuasi, kunci: (w: W) => string): RuangAtom<W> {
  return { atom, semua: () => semua, valuasi, kunci, lolos: (w, p) => nilai(keFormula(p), valuasi(w)) }
}

/** Pulau jujur–pembual: atom = id tokoh ("tokoh ini jujur"), urutan baku `semuaValuasi`. */
export function ruangPulau(tokoh: readonly string[]): RuangAtom<Valuasi> {
  return ruangAtom(tokoh, semuaValuasi(tokoh), (v) => v, (v) => kunciDunia(v, tokoh))
}

/** Ruang atas atom bebas (mis. 'hujan', 'payung' di #24): valuasi = dunia. */
export const ruangValuasi = (atom: readonly string[]): RuangAtom<Valuasi> => ruangPulau(atom)

/** Semua permutasi, urutan leksikografis menurut indeks masukan. */
export function permutasi<T>(xs: readonly T[]): T[][] {
  if (xs.length <= 1) return [[...xs]]
  return xs.flatMap((x, i) => permutasi([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p]))
}

/** Pasangan satu-satu orang → benda (atau kursi). */
export type Penempatan = Readonly<Record<string, string>>

/** Atom "orang memiliki benda" untuk ruang permutasi, mis. 'ayu:bakso'. */
export const atomSel = (orang: string, benda: string): string => `${orang}:${benda}`

/**
 * Pasangan satu-satu (n!): setiap orang tepat satu benda, setiap benda
 * tepat satu orang. Atom `orang:benda`. Kunci = benda per orang, urut
 * orang, dipisah '|'.
 */
export function ruangPermutasi(orang: readonly string[], benda: readonly string[]): RuangAtom<Penempatan> {
  if (orang.length !== benda.length) throw new Error('Ruang permutasi butuh banyak orang = banyak benda')
  const ws = permutasi(benda).map((p) => Object.fromEntries(orang.map((o, i) => [o, p[i] as string])) as Penempatan)
  const atom = orang.flatMap((o) => benda.map((b) => atomSel(o, b)))
  return ruangAtom(
    atom,
    ws,
    (w) => Object.fromEntries(orang.flatMap((o) => benda.map((b) => [atomSel(o, b), w[o] === b]))),
    (w) => orang.map((o) => w[o]).join('|'),
  )
}

/** Atom "x pelakunya", mis. 'pelaku:vina'. */
export const atomPelaku = (x: string): string => `pelaku:${x}`

/** Tepat satu pelaku di antara tersangka (#19). Dunia = id pelaku. */
export function ruangPelaku(tersangka: readonly string[]): RuangAtom<string> {
  return ruangAtom(
    tersangka.map(atomPelaku),
    [...tersangka],
    (w) => Object.fromEntries(tersangka.map((x) => [atomPelaku(x), x === w])),
    (w) => w,
  )
}

export interface DuniaLapis<F> {
  readonly fakta: F
  readonly topi: Valuasi
}

/**
 * Dunia berlapis (#20, #21): fakta × topi jujur–pembual. Urutan: fakta
 * di luar, topi di dalam (kolom = fakta, strip kecil = topi; 01 #20).
 * Ucapan warga dibaca atas gabungan atom fakta dan atom tokoh.
 */
export function berlapis<F>(fakta: RuangAtom<F>, tokoh: readonly string[]): RuangAtom<DuniaLapis<F>> {
  const bentrok = tokoh.filter((x) => fakta.atom.includes(x))
  if (bentrok.length) throw new Error(`Atom fakta dan tokoh bertabrakan: ${bentrok.join(', ')}`)
  const topi = semuaValuasi(tokoh)
  const ws = fakta.semua().flatMap((f) => topi.map((t) => ({ fakta: f, topi: t })))
  return ruangAtom(
    [...fakta.atom, ...tokoh],
    ws,
    (w) => ({ ...fakta.valuasi(w.fakta), ...w.topi }),
    (w) => `${fakta.kunci(w.fakta)}/${kunciDunia(w.topi, tokoh)}`,
  )
}

/* ---------- Kasus detektif (#19–#21) ---------- */

/** Tepat `n` dari `fs` benar. */
export function tepatK(fs: readonly Formula[], n: number): Formula {
  const pilih = (mulai: number, sisa: number): number[][] =>
    sisa === 0 ? [[]] : fs.slice(mulai).flatMap((_, d) => pilih(mulai + d + 1, sisa - 1).map((p) => [mulai + d, ...p]))
  return atauSalahSatu(pilih(0, n).map((idx) => danSemua(fs.map((f, i) => (idx.includes(i) ? f : tidak(f))))))
}

export type AturanKasus =
  /** aturan cerita "tepat satu dari mereka pembual" (butuh lapis topi) */
  | { readonly jenis: 'tepatSatuPembual' }
  /** "hanya n yang berkata benar": dihitung atas isi ucapan, tanpa topi (#19) */
  | { readonly jenis: 'banyakBenar'; readonly n: number }
  /** "tepat n dari mereka pembual" (butuh lapis topi; #20 L1 "tepat dua") */
  | { readonly jenis: 'banyakPembual'; readonly n: number }
  | { readonly jenis: 'formula'; readonly formula: Formula }

/**
 * Kasus detektif sebagai data. Fakta: `tersangka` (siapa pelakunya) atau
 * `kisi` (siapa memiliki apa). Bila `tokoh` ada, dunia dilapis topi dan
 * setiap ucapan menjadi syarat pengucap ↔ isi. Bila tidak, ucapan hanya
 * pernyataan yang dihitung aturan `banyakBenar`.
 *
 * Atom fakta: `pelaku:x` (lihat `atomPelaku`) atau `orang:benda` (`atomSel`).
 */
export interface Kasus {
  readonly id: string
  readonly tersangka?: readonly string[]
  readonly kisi?: { readonly orang: readonly string[]; readonly benda: readonly string[] }
  readonly tokoh?: readonly string[]
  readonly ucapan: readonly Ucapan[]
  readonly aturan?: readonly AturanKasus[]
}

export type DuniaKasus = string | Penempatan | DuniaLapis<string> | DuniaLapis<Penempatan>

export function ruangKasus(k: Kasus): RuangAtom<DuniaKasus> {
  const fakta: RuangAtom<string> | RuangAtom<Penempatan> | null = k.tersangka
    ? ruangPelaku(k.tersangka)
    : k.kisi
      ? ruangPermutasi(k.kisi.orang, k.kisi.benda)
      : null
  if (!fakta) throw new Error(`${k.id}: kasus butuh tersangka atau kisi`)
  return (k.tokoh ? berlapis<string | Penempatan>(fakta as RuangAtom<string | Penempatan>, k.tokoh) : fakta) as RuangAtom<DuniaKasus>
}

export function formulaAturan(k: Kasus, a: AturanKasus): Formula {
  switch (a.jenis) {
    case 'tepatSatuPembual':
      if (!k.tokoh) throw new Error(`${k.id}: aturan tepatSatuPembual butuh tokoh`)
      return tepatSatu(k.tokoh.map((x) => tidak(atom(x))))
    case 'banyakBenar':
      return tepatK(k.ucapan.map((u) => u.isi), a.n)
    case 'banyakPembual':
      if (!k.tokoh) throw new Error(`${k.id}: aturan banyakPembual butuh tokoh`)
      return tepatK(k.tokoh.map((x) => tidak(atom(x))), a.n)
    case 'formula':
      return a.formula
  }
}

export interface PetunjukKasus {
  readonly aturan: readonly Formula[]
  /** Syarat per ucapan (kosong bila kasus tanpa lapis topi). */
  readonly ucapan: readonly Formula[]
}

export function petunjukKasus(k: Kasus): PetunjukKasus {
  return { aturan: (k.aturan ?? []).map((a) => formulaAturan(k, a)), ucapan: k.tokoh ? k.ucapan.map(syaratUcapan) : [] }
}

export interface HasilKasus {
  readonly solusi: readonly DuniaKasus[]
  readonly status: StatusTekaTeki
  readonly total: number
  /** Banyak solusi bila ucapan ke-i dihapus (hanya kasus berlapis). */
  readonly tanpaTiapUcapan: readonly number[]
  /** Banyak solusi tanpa aturan cerita apa pun. */
  readonly tanpaAturan: number
}

export function selesaikanKasus(k: Kasus): HasilKasus {
  const r = ruangKasus(k)
  const p = petunjukKasus(k)
  const semua = [...p.aturan, ...p.ucapan]
  const solusi = saring(r, semua)
  return {
    solusi,
    status: statusDari(solusi.length),
    total: r.semua().length,
    tanpaTiapUcapan: p.ucapan.map((_, i) => saring(r, [...p.aturan, ...p.ucapan.filter((_u, j) => j !== i)]).length),
    tanpaAturan: saring(r, p.ucapan).length,
  }
}
