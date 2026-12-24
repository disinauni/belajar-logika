import { describe, expect, it } from 'vitest'
import { duniaMemenuhi } from '../../../logika/lib/dunia.js'
import { atom } from '../../../logika/lib/formula.js'
import { formulaPetunjuk, kursi, langkahLangsung, memenuhi, validasiKisi, type Kisi } from '../../../logika/lib/kisi.js'
import { duniaLolos, pembual, type TekaTeki } from '../../../logika/lib/pulau.js'
import { berlapis, jejak, permutasi, ruangPelaku, ruangPermutasi, ruangPulau, saring, status, tanpaTiap, tepatK } from '../../../logika/lib/ruang-dunia.js'

describe('ruang-dunia', () => {
  it('ruangPulau = duniaLolos pulau.ts, urutan baku', () => {
    const t: TekaTeki = { id: 'x', tokoh: ['a', 'b', 'c'], ucapan: [{ tokoh: 'a', isi: pembual('b') }, { tokoh: 'c', isi: atom('a') }] }
    const r = ruangPulau(t.tokoh)
    expect(r.semua().map(r.kunci)).toEqual(['TTT', 'TTF', 'TFT', 'TFF', 'FTT', 'FTF', 'FFT', 'FFF'])
    expect(saring(r, t.ucapan)).toEqual(duniaLolos(t))
    expect(jejak(r, t.ucapan)).toEqual([8, 4, 2])
    expect(status(r, t.ucapan)).toBe('banyak')
    expect(tanpaTiap(r, t.ucapan)).toEqual([4, 4])
  })
  it('permutasi n! dalam urutan baku', () => {
    expect(permutasi([1, 2, 3])).toEqual([[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]])
    expect(ruangPermutasi(['a', 'b', 'c', 'd'], ['1', '2', '3', '4']).semua()).toHaveLength(24)
  })
  it('ruang pelaku: tepat satu atom pelaku benar per dunia', () => {
    const r = ruangPelaku(['x', 'y', 'z'])
    for (const w of r.semua()) expect(Object.values(r.valuasi(w)).filter(Boolean)).toHaveLength(1)
  })
  it('berlapis = hasil kali, fakta di luar', () => {
    const r = berlapis(ruangPelaku(['x', 'y']), ['a', 'b'])
    expect(r.semua().map(r.kunci)).toEqual(['x/TT', 'x/TF', 'x/FT', 'x/FF', 'y/TT', 'y/TF', 'y/FT', 'y/FF'])
    expect(() => berlapis(ruangPulau(['a']), ['a'])).toThrow(/bertabrakan/)
  })
  it('tepatK menghitung tepat k benar', () => {
    const fs = ['a', 'b', 'c'].map(atom)
    expect([0, 1, 2, 3].map((k) => duniaMemenuhi([tepatK(fs, k)], ['a', 'b', 'c']).length)).toEqual([1, 3, 3, 1])
  })
})

describe('kisi', () => {
  const K = { orang: ['p', 'q', 'r'], benda: kursi(3) }
  const w = { p: '1', q: '2', r: '3' }
  it('petunjuk hubungan atas posisi kursi', () => {
    expect(memenuhi(w, { jenis: 'bersebelahan', a: 'p', b: 'q' }, K)).toBe(true)
    expect(memenuhi(w, { jenis: 'bersebelahan', a: 'p', b: 'r' }, K)).toBe(false)
    expect(memenuhi(w, { jenis: 'bersebelahan', a: 'p', b: 'r', tidak: true }, K)).toBe(true)
    expect(memenuhi(w, { jenis: 'tepatKanan', a: 'q', b: 'p' }, K)).toBe(true)
    expect(memenuhi(w, { jenis: 'tepatKanan', a: 'p', b: 'q' }, K)).toBe(false)
    expect(memenuhi(w, { jenis: 'diUjung', orang: 'r' }, K)).toBe(true)
    expect(memenuhi(w, { jenis: 'diUjung', orang: 'q' }, K)).toBe(false)
  })
  it('petunjuk benda', () => {
    expect(memenuhi(w, { jenis: 'bukan', orang: 'p', benda: ['2', '3'] }, K)).toBe(true)
    expect(memenuhi(w, { jenis: 'salahSatu', orang: 'p', benda: ['2', '3'] }, K)).toBe(false)
    expect(memenuhi(w, { jenis: 'jika', syarat: { orang: 'p', benda: '1' }, akibat: { orang: 'q', benda: '3' } }, K)).toBe(false)
    expect(formulaPetunjuk({ jenis: 'salahSatu', orang: 'p', benda: [] }, K.benda)).toEqual({ kind: 'konst', nilai: false })
  })
  it('validasi menolak nama tak terdaftar', () => {
    expect(() => validasiKisi({ id: 'x', ...K, petunjuk: [{ jenis: 'diUjung', orang: 'z' }] })).toThrow(/tak terdaftar/)
    expect(() => validasiKisi({ id: 'x', ...K, petunjuk: [{ jenis: 'bukan', orang: 'p', benda: ['9'] }] })).toThrow(/tak terdaftar/)
  })
  it('langkah langsung mendeteksi runtuh', () => {
    const k: Kisi = { id: 'x', ...K, petunjuk: [{ jenis: 'bukan', orang: 'p', benda: ['1', '2', '3'] }] }
    expect(langkahLangsung(k).keadaan).toBe('runtuh')
  })
})
