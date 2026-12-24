import { describe, expect, it } from 'vitest'
import { bacaAngka } from '../../../inti/lib/besaran/angka.js'

const ok = (raw: string, lang: 'id' | 'en' = 'id') => {
  const h = bacaAngka(raw, lang)
  if (h.ok !== true) throw new Error(`tidak ok: ${raw} -> ${JSON.stringify(h)}`)
  return h
}

describe('bacaAngka', () => {
  it('angka tanpa satuan tidak lagi dipecah jadi angka + satuan "0" (bug prototipe lama)', () => {
    expect(ok('20')).toMatchObject({ nilai: 20, sisa: '' })
    expect(ok('1,33')).toMatchObject({ nilai: 1.33, sisa: '' })
  })

  it('memakan angka secara serakah dan mengembalikan sisa sebagai satuan', () => {
    expect(ok('20 m/s')).toMatchObject({ nilai: 20, sisa: 'm/s' })
    expect(ok('1500m')).toMatchObject({ nilai: 1500, sisa: 'm' })
    expect(ok('12,5 cm')).toMatchObject({ nilai: 12.5, sisa: 'cm' })
  })

  it('1.000 di halaman ID ambigu: seribu dulu, lalu satu koma nol', () => {
    const h = bacaAngka('1.000 m', 'id')
    expect(h).toEqual({ ok: 'ambigu', tafsiran: [1000, 1], sisa: 'm' })
  })

  it('pemisah desimal bahasa lesson tidak ambigu', () => {
    expect(ok('2,500', 'id').nilai).toBe(2.5)
    expect(ok('2.500', 'en').nilai).toBe(2.5)
    expect(bacaAngka('1,500 m', 'en')).toEqual({ ok: 'ambigu', tafsiran: [1500, 1.5], sisa: 'm' })
  })

  it('dua jenis pemisah dibaca menurut urutannya', () => {
    expect(ok('1.000,5 m', 'id').nilai).toBe(1000.5)
    expect(ok('1,000.5 m', 'id').nilai).toBe(1000.5)
    expect(ok('1.000.000', 'id').nilai).toBe(1e6)
  })

  it('notasi ilmiah dalam berbagai tulisan', () => {
    for (const s of ['3e8 m/s', '3E8 m/s', '3×10^8 m/s', '3x10^8 m/s', '3 x 10^8 m/s', '3*10^8 m/s', '3·10⁸ m/s']) {
      expect(ok(s)).toMatchObject({ nilai: 3e8, sisa: 'm/s' })
    }
    expect(ok('3E-4').nilai).toBe(3e-4)
    expect(ok('10^8').nilai).toBe(1e8)
  })

  it('x tanpa 10 sesudahnya bukan kali: "2 x" perbesaran', () => {
    expect(ok('2 x')).toMatchObject({ nilai: 2, sisa: 'x' })
  })

  it('minus Unicode, plus, dan .5', () => {
    expect(ok('−5 m/s').nilai).toBe(-5)
    expect(ok('+5').nilai).toBe(5)
    expect(ok('.5 m', 'en').nilai).toBe(0.5)
    expect(ok(',5 m', 'id').nilai).toBe(0.5)
  })

  it('menghitung angka penting', () => {
    expect(ok('0,012').angkaPenting).toBe(2)
    expect(ok('1500').angkaPenting).toBe(2)
    expect(ok('1,50').angkaPenting).toBe(3)
    expect(ok('10').angkaPenting).toBe(1)
  })

  it('kosong dan tak terbaca', () => {
    expect(bacaAngka('  ', 'id')).toEqual({ ok: false, kode: 'angka-kosong' })
    expect(bacaAngka('m/s', 'id')).toEqual({ ok: false, kode: 'angka-tak-terbaca' })
  })
})
