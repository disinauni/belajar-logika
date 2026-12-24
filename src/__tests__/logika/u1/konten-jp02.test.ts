import { describe, expect, it } from 'vitest'
import { KARTU_HAKIM, topiDariMesin, URUTAN_RAK } from '../../../logika/components/u1/HakimPulau.js'
import { lessonJP02En } from '../../../logika/content/u1/en/jp02-bahan-petunjuk.js'
import { lessonJP02 } from '../../../logika/content/u1/jp02-bahan-petunjuk.js'
import { nilai } from '../../../logika/lib/formula.js'
import { selesaikan } from '../../../logika/lib/pulau.js'
import { cariTekaTeki } from '../../../logika/lib/teka-teki/index.js'

/* Lesson #2 Hakim Pulau (04 #2): vonis hakim dihitung mesin, bukan ditulis. */

describe('Hakim Pulau: vonis dari mesin', () => {
  it('kucing (k2) → Hendra Pembual; air laut (k1) → Gita Jujur', () => {
    expect(topiDariMesin('k2')).toBe(false)
    expect(topiDariMesin('k1')).toBe(true)
  })
  it('kotak besok: hujan turun, jadi "Besok hujan" benar → Gita Jujur', () => {
    const hujan = true
    const isi = cariTekaTeki(KARTU_HAKIM.k5.tekaTeki ?? '').ucapan[0]?.isi
    expect(isi && nilai(isi, {})).toBe(hujan)
    expect(topiDariMesin('k5')).toBe(true)
  })
  it('kesepakatan tinggi > 170 cm, Hendra 158 cm → "Aku tinggi" salah → Pembual', () => {
    const tinggi = 158 > 170
    const isi = cariTekaTeki(KARTU_HAKIM.k6.tekaTeki ?? '').ucapan[0]?.isi
    expect(isi && nilai(isi, {})).toBe(tinggi)
    expect(topiDariMesin('k6')).toBe(false)
  })
  it('hasil selalu konsisten: Gita berakhir Jujur, Hendra Pembual (apa pun urutannya)', () => {
    for (const id of ['k1', 'k2', 'k5', 'k6'] as const) expect(topiDariMesin(id)).toBe(KARTU_HAKIM[id].tokoh === 'gita')
  })
  it('rak: lima kartu, urutan k5 k1 k4 k6 k3, tanpa kartu tebakan', () => {
    expect(URUTAN_RAK).toEqual(['k5', 'k1', 'k4', 'k6', 'k3'])
  })
})

describe.each([
  ['id', lessonJP02],
  ['en', lessonJP02En],
] as const)('konten jp02 (%s)', (_, k) => {
  it('tebakan peraga: tepat satu opsi "pembual" dan setiap opsi berumpan balik', () => {
    expect(k.peraga.opsiTebakan.map((o) => o.id)).toEqual(['jujur', 'pembual', 'tolak'])
    for (const o of k.peraga.opsiTebakan) expect(k.peraga.umpanBalikTebakan[o.id].length).toBeGreaterThan(20)
  })
  it('urutan latihan 04 #2: cocok, pg, susun-topi, pg', () => {
    expect(k.latihan.map((t) => t.kind)).toEqual(['cocok', 'pg', 'susun-topi', 'pg'])
  })
  it('L3 Ratih–Poltak–Samuel: susunan tunggal Ratih P, Poltak J, Samuel P', () => {
    const t = cariTekaTeki('u1.ratih-poltak-samuel')
    const h = selesaikan(t)
    expect(h.status).toBe('tunggal')
    expect(h.solusi[0]).toEqual({ ratih: false, poltak: true, samuel: false })
  })
  it('cocok L1: setiap butir meleset berumpan balik untuk setiap golongan salah', () => {
    const c = k.latihan[0]
    if (c?.kind !== 'cocok') throw new Error('L1 bukan cocok')
    for (const b of c.butir) for (const g of c.golongan) if (g.id !== b.kunci) expect(b.umpanBalik?.[g.id as keyof typeof b.umpanBalik], `${b.id}/${g.id}`).toBeTruthy()
  })
})
