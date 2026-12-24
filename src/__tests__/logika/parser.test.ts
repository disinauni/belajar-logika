import { describe, expect, it } from 'vitest'
import { setara } from '../../logika/lib/dunia.js'
import { atau, atom, dan, jika, syss, tidak, tulis } from '../../logika/lib/formula.js'
import { parseFormula } from '../../logika/lib/parser.js'

const p = atom('p')
const q = atom('q')
const r = atom('r')

const parse = (s: string) => {
  const h = parseFormula(s)
  if (!h.ok) throw new Error(`gagal parse "${s}": ${h.kode}@${h.posisi}`)
  return h.formula
}

describe('tiga bentuk masukan menghasilkan AST yang sama', () => {
  it.each([
    ['¬p ∧ q', dan(tidak(p), q)],
    ['~p & q', dan(tidak(p), q)],
    ['!p && q', dan(tidak(p), q)],
    ['tidak p dan q', dan(tidak(p), q)],
    ['not p and q', dan(tidak(p), q)],
    ['p ∨ q → r', jika(atau(p, q), r)],
    ['p | q -> r', jika(atau(p, q), r)],
    ['jika p atau q maka r', jika(atau(p, q), r)],
    ['if p or q then r', jika(atau(p, q), r)],
    ['p ↔ q', syss(p, q)],
    ['p <-> q', syss(p, q)],
    ['p jika dan hanya jika q', syss(p, q)],
    ['p if and only if q', syss(p, q)],
    ['p iff q', syss(p, q)],
    ['p syss q', syss(p, q)],
    ['bukan (p atau q)', tidak(atau(p, q))],
  ] as const)('%s', (s, f) => {
    expect(parse(s)).toEqual(f)
  })
})

describe('prioritas dan asosiativitas', () => {
  it('¬ > ∧ > ∨ > → > ↔', () => {
    expect(parse('p ∧ q ∨ r')).toEqual(atau(dan(p, q), r))
    expect(parse('p ∨ q ∧ r')).toEqual(atau(p, dan(q, r)))
    expect(parse('p → q ↔ r')).toEqual(syss(jika(p, q), r))
  })
  it('→ mengelompok ke kanan', () => {
    expect(parse('p → q → r')).toEqual(jika(p, jika(q, r)))
  })
  it('kurung mengalahkan prioritas', () => {
    expect(parse('(p ∨ q) ∧ r')).toEqual(dan(atau(p, q), r))
  })
  it('jika bersarang di dalam kata', () => {
    expect(parse('jika p maka jika q maka r')).toEqual(jika(p, jika(q, r)))
  })
})

describe('putar balik: parse(tulis(f)) setara dan sama struktur', () => {
  it.each(['p ∧ (q ∨ r)', '(p → q) → r', '¬(p ∧ q) ↔ ¬p ∨ ¬q', 'p → q → r', '¬¬p'])('%s', (s) => {
    const f = parse(s)
    expect(parse(tulis(f))).toEqual(f)
  })
  it('De Morgan lewat parser', () => {
    expect(setara(parse('tidak (p dan q)'), parse('tidak p atau tidak q')).setara).toBe(true)
  })
})

describe('atom', () => {
  it('nama panjang, huruf Indonesia, angka', () => {
    expect(parse('hujan → jalan_basah')).toEqual(jika(atom('hujan'), atom('jalan_basah')))
    expect(parse('p1 ∧ p2')).toEqual(dan(atom('p1'), atom('p2')))
  })
  it('kata yang hanya diawali "jika" tetap atom', () => {
    expect(parse('jikalau')).toEqual(atom('jikalau'))
  })
  it('konstanta ⊤ ⊥', () => {
    expect(parse('p ∨ ⊤')).toEqual(atau(p, { kind: 'konst', nilai: true }))
  })
})

describe('galat dengan posisi', () => {
  it.each([
    ['', 'kosong', 0],
    ['p ∧', 'tak-terduga', 3],
    ['(p ∨ q', 'kurang-tutup', 6],
    ['jika p q', 'maka-hilang', 7],
    ['p $ q', 'karakter-asing', 2],
    ['p q', 'tak-terduga', 2],
    [')', 'tak-terduga', 0],
  ] as const)('"%s" → %s', (s, kode, posisi) => {
    expect(parseFormula(s)).toEqual({ ok: false, kode, posisi })
  })
})
