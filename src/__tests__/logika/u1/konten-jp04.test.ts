import { describe, expect, it } from 'vitest'
import { DAFTAR_YANTI, isiSlot, OPSI_TEBAK_NUR, WARGA_PABRIK } from '../../../logika/components/u1/PabrikDunia.js'
import { lessonJP04En } from '../../../logika/content/u1/en/jp04-banyak-dunia.js'
import { lessonJP04 } from '../../../logika/content/u1/jp04-banyak-dunia.js'
import { kunciDunia, semuaValuasi } from '../../../logika/lib/dunia.js'
import { periksaPilihDunia } from '../../../logika/lib/periksa/pilih-dunia.js'

describe('lesson #4 Pabrik Dunia', () => {
  it('kartu berlipat dua: 1, 2, 4, 8, 16; kunci tebakan 16 ada di opsi', () => {
    expect([0, 1, 2, 3, 4].map((n) => semuaValuasi(WARGA_PABRIK.slice(0, n)).length)).toEqual([1, 2, 4, 8, 16])
    expect(OPSI_TEBAK_NUR).toContain(2 ** WARGA_PABRIK.length)
    for (const k of [lessonJP04, lessonJP04En]) for (const n of OPSI_TEBAK_NUR) expect(k.peraga.umpanBalikTebakan[String(n) as '16']).toBeTruthy()
  })
  it('urutan pabrik = urutan baku (warga pertama berganti paling lambat)', () => {
    const t = ['kartika', 'lukas', 'made']
    expect(semuaValuasi(t).map((v) => kunciDunia(v, t))).toEqual(['TTT', 'TTF', 'TFT', 'TFF', 'FTT', 'FTF', 'FFT', 'FFF'])
  })
  it('daftar Yanti: 8 kartu, JPJ ganda, JPP hilang (dihitung, bukan ditulis)', () => {
    expect(DAFTAR_YANTI).toHaveLength(8)
    const s = isiSlot(WARGA_PABRIK.slice(0, 3), DAFTAR_YANTI)
    expect(s.filter((x) => x.kali === 0).map((x) => x.kunci)).toEqual(['TFF'])
    expect(s.filter((x) => x.kali === 2).map((x) => x.kunci)).toEqual(['TFT'])
  })
  it('L1: kartu hilang dari daftar Fadli-Gendis-Hamdan adalah JPP dan PPJ', () => {
    const t = lessonJP04.latihan[0]
    if (t.kind !== 'pilih-dunia') throw new Error('L1')
    const atom = t.ruang.atom
    const sisa = semuaValuasi(atom).map((v) => kunciDunia(v, atom)).filter((k) => !t.syarat.hilangDari.map((x) => x.replace(/J/g, 'T').replace(/P/g, 'F')).includes(k))
    expect(sisa).toEqual(['TFF', 'FFT'])
    expect(periksaPilihDunia(t, new Set(sisa)).benar).toBe(true)
  })
  it('L2: 5 warga = 32; umpan balik 10/16/25/64 ada di kedua bahasa', () => {
    expect(semuaValuasi(['a', 'b', 'c', 'd', 'e']).length).toBe(32)
    for (const k of [lessonJP04, lessonJP04En]) {
      const t = k.latihan[1]
      if (t.kind !== 'angka') throw new Error('L2')
      expect(t.kunci).toBe(32)
      expect(Object.keys(t.umpanBalik).sort()).toEqual(['10', '16', '25', '64'])
    }
  })
  it('jenis latihan dan id sama di ID/EN', () => {
    const f = (k: typeof lessonJP04 | typeof lessonJP04En) => k.latihan.map((t) => `${t.kind}:${t.id}`)
    expect(f(lessonJP04)).toEqual(['pilih-dunia:jp04-kartu-hilang', 'angka:jp04-lima-warga', 'pg:jp04-salah-hitung', 'pg:jp04-pasti-lengkap'])
    expect(f(lessonJP04En)).toEqual(f(lessonJP04))
  })
})
