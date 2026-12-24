import { describe, expect, it } from 'vitest'
import { lessonJP01En } from '../../../logika/content/u1/en/jp01-siapa-berbohong.js'
import { lessonJP01 } from '../../../logika/content/u1/jp01-siapa-berbohong.js'
import { kunciDunia } from '../../../logika/lib/dunia.js'
import { jejakSaring, selesaikan } from '../../../logika/lib/pulau.js'
import { ucapanPerlu } from '../../../logika/lib/bengkel.js'
import { cariTekaTeki } from '../../../logika/lib/teka-teki/index.js'

/*
 * Lesson acuan #1: angka di konten dijaga mesin (pola konten-r01 lama).
 * Teka-teki dirujuk lewat registri, jadi yang diuji di sini adalah klaim
 * teks dan kecocokan opsi PG dengan solver.
 */
const KONTEN = [
  ['id', lessonJP01],
  ['en', lessonJP01En],
] as const
const kata = (s: string) => s.trim().split(/\s+/).filter(Boolean).length

describe.each(KONTEN)('konten jp01 (%s)', (_, k) => {
  it('PG Dewi: opsi benar = banyak dunia menurut solver', () => {
    const pg = k.latihan.find((t) => t.id === 'jp01-dewi')
    if (pg?.kind !== 'pg') throw new Error('tahap dewi bukan pg')
    expect(pg.opsi.find((o) => o.benar)?.id).toBe(String(selesaikan(cariTekaTeki('u1.dewi')).solusi.length))
  })
  it('urutan latihan 04 #1: pg dewi, susun-topi eko-fajar, susun-topi lala-mira, pg kenapa', () => {
    expect(k.latihan.map((t) => `${t.kind}:${t.id}`)).toEqual(['pg:jp01-dewi', 'susun-topi:jp01-eko-fajar', 'susun-topi:jp01-lala-mira', 'pg:jp01-kenapa-lala'])
  })
  it('tidak ada lagi Mesin Dunia-dunia atau PG empat orang (01 §1.3)', () => {
    expect(k.latihan.some((t) => t.id.includes('mesin') || t.id.includes('empat'))).toBe(false)
    expect(k.explanation).not.toMatch(/berlipat dua|doubles|tidak pernah lelah|never gets tired/)
  })
})

describe('teka-teki #1 (04 #1 Tes)', () => {
  it('u1.lala-mira: tunggal Lala P / Mira J, jejak 4,3,1, kedua ucapan perlu', () => {
    const t = cariTekaTeki('u1.lala-mira')
    const h = selesaikan(t)
    expect(h.status).toBe('tunggal')
    expect(h.solusi.map((v) => kunciDunia(v, t.tokoh))).toEqual(['FT'])
    expect(jejakSaring(t)).toEqual([4, 3, 1])
    expect(ucapanPerlu(t)).toEqual([2, 3])
  })
  it('PG kenapa: opsi benar adalah andaian (anti coba-coba 02 §D.2)', () => {
    const pg = lessonJP01.latihan.find((t) => t.id === 'jp01-kenapa-lala')
    if (pg?.kind !== 'pg') throw new Error('bukan pg')
    expect(pg.opsi.find((o) => o.benar)?.id).toBe('andaikan')
  })
})

describe('batas prosa sebelum sentuhan pertama (≤ ~25 kata, ID)', () => {
  it('judul + judul latihan + deskripsi + label + pemicu', () => {
    const k = lessonJP01
    expect(kata(k.title) + kata(k.judulLatihan) + kata(k.description) + kata(k.peraga.label) + kata(k.peraga.pemicu)).toBeLessThanOrEqual(27)
  })
})
