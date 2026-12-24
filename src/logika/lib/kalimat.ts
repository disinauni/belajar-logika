import type { Lang } from '../../inti/lib/bahasa.js'
import { atauSalahSatu, atom, danSemua, jika, syss, tepatSatu, tidak, tulis, type Formula } from './formula.js'
import { namaTokoh, TOKOH } from './tokoh.js'

/**
 * Kalimat warga sebagai DATA (02 §A4, §B.4; 03 L10).
 *
 *   ubin (kosakata tertutup) ⇄ Formula ⇄ teks ID/EN
 *
 * Ucapan disimpan sebagai `Formula`; kalimat ID/EN di-render dari
 * formula dengan sudut pengucap ("aku", "kami"). Pembaca (`bacaKalimat`)
 * memecah teks menjadi ubin lalu mengurai ubin dengan tata bahasa yang
 * sama dengan `PenyusunKalimat` (L-18), sehingga:
 *   - kalimat render selalu terbaca balik ke formula yang sama (tes);
 *   - kalimat tulisan tangan di konten (parafrasa yang lebih alami)
 *     diuji terbaca ke formula yang dimaksud;
 *   - EN tidak bisa diam-diam berbeda makna dari ID.
 *
 * Tata bahasa (setelah kata pengisi dibuang):
 *   S      := 'kalau' S 'maka' S | D
 *   D      := K ('atau' K)*
 *   K      := L ('dan' L)*
 *   L      := 'tidak' L | '(' S ')' | Frasa ('sejenis' 'dengan' Frasa)? | Klausa
 *   Frasa  := 'tidak'? atomLain
 *   Klausa := Q? Subjek Q? 'tidak'* Pred ('dengan' Ref)?
 *   Subjek := 'kami' | Ref ('dan'? Ref)*
 *   Pred   := 'jujur' | 'pembual' | 'sejenis' | 'beda'
 *   Q      := 'semua' | 'ada' | 'tepatSatu' | 'tidakAda'
 * Campuran dan/atau/kalau di satu tingkat selalu diberi kurung saat
 * di-render, supaya kalimat tidak ambigu.
 *
 * Atom bukan tokoh (`atomLain`, mis. 'kiri' = "jalan kiri menuju desa")
 * adalah frasa utuh per bahasa, boleh dengan bentuk ingkar sendiri
 * (`tidak`: "jalan kiri tidak menuju desa"). Dua frasa bisa dihubungkan
 * "sejenis dengan" (= sama-sama benar atau sama-sama salah, `syss`, #30).
 * Kosakata per unit (palet + atomLain) didaftarkan di `kosakata/uN.ts`
 * (lihat `lib/kosakata.ts`), tanpa menyunting berkas ini.
 */

export type Ubin =
  | { readonly k: 'nama'; readonly id: string }
  | { readonly k: 'atom'; readonly id: string }
  | {
      readonly k:
        | 'aku'
        | 'kamu'
        | 'kami'
        | 'jujur'
        | 'pembual'
        | 'sejenis'
        | 'beda'
        | 'dengan'
        | 'tidak'
        | 'dan'
        | 'atau'
        | 'kalau'
        | 'maka'
        | 'semua'
        | 'ada'
        | 'tepatSatu'
        | 'tidakAda'
        | 'buka'
        | 'tutup'
    }

export type JenisUbin = Ubin['k']

/** Pembuat ubin ringkas untuk konten: `U.nama('ani')`, `U.dan`. */
export const U = {
  nama: (id: string): Ubin => ({ k: 'nama', id }),
  atom: (id: string): Ubin => ({ k: 'atom', id }),
  aku: { k: 'aku' },
  kamu: { k: 'kamu' },
  kami: { k: 'kami' },
  jujur: { k: 'jujur' },
  pembual: { k: 'pembual' },
  sejenis: { k: 'sejenis' },
  beda: { k: 'beda' },
  dengan: { k: 'dengan' },
  tidak: { k: 'tidak' },
  dan: { k: 'dan' },
  atau: { k: 'atau' },
  kalau: { k: 'kalau' },
  maka: { k: 'maka' },
  semua: { k: 'semua' },
  ada: { k: 'ada' },
  tepatSatu: { k: 'tepatSatu' },
  tidakAda: { k: 'tidakAda' },
  buka: { k: 'buka' },
  tutup: { k: 'tutup' },
} as const satisfies Record<string, Ubin | ((id: string) => Ubin)>

export interface KonteksKalimat {
  /** Semua tokoh pulau, urut. "kami" = semuanya. */
  readonly tokoh: readonly string[]
  /** Pengucap: "aku" merujuk ke tokoh ini. */
  readonly pengucap?: string
  /** Lawan bicara: "kamu" merujuk ke atom ini (#30). */
  readonly pendengar?: string
  /** Atom bukan tokoh (mis. 'hujan', 'kiri'): klausa utuh per bahasa. */
  readonly atomLain?: Readonly<Record<string, FrasaAtom>>
}

/** Frasa atom bukan tokoh; `tidak` = bentuk ingkarnya ("kamu tidak jujur"), bila tidak ada dipakai "tidak benar bahwa …". */
export interface FrasaAtom {
  readonly id: string
  readonly en: string
  readonly tidak?: { readonly id: string; readonly en: string }
}

export type KodeGalat = 'kosong' | 'kata-asing' | 'tak-lengkap' | 'berlebih' | 'tak-cocok'

export type HasilBaca =
  | { readonly ok: true; readonly formula: Formula; readonly ubin: readonly Ubin[] }
  | { readonly ok: false; readonly kode: KodeGalat; readonly posisi: number; readonly kata?: string }

/** Formula yang tidak punya bentuk kata di tata bahasa ini (mis. konstanta). */
export class TakTerucap extends Error {}

/* ---------- AST kalimat ---------- */

type Kuantor = 'semua' | 'ada' | 'tepatSatu' | 'tidakAda'
type Pred = 'jujur' | 'pembual' | 'sejenis' | 'beda'

type Kal =
  | { readonly t: 'kalau'; readonly a: Kal; readonly b: Kal }
  | { readonly t: 'atau'; readonly xs: readonly Kal[] }
  | { readonly t: 'dan'; readonly xs: readonly Kal[] }
  | { readonly t: 'tidak'; readonly x: Kal }
  | { readonly t: 'atom'; readonly id: string }
  /** dua frasa atomLain (boleh ingkar) dihubungkan "sejenis dengan" */
  | { readonly t: 'setara'; readonly a: Kal; readonly b: Kal }
  | {
      readonly t: 'klausa'
      readonly q: Kuantor | null
      readonly subjek: readonly string[]
      /** subjek diucapkan sebagai "kami" */
      readonly kami: boolean
      readonly neg: number
      readonly pred: Pred
      readonly objek: string | null
    }

const TINGKAT: Record<Kal['t'], number> = { kalau: 0, setara: 0, atau: 1, dan: 2, tidak: 3, atom: 4, klausa: 4 }

/* ---------- Kal → Formula ---------- */

function kalKeFormula(k: Kal): Formula {
  switch (k.t) {
    case 'kalau':
      return jika(kalKeFormula(k.a), kalKeFormula(k.b))
    case 'atau':
      return atauSalahSatu(k.xs.map(kalKeFormula))
    case 'dan':
      return danSemua(k.xs.map(kalKeFormula))
    case 'tidak':
      return tidak(kalKeFormula(k.x))
    case 'atom':
      return atom(k.id)
    case 'setara':
      return syss(kalKeFormula(k.a), kalKeFormula(k.b))
    case 'klausa': {
      const neg = (f: Formula): Formula => (k.neg % 2 === 1 ? tidak(f) : f)
      if (k.pred === 'sejenis' || k.pred === 'beda') {
        const xs = k.objek ? [...k.subjek, k.objek] : k.subjek
        const [a, b] = xs
        if (xs.length !== 2 || a === undefined || b === undefined || k.q) throw new TakTerucap('sejenis butuh tepat dua orang')
        const f = syss(atom(a), atom(b))
        return neg(k.pred === 'beda' ? tidak(f) : f)
      }
      if (k.objek) throw new TakTerucap('jujur/pembual tidak ber-objek')
      const lit = (x: string): Formula => neg(k.pred === 'jujur' ? atom(x) : tidak(atom(x)))
      const ls = k.subjek.map(lit)
      switch (k.q) {
        case null:
        case 'semua':
          return danSemua(ls)
        case 'ada':
          return atauSalahSatu(ls)
        case 'tepatSatu':
          return tepatSatu(ls)
        case 'tidakAda':
          return danSemua(ls.map(tidak))
      }
    }
  }
}

/* ---------- Formula → Kal ---------- */

const samaPersis = (a: Formula, b: Formula): boolean => JSON.stringify(a) === JSON.stringify(b)

/** Rantai kiri (bentuk `danSemua`/`atauSalahSatu`); sisi kanan sejenis tetap dikurung. */
function rantai(f: Formula, kind: 'dan' | 'atau'): Formula[] {
  return f.kind === kind ? [...rantai(f.kiri, kind), f.kanan] : [f]
}

/** Literal tokoh: atom(x) → [x, true], tidak(atom(x)) → [x, false]. */
function literal(f: Formula, ctx: KonteksKalimat): readonly [string, boolean] | null {
  const tokoh = (x: string) => !ctx.atomLain?.[x]
  if (f.kind === 'atom' && tokoh(f.nama)) return [f.nama, true]
  if (f.kind === 'tidak' && f.isi.kind === 'atom' && tokoh(f.isi.nama)) return [f.isi.nama, false]
  return null
}

/** Frasa atomLain, boleh ingkar satu kali. */
const frasa = (f: Formula, ctx: KonteksKalimat): boolean =>
  (f.kind === 'atom' && ctx.atomLain?.[f.nama] !== undefined) || (f.kind === 'tidak' && f.isi.kind === 'atom' && ctx.atomLain?.[f.isi.nama] !== undefined)

function literalSeragam(fs: readonly Formula[], ctx: KonteksKalimat): { xs: string[]; pred: Pred } | null {
  const ls = fs.map((f) => literal(f, ctx))
  if (ls.some((l) => l === null)) return null
  const xs = ls.map((l) => (l as readonly [string, boolean])[0])
  const pol = ls.map((l) => (l as readonly [string, boolean])[1])
  if (new Set(xs).size !== xs.length || new Set(pol).size !== 1) return null
  return { xs, pred: pol[0] ? 'jujur' : 'pembual' }
}

const sebagaiKami = (xs: readonly string[], ctx: KonteksKalimat): boolean =>
  ctx.pengucap !== undefined &&
  xs.length >= 2 &&
  xs.length === ctx.tokoh.length &&
  xs.includes(ctx.pengucap) &&
  ctx.tokoh.every((x, i) => xs[i] === x)

function klausa(q: Kuantor | null, xs: readonly string[], pred: Pred, ctx: KonteksKalimat, objek: string | null = null): Kal {
  return { t: 'klausa', q, subjek: xs, kami: objek === null && sebagaiKami(xs, ctx), neg: 0, pred, objek }
}

function formulaKeKal(f: Formula, ctx: KonteksKalimat): Kal {
  switch (f.kind) {
    case 'konst':
      throw new TakTerucap('konstanta tidak punya bentuk kata')
    case 'jika':
      return { t: 'kalau', a: formulaKeKal(f.kiri, ctx), b: formulaKeKal(f.kanan, ctx) }
    case 'atom':
      if (ctx.atomLain?.[f.nama]) return { t: 'atom', id: f.nama }
      return klausa(null, [f.nama], 'jujur', ctx)
    case 'syss': {
      if (frasa(f.kiri, ctx) && frasa(f.kanan, ctx)) return { t: 'setara', a: formulaKeKal(f.kiri, ctx), b: formulaKeKal(f.kanan, ctx) }
      const a = literal(f.kiri, ctx)
      const b = literal(f.kanan, ctx)
      if (a?.[1] && b?.[1] && a[0] !== b[0]) return klausa(null, [a[0], b[0]], 'sejenis', ctx)
      // biimplikasi umum: "kalau A maka B, dan kalau B maka A" bukan bentuk v1
      throw new TakTerucap('biimplikasi selain "sejenis" tidak punya bentuk kata')
    }
    case 'tidak': {
      const l = literal(f, ctx)
      if (l) return klausa(null, [l[0]], 'pembual', ctx)
      if (f.isi.kind === 'syss') {
        const s = formulaKeKal(f.isi, ctx)
        if (s.t === 'klausa' && s.pred === 'sejenis') return { ...s, pred: 'beda', kami: false }
      }
      return { t: 'tidak', x: formulaKeKal(f.isi, ctx) }
    }
    case 'dan': {
      const xs = rantai(f, 'dan')
      const s = literalSeragam(xs, ctx)
      if (s && samaPersis(danSemua(xs), f)) return klausa(null, s.xs, s.pred, ctx)
      return { t: 'dan', xs: xs.map((x) => formulaKeKal(x, ctx)) }
    }
    case 'atau': {
      const xs = rantai(f, 'atau')
      // tepat satu: atau dari (fᵢ ∧ ¬fⱼ…), dikenali dengan membangun ulang
      const pertama = xs[0] ? rantai(xs[0], 'dan') : []
      const fs = pertama.map((g, i) => (i === 0 ? g : g.kind === 'tidak' ? g.isi : null))
      if (xs.length >= 2 && fs.length === xs.length && fs.every((g) => g !== null)) {
        const cand = fs as Formula[]
        const s = literalSeragam(cand, ctx)
        if (s && samaPersis(tepatSatu(cand), f)) return klausa('tepatSatu', s.xs, s.pred, ctx)
      }
      const s = literalSeragam(xs, ctx)
      if (s && xs.length >= 2) return klausa('ada', s.xs, s.pred, ctx)
      return { t: 'atau', xs: xs.map((x) => formulaKeKal(x, ctx)) }
    }
  }
}

/* ---------- Kal → ubin ---------- */

function kalKeUbin(k: Kal, ctx: KonteksKalimat, min = 0): Ubin[] {
  const isi = ((): Ubin[] => {
    switch (k.t) {
      case 'kalau':
        return [U.kalau, ...kalKeUbin(k.a, ctx, 1), U.maka, ...kalKeUbin(k.b, ctx, 1)]
      case 'atau':
        return k.xs.flatMap((x, i) => [...(i ? [U.atau] : []), ...kalKeUbin(x, ctx, 3)])
      case 'dan':
        return k.xs.flatMap((x, i) => [...(i ? [U.dan] : []), ...kalKeUbin(x, ctx, 3)])
      case 'tidak':
        return [U.tidak, ...kalKeUbin(k.x, ctx, 3)]
      case 'atom':
        return [U.atom(k.id)]
      case 'setara':
        return [...kalKeUbin(k.a, ctx, 3), U.sejenis, U.dengan, ...kalKeUbin(k.b, ctx, 3)]
      case 'klausa': {
        const ref = (x: string): Ubin => (x === ctx.pengucap ? U.aku : x === ctx.pendengar ? U.kamu : U.nama(x))
        const subjek: Ubin[] = k.kami ? [U.kami] : k.subjek.flatMap((x, i) => [...(i ? [U.dan] : []), ref(x)])
        const q: Ubin[] = k.q === null ? [] : [{ k: k.q }]
        const semua: Ubin[] = k.q === null && !k.kami && k.subjek.length >= 2 && (k.pred === 'jujur' || k.pred === 'pembual') ? [U.semua] : []
        const neg: Ubin[] = Array.from({ length: k.neg }, () => U.tidak)
        const objek: Ubin[] = k.objek ? [U.dengan, ref(k.objek)] : []
        return [...q, ...subjek, ...semua, ...neg, { k: k.pred }, ...objek]
      }
    }
  })()
  return TINGKAT[k.t] < min ? [U.buka, ...isi, U.tutup] : isi
}

/* ---------- ubin → Kal (pengurai) ---------- */

class Galat extends Error {
  constructor(
    readonly kode: KodeGalat,
    readonly posisi: number,
  ) {
    super(kode)
  }
}

function urai(us: readonly Ubin[], ctx: KonteksKalimat): Kal {
  let i = 0
  const lihat = (d = 0): Ubin | undefined => us[i + d]
  const butuh = (k: JenisUbin): void => {
    if (lihat()?.k !== k) throw new Galat(lihat() ? 'tak-cocok' : 'tak-lengkap', i)
    i++
  }
  const adalahRef = (u: Ubin | undefined) => u?.k === 'nama' || u?.k === 'aku' || u?.k === 'kamu'
  const ref = (): string => {
    const u = lihat()
    if (u?.k === 'nama') {
      i++
      return u.id
    }
    if (u?.k === 'aku' && ctx.pengucap) {
      i++
      return ctx.pengucap
    }
    if (u?.k === 'kamu' && ctx.pendengar) {
      i++
      return ctx.pendengar
    }
    throw new Galat(u ? 'tak-cocok' : 'tak-lengkap', i)
  }
  const kuantor = (): Kuantor | null => {
    const u = lihat()
    if (u && (u.k === 'semua' || u.k === 'ada' || u.k === 'tepatSatu' || u.k === 'tidakAda')) {
      i++
      return u.k
    }
    return null
  }

  const S = (): Kal => {
    if (lihat()?.k === 'kalau') {
      i++
      const a = S()
      butuh('maka')
      return { t: 'kalau', a, b: S() }
    }
    return D()
  }
  const D = (): Kal => {
    const xs = [K()]
    while (lihat()?.k === 'atau') {
      i++
      xs.push(K())
    }
    return xs.length === 1 ? (xs[0] as Kal) : { t: 'atau', xs }
  }
  const K = (): Kal => {
    const xs = [L()]
    while (lihat()?.k === 'dan') {
      i++
      xs.push(L())
    }
    return xs.length === 1 ? (xs[0] as Kal) : { t: 'dan', xs }
  }
  const L = (): Kal => {
    const u = lihat()
    if (!u) throw new Galat('tak-lengkap', i)
    if (u.k === 'tidak' && lihat(1)?.k === 'atom') {
      const a = frasaUrai()
      return sambungSetara(a)
    }
    if (u.k === 'tidak') {
      i++
      return { t: 'tidak', x: L() }
    }
    if (u.k === 'buka') {
      i++
      const x = S()
      butuh('tutup')
      return x
    }
    if (u.k === 'atom') return sambungSetara(frasaUrai())
    return klausaUrai()
  }
  const frasaUrai = (): Kal => {
    const neg = lihat()?.k === 'tidak'
    if (neg) i++
    const u = lihat()
    if (u?.k !== 'atom') throw new Galat(u ? 'tak-cocok' : 'tak-lengkap', i)
    i++
    const a: Kal = { t: 'atom', id: u.id }
    return neg ? { t: 'tidak', x: a } : a
  }
  const sambungSetara = (a: Kal): Kal => {
    if (lihat()?.k !== 'sejenis') return a
    i++
    butuh('dengan')
    return { t: 'setara', a, b: frasaUrai() }
  }
  const klausaUrai = (): Kal => {
    const mulai = i
    const q1 = kuantor()
    let subjek: string[]
    let kami = false
    if (lihat()?.k === 'kami') {
      i++
      subjek = [...ctx.tokoh]
      kami = true
    } else {
      subjek = [ref()]
      while (adalahRef(lihat()) || (lihat()?.k === 'dan' && adalahRef(lihat(1)))) {
        if (lihat()?.k === 'dan') i++
        subjek.push(ref())
      }
    }
    const q2 = kuantor()
    const qs = [q1, q2].filter((q): q is Kuantor => q !== null)
    const inti = qs.filter((q) => q !== 'semua')
    if (inti.length > 1) throw new Galat('tak-cocok', mulai)
    let neg = 0
    while (lihat()?.k === 'tidak') {
      i++
      neg++
    }
    const p = lihat()
    if (!p) throw new Galat('tak-lengkap', i)
    if (p.k !== 'jujur' && p.k !== 'pembual' && p.k !== 'sejenis' && p.k !== 'beda') throw new Galat('tak-cocok', i)
    i++
    let objek: string | null = null
    if (lihat()?.k === 'dengan') {
      i++
      objek = ref()
    }
    const q = inti[0] ?? (qs.length ? 'semua' : null)
    const k: Kal = { t: 'klausa', q, subjek, kami, neg, pred: p.k, objek }
    try {
      kalKeFormula(k)
    } catch {
      throw new Galat('tak-cocok', mulai)
    }
    return k
  }

  if (us.length === 0) throw new Galat('kosong', 0)
  const hasil = S()
  if (i < us.length) throw new Galat('berlebih', i)
  return hasil
}

/* ---------- API ubin ⇄ Formula ---------- */

export function ubinKeFormula(ubin: readonly Ubin[], ctx: KonteksKalimat): HasilBaca {
  try {
    return { ok: true, formula: kalKeFormula(urai(ubin, ctx)), ubin }
  } catch (e) {
    if (e instanceof Galat) return { ok: false, kode: e.kode, posisi: e.posisi }
    throw e
  }
}

/** Ubin baku untuk formula (dari sudut `ctx.pengucap`). Melempar `TakTerucap`. */
export const formulaKeUbin = (f: Formula, ctx: KonteksKalimat): Ubin[] => kalKeUbin(formulaKeKal(f, ctx), ctx)

export function bisaDiucapkan(f: Formula, ctx: KonteksKalimat): boolean {
  try {
    formulaKeKal(f, ctx)
    return true
  } catch (e) {
    if (e instanceof TakTerucap) return false
    throw e
  }
}

/* ---------- Kal → teks ---------- */

const huruf1 = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

function daftarId(xs: readonly string[]): string {
  if (xs.length <= 2) return xs.join(' dan ')
  return `${xs.slice(0, -1).join(', ')}, dan ${xs[xs.length - 1]}`
}

function daftarEn(xs: readonly string[]): string {
  if (xs.length <= 2) return xs.join(' and ')
  return `${xs.slice(0, -1).join(', ')}, and ${xs[xs.length - 1]}`
}

const BILANGAN_ID = ['', '', 'berdua', 'bertiga', 'berempat', 'berlima'] as const
const BILANGAN_EN = ['', '', 'two', 'three', 'four', 'five'] as const

function teksId(k: Kal, ctx: KonteksKalimat, min = 0): string {
  const t = ((): string => {
    switch (k.t) {
      case 'kalau':
        return `kalau ${teksId(k.a, ctx, 1)}, maka ${teksId(k.b, ctx, 1)}`
      case 'atau':
        return k.xs.map((x) => teksId(x, ctx, 3)).join(' atau ')
      case 'dan':
        return k.xs.map((x) => teksId(x, ctx, 3)).join(' dan ')
      case 'tidak': {
        const ingkar = k.x.t === 'atom' ? ctx.atomLain?.[k.x.id]?.tidak?.id : undefined
        return ingkar ?? `tidak benar bahwa ${teksId(k.x, ctx, 3)}`
      }
      case 'setara':
        return `${teksId(k.a, ctx, 3)} sejenis dengan ${teksId(k.b, ctx, 3)}`
      case 'atom':
        return ctx.atomLain?.[k.id]?.id ?? k.id
      case 'klausa': {
        const nm = (x: string) => (x === ctx.pengucap ? 'aku' : x === ctx.pendengar ? 'kamu' : namaTokoh(x))
        const kami = `kami ${BILANGAN_ID[k.subjek.length] ?? ''}`.trim()
        const kelompok = k.kami ? kami : daftarId(k.subjek.map(nm))
        const predDasar = k.pred === 'beda' ? 'beda jenis' : k.pred
        const neg = k.neg % 2 === 1 ? (k.pred === 'pembual' ? 'bukan ' : 'tidak ') : ''
        const objek = k.objek ? (k.objek === ctx.pengucap ? ' denganku' : ` dengan ${nm(k.objek)}`) : ''
        const pred = `${neg}${predDasar}${objek}`
        switch (k.q) {
          case 'tepatSatu':
            return `tepat satu di antara ${kelompok} ${pred}`
          case 'ada':
            return `paling sedikit satu dari ${kelompok} ${pred}`
          case 'tidakAda':
            return `tidak seorang pun dari ${kelompok} ${pred}`
          default: {
            const jamak = !k.kami && k.subjek.length >= 2 && (k.pred === 'jujur' || k.pred === 'pembual')
            const semua = jamak ? (k.subjek.length === 2 ? ' dua-duanya' : ' semuanya') : k.kami && k.subjek.length >= 3 && k.pred !== 'sejenis' && k.pred !== 'beda' ? ' semuanya' : ''
            return `${kelompok}${semua} ${pred}`
          }
        }
      }
    }
  })()
  return TINGKAT[k.t] < min ? `(${t})` : t
}

function teksEn(k: Kal, ctx: KonteksKalimat, min = 0): string {
  const t = ((): string => {
    switch (k.t) {
      case 'kalau':
        return `if ${teksEn(k.a, ctx, 1)}, then ${teksEn(k.b, ctx, 1)}`
      case 'atau':
        return k.xs.map((x) => teksEn(x, ctx, 3)).join(' or ')
      case 'dan':
        return k.xs.map((x) => teksEn(x, ctx, 3)).join(' and ')
      case 'tidak': {
        const ingkar = k.x.t === 'atom' ? ctx.atomLain?.[k.x.id]?.tidak?.en : undefined
        return ingkar ?? `it is not true that ${teksEn(k.x, ctx, 3)}`
      }
      case 'setara':
        return `${teksEn(k.a, ctx, 3)} is the same kind as ${teksEn(k.b, ctx, 3)}`
      case 'atom':
        return ctx.atomLain?.[k.id]?.en ?? k.id
      case 'klausa': {
        const nmSubjek = (x: string) => (x === ctx.pengucap ? 'I' : x === ctx.pendengar ? 'you' : namaTokoh(x))
        const nmObjek = (x: string) => (x === ctx.pengucap ? 'me' : x === ctx.pendengar ? 'you' : namaTokoh(x))
        // "Ani and I": orang pertama di akhir daftar (kebiasaan EN)
        const urutEn = (xs: readonly string[]) => [...xs.filter((x) => x !== ctx.pengucap), ...xs.filter((x) => x === ctx.pengucap)]
        const n = k.subjek.length
        const neg = k.neg % 2 === 1
        const kamiObjek = n >= 2 && n <= 5 ? `the ${BILANGAN_EN[n]} of us` : 'us'
        const pred = (orang: 'saya' | 'kamu' | 'dia' | 'jamak', kuat: '' | 'both ' | 'all '): string => {
          const be = orang === 'saya' ? 'am' : orang === 'dia' ? 'is' : 'are'
          const objek = k.objek ? ` as ${nmObjek(k.objek)}` : ''
          switch (k.pred) {
            case 'jujur':
              if (neg) return `${orang === 'dia' ? 'does' : 'do'} not tell the truth`
              return `${kuat}${orang === 'dia' ? 'tells' : 'tell'} the truth`
            case 'pembual':
              return orang === 'jamak' ? `${be} ${neg ? 'not ' : kuat}liars` : `${be} ${neg ? 'not ' : ''}a liar`
            case 'sejenis':
              return `${be} ${neg ? 'not ' : ''}the same kind${objek}`
            case 'beda':
              return k.objek ? `${be} ${neg ? 'not ' : ''}a different kind from ${nmObjek(k.objek)}` : `${be} ${neg ? 'not ' : ''}different kinds`
          }
        }
        if (k.q === 'tepatSatu' || k.q === 'ada' || k.q === 'tidakAda') {
          const awal = k.q === 'tepatSatu' ? 'exactly one of' : k.q === 'ada' ? 'at least one of' : 'none of'
          const kel = k.kami ? kamiObjek : daftarEn(urutEn(k.subjek).map(nmObjek))
          return `${awal} ${kel} ${pred('dia', '')}`
        }
        if (k.kami) return `we ${pred('jamak', n === 2 ? 'both ' : 'all ')}`
        if (n === 1) {
          const x = k.subjek[0] as string
          return `${nmSubjek(x)} ${pred(x === ctx.pengucap ? 'saya' : x === ctx.pendengar ? 'kamu' : 'dia', '')}`
        }
        const kuat = k.pred === 'jujur' || k.pred === 'pembual' ? (n === 2 ? 'both ' : 'all ') : ''
        return `${daftarEn(urutEn(k.subjek).map(nmSubjek))} ${pred('jamak', kuat)}`
      }
    }
  })()
  return TINGKAT[k.t] < min ? `(${t})` : t
}

/** Kalimat utuh (huruf besar di awal, titik di akhir) untuk formula dari sudut `ctx.pengucap`. */
export function kalimat(f: Formula, ctx: KonteksKalimat, lang: Lang): string {
  const k = formulaKeKal(f, ctx)
  return `${huruf1(lang === 'en' ? teksEn(k, ctx) : teksId(k, ctx))}.`
}

/**
 * Pertanyaan ya/tidak dari formula (#30): "Apakah …?" / "Is it true that …?".
 * Terbaca balik oleh `bacaKalimat` (kata tanya dibuang).
 */
export function pertanyaan(f: Formula, ctx: KonteksKalimat, lang: Lang): string {
  const k = formulaKeKal(f, ctx)
  return lang === 'en' ? `Is it true that ${teksEn(k, ctx)}?` : `Apakah ${teksId(k, ctx)}?`
}

/** Kalimat dari untaian ubin bila lengkap; `null` bila belum bisa diurai. */
export function kalimatUbin(ubin: readonly Ubin[], ctx: KonteksKalimat, lang: Lang): string | null {
  try {
    const k = urai(ubin, ctx)
    return `${huruf1(lang === 'en' ? teksEn(k, ctx) : teksId(k, ctx))}.`
  } catch (e) {
    if (e instanceof Galat) return null
    throw e
  }
}

/* ---------- teks → ubin (pemecah kata) ---------- */

type Leksikon = readonly (readonly [string, readonly Ubin[]])[]

const LEKSIKON_ID: Leksikon = [
  ['tidak benar bahwa', [U.tidak]],
  ['tepat satu di antara', [U.tepatSatu]],
  ['tepat satu dari', [U.tepatSatu]],
  ['tepat satu', [U.tepatSatu]],
  ['paling sedikit satu di antara', [U.ada]],
  ['paling sedikit satu dari', [U.ada]],
  ['paling sedikit satu', [U.ada]],
  ['setidaknya satu dari', [U.ada]],
  ['tidak seorang pun dari', [U.tidakAda]],
  ['tidak seorang pun di antara', [U.tidakAda]],
  ['tak seorang pun dari', [U.tidakAda]],
  ['tidak ada seorang pun dari', [U.tidakAda]],
  ['kami berdua', [U.kami]],
  ['kami bertiga', [U.kami]],
  ['kami berempat', [U.kami]],
  ['kami berlima', [U.kami]],
  ['kami', [U.kami]],
  ['denganku', [U.dengan, U.aku]],
  ['dengan', [U.dengan]],
  ['beda jenis', [U.beda]],
  ['berbeda jenis', [U.beda]],
  ['berlainan jenis', [U.beda]],
  ['sejenis', [U.sejenis]],
  ['jujur', [U.jujur]],
  ['pembual', [U.pembual]],
  ['tidak', [U.tidak]],
  ['bukan', [U.tidak]],
  ['tak', [U.tidak]],
  ['dan', [U.dan]],
  ['serta', [U.dan]],
  ['atau', [U.atau]],
  ['kalau', [U.kalau]],
  ['jika', [U.kalau]],
  ['maka', [U.maka]],
  ['aku', [U.aku]],
  ['saya', [U.aku]],
  ['kamu', [U.kamu]],
  ['semuanya', [U.semua]],
  ['semua', [U.semua]],
  ['dua-duanya', [U.semua]],
  ['sama-sama', [U.semua]],
  ['ketiganya', [U.semua]],
  ['keempatnya', [U.semua]],
  ['apakah', []],
  ['di antara', []],
  ['itu', []],
  ['yang', []],
  ['dari', []],
  ['adalah', []],
  ['seorang', []],
]

const LEKSIKON_EN: Leksikon = [
  ['it is not true that', [U.tidak]],
  ['exactly one of', [U.tepatSatu]],
  ['at least one of', [U.ada]],
  ['none of', [U.tidakAda]],
  ['all five of us', [U.kami]],
  ['all four of us', [U.kami]],
  ['all three of us', [U.kami]],
  ['the five of us', [U.kami]],
  ['the four of us', [U.kami]],
  ['the three of us', [U.kami]],
  ['the two of us', [U.kami]],
  ['both of us', [U.kami]],
  ['all of us', [U.kami]],
  ['we', [U.kami]],
  ['us', [U.kami]],
  ['tells the truth', [U.jujur]],
  ['tell the truth', [U.jujur]],
  ['truth-tellers', [U.jujur]],
  ['truth-teller', [U.jujur]],
  ['a truth-teller', [U.jujur]],
  ['a liar', [U.pembual]],
  ['liars', [U.pembual]],
  ['liar', [U.pembual]],
  ['the same kind as', [U.sejenis, U.dengan]],
  ['the same kind', [U.sejenis]],
  ['a different kind from', [U.beda, U.dengan]],
  ['different kinds', [U.beda]],
  ['does not', [U.tidak]],
  ['do not', [U.tidak]],
  ['is not', [U.tidak]],
  ['am not', [U.tidak]],
  ['are not', [U.tidak]],
  ['not', [U.tidak]],
  ['and', [U.dan]],
  ['or', [U.atau]],
  ['if', [U.kalau]],
  ['then', [U.maka]],
  ['i', [U.aku]],
  ['me', [U.aku]],
  ['you', [U.kamu]],
  ['is it true that', []],
  ['is', []],
  ['am', []],
  ['are', []],
  ['both', []],
  ['all', []],
]

const normal = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[“”"«»]/g, ' ')
    .replace(/([()])/g, ' $1 ')
    .replace(/[.,;:!?]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

/** Pecah teks menjadi ubin (pencocokan terpanjang dulu). */
export function pecahKata(teks: string, ctx: KonteksKalimat, lang: Lang): { ok: true; ubin: Ubin[] } | { ok: false; kata: string; posisi: number } {
  const leks: [string[], readonly Ubin[]][] = [
    ...(lang === 'en' ? LEKSIKON_EN : LEKSIKON_ID).map(([k, u]) => [k.split(' '), u] as [string[], readonly Ubin[]]),
    ...[...new Set([...Object.keys(TOKOH), ...ctx.tokoh, ...(ctx.pengucap ? [ctx.pengucap] : [])])].map(
      (id) => [normal(namaTokoh(id)).split(' '), [U.nama(id)]] as [string[], readonly Ubin[]],
    ),
    ...Object.entries(ctx.atomLain ?? {}).flatMap(([id, t]) => [
      [normal(lang === 'en' ? t.en : t.id).split(' '), [U.atom(id)]] as [string[], readonly Ubin[]],
      ...(t.tidak ? [[normal(lang === 'en' ? t.tidak.en : t.tidak.id).split(' '), [U.tidak, U.atom(id)]] as [string[], readonly Ubin[]]] : []),
    ]),
    [['('], [U.buka]],
    [[')'], [U.tutup]],
  ]
  leks.sort((a, b) => b[0].length - a[0].length)
  const kata = normal(teks).split(' ').filter(Boolean)
  const ubin: Ubin[] = []
  let i = 0
  while (i < kata.length) {
    const cocok = leks.find(([k]) => k.every((w, j) => kata[i + j] === w))
    if (!cocok) return { ok: false, kata: kata[i] as string, posisi: i }
    ubin.push(...cocok[1])
    i += cocok[0].length
  }
  return { ok: true, ubin }
}

/** Baca kalimat ID/EN kembali ke formula (untuk tes putar balik dan parafrasa konten). */
export function bacaKalimat(teks: string, ctx: KonteksKalimat, lang: Lang): HasilBaca {
  const p = pecahKata(teks, ctx, lang)
  if (!p.ok) return { ok: false, kode: 'kata-asing', posisi: p.posisi, kata: p.kata }
  return ubinKeFormula(p.ubin, ctx)
}

/* ---------- Label ubin (L-18) dan mode simbol ---------- */

const LABEL_ID: Record<Exclude<JenisUbin, 'nama' | 'atom'>, string> = {
  aku: 'aku',
  kamu: 'kamu',
  kami: 'kami',
  jujur: 'jujur',
  pembual: 'pembual',
  sejenis: 'sejenis',
  beda: 'beda jenis',
  dengan: 'dengan',
  tidak: 'tidak',
  dan: 'dan',
  atau: 'atau',
  kalau: 'kalau',
  maka: 'maka',
  semua: 'semua',
  ada: 'paling sedikit satu',
  tepatSatu: 'tepat satu',
  tidakAda: 'tak seorang pun',
  buka: '(',
  tutup: ')',
}

const LABEL_EN: typeof LABEL_ID = {
  aku: 'I',
  kamu: 'you',
  kami: 'we',
  jujur: 'truth-teller',
  pembual: 'liar',
  sejenis: 'same kind',
  beda: 'different kinds',
  dengan: 'as',
  tidak: 'not',
  dan: 'and',
  atau: 'or',
  kalau: 'if',
  maka: 'then',
  semua: 'all',
  ada: 'at least one',
  tepatSatu: 'exactly one',
  tidakAda: 'none',
  buka: '(',
  tutup: ')',
}

/**
 * Sisi balik ubin (#27): penghubung → simbol, nama → huruf awal.
 * "jujur" tidak punya simbol (huruf saja berarti jujur), jadi sisi
 * baliknya kosong; "pembual" menjadi ¬.
 */
const SIMBOL: Partial<Record<JenisUbin, string>> = {
  tidak: '¬',
  dan: '∧',
  atau: '∨',
  maka: '→',
  kalau: '',
  sejenis: '↔',
  beda: '↮',
  jujur: '',
  pembual: '¬',
  buka: '(',
  tutup: ')',
}

export const hurufAwal = (id: string): string => namaTokoh(id).charAt(0).toUpperCase()

export function labelUbin(u: Ubin, lang: Lang, mode: 'kata' | 'simbol' = 'kata', ctx?: KonteksKalimat): string {
  if (u.k === 'nama') return mode === 'simbol' ? hurufAwal(u.id) : namaTokoh(u.id)
  if (u.k === 'atom') return (lang === 'en' ? ctx?.atomLain?.[u.id]?.en : ctx?.atomLain?.[u.id]?.id) ?? u.id
  if (mode === 'simbol' && u.k in SIMBOL) return SIMBOL[u.k] as string
  return (lang === 'en' ? LABEL_EN : LABEL_ID)[u.k]
}

/** Formula dalam simbol dengan atom tokoh diganti huruf awal nama (#27, #28). */
export function tulisSimbol(f: Formula): string {
  const ganti = (g: Formula): Formula => {
    switch (g.kind) {
      case 'konst':
        return g
      case 'atom':
        return TOKOH[g.nama] ? atom(hurufAwal(g.nama)) : g
      case 'tidak':
        return tidak(ganti(g.isi))
      default:
        return { ...g, kiri: ganti(g.kiri), kanan: ganti(g.kanan) }
    }
  }
  return tulis(ganti(f))
}
