import { describe, expect, it } from 'vitest'
import { banyakDunia, ribuan, satuDesimal, waktuMesin } from '../../../logika/components/u5/angka.js'
import { andaikanRantai, cacahRantai, isiRantai, WARGA_RANTAI } from '../../../logika/components/u5/rantai.js'
import { lessonJP29En } from '../../../logika/content/u5/en/jp29-mesin-tak-lelah.js'
import { lessonJP29 } from '../../../logika/content/u5/jp29-mesin-tak-lelah.js'
import { jejakSaring, pembual, selesaikan } from '../../../logika/lib/pulau.js'
import { cariTekaTeki } from '../../../logika/lib/teka-teki/index.js'

/* #29 (06 #29, Lampiran A): angka di layar dan di latihan dijaga mesin. */

describe('format angka dan waktu mesin @ 10⁶ dunia/detik', () => {
  it('ribuan dan desimal ID/EN', () => {
    expect(ribuan(1048576n, 'id')).toBe('1.048.576')
    expect(ribuan(1048576n, 'en')).toBe('1,048,576')
    expect(ribuan(banyakDunia(60), 'id')).toBe('1.152.921.504.606.846.976')
    expect(satuDesimal(36533.94, 'id')).toBe('36.533,9')
    expect(satuDesimal(12.73, 'en')).toBe('12.7')
  })
  it('nilai acuan naskah: 20 → 1,0 detik … 60 → 36.533,9 tahun', () => {
    expect(waktuMesin(20, 'id')).toBe('1,0 detik')
    expect(waktuMesin(30, 'id')).toBe('17,9 menit')
    expect(waktuMesin(40, 'id')).toBe('12,7 hari')
    expect(waktuMesin(50, 'id')).toBe('35,7 tahun')
    expect(waktuMesin(60, 'id')).toBe('36.533,9 tahun')
    expect(waktuMesin(60, 'en')).toBe('36,533.9 years')
    expect(waktuMesin(10, 'id')).toBe('kurang dari 0,1 detik')
    expect(waktuMesin(10, 'en')).toBe('less than 0.1 seconds')
  })
  it('2ʷ dengan BigInt sampai 60 warga', () => {
    expect(banyakDunia(20)).toBe(1048576n)
    expect(banyakDunia(40)).toBe(1099511627776n)
    expect(banyakDunia(60)).toBe(1152921504606846976n)
  })
})

describe('rantai 20 warga (di atas BATAS_ATOM, pencacah bit)', () => {
  it('tunggal JPJP…JP; mesin memeriksa 2²⁰ × 20 gelembung (rumus di layar)', () => {
    const h = cacahRantai()
    expect(h.kartu).toBe(2 ** 20)
    expect(h.gelembung).toBe(2 ** 20 * 20)
    expect(h.gelembung).toBe(20971520)
    expect(h.solusi).toHaveLength(1)
    const d = h.solusi[0] as number
    for (let i = 0; i < WARGA_RANTAI; i++) expect(((d >> i) & 1) === 1).toBe(i % 2 === 0)
  })
  it('andaikan Warga 1 Jujur bertahan, Pembual runtuh; 40 caping', () => {
    const j = andaikanRantai(true)
    const p = andaikanRantai(false)
    expect(j.bertahan).toBe(true)
    expect(p.bertahan).toBe(false)
    expect(j.topi.length + p.topi.length).toBe(40)
    // andaian J = solusi pencacah bit
    const d = j.topi.reduce((acc, x, i) => acc | ((x ? 1 : 0) << i), 0)
    expect(cacahRantai().solusi).toEqual([d])
  })
  it('isi ucapan sesuai kalimat: Warga k "sesudahku pembual", Warga 20 "aku dan Warga 1 sejenis"', () => {
    expect(isiRantai(0b01, 0, 2)).toBe(true) // Warga 2 pembual → isi Warga 1 benar
    expect(isiRantai(0b11, 1, 2)).toBe(true) // Warga 2 dan Warga 1 sejenis
  })
})

describe.each([
  ['id', lessonJP29],
  ['en', lessonJP29En],
] as const)('konten jp29 (%s)', (_, k) => {
  const latihan = (id: string) => {
    const t = k.latihan.find((x) => x.id === id)
    if (!t) throw new Error(id)
    return t
  }
  it('kunci latihan angka dari rumus: 2¹⁰, 2⁴ × 4, 5!', () => {
    const l1 = latihan('jp29-sepuluh-warga')
    const l4 = latihan('jp29-gelembung-empat')
    const l5 = latihan('jp29-bangku-lima')
    if (l1.kind !== 'angka' || l4.kind !== 'angka' || l5.kind !== 'angka') throw new Error('bukan angka')
    expect(l1.kunci).toBe(2 ** 10)
    expect(l4.kunci).toBe(2 ** 4 * 4)
    expect(l5.kunci).toBe(5 * 4 * 3 * 2 * 1)
    expect(Object.keys(l1.umpanBalik)).toEqual(['20', '100', '512'])
    expect(512).toBe(2 ** 9)
  })
  it('L2: satu warga lagi = dua kali lipat; L3: ucapan baru tidak menambah kartu (tetap 8, gelembung 32)', () => {
    const t = cariTekaTeki('u5.badu-dayu-farhan')
    const tambah = { ...t, id: 'uji', ucapan: [...t.ucapan, { tokoh: 'badu', isi: pembual('farhan') }] }
    expect(jejakSaring(tambah)[0]).toBe(8)
    expect((jejakSaring(tambah)[0] ?? 0) * tambah.ucapan.length).toBe(32)
    const l3 = latihan('jp29-tambah-ucapan')
    if (l3.kind !== 'pg') throw new Error('bukan pg')
    expect(l3.opsi.find((o) => o.benar)?.id).toBe('delapan')
    const l2 = latihan('jp29-tambah-warga')
    if (l2.kind !== 'pg') throw new Error('bukan pg')
    expect(l2.opsi.find((o) => o.benar)?.id).toBe('dua-kali')
  })
  it('peraga: tebakan benar "sekitar 1 juta" = 2²⁰ paling dekat; 8 kartu × 3 gelembung = 24', () => {
    const t = cariTekaTeki('u5.badu-dayu-farhan')
    expect(2 ** t.tokoh.length * t.ucapan.length).toBe(24)
    expect(selesaikan(t).status).toBe('tunggal')
    const n = 2 ** 20
    const jarak = { 'empat-puluh': 40, 'empat-ratus': 400, sejuta: 1e6, semiliar: 1e9 }
    const terdekat = Object.entries(jarak).sort((a, b) => Math.abs(Math.log(a[1] / n)) - Math.abs(Math.log(b[1] / n)))[0]?.[0]
    expect(terdekat).toBe('sejuta')
    expect(k.peraga.opsiTebakan.map((o) => o.id)).toEqual(['empat-puluh', 'empat-ratus', 'sejuta', 'semiliar'])
  })
  it('bacaan opsional: empat situs pemrograman, tanpa belajar-sql (keputusan pemimpin 3)', () => {
    expect(k.lihatJuga).toHaveLength(4)
    for (const l of k.lihatJuga) {
      expect(l.href).toContain('/{lang}/learn/')
      expect(l.href).not.toContain('sql')
    }
  })
})
