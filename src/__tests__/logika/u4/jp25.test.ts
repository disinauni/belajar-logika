import { describe, expect, it } from 'vitest'
import { lessonJP25En } from '../../../logika/content/u4/en/jp25-tiga-kalimat-aneh.js'
import { FORMULA_25_L1, FORMULA_25_L3, lessonJP25 } from '../../../logika/content/u4/jp25-tiga-kalimat-aneh.js'
import { jenisFormula, semuaValuasi } from '../../../logika/lib/dunia.js'
import { bacaKalimat } from '../../../logika/lib/kalimat.js'
import { nilai } from '../../../logika/lib/formula.js'
import { selesaikan } from '../../../logika/lib/pulau.js'
import { cariTekaTeki } from '../../../logika/lib/teka-teki/index.js'
import { duniaDisebut } from './bantu.js'

const JENIS = { tautologi: 'tautologi', kontradiksi: 'kontradiksi', kontingensi: 'kontingensi' } as const

describe('#25 Tiga Kalimat Aneh', () => {
  it('peraga: putusan K1 jujur, K2 pembual, K3 tak seorang', () => {
    const p = (id: string) => selesaikan(cariTekaTeki(id))
    expect(p('u4.febri-1')).toMatchObject({ status: 'tunggal', solusi: [{ febri: true }] })
    expect(p('u4.febri-2')).toMatchObject({ status: 'tunggal', solusi: [{ febri: false }] })
    expect(p('u4.febri-3').status).toBe('nol')
  })
  for (const k of [lessonJP25, lessonJP25En]) {
    it(`L1 cocok: kunci = jenisFormula; dunia di umpan balik memang contoh (${k.title})`, () => {
      const c = k.latihan[0]
      for (const b of c.butir) {
        const f = FORMULA_25_L1[b.id]
        expect(jenisFormula(f), b.id).toBe(JENIS[b.kunci])
        for (const teks of Object.values(b.umpanBalik)) {
          const nama = teks.includes('Martha') && teks.includes('Ikhsan') ? { ikhsan: 'Ikhsan', martha: 'Martha' } : teks.includes('Martha') ? { martha: 'Martha' } : { ikhsan: 'Ikhsan' }
          const v = duniaDisebut(teks, nama)
          if (!v) continue
          // teks "benar di dunia X" / "true in the world X" harus cocok dengan nilai formula
          const klaimBenar = / (benar|true) (di dunia|in the world)/.test(teks)
          expect(nilai(f, { ikhsan: false, martha: false, ...v }), `${b.id}: ${teks}`).toBe(klaimBenar)
        }
      }
    })
    it(`L1 teks butir terbaca ke formula yang sama (${k.title})`, () => {
      const lang = k === lessonJP25 ? 'id' : 'en'
      for (const b of k.latihan[0].butir) {
        const r = bacaKalimat(b.teks, { tokoh: ['ikhsan', 'martha'] }, lang)
        if (r.ok) expect(jenisFormula(r.formula), b.id).toBe(JENIS[b.kunci])
      }
    })
  }
  it('L2: Ucok bocor (dua-duanya)', () => {
    expect(selesaikan(cariTekaTeki('u4.latihan-25-ucok')).status).toBe('banyak')
    for (const k of [lessonJP25, lessonJP25En]) expect(k.latihan[1].opsi.find((o) => o.benar)?.id).toBe('dua')
  })
  it('L3: hanya jika-dan tautologi; baris merah pertama 4, 2, 2', () => {
    const v = semuaValuasi(['ikhsan', 'martha'])
    const merah = (f: (typeof FORMULA_25_L3)[keyof typeof FORMULA_25_L3]) => v.findIndex((x) => !nilai(f, x)) + 1
    for (const k of [lessonJP25, lessonJP25En])
      for (const o of k.peraga.kolomSelalu.opsi) {
        const f = FORMULA_25_L3[o.id]
        expect(jenisFormula(f) === 'tautologi', o.id).toBe(o.benar)
        if (!o.benar) expect(o.umpanBalik).toContain(String(merah(f)))
      }
  })
})
