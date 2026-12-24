import { describe, expect, it } from 'vitest'
import { lessonJP23En } from '../../../logika/content/u4/en/jp23-dua-kalimat.js'
import { KALIMAT_23, lessonJP23, PG_23, SASARAN_23 } from '../../../logika/content/u4/jp23-dua-kalimat.js'
import { setara } from '../../../logika/lib/dunia.js'
import { atau, dan, tidak, type Formula } from '../../../logika/lib/formula.js'
import { bacaKalimat } from '../../../logika/lib/kalimat.js'
import { jujur as J, pembual as P, sejenis } from '../../../logika/lib/pulau.js'
import { beda, duniaDisebut } from './bantu.js'

const r = 'raka'
const t = 'tika'
const KIRI: Record<string, Formula> = { k1: tidak(tidak(sejenis(r, t))), k2: atau(J(r), J(t)), k3: tidak(P(r)), k4: dan(P(r), P(t)) }
const KANAN: Record<string, Formula> = {
  sejenis: sejenis(r, t),
  'tidak-sama-pembual': tidak(dan(P(r), P(t))),
  'raka-jujur': J(r),
  'tidak-raka-atau-tika': tidak(atau(J(r), J(t))),
  'sama-jujur': dan(J(r), J(t)),
}

describe('#23 Dua Kalimat', () => {
  it('peraga: A vs B tidak setara (pembeda TF, FT), A vs B2 setara', () => {
    expect(setara(KALIMAT_23.A, KALIMAT_23.B)).toMatchObject({ setara: false, penyangkal: { raka: true, tika: false } })
    expect(setara(KALIMAT_23.A, KALIMAT_23.B2).setara).toBe(true)
  })
  it('L1 PG: hanya opsi benar yang setara dengan sasaran', () => {
    for (const k of [lessonJP23, lessonJP23En])
      for (const o of k.latihan[0].opsi) expect(setara(PG_23.opsi[o.id], PG_23.sasaran).setara, o.id).toBe(o.benar)
  })
  for (const k of [lessonJP23, lessonJP23En]) {
    const nama = { raka: 'Raka', tika: 'Tika' }
    it(`L2 cocok: kunci = satu-satunya yang setara; dunia di umpan balik memang pembeda (${k.title})`, () => {
      const c = k.latihan[1]
      for (const b of c.butir) {
        const setaraDengan = Object.keys(KANAN).filter((g) => setara(KIRI[b.id]!, KANAN[g]!).setara)
        expect(setaraDengan).toEqual([b.kunci])
        for (const [g, teks] of Object.entries(b.umpanBalik)) {
          const v = duniaDisebut(teks, nama)
          if (v) expect(beda(KIRI[b.id]!, KANAN[g]!, v), `${b.id}→${g}`).toBe(true)
          else expect(b.id === 'k2' && g === 'sama-jujur').toBe(true)
        }
      }
    })
  }
  it('L3 susun-kalimat: contoh naskah lolos, "Raka pembual dan Tika jujur" tidak', () => {
    const ctx = { tokoh: [r, t] }
    const ok = bacaKalimat('Raka pembual atau Tika jujur', ctx, 'id')
    const salah = bacaKalimat('Raka pembual dan Tika jujur', ctx, 'id')
    expect(ok.ok && setara(ok.formula, SASARAN_23).setara).toBe(true)
    expect(salah.ok && setara(salah.formula, SASARAN_23)).toMatchObject({ setara: false, penyangkal: { raka: true, tika: true } })
  })
})
