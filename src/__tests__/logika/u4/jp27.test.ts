import { describe, expect, it } from 'vitest'
import { pesanTulisFormula, tulisDuniaAtom } from '../../../logika/components/instrumen/tulis-formula.js'
import { lessonJP27En } from '../../../logika/content/u4/en/jp27-singkatan.js'
import { COCOK_27, KALIMAT_27, lessonJP27 } from '../../../logika/content/u4/jp27-singkatan.js'
import { setara } from '../../../logika/lib/dunia.js'
import { nilai } from '../../../logika/lib/formula.js'
import { parseFormula } from '../../../logika/lib/parser.js'
import { periksaTulisFormula } from '../../../logika/lib/periksa/tulis-formula.js'
import { duniaDisebut } from './bantu.js'

const DITERIMA = { 'jp27-dan': ['R ∧ ¬T', 'R & ~T', '¬(¬R ∨ T)'], 'jp27-kalau-maka': ['R → T', '¬T → ¬R', '¬R ∨ T'], 'jp27-beda-jenis': ['¬(R ↔ T)', 'R ↔ ¬T', '(R ∧ ¬T) ∨ (¬R ∧ T)'] } as const
const DITOLAK = { 'jp27-dan': ['R ∧ T'], 'jp27-kalau-maka': ['T → R', '¬R → ¬T'], 'jp27-beda-jenis': ['R ↔ T', '¬R ↔ ¬T'] } as const

describe('#27 Singkatan', () => {
  it('peraga: kalimat 1 ≡ kalimat 2 (#23); simbol tiap ubin terbaca parser ke kalimat yang sama', () => {
    expect(setara(KALIMAT_27[0]!, KALIMAT_27[1]!).setara).toBe(true)
    for (const k of [lessonJP27, lessonJP27En])
      k.peraga.kalimat.forEach((s, i) => {
        const teks = s.map((b) => ('kelompok' in b ? `(${b.kelompok.map((u) => u.simbol).join(' ')})` : b.simbol)).join(' ')
        const p = parseFormula(teks.replace(/R/g, 'raka').replace(/T/g, 'tika'))
        expect(p.ok, teks).toBe(true)
        if (p.ok) expect(setara(p.formula, KALIMAT_27[i]!).setara, teks).toBe(true)
      })
  })
  for (const [k, lang] of [[lessonJP27, 'id'], [lessonJP27En, 'en']] as const) {
    it(`L1–L3 tulis-formula: diterima / ditolak / umpan balik khusus persis (${lang})`, () => {
      for (const t of k.latihan.slice(0, 3)) {
        if (t.kind !== 'tulis-formula') throw new Error('kind')
        for (const s of DITERIMA[t.id]) expect(periksaTulisFormula(t.formula, t.atom, s).benar, s).toBe(true)
        DITOLAK[t.id].forEach((s, i) => {
          const h = periksaTulisFormula(t.formula, t.atom, s)
          expect(h.benar, s).toBe(false)
          // jawaban keliru ke-i mendapat teks khusus ke-i (bukan teks entri lain yang setara)
          expect(pesanTulisFormula(t, h, lang), s).toBe(t.umpanBalik?.[i]?.teks)
        })
        const umum = periksaTulisFormula(t.formula, t.atom, 'R')
        if (!umum.benar && 'penyangkal' in umum) {
          const pesan = pesanTulisFormula(t, umum, lang)
          const v = duniaDisebut(pesan, { R: 'Raka', T: 'Tika' })
          expect(v && nilai(t.formula, v) !== nilai({ kind: 'atom', nama: 'R' }, v), pesan).toBe(true)
        }
        expect(periksaTulisFormula(t.formula, t.atom, 'R ∧ X')).toMatchObject({ benar: false, galat: { kode: 'atom-asing' } })
      }
    })
    it(`L4 cocok: kunci = setara; dunia di umpan balik memang pembeda (${lang})`, () => {
      const c = k.latihan[3]
      if (c.kind !== 'cocok') throw new Error('kind')
      for (const b of c.butir) {
        const f = COCOK_27.kiri[b.id]
        expect(Object.entries(COCOK_27.kanan).filter(([, g]) => setara(f, g).setara).map(([id]) => id)).toEqual([b.kunci])
        for (const [g, teks] of Object.entries(b.umpanBalik)) {
          const v = duniaDisebut(teks, { R: 'Raka', T: 'Tika' })
          if (!v) continue
          expect(nilai(f, v) !== nilai(COCOK_27.kanan[g as keyof typeof COCOK_27.kanan], v), `${b.id}→${g}`).toBe(true)
        }
      }
    })
  }
  it('tulisDuniaAtom: tokoh per atom dan cadangan huruf', () => {
    expect(tulisDuniaAtom('id', ['R', 'T'], { R: true, T: false }, { R: 'raka', T: 'tika' })).toBe('Raka Jujur, Tika Pembual')
    expect(tulisDuniaAtom('en', ['R', 'T'], { R: false, T: true }, { R: 'raka', T: 'tika' })).toBe('Raka a Liar, Tika a Truth-teller')
    expect(tulisDuniaAtom('id', ['P'], { P: true })).toBe('P benar')
  })
})
