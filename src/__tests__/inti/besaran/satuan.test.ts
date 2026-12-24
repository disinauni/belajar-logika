import { describe, expect, it } from 'vitest'
import { ATOM_SATUAN, bacaSatuan, PREFIKS } from '../../../inti/lib/besaran/satuan.js'
import { dimEqual } from '../../../inti/lib/besaran/dimensi.js'

const ok = (raw: string) => {
  const h = bacaSatuan(raw)
  if (h.ok !== true) throw new Error(`tidak ok: ${raw} -> ${JSON.stringify(h)}`)
  return h
}

describe('bacaSatuan', () => {
  it('spasi berarti kali, tidak digabung (N m bukan Nm; m s bukan ms)', () => {
    expect(dimEqual(ok('N m').dim, ok('J').dim)).toBe(true)
    expect(ok('m s').faktor).toBe(1)
    expect(ok('ms').faktor).toBeCloseTo(1e-3)
  })

  it('prefiks SI pada atom yang bisa diprefiks', () => {
    expect(ok('mm').faktor).toBeCloseTo(1e-3)
    expect(ok('cm').faktor).toBeCloseTo(1e-2)
    expect(ok('km').faktor).toBe(1e3)
    expect(ok('μm').faktor).toBeCloseTo(1e-6)
    expect(ok('nm').faktor).toBeCloseTo(1e-9)
    expect(ok('kJ').faktor).toBe(1e3)
    expect(ok('mL').faktor).toBeCloseTo(1e-6)
    expect(ok('ml').faktor).toBeCloseTo(1e-6)
    expect(bacaSatuan('kkg').ok).toBe(false)
  })

  it('tidak ada kombinasi prefiks × atom yang bertabrakan dengan atom atau alias lain', () => {
    const nama = new Set(ATOM_SATUAN.flatMap((a) => [a.simbol, ...a.alias]))
    const tabrakan: string[] = []
    for (const p of Object.keys(PREFIKS))
      for (const a of ATOM_SATUAN.filter((x) => x.bisaDiprefiks)) if (nama.has(p + a.simbol)) tabrakan.push(p + a.simbol)
    // kg = k + g bernilai identik (1000 × 1 g = 1 kg): satu-satunya yang disengaja.
    expect(tabrakan).toEqual(['kg'])
  })

  it('pangkat gaya ketik HP', () => {
    const a = ok('m/s²').dim
    for (const s of ['m/s2', 'm/s^2', 'm s^-2', 'm·s⁻²', 'm/s/s']) expect(dimEqual(ok(s).dim, a)).toBe(true)
    expect(dimEqual(ok('J/(kg·K)').dim, ok('m^2 s^-2 K^-1').dim)).toBe(true)
  })

  it('satuan lokal dan non-SI minimum', () => {
    expect(ok('km/jam').faktor).toBeCloseTo(1000 / 3600)
    expect(ok('km/h').faktor).toBeCloseTo(1000 / 3600)
    expect(ok('menit').faktor).toBe(60)
    expect(ok('°').faktor).toBeCloseTo(Math.PI / 180)
    expect(ok('derajat').faktor).toBeCloseTo(Math.PI / 180)
    expect(ok('g').faktor).toBeCloseTo(1e-3)
    expect(ok('meter/detik').faktor).toBe(1)
  })

  it('dioptri = m⁻¹, tidak bisa diprefiks', () => {
    expect(dimEqual(ok('D').dim, ok('1/m').dim)).toBe(true)
    expect(dimEqual(ok('dioptri').dim, ok('m^-1').dim)).toBe(true)
  })

  it('huruf besar yang salah ditanyakan, tidak diterima diam-diam', () => {
    expect(bacaSatuan('M/S')).toEqual({ ok: 'ambigu', saran: 'm/s', alasan: 'huruf' })
    expect(bacaSatuan('CM')).toEqual({ ok: 'ambigu', saran: 'cm', alasan: 'huruf' })
  })

  it('ejaan lokal yang bertabrakan ditanyakan', () => {
    expect(bacaSatuan('kmh')).toEqual({ ok: 'ambigu', saran: 'km/jam', alasan: 'ejaan-lokal' })
    expect(bacaSatuan('km/j')).toEqual({ ok: 'ambigu', saran: 'km/jam', alasan: 'ejaan-lokal' })
  })

  it('kanonik: N·m dan J berbeda walau dimensinya sama (dasar mode ketat)', () => {
    expect(ok('N m').kanonik).toBe('N·m')
    expect(ok('J').kanonik).toBe('J')
    expect(ok('m/s').kanonik).toBe('m/s')
  })

  it('kosong dan tak dikenal', () => {
    expect(bacaSatuan('')).toEqual({ ok: false, kode: 'satuan-kosong' })
    expect(bacaSatuan('furlong')).toMatchObject({ ok: false, kode: 'satuan-tak-dikenal' })
  })
})
