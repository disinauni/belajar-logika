import { describe, expect, it } from 'vitest'
import { jatuhPertama, jejakUrutan, terkuat } from '../../../logika/components/u1/PulauEmpatWarga.js'
import { lessonJP07En } from '../../../logika/content/u1/en/jp07-pulau-empat-warga.js'
import { lessonJP07 } from '../../../logika/content/u1/jp07-pulau-empat-warga.js'
import { duniaLolos, pembual, selesaikan, type TekaTeki } from '../../../logika/lib/pulau.js'
import { cariTekaTeki } from '../../../logika/lib/teka-teki/index.js'
import { tulisDunia } from '../../../logika/components/bersama/teks.js'

describe('lesson #7 Pulau Empat Warga', () => {
  const t = cariTekaTeki('u1.sari-tigor-umar-wulan')
  it('dilepas pertama: Sari jatuh 12, Tigor 8, Umar 8; kunci tebakan = sari', () => {
    expect(jatuhPertama(t)).toEqual({ sari: 12, tigor: 8, umar: 8 })
    expect(terkuat(t)).toBe('sari')
    expect(lessonJP07.peraga.opsiTebakan.map((o) => o.id)).toContain(terkuat(t))
  })
  it('jejak contoh naskah', () => {
    expect(jejakUrutan(t, ['sari', 'tigor', 'umar'])).toEqual([16, 4, 2, 1])
    expect(jejakUrutan(t, ['umar', 'sari', 'tigor'])).toEqual([16, 8, 2, 1])
    expect(jejakUrutan(t, ['umar', 'tigor', 'sari'])).toEqual([16, 8, 4, 1])
  })
  it('solusi tunggal: Sari Pembual, Tigor Jujur, Umar Pembual, Wulan Pembual', () => {
    const [v] = duniaLolos(t)
    expect(duniaLolos(t)).toHaveLength(1)
    expect(tulisDunia('id', t.tokoh, v!)).toBe('Sari Pembual, Tigor Jujur, Umar Pembual, Wulan Pembual')
  })
  it('Tigor dan Umar selalu tepat separuh, di urutan mana pun', () => {
    for (const urut of [['tigor'], ['umar'], ['sari', 'tigor'], ['sari', 'umar'], ['umar', 'tigor'], ['tigor', 'umar']]) {
      const j = jejakUrutan(t, urut)
      const a = j.at(-2)!
      const b = j.at(-1)!
      expect(b * 2, urut.join()).toBe(a)
    }
  })
  it('L1/L2 Galuh–Hasan–Irene–Jaka: solusi dan keenam urutan (Lampiran A)', () => {
    const g = cariTekaTeki('u1.galuh-hasan-irene-jaka')
    expect(selesaikan(g).status).toBe('tunggal')
    const harap: Record<string, number[]> = {
      'galuh,hasan,irene': [16, 8, 4, 1],
      'galuh,irene,hasan': [16, 8, 2, 1],
      'hasan,galuh,irene': [16, 8, 4, 1],
      'hasan,irene,galuh': [16, 8, 2, 1],
      'irene,galuh,hasan': [16, 4, 2, 1],
      'irene,hasan,galuh': [16, 4, 2, 1],
    }
    for (const [u, j] of Object.entries(harap)) expect(jejakUrutan(g, u.split(',')), u).toEqual(j)
  })
  it('L3: pulau lima warga ad hoc, Lastri "Danu pembual." → 16 dunia', () => {
    const lima: TekaTeki = { id: 'uji.lastri', tokoh: ['lastri', 'danu', 'a', 'b', 'c'], ucapan: [{ tokoh: 'lastri', isi: pembual('danu') }] }
    expect(duniaLolos(lima)).toHaveLength(16)
    for (const k of [lessonJP07, lessonJP07En]) expect(k.latihan[2].opsi.find((o) => o.benar)?.id).toBe(String(duniaLolos(lima).length))
  })
  it('ID/EN sejajar', () => {
    expect(lessonJP07En.latihan.map((x) => `${x.kind}:${x.id}`)).toEqual(lessonJP07.latihan.map((x) => `${x.kind}:${x.id}`))
    expect(Object.keys(lessonJP07En.peraga.umpanBalikTebakan).sort()).toEqual(lessonJP07.peraga.opsiTebakan.map((o) => o.id).sort())
  })
})
