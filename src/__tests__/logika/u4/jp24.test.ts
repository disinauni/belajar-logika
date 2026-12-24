import { describe, expect, it } from 'vitest'
import { lessonJP24En } from '../../../logika/content/u4/en/jp24-balik-janji.js'
import { JANJI_24, lessonJP24, PEMBEDA_24, WENING_24 } from '../../../logika/content/u4/jp24-balik-janji.js'
import { argumenSah, kunciDunia, semuaValuasi, setara } from '../../../logika/lib/dunia.js'
import { atom, dan, jika, nilai, tidak } from '../../../logika/lib/formula.js'
import { sasaranPilihDunia } from '../../../logika/lib/periksa/pilih-dunia.js'

describe('#24 Membalik Janji', () => {
  it('peraga: hanya dibalik-ditidakkan setara asli; dibalik ≡ ditidakkan; pembeda TF, FT', () => {
    const J = JANJI_24
    expect(setara(J.asli, J['dibalik-ditidakkan']).setara).toBe(true)
    expect(setara(J.asli, J.dibalik).setara).toBe(false)
    expect(setara(J.asli, J.ditidakkan).setara).toBe(false)
    expect(setara(J.dibalik, J.ditidakkan).setara).toBe(true)
    const a = ['hujan', 'payung']
    const beda = (f: typeof J.asli) => semuaValuasi(a).filter((v) => nilai(J.asli, v) !== nilai(f, v)).map((v) => kunciDunia(v, a))
    expect(beda(J.dibalik)).toEqual(['TF', 'FT'])
    expect(beda(J.ditidakkan)).toEqual(['TF', 'FT'])
    for (const k of [lessonJP24, lessonJP24En]) expect(k.peraga.opsiTebakan.map((o) => o.id)).toContain('dibalik-ditidakkan')
  })
  it('L1 cocok: kunci = setara dengan janji Wening', () => {
    for (const k of [lessonJP24, lessonJP24En])
      for (const b of k.latihan[0].butir) expect(setara(WENING_24[b.id], WENING_24.janji).setara ? 'sama' : 'tidak', b.id).toBe(b.kunci)
  })
  it('L2: "tadi hujan" dan "tidak hujan" sama-sama tidak sah', () => {
    const H = atom('hujan')
    const W = atom('basah')
    expect(argumenSah([jika(H, W), W], H).setara).toBe(false)
    expect(argumenSah([jika(H, W), W], tidak(H)).setara).toBe(false)
    expect(argumenSah([jika(H, W), dan(W, W)], W).setara).toBe(true)
  })
  it('L3 pilih-dunia: baris 2 dan 3 (TF, FT)', () => {
    expect([...sasaranPilihDunia({ ruang: { atom: ['buka', 'nyala'] }, formula: PEMBEDA_24 })]).toEqual(['TF', 'FT'])
  })
})
