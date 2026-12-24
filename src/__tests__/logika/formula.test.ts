import { describe, expect, it } from 'vitest'
import { atau, atauSalahSatu, atom, atomDi, BENAR, dan, danSemua, jika, nilai, SALAH, syss, tepatSatu, tidak, tulis } from '../../logika/lib/formula.js'

const p = atom('p')
const q = atom('q')
const r = atom('r')

describe('nilai: tabel dasar kelima penghubung', () => {
  const kasus: [boolean, boolean][] = [
    [true, true],
    [true, false],
    [false, true],
    [false, false],
  ]
  it.each(kasus)('p=%s q=%s', (a, b) => {
    const v = { p: a, q: b }
    expect(nilai(tidak(p), v)).toBe(!a)
    expect(nilai(dan(p, q), v)).toBe(a && b)
    expect(nilai(atau(p, q), v)).toBe(a || b)
    expect(nilai(jika(p, q), v)).toBe(!a || b)
    expect(nilai(syss(p, q), v)).toBe(a === b)
  })

  it('implikasi hampa: salah → apa saja = benar', () => {
    expect(nilai(jika(p, q), { p: false, q: false })).toBe(true)
  })

  it('konstanta', () => {
    expect(nilai(BENAR, {})).toBe(true)
    expect(nilai(SALAH, {})).toBe(false)
  })

  it('atom tanpa nilai dilempar, bukan dianggap salah', () => {
    expect(() => nilai(p, {})).toThrow(/Atom "p"/)
  })
})

describe('penyusun banyak suku', () => {
  it('danSemua/atauSalahSatu kosong = netral', () => {
    expect(danSemua([])).toEqual(BENAR)
    expect(atauSalahSatu([])).toEqual(SALAH)
  })
  it('tepatSatu benar persis bila satu suku benar', () => {
    const f = tepatSatu([p, q, r])
    for (let i = 0; i < 8; i++) {
      const v = { p: (i & 4) > 0, q: (i & 2) > 0, r: (i & 1) > 0 }
      const banyak = [v.p, v.q, v.r].filter(Boolean).length
      expect(nilai(f, v)).toBe(banyak === 1)
    }
  })
  it('tepatSatu atas nol suku = salah', () => {
    expect(nilai(tepatSatu([]), {})).toBe(false)
  })
})

describe('atomDi', () => {
  it('urut kemunculan pertama, tanpa duplikat', () => {
    expect(atomDi(jika(dan(q, p), atau(q, tidak(r))))).toEqual(['q', 'p', 'r'])
    expect(atomDi(BENAR)).toEqual([])
  })
})

describe('tulis: kurung seperlunya', () => {
  it.each([
    [dan(p, atau(q, r)), 'p ∧ (q ∨ r)'],
    [atau(dan(p, q), r), 'p ∧ q ∨ r'],
    [jika(p, jika(q, r)), 'p → q → r'],
    [jika(jika(p, q), r), '(p → q) → r'],
    [tidak(dan(p, q)), '¬(p ∧ q)'],
    [tidak(tidak(p)), '¬¬p'],
    [syss(p, jika(q, r)), 'p ↔ q → r'],
    [dan(p, dan(q, r)), 'p ∧ (q ∧ r)'],
    [dan(dan(p, q), r), 'p ∧ q ∧ r'],
  ] as const)('%#', (f, s) => {
    expect(tulis(f)).toBe(s)
  })
})
