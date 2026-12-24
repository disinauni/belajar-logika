import { describe, expect, it } from 'vitest'
import { isiDunia, J, kategori, KIRI, PERTANYAAN_PERAGA, ruangPertanyaan, RUANG_PERSIMPANGAN } from '../../../logika/components/u5/persimpangan.js'
import { lessonJP30En } from '../../../logika/content/u5/en/jp30-persimpangan.js'
import { lessonJP30 } from '../../../logika/content/u5/jp30-persimpangan.js'
import { setara, tautologi } from '../../../logika/lib/dunia.js'
import { atom, dan, syss, tidak } from '../../../logika/lib/formula.js'
import { periksaSusunKalimat } from '../../../logika/lib/periksa/susun-kalimat.js'

/* #30 (06 #30, Lampiran A): persimpangan dimodelkan atom jujur + kiri, "ya" ⇔ syss(jujur, Q). */

const benarUntuk = (sasaran: ReturnType<typeof atom>) =>
  ruangPertanyaan().filter((q) => periksaSusunKalimat({ jawabYaJika: { sasaran, penjawab: 'jujur', ruang: RUANG_PERSIMPANGAN } }, q).benar)

describe('peraga q1–q4', () => {
  it('q1 langsung: ya/tidak/tidak/ya → menunjuk desa di 2 dari 4', () => {
    const h = isiDunia(PERTANYAAN_PERAGA.q1)
    expect(h.map((x) => (x.ya ? 'ya' : 'tidak'))).toEqual(['ya', 'tidak', 'tidak', 'ya'])
    expect(h.filter((x) => x.tepat)).toHaveLength(2)
  })
  it('q2 "kamu jujur?": ya di keempat dunia (tetap)', () => {
    expect(isiDunia(PERTANYAAN_PERAGA.q2).every((x) => x.ya)).toBe(true)
    expect(kategori(PERTANYAAN_PERAGA.q2, KIRI).kategori).toBe('tetap')
  })
  it('q3 sejenis: ✓ di 4 dari 4; pembual/kiri menjawab ya', () => {
    const h = isiDunia(PERTANYAAN_PERAGA.q3)
    expect(h.every((x) => x.tepat)).toBe(true)
    expect(h.map((x) => (x.ya ? 'ya' : 'tidak'))).toEqual(['ya', 'tidak', 'ya', 'tidak'])
  })
  it('q4 setara q3 di setiap dunia', () => {
    expect(isiDunia(PERTANYAAN_PERAGA.q4)).toEqual(isiDunia(PERTANYAAN_PERAGA.q3))
  })
})

describe('ruang ubin 40 dan latihan', () => {
  it('ruang = 40 pertanyaan', () => {
    expect(ruangPertanyaan()).toHaveLength(40)
  })
  it('L1 ya ⇔ kanan: 4 dari 40 benar', () => {
    expect(benarUntuk(tidak(atom('kiri')) as ReturnType<typeof atom>)).toHaveLength(4)
  })
  it('L2 ya ⇔ jujur: 4 dari 40 benar, semuanya kalimat yang selalu benar', () => {
    const b = benarUntuk(J)
    expect(b).toHaveLength(4)
    for (const q of b) expect(tautologi(q)).toBe(true)
  })
  it('L3: jujur ↔ (jujur ↔ kiri) ≡ kiri (dua kali dibalik)', () => {
    expect(setara(syss(J, syss(J, KIRI)), KIRI).setara).toBe(true)
  })
  it('L4: "jujur dan kiri" meleset hanya di P/kanan', () => {
    expect(isiDunia(dan(J, KIRI)).filter((x) => !x.tepat).map((x) => x.kunci)).toEqual(['P-kanan'])
  })
})

describe.each([
  ['id', lessonJP30],
  ['en', lessonJP30En],
] as const)('konten jp30 (%s)', (_, k) => {
  it('sasaran tahap khusus: kanan = tidak(kiri), siapa = jujur', () => {
    expect(setara(k.peraga.tahap.keKanan.sasaran, tidak(KIRI)).setara).toBe(true)
    expect(setara(k.peraga.tahap.siapaKamu.sasaran, J).setara).toBe(true)
  })
  it('opsi benar PG sesuai mesin', () => {
    const pg = (id: string) => {
      const t = k.latihan.find((x) => x.id === id)
      if (t?.kind !== 'pg') throw new Error(id)
      return t.opsi.find((o) => o.benar)?.id
    }
    expect(pg('jp30-kenapa-sejenis')).toBe('dua-kali')
    expect(pg('jp30-jujur-dan-kiri')).toBe('p-kanan')
  })
  it('tebakan benar = tergantung (q1 hanya 2/4)', () => {
    expect(Object.keys(k.peraga.umpanBalikTebakan)).toEqual(['bisa', 'selalu-balik', 'tergantung'])
  })
})
