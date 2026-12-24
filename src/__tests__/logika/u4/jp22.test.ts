import { describe, expect, it } from 'vitest'
import { lessonJP22En } from '../../../logika/content/u4/en/jp22-kartu-jadi-baris.js'
import { lessonJP22 } from '../../../logika/content/u4/jp22-kartu-jadi-baris.js'
import { kunciDunia, semuaValuasi } from '../../../logika/lib/dunia.js'
import { normalKode, sasaranPilihDunia } from '../../../logika/lib/periksa/pilih-dunia.js'
import { selesaikan } from '../../../logika/lib/pulau.js'
import { cariTekaTeki } from '../../../logika/lib/teka-teki/index.js'

/* Kunci #22 dihitung mesin (05 §0.3, Lampiran A). */
const baris = (atom: string[], kode: string) => semuaValuasi(atom).findIndex((v) => kunciDunia(v, atom) === normalKode(kode)) + 1

describe('#22 Kartu Menjadi Baris', () => {
  it('tebakan: baris yang bertahan = baris 4 (opsi benar ada)', () => {
    const t = cariTekaTeki('u1.cici-dodi-euis')
    const s = selesaikan(t).solusi[0]
    expect(s).toBeDefined()
    expect(baris(['cici', 'dodi', 'euis'], kunciDunia(s!, t.tokoh))).toBe(4)
    expect(lessonJP22.peraga.opsiTebakan.map((o) => o.id)).toContain('4')
  })
  for (const k of [lessonJP22, lessonJP22En]) {
    const [l1, l2, l3] = k.latihan
    it(`L1 pilih-dunia: baris 1, 6, 7, 8; umpan balik kartu tepat golongannya (${k.title})`, () => {
      const atom = [...l1.ruang.atom]
      const s = sasaranPilihDunia({ ruang: { atom }, formula: l1.formula })
      expect([...s].map((c) => baris(atom, c)).sort()).toEqual([1, 6, 7, 8])
      // JJP/JPJ/JPP/PJJ hanya bisa salah pilih; JJJ/PJP/PPJ/PPP hanya bisa terlewat
      for (const c of ['JJP', 'JPJ', 'JPP', 'PJJ']) expect(s.has(normalKode(c))).toBe(false)
      for (const c of ['JJJ', 'PJP', 'PPJ', 'PPP']) expect(s.has(normalKode(c))).toBe(true)
    })
    it('L2 angka: J,P,P,J di tabel empat orang = baris 7; 10 = P,J,J,P', () => {
      const a = ['a', 'b', 'c', 'd']
      expect(l2.kunci).toBe(baris(a, 'JPPJ'))
      expect(baris(a, 'PJJP')).toBe(10)
    })
    it('L3 cocok: kartu → baris', () => {
      const a = ['a', 'b', 'c']
      for (const b of l3.butir) expect(b.kunci).toBe(`b${baris(a, b.id.toUpperCase())}`)
    })
  }
})
