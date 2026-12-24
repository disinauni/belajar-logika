import { describe, expect, it } from 'vitest'
import { lessonJP26En } from '../../../logika/content/u4/en/jp26-yang-pasti.js'
import { KEPING_26, lessonJP26 } from '../../../logika/content/u4/jp26-yang-pasti.js'
import { bacaKalimat } from '../../../logika/lib/kalimat.js'
import { laciKeping } from '../../../logika/lib/periksa/tandai-pasti.js'
import { setara } from '../../../logika/lib/dunia.js'
import { selesaikan } from '../../../logika/lib/pulau.js'
import { cariTekaTeki } from '../../../logika/lib/teka-teki/index.js'

const laci = (id: string, keping: readonly Parameters<typeof laciKeping>[1][]) => keping.map((f) => laciKeping(cariTekaTeki(id), f))

describe('#26 Yang Pasti dan yang Mungkin', () => {
  it('peraga: laci keping Nadia/Jefri/sejenis/Kadek/Nadia jujur', () => {
    expect(laci('u4.jefri-kadek-nadia', KEPING_26)).toEqual(['pasti', 'mungkin', 'pasti', 'mungkin', 'mustahil'])
    expect(selesaikan(cariTekaTeki('u4.jefri-kadek-nadia')).solusi).toHaveLength(2)
  })
  it('L1 (Imam) dan L2 (Bagas): laci sesuai naskah', () => {
    const [l1, l2] = [lessonJP26.latihan[0], lessonJP26.latihan[1]]
    expect(laci(l1.tekaTeki, l1.keping)).toEqual(['pasti', 'mungkin', 'pasti', 'mungkin', 'mustahil'])
    expect(laci(l2.tekaTeki, l2.keping)).toEqual(['pasti', 'mungkin', 'pasti', 'mustahil', 'mungkin'])
  })
  it('L3: Sofia tidak pasti jujur (ada dunia tersisa dengan Sofia pembual)', () => {
    expect(selesaikan(cariTekaTeki('u4.latihan-26-bagas')).solusi.some((v) => !v.sofia)).toBe(true)
  })
  for (const [k, lang] of [[lessonJP26, 'id'], [lessonJP26En, 'en']] as const) {
    it(`label keping terbaca ke formula keping (${lang})`, () => {
      const cek = (label: readonly string[], keping: readonly Parameters<typeof laciKeping>[1][], tokoh: readonly string[]) =>
        label.forEach((s, i) => {
          const r = bacaKalimat(s, { tokoh }, lang)
          expect(r.ok, s).toBe(true)
          if (r.ok) expect(setara(r.formula, keping[i]!).setara, s).toBe(true)
        })
      cek(k.peraga.labelKeping, KEPING_26, ['jefri', 'kadek', 'nadia'])
      cek(k.latihan[0].labelKeping, k.latihan[0].keping, ['imam', 'mahesa', 'nindy'])
      cek(k.latihan[1].labelKeping, k.latihan[1].keping, ['bagas', 'sofia', 'wahyu'])
    })
  }
})
