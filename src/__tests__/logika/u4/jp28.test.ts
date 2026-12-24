import { describe, expect, it } from 'vitest'
import { pesanTulisFormula, type TulisFormulaT } from '../../../logika/components/instrumen/tulis-formula.js'
import { lessonJP28En } from '../../../logika/content/u4/en/jp28-satu-kalimat.js'
import { ATOM_28, KHUSUS_28, lessonJP28, SYARAT_28, TOKOH_ATOM_28 } from '../../../logika/content/u4/jp28-satu-kalimat.js'
import { semuaValuasi, setara } from '../../../logika/lib/dunia.js'
import { atom, dan, nilai, syss, type Formula } from '../../../logika/lib/formula.js'
import { parseFormula } from '../../../logika/lib/parser.js'
import { periksaTulisFormula } from '../../../logika/lib/periksa/tulis-formula.js'
import { selesaikan, syaratUcapan } from '../../../logika/lib/pulau.js'
import { cariTekaTeki } from '../../../logika/lib/teka-teki/index.js'

const besar = (id: string): Formula => cariTekaTeki(id).ucapan.map(syaratUcapan).reduce((a, b) => dan(a, b))
const hijau = (f: Formula, at: readonly string[]) => semuaValuasi(at).filter((v) => nilai(f, v))

describe('#28 Satu Kalimat', () => {
  it('peraga: kalimat besar Ani–Budi hijau tepat 1 baris (Ani J, Budi P); bentuk simbol setara', () => {
    const f = besar('u1.ani-budi')
    expect(hijau(f, ['ani', 'budi'])).toEqual([{ ani: true, budi: false }])
    for (const k of [lessonJP28, lessonJP28En]) {
      const p = parseFormula(k.peraga.kalimatSimbol.replace(/A/g, 'ani').replace(/B/g, 'budi'))
      expect(p.ok && setara(p.formula, f).setara).toBe(true)
      expect(k.peraga.umpanBalikTebakan['1']).toBeTruthy()
    }
  })
  it('peraga: kartu isi benar = ucapan tiap pengucap (simbol setara)', () => {
    const t = cariTekaTeki('u1.ani-budi')
    const kartu = Object.fromEntries(lessonJP28.peraga.kartu.map((c) => [c.id, c.simbol]))
    const baca = (s: string) => {
      const p = parseFormula(s.replace(/A/g, 'ani').replace(/B/g, 'budi'))
      if (!p.ok) throw new Error(s)
      return p.formula
    }
    expect(setara(baca(kartu['budi-pembual']!), t.ucapan[0]!.isi).setara).toBe(true)
    expect(setara(baca(kartu['budi-ani-sejenis']!), t.ucapan[1]!.isi).setara).toBe(true)
  })
  it('L1: syarat C–D–E = syaratUcapan u1.cici-dodi-euis; gabungan hijau hanya baris 4 (TFF)', () => {
    const t = cariTekaTeki('u1.cici-dodi-euis')
    const ganti = (f: Formula) => JSON.parse(JSON.stringify(f).replace(/"cici"/g, '"C"').replace(/"dodi"/g, '"D"').replace(/"euis"/g, '"E"')) as Formula
    const [c, d, e] = t.ucapan.map((u) => ganti(syaratUcapan(u)))
    expect(setara(c!, SYARAT_28.cici).setara && setara(d!, SYARAT_28.dodi).setara && setara(e!, SYARAT_28.euis).setara).toBe(true)
    const g = dan(dan(SYARAT_28.cici, SYARAT_28.dodi), SYARAT_28.euis)
    const v = semuaValuasi(ATOM_28)
    expect(v.map((x, i) => (nilai(g, x) ? i + 1 : 0)).filter(Boolean)).toEqual([4])
    expect(selesaikan(t).status).toBe('tunggal')
  })
  for (const [k, lang] of [[lessonJP28, 'id'], [lessonJP28En, 'en']] as const) {
    it(`L1 tulis-formula: diterima / ditolak dengan teks khusus (${lang})`, () => {
      const s = k.peraga.syaratDodi
      const t: TulisFormulaT = {
        kind: 'tulis-formula', id: 'x', judul: '', prompt: s.prompt, formula: SYARAT_28.dodi, atom: ATOM_28, tokohAtom: TOKOH_ATOM_28,
        umpanBalik: [{ formula: KHUSUS_28.isiSaja, teks: s.khususIsiSaja }, { formula: KHUSUS_28.dan, teks: s.khususDan }, { formula: KHUSUS_28.panah, teks: s.khususPanah }],
      }
      for (const x of ['D ↔ (C ↔ E)', '(D ↔ C) ↔ E', 'D ↔ (E ↔ C)']) expect(periksaTulisFormula(t.formula, t.atom, x).benar, x).toBe(true)
      ;[['C ↔ E', s.khususIsiSaja], ['D ∧ (C ↔ E)', s.khususDan], ['D → (C ↔ E)', s.khususPanah]].forEach(([x, teks]) => {
        const h = periksaTulisFormula(t.formula, t.atom, x!)
        expect(h.benar).toBe(false)
        expect(pesanTulisFormula(t, h, lang)).toBe(teks)
      })
      // dunia yang disebut teks khusus C ↔ E (Cici J, Dodi P, Euis J; naskah menyebut P-J-J, yang ternyata tidak membedakan) memang pembeda
      const w = { C: true, D: false, E: true }
      expect(nilai(KHUSUS_28.isiSaja, w)).not.toBe(nilai(SYARAT_28.dodi, w))
    })
  }
  it('L2 Dewi 2 hijau; L3 Citra 0 hijau → mustahil', () => {
    const D = atom('D')
    expect(hijau(syss(D, D), ['D'])).toHaveLength(2)
    expect(hijau(besar('u1.dewi'), ['dewi'])).toHaveLength(2)
    expect(hijau(besar('u1.citra'), ['citra'])).toHaveLength(0)
    for (const k of [lessonJP28, lessonJP28En]) {
      expect(k.latihan[1].kunci).toBe(2)
      expect(k.latihan[2].opsi.find((o) => o.benar)?.id).toBe('mustahil')
    }
  })
})
