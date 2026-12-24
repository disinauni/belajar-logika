import { describe, expect, it } from 'vitest'
import { keFormula, semuaBentuk, alasanTakSah } from '../../../logika/components/u5/ruang-warga.js'
import { lessonJP31En } from '../../../logika/content/u5/en/jp31-tambal-bocor.js'
import { lessonJP31 } from '../../../logika/content/u5/jp31-tambal-bocor.js'
import { atomDi } from '../../../logika/lib/formula.js'
import { periksaSusunKalimat, tekaTekiDenganKalimat } from '../../../logika/lib/periksa/susun-kalimat.js'
import { selesaikan } from '../../../logika/lib/pulau.js'
import { cariTekaTeki } from '../../../logika/lib/teka-teki/index.js'

/* #31 (06 #31, §0.2): ruang tertutup Penyusun Warga dan tambalan. */

describe('ruang kalimat u5-warga (06 §0.2)', () => {
  it.each([
    [['a', 'b'], 44],
    [['a', 'b', 'c'], 104],
    [['a', 'b', 'c', 'd'], 190],
  ] as const)('%j warga → %i kalimat per pengucap', (tokoh, n) => {
    const s = semuaBentuk(tokoh)
    expect(s).toHaveLength(n)
    for (const b of s) expect(alasanTakSah(b, tokoh)).toBeNull()
  })
  it('kalimat sama dan warga sama ditolak', () => {
    expect(alasanTakSah({ b: 'dan', l1: { x: 'a', jujur: true }, l2: { x: 'a', jujur: true } }, ['a', 'b'])).toBe('sama')
    expect(alasanTakSah({ b: 'sejenis', x: 'a', y: 'a' }, ['a', 'b'])).toBe('warga-sama')
  })
})

const tambal = (tekaTeki: string, tokoh: string) => {
  const sasaran = { tunggalUntuk: { tekaTeki, tokoh, mode: 'tambah' as const } }
  const t = cariTekaTeki(tekaTeki)
  const ruang = semuaBentuk(t.tokoh.includes(tokoh) ? t.tokoh : [...t.tokoh, tokoh]).map((s) => keFormula(s, t.tokoh))
  return ruang.map((f) => ({ f, benar: periksaSusunKalimat(sasaran, f).benar, n: selesaikan(tekaTekiDenganKalimat(sasaran.tunggalUntuk, f)).solusi.length }))
}

describe.each([
  ['u5.gading-lian-rafi', 'rafi', 4],
  ['u5.komang-nayla-ujang-winda', 'winda', 4],
] as const)('tambal %s oleh %s', (id, tokoh, m) => {
  const hasil = tambal(id, tokoh)
  it('ada tambalan yang berhasil', () => {
    expect(hasil.some((h) => h.benar)).toBe(true)
  })
  it('setiap tambalan berhasil menyebut pengucapnya sendiri (hukum separuh)', () => {
    for (const h of hasil.filter((x) => x.benar)) expect(atomDi(h.f)).toContain(tokoh)
  })
  it('kalimat yang tidak menyebut pengucap selalu menyisakan separuh dunia', () => {
    for (const h of hasil.filter((x) => !atomDi(x.f).includes(tokoh))) expect(h.n === m / 2 || h.n === 0).toBe(true)
  })
})

describe('peraga #31 calon A–D', () => {
  it.each([
    ['a', 2],
    ['b', 2],
    ['c', 1],
    ['d', 2],
  ] as const)('calon %s → %i dunia', (h, n) => {
    expect(selesaikan(cariTekaTeki(`u5.hana-ivan-joko-${h}`)).solusi).toHaveLength(n)
  })
  it('sesudah C, ucapan Hana boleh dibuang: tetap 1', () => {
    const t = cariTekaTeki('u5.hana-ivan-joko-c')
    expect(selesaikan({ ...t, id: 'uji', ucapan: t.ucapan.filter((u) => u.tokoh !== 'hana') }).solusi).toHaveLength(1)
  })
})

describe.each([
  ['id', lessonJP31],
  ['en', lessonJP31En],
] as const)('konten jp31 (%s)', (_, k) => {
  it('tebakan C = calon tunggal; PG separuh', () => {
    const t = k.latihan.find((x) => x.id === 'jp31-kenapa-a-gagal')
    if (t?.kind !== 'pg') throw new Error('pg')
    expect(t.opsi.find((o) => o.benar)?.id).toBe('separuh')
    expect(k.peraga.opsiTebakan.map((o) => o.id)).toEqual(['a', 'b', 'c', 'd'])
  })
})
