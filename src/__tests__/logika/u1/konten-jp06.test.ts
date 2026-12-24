import { describe, expect, it } from 'vitest'
import { keranjangDari, keranjangStatus, TAMBAHAN } from '../../../logika/components/u1/TigaKeranjang.js'
import { lessonJP06En } from '../../../logika/content/u1/en/jp06-tiga-nasib.js'
import { lessonJP06 } from '../../../logika/content/u1/jp06-tiga-nasib.js'
import { setara } from '../../../logika/lib/dunia.js'
import { bacaKalimat } from '../../../logika/lib/kalimat.js'
import { duniaLolos, jejakSaring, selesaikan } from '../../../logika/lib/pulau.js'
import { cariTekaTeki } from '../../../logika/lib/teka-teki/index.js'

/** Butir L1 → teka-teki registri (kunci dihitung ulang mesin, 04 #6). */
const BUTIR: Readonly<Record<string, string>> = {
  citra: 'u1.citra',
  dewi: 'u1.dewi',
  'ani-budi': 'u1.ani-budi',
  bonita: 'u1.bonita-rahmat',
  fitri: 'u1.fitri-daniel',
  pandu: 'u1.pandu-sinta',
}

describe('lesson #6 Tiga Keranjang', () => {
  it('tahap 1: lingkar tiga 8 → 4 → 2 → 0, keranjang nol (kunci tebakan)', () => {
    const t = cariTekaTeki('u1.lingkar-tiga')
    expect(jejakSaring(t)).toEqual([8, 4, 2, 0])
    expect(keranjangDari(duniaLolos(t).length)).toBe('nol')
  })
  it('tahap 2: lingkar empat 16 → 8 → 4 → 2 → 2, keranjang banyak', () => {
    const t = cariTekaTeki('u1.lingkar-empat')
    expect(jejakSaring(t)).toEqual([16, 8, 4, 2, 2])
    expect(keranjangDari(duniaLolos(t).length)).toBe('banyak')
  })
  it('tahap 3: nanda tetap banyak, wayan → nol, beda → satu; tidak pernah bertambah', () => {
    const hasil = Object.fromEntries(Object.entries(TAMBAHAN).map(([k, id]) => [k, duniaLolos(cariTekaTeki(id)).length]))
    expect(hasil).toEqual({ nanda: 2, wayan: 0, beda: 1 })
    for (const m of Object.values(hasil)) expect(m).toBeLessThanOrEqual(2)
  })
  it.each([['id', lessonJP06], ['en', lessonJP06En]] as const)('teks tombol tambahan terbaca balik ke ucapan kedua Lusi (%s)', (lang, k) => {
    for (const [x, id] of Object.entries(TAMBAHAN)) {
      const t = cariTekaTeki(id)
      const u = t.ucapan.at(-1)!
      expect(u.tokoh).toBe('lusi')
      const b = bacaKalimat(k.peraga.tambahan[x as keyof typeof TAMBAHAN], { tokoh: t.tokoh, pengucap: 'lusi' }, lang)
      expect(b.ok && setara(b.formula, u.isi).setara, `${lang} ${x}`).toBe(true)
    }
  })
  it('L1 cocok: kunci setiap butir = keranjang hasil mesin; umpan balik untuk setiap golongan salah', () => {
    for (const k of [lessonJP06, lessonJP06En]) {
      const c = k.latihan[0]
      if (c.kind !== 'cocok') throw new Error('L1')
      expect(c.butir.map((b) => b.id).sort()).toEqual(Object.keys(BUTIR).sort())
      for (const b of c.butir) {
        expect(b.kunci, b.id).toBe(keranjangStatus(selesaikan(cariTekaTeki(BUTIR[b.id]!)).status))
        for (const g of c.golongan) if (g.id !== b.kunci) expect((b.umpanBalik as Record<string, string>)[g.id], `${b.id}/${g.id}`).toBeTruthy()
      }
    }
  })
  it('L3: Okta–Pingkan–Reza bocor', () => {
    expect(selesaikan(cariTekaTeki('u1.okta-pingkan-reza')).status).toBe('banyak')
    expect(lessonJP06.latihan[2].opsi.find((o) => o.benar)?.id).toBe('banyak')
  })
  it('ID/EN: opsi tebakan dan latihan sejajar', () => {
    expect(lessonJP06En.peraga.opsiTebakan.map((o) => o.id)).toEqual(lessonJP06.peraga.opsiTebakan.map((o) => o.id))
    expect(lessonJP06En.latihan.map((t) => t.id)).toEqual(lessonJP06.latihan.map((t) => t.id))
  })
})
