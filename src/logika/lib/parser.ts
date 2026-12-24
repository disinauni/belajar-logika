import { atom, atau, BENAR, dan, jika, SALAH, syss, tidak, type Formula } from './formula.js'

/**
 * Parser formula proposisional untuk `SYM` mode `logika` (SYM-L, rantai
 * vertikal logika #1 §1.4). Pola tokenizer → parser rekursif → AST
 * mengikuti input-ekspresi; operator dan evaluator diganti seluruhnya.
 *
 * Tiga bentuk masukan diterima sekaligus (lanskap §4.2):
 *   simbol Unicode   ¬ ∧ ∨ → ↔ ⊤ ⊥
 *   alias ASCII      ~ ! & && | || -> => <-> <=>
 *   kata             tidak/bukan/not, dan/and, atau/or,
 *                    jika … maka … / if … then …,
 *                    jika dan hanya jika / syss / if and only if / iff
 *
 * Prioritas: ¬ > ∧ > ∨ > → > ↔. → mengelompok ke kanan, ↔ ke kiri.
 * Lesson v1 tidak memakai parser ini (simbol belum boleh muncul); ia
 * dibangun sekarang supaya halaman uji mesin bisa memeriksa mesin yang
 * sama dengan masukan bebas, dan supaya biaya SYM-L terukur.
 */

type Tok =
  | { readonly t: 'atom'; readonly nama: string; readonly pos: number }
  | { readonly t: 'konst'; readonly nilai: boolean; readonly pos: number }
  | { readonly t: 'tidak' | 'dan' | 'atau' | 'imp' | 'syss' | 'jika' | 'maka' | '(' | ')'; readonly pos: number }

export type KodeGalat = 'karakter-asing' | 'tak-terduga' | 'kurang-tutup' | 'maka-hilang' | 'kosong'

export type HasilParse =
  | { readonly ok: true; readonly formula: Formula }
  | { readonly ok: false; readonly kode: KodeGalat; readonly posisi: number }

const SIMBOL: readonly (readonly [string, Tok['t']])[] = [
  // terpanjang dulu
  ['<->', 'syss'],
  ['<=>', 'syss'],
  ['&&', 'dan'],
  ['||', 'atau'],
  ['->', 'imp'],
  ['=>', 'imp'],
  ['¬', 'tidak'],
  ['~', 'tidak'],
  ['!', 'tidak'],
  ['∧', 'dan'],
  ['&', 'dan'],
  ['∨', 'atau'],
  ['|', 'atau'],
  ['→', 'imp'],
  ['↔', 'syss'],
  ['(', '('],
  [')', ')'],
]

const KATA: Readonly<Record<string, Tok['t']>> = {
  tidak: 'tidak',
  bukan: 'tidak',
  not: 'tidak',
  dan: 'dan',
  and: 'dan',
  atau: 'atau',
  or: 'atau',
  maka: 'maka',
  then: 'maka',
  syss: 'syss',
  iff: 'syss',
}

function tokenisasi(s: string): Tok[] | { kode: KodeGalat; posisi: number } {
  const keluar: Tok[] = []
  let i = 0
  while (i < s.length) {
    const c = s[i] as string
    if (/\s/.test(c)) {
      i++
      continue
    }
    if (c === '⊤' || c === '⊥') {
      keluar.push({ t: 'konst', nilai: c === '⊤', pos: i })
      i++
      continue
    }
    const simbol = SIMBOL.find(([teks]) => s.startsWith(teks, i))
    if (simbol) {
      keluar.push({ t: simbol[1], pos: i } as Tok)
      i += simbol[0].length
      continue
    }
    const m = /^[\p{L}_][\p{L}\p{N}_]*/u.exec(s.slice(i))
    if (!m) return { kode: 'karakter-asing', posisi: i }
    const kata = m[0]
    const kecil = kata.toLowerCase()
    // frasa banyak kata untuk biimplikasi
    const sisa = s.slice(i).toLowerCase()
    const frasa = [/^jika\s+dan\s+hanya\s+jika\b/u, /^if\s+and\s+only\s+if\b/u].map((r) => r.exec(sisa)).find((x) => x)
    if (frasa) {
      keluar.push({ t: 'syss', pos: i })
      i += frasa[0].length
      continue
    }
    if (kecil === 'jika' || kecil === 'if') keluar.push({ t: 'jika', pos: i })
    else if (KATA[kecil]) keluar.push({ t: KATA[kecil], pos: i } as Tok)
    else keluar.push({ t: 'atom', nama: kata, pos: i })
    i += kata.length
  }
  return keluar
}

class Galat extends Error {
  constructor(
    readonly kode: KodeGalat,
    readonly posisi: number,
  ) {
    super(kode)
  }
}

export function parseFormula(masukan: string): HasilParse {
  const toks = tokenisasi(masukan)
  if (!Array.isArray(toks)) return { ok: false, ...toks }
  if (toks.length === 0) return { ok: false, kode: 'kosong', posisi: 0 }
  let k = 0
  const lihat = () => toks[k]
  const ambil = () => toks[k++]
  const posSekarang = () => lihat()?.pos ?? masukan.length

  const pSyss = (): Formula => {
    let f = pImp()
    while (lihat()?.t === 'syss') {
      ambil()
      f = syss(f, pImp())
    }
    return f
  }
  const pImp = (): Formula => {
    const f = pAtau()
    if (lihat()?.t === 'imp') {
      ambil()
      return jika(f, pImp())
    }
    return f
  }
  const pAtau = (): Formula => {
    let f = pDan()
    while (lihat()?.t === 'atau') {
      ambil()
      f = atau(f, pDan())
    }
    return f
  }
  const pDan = (): Formula => {
    let f = pUnari()
    while (lihat()?.t === 'dan') {
      ambil()
      f = dan(f, pUnari())
    }
    return f
  }
  const pUnari = (): Formula => {
    if (lihat()?.t === 'tidak') {
      ambil()
      return tidak(pUnari())
    }
    return pPrimer()
  }
  const pPrimer = (): Formula => {
    const tk = ambil()
    if (!tk) throw new Galat('tak-terduga', masukan.length)
    switch (tk.t) {
      case 'atom':
        return atom(tk.nama)
      case 'konst':
        return tk.nilai ? BENAR : SALAH
      case '(': {
        const f = pSyss()
        if (lihat()?.t !== ')') throw new Galat('kurang-tutup', posSekarang())
        ambil()
        return f
      }
      case 'jika': {
        const a = pSyss()
        if (lihat()?.t !== 'maka') throw new Galat('maka-hilang', posSekarang())
        ambil()
        return jika(a, pSyss())
      }
      default:
        throw new Galat('tak-terduga', tk.pos)
    }
  }

  try {
    const f = pSyss()
    if (k < toks.length) return { ok: false, kode: 'tak-terduga', posisi: posSekarang() }
    return { ok: true, formula: f }
  } catch (e) {
    if (e instanceof Galat) return { ok: false, kode: e.kode, posisi: e.posisi }
    throw e
  }
}

export const PESAN_GALAT: Readonly<Record<'id' | 'en', Readonly<Record<KodeGalat, string>>>> = {
  id: {
    'karakter-asing': 'Ada karakter yang tidak dikenal mesin.',
    'tak-terduga': 'Mesin tidak menduga tanda ini di sini.',
    'kurang-tutup': 'Ada kurung buka yang belum ditutup.',
    'maka-hilang': '"jika" butuh pasangan "maka".',
    kosong: 'Masukan masih kosong.',
  },
  en: {
    'karakter-asing': 'There is a character the engine does not recognise.',
    'tak-terduga': 'The engine did not expect this symbol here.',
    'kurang-tutup': 'An opening bracket is never closed.',
    'maka-hilang': '"if" needs a matching "then".',
    kosong: 'The input is empty.',
  },
}
