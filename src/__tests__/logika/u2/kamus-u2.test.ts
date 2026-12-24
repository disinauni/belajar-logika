import { describe, expect, it } from 'vitest'
import { kunciDunia, semuaValuasi, setara } from '../../../logika/lib/dunia.js'
import { atau, dan, nilai, tidak } from '../../../logika/lib/formula.js'
import { U, ubinKeFormula, type Ubin } from '../../../logika/lib/kalimat.js'
import { kosakata } from '../../../logika/lib/kosakata.js'
import { periksaSusunKalimat } from '../../../logika/lib/periksa/susun-kalimat.js'
import { jujur, pembual } from '../../../logika/lib/pulau.js'

/** #14 Kamus Pulau: contoh jawaban naskah 04 dihitung ulang mesin. */
const R = U.nama('raka')
const T = U.nama('tika')
const ctx = { tokoh: ['raka', 'tika'] }
const f = (u: readonly Ubin[], c: { tokoh: string[]; pengucap?: string } = ctx) => {
  const h = ubinKeFormula(u, c)
  if (!h.ok) throw new Error(`tak terbaca: ${JSON.stringify(u)}`)
  return h.formula
}
const menyala = (u: readonly Ubin[]) =>
  semuaValuasi(['raka', 'tika'])
    .filter((v) => nilai(f(u), v))
    .map((v) => kunciDunia(v, ['raka', 'tika']))

describe('#14 Kamus Pulau', () => {
  it('kosakata terdaftar dan semua ubin peraga ada di palet', () => {
    const k = kosakata('u2-kamus')
    expect(k.ubin).toHaveLength(16)
    expect(kosakata('u2-kamus-aku').ubin[0]).toEqual(U.aku)
  })
  it('tahap 1: "tidak (Raka jujur dan Tika jujur)" kena JP, PJ, PP; "dua-duanya pembual" hanya PP', () => {
    expect(menyala([U.tidak, U.buka, R, U.jujur, U.dan, T, U.jujur, U.tutup]).sort()).toEqual(['FF', 'FT', 'TF'])
    expect(menyala([R, U.pembual, U.dan, T, U.pembual])).toEqual(['FF'])
  })
  it('tahap 2: "atau" dan "paling sedikit satu" setara dengan tahap 1', () => {
    const t1 = tidak(dan(jujur('raka'), jujur('tika')))
    expect(setara(f([R, U.pembual, U.atau, T, U.pembual]), t1).setara).toBe(true)
    expect(setara(f([U.ada, R, U.dan, T, U.pembual]), t1).setara).toBe(true)
    expect(setara(t1, atau(pembual('raka'), pembual('tika'))).setara).toBe(true)
  })
  it('L1–L3 contoh jawaban lolos sasaran dunia', () => {
    const cek = (dunia: string[], u: readonly Ubin[]) => periksaSusunKalimat({ dunia }, f(u), ['raka', 'tika']).benar
    expect(cek(['JP'], [R, U.jujur, U.dan, T, U.pembual])).toBe(true)
    expect(cek(['JJ', 'PP'], [R, U.dan, T, U.sejenis])).toBe(true)
    expect(cek(['JJ', 'JP', 'PP'], [R, U.jujur, U.atau, T, U.pembual])).toBe(true)
    expect(cek(['JJ', 'JP', 'PP'], [U.kalau, T, U.jujur, U.maka, R, U.jujur])).toBe(true)
  })
  it('L4: ucapan Tika yang lolos dan gagal sesuai naskah', () => {
    const c = { tokoh: ['raka', 'tika'], pengucap: 'tika' }
    const s = { tunggalUntuk: { tekaTeki: 'u2.raka-tika', tokoh: 'tika' } }
    const cek = (u: readonly Ubin[]) => periksaSusunKalimat(s, f(u, c), ['raka', 'tika'])
    expect(cek([U.aku, U.dan, R, U.sejenis]).benar).toBe(true)
    expect(cek([R, U.jujur, U.atau, R, U.pembual]).benar).toBe(true)
    expect(cek([R, U.pembual])).toMatchObject({ benar: false, banyak: 2 })
    expect(cek([U.aku, U.pembual])).toMatchObject({ benar: false, banyak: 0 })
  })
})
