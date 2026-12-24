import { describe, expect, it } from 'vitest'
import { nilaiPilihBiang, tanpaUcapan, tanpaUcapanSekaligus } from '../../../logika/components/u5/biang.js'
import { PULAU_SAKELAR, urutkan } from '../../../logika/components/u5/BengkelSakelar.js'
import { lessonJP33En } from '../../../logika/content/u5/en/jp33-kalimat-berlebih.js'
import { lessonJP33 } from '../../../logika/content/u5/jp33-kalimat-berlebih.js'
import { berlebih, rapi } from '../../../logika/lib/bengkel.js'
import { kunciDunia } from '../../../logika/lib/dunia.js'
import { duniaLolos, jejakSaring, selesaikan } from '../../../logika/lib/pulau.js'
import { cariTekaTeki } from '../../../logika/lib/teka-teki/index.js'

/* #33 (06 #33, Lampiran A): perlu vs berlebih, urutan, rapi. */

describe('peraga sakelar Kevin–Laras–Mona', () => {
  const t = cariTekaTeki(PULAU_SAKELAR)
  it('tunggal JPJ; tanpa tiap 1/2/2; berlebih {Kevin}', () => {
    expect(selesaikan(t).solusi.map((v) => kunciDunia(v, t.tokoh))).toEqual(['TFT'])
    expect(t.ucapan.map((_, i) => tanpaUcapan(t, i))).toEqual([1, 2, 2])
    expect(berlebih(t)).toEqual([0])
  })
  it('Kevin + Mona sekaligus → 2', () => {
    expect(tanpaUcapanSekaligus(t, new Set([0, 2]))).toBe(2)
  })
  it('urutan: Kevin dulu 8,4,2,1; Laras dulu 8,2,2,1', () => {
    expect(jejakSaring(urutkan(t, ['kevin', 'laras', 'mona']))).toEqual([8, 4, 2, 1])
    expect(jejakSaring(urutkan(t, ['laras', 'kevin', 'mona']))).toEqual([8, 2, 2, 1])
  })
})

describe('latihan #33', () => {
  it('L1 Anggi: tanpa tiap 2/1/3/1, berlebih {Sigit, Wira}, keduanya sekaligus → 2', () => {
    const t = cariTekaTeki('u5.anggi-sigit-tuti-wira')
    expect(t.ucapan.map((_, i) => tanpaUcapan(t, i))).toEqual([2, 1, 3, 1])
    expect(berlebih(t)).toEqual([1, 3])
    expect(tanpaUcapanSekaligus(t, new Set([1, 3]))).toBe(2)
  })
  it('L2: tambalan C tanpa Hana dan Ivan → 2 (JJP, JPP)', () => {
    const t = cariTekaTeki('u5.hana-ivan-joko-c')
    const v = duniaLolos({ ...t, id: 'uji', ucapan: t.ucapan.filter((u) => u.tokoh === 'joko') })
    expect(v.map((w) => kunciDunia(w, t.tokoh)).sort()).toEqual(['TFF', 'TTF'])
  })
  it('L3 Badu: berlebih kosong, rapi; tombol kosong benar, tanda apa pun salah', () => {
    const t = cariTekaTeki('u5.badu-dayu-farhan')
    expect(berlebih(t)).toEqual([])
    expect(rapi(t)).toBe(true)
    const L3 = lessonJP33.latihan.find((x) => x.id === 'jp33-badu')
    if (L3?.kind !== 'pilih-biang') throw new Error('L3')
    expect(nilaiPilihBiang(t, 'berlebih', new Set(), true, L3, 'id')).toEqual({ benar: true, pesan: L3.pesanBenar })
    expect(nilaiPilihBiang(t, 'berlebih', new Set([1]), false, L3, 'id').pesan).toBe('Tanpa ucapan Dayu, 2 dunia tersisa: ucapan itu perlu.')
  })
  it('L1: tombol kosong salah → umpan balik kosong', () => {
    const t = cariTekaTeki('u5.anggi-sigit-tuti-wira')
    const L1 = lessonJP33.latihan.find((x) => x.id === 'jp33-anggi')
    if (L1?.kind !== 'pilih-biang') throw new Error('L1')
    expect(nilaiPilihBiang(t, 'berlebih', new Set(), true, L1, 'id').pesan).toBe(L1.umpanBalik.kosong)
    expect(nilaiPilihBiang(t, 'berlebih', new Set([1, 3]), false, L1, 'id').benar).toBe(true)
  })
})

describe.each([
  ['id', lessonJP33],
  ['en', lessonJP33En],
] as const)('konten jp33 (%s)', (_, k) => {
  const pg = (id: string) => {
    const t = k.latihan.find((x) => x.id === id)
    if (t?.kind !== 'pg') throw new Error(id)
    return t.opsi.find((o) => o.benar)?.id
  }
  it('PG sesuai mesin', () => {
    expect(pg('jp33-buang-dua')).toBe('2')
    expect(pg('jp33-arti-rapi')).toBe('keduanya')
  })
})
