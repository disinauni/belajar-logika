import { describe, expect, it } from 'vitest'
import { argumenSah, duniaMemenuhi, jenisFormula, kunciDunia, semuaValuasi, setara, tabelKebenaran, tautologi } from '../../logika/lib/dunia.js'
import { atau, atom, dan, jika, nilai, syss, tidak } from '../../logika/lib/formula.js'

const p = atom('p')
const q = atom('q')
const r = atom('r')

describe('semuaValuasi', () => {
  it.each([0, 1, 2, 3, 5, 8])('n=%i menghasilkan 2ⁿ dunia berbeda', (n) => {
    const atomList = Array.from({ length: n }, (_, i) => `a${i}`)
    const vs = semuaValuasi(atomList)
    expect(vs).toHaveLength(2 ** n)
    expect(new Set(vs.map((v) => kunciDunia(v, atomList))).size).toBe(2 ** n)
  })
  it('urutan baku buku teks: TT, TF, FT, FF', () => {
    expect(semuaValuasi(['p', 'q']).map((v) => kunciDunia(v, ['p', 'q']))).toEqual(['TT', 'TF', 'FT', 'FF'])
  })
  it('menolak duplikat dan tabel terlalu besar', () => {
    expect(() => semuaValuasi(['p', 'p'])).toThrow()
    expect(() => semuaValuasi(Array.from({ length: 13 }, (_, i) => `a${i}`))).toThrow()
  })
})

describe('tabelKebenaran', () => {
  it('kolom hasil jika p maka q = T F T T', () => {
    expect(tabelKebenaran(jika(p, q)).map((b) => b.nilai)).toEqual([true, false, true, true])
  })
  it('atom tambahan memperbesar tabel tanpa mengubah nilai', () => {
    const t = tabelKebenaran(p, ['p', 'q'])
    expect(t).toHaveLength(4)
    expect(t.map((b) => b.nilai)).toEqual([true, true, false, false])
  })
})

describe('jenisFormula', () => {
  it('tautologi, kontradiksi, kontingensi', () => {
    expect(jenisFormula(atau(p, tidak(p)))).toBe('tautologi')
    expect(jenisFormula(dan(p, tidak(p)))).toBe('kontradiksi')
    expect(jenisFormula(jika(p, q))).toBe('kontingensi')
    expect(tautologi(jika(dan(p, jika(p, q)), q))).toBe(true)
  })
})

describe('setara (eksak, dengan baris penyangkal)', () => {
  it('De Morgan', () => {
    expect(setara(tidak(dan(p, q)), atau(tidak(p), tidak(q)))).toEqual({ setara: true })
    expect(setara(tidak(atau(p, q)), dan(tidak(p), tidak(q)))).toEqual({ setara: true })
  })
  it('kontrapositif setara, konvers tidak', () => {
    expect(setara(jika(p, q), jika(tidak(q), tidak(p))).setara).toBe(true)
    const h = setara(jika(p, q), jika(q, p))
    expect(h.setara).toBe(false)
    if (!h.setara) expect(nilai(jika(p, q), h.penyangkal)).not.toBe(nilai(jika(q, p), h.penyangkal))
  })
  it('biimplikasi = dua implikasi', () => {
    expect(setara(syss(p, q), dan(jika(p, q), jika(q, p))).setara).toBe(true)
  })
  it('formula dengan atom berbeda tetap dibandingkan pada gabungan atom', () => {
    expect(setara(p, dan(p, atau(q, tidak(q)))).setara).toBe(true)
    expect(setara(p, q).setara).toBe(false)
  })
  it('distributif tiga atom', () => {
    expect(setara(dan(p, atau(q, r)), atau(dan(p, q), dan(p, r))).setara).toBe(true)
  })
})

describe('argumenSah', () => {
  it('modus ponens dan modus tollens sah', () => {
    expect(argumenSah([jika(p, q), p], q).setara).toBe(true)
    expect(argumenSah([jika(p, q), tidak(q)], tidak(p)).setara).toBe(true)
  })
  it('membalik kalau–maka (afirmasi konsekuen) tidak sah, dengan penyangkal p salah q benar', () => {
    const h = argumenSah([jika(p, q), q], p)
    expect(h.setara).toBe(false)
    if (!h.setara) expect(h.penyangkal).toEqual({ p: false, q: true })
  })
})

describe('duniaMemenuhi', () => {
  it('menyaring dunia yang membuat semua formula benar', () => {
    const ds = duniaMemenuhi([atau(p, q), tidak(p)])
    expect(ds).toEqual([{ p: false, q: true }])
  })
  it('himpunan formula tak terpenuhi = nol dunia', () => {
    expect(duniaMemenuhi([p, tidak(p)])).toEqual([])
  })
})
