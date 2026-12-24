import { describe, expect, it } from 'vitest'
import { kunciLencana } from '../../../logika/components/instrumen/rancang-teka-teki.js'
import { hasilPembuat } from '../../../logika/components/u5/Pembuat.js'
import { keluarkanWarga, keTekaTeki, pasangUcapan, peringatanWarga, rancanganKosong, tambahWarga } from '../../../logika/components/u5/pembuat.js'
import { AWAL_PEMBUAT, teksTebakanVonis } from '../../../logika/components/u5/PeragaPembuat.js'
import { lessonJP34En } from '../../../logika/content/u5/en/jp34-teka-teki-buatanmu.js'
import { lessonJP34 } from '../../../logika/content/u5/jp34-teka-teki-buatanmu.js'
import { rapi, ucapanPerlu, vonis } from '../../../logika/lib/bengkel.js'
import { setara } from '../../../logika/lib/dunia.js'
import { periksaRancang } from '../../../logika/lib/periksa/rancang-teka-teki.js'
import { jejakSaring, selesaikan, type TekaTeki } from '../../../logika/lib/pulau.js'
import { cariTekaTeki } from '../../../logika/lib/teka-teki/index.js'

/* #34 (06 #34, Lampiran A): pembuat, panel Ani–Budi, cocok, rapi. */

const nasib = (t: TekaTeki): string => {
  const v = vonis(t)
  return v.status === 'nol' ? 'mustahil' : v.status === 'banyak' ? 'bocor' : v.rapi ? 'rapi' : 'belum-rapi'
}

describe('pembuat: keadaan awal dan model', () => {
  it('rancangan awal setara u5.awal-pembuat (bocor 4, jejak 8,4,4)', () => {
    const t = keTekaTeki(AWAL_PEMBUAT)
    const asli = cariTekaTeki('u5.awal-pembuat')
    expect(t.tokoh).toEqual(asli.tokoh)
    t.ucapan.forEach((u, i) => expect(setara(u.isi, asli.ucapan[i]?.isi ?? u.isi).setara).toBe(true))
    expect(jejakSaring(t)).toEqual([8, 4, 4])
  })
  it('tambah maks 4; keluarkan min 2 dan menghapus ucapan yang menyebut warga itu', () => {
    let r = tambahWarga(AWAL_PEMBUAT, 'mutia')
    r = tambahWarga(r, 'oskar')
    expect(r.tokoh).toHaveLength(4)
    const k = keluarkanWarga(r, 'elang')
    expect(k.dihapus).toEqual(['arini'])
    expect(k.r.ucapan.arini).toBeNull()
    expect(k.r.tokoh).toEqual(['arini', 'gusti', 'mutia'])
    const dua = rancanganKosong(['arini', 'elang'])
    expect(keluarkanWarga(dua, 'arini').r).toBe(dua)
  })
  it('kalimat hitungan tetap sesudah warga keluar dan dihitung ulang', () => {
    const r = pasangUcapan(tambahWarga(AWAL_PEMBUAT, 'mutia'), 'gusti', { b: 'tepat1j' })
    const k = keluarkanWarga(r, 'mutia')
    expect(k.r.ucapan.gusti).toEqual({ b: 'tepat1j' })
    expect(keTekaTeki(k.r).ucapan.find((u) => u.tokoh === 'gusti')).toBeDefined()
  })
  it('peringatan (5 contoh terverifikasi naskah)', () => {
    const r = rancanganKosong(['arini', 'elang', 'gusti'])
    const p = (x: string, s: Parameters<typeof pasangUcapan>[2]) => peringatanWarga(pasangUcapan(r, x, s), x)
    expect(p('arini', { b: 'satu', l1: { x: 'arini', jujur: false } })).toEqual(['mustahil'])
    expect(p('arini', { b: 'satu', l1: { x: 'arini', jujur: true } })).toEqual(['tak-menyaring'])
    expect(p('arini', { b: 'atau', l1: { x: 'arini', jujur: true }, l2: { x: 'arini', jujur: false } })).toEqual(['isi-selalu-benar'])
    expect(p('arini', { b: 'dan', l1: { x: 'elang', jujur: true }, l2: { x: 'elang', jujur: false } })).toEqual(['isi-selalu-salah'])
    expect(p('arini', { b: 'sejenis', x: 'arini', y: 'elang' })).toEqual([])
  })
  it('contoh rapi reviewer: Arini "Elang dan Gusti dua-duanya pembual", Elang "Aku dan Arini sejenis" → tunggal, rapi', () => {
    let r = pasangUcapan(AWAL_PEMBUAT, 'arini', { b: 'dan', l1: { x: 'elang', jujur: false }, l2: { x: 'gusti', jujur: false } })
    r = pasangUcapan(r, 'elang', { b: 'sejenis', x: 'elang', y: 'arini' })
    const h = hasilPembuat(keTekaTeki(r))
    expect(h.v.status).toBe('tunggal')
    expect(h.v.rapi).toBe(true)
    expect(periksaRancang({ minTokoh: 3 }, h.t).lulus).toBe(true)
  })
  it('berlebih dilaporkan per tokoh', () => {
    const h = hasilPembuat(cariTekaTeki('u5.kevin-laras-mona'))
    expect(h.berlebih).toEqual(['kevin'])
  })
})

describe('panel Ani–Budi dan tebakan vonis', () => {
  it('Ani–Budi: jejak 4,2,1, tanpa tiap 2/2, rapi', () => {
    const t = cariTekaTeki('u1.ani-budi')
    expect(jejakSaring(t)).toEqual([4, 2, 1])
    expect(ucapanPerlu(t)).toEqual([2, 2])
    expect(rapi(t)).toBe(true)
  })
  it('umpan balik tebakan menurut matriks naskah', () => {
    const P = lessonJP34.peraga
    const bocor = hasilPembuat(keTekaTeki(AWAL_PEMBUAT))
    expect(teksTebakanVonis(P, 'bocor', bocor, 'id')).toContain('cocok')
    expect(teksTebakanVonis(P, 'tepat-satu', bocor, 'id')).toContain('4 dunia')
    expect(teksTebakanVonis(P, 'mustahil', bocor, 'id')).toBe(P.nolBanyak.replace('{n}', '4'))
    const tunggal = hasilPembuat(cariTekaTeki('u1.ani-budi'))
    expect(teksTebakanVonis(P, 'bocor', tunggal, 'id')).toBe(P.hatiHati)
    const nol = hasilPembuat(cariTekaTeki('u1.cici-dodi-euis-mustahil'))
    expect(teksTebakanVonis(P, 'tepat-satu', nol, 'id')).toBe(P.tunggalMustahil)
  })
})

describe.each([
  ['id', lessonJP34],
  ['en', lessonJP34En],
] as const)('konten jp34 (%s)', (_, k) => {
  it('L1 cocok: kunci dihitung mesin', () => {
    const l = k.latihan.find((x) => x.id === 'jp34-empat-nasib')
    if (l?.kind !== 'cocok') throw new Error('cocok')
    const sumber: Record<string, string> = {
      'hana-ivan': 'u5.hana-ivan',
      'cici-dodi-euis': 'u1.cici-dodi-euis-mustahil',
      'hana-ivan-joko': 'u5.hana-ivan-joko-c',
      'badu-dayu-farhan': 'u5.badu-dayu-farhan',
      'kevin-laras-mona': 'u5.kevin-laras-mona',
    }
    for (const b of l.butir) expect(b.kunci).toBe(nasib(cariTekaTeki(sumber[b.id] as string)))
  })
  it('L2: Sari–Tigor–Umar–Wulan rapi (tanpa tiap 4,2,2)', () => {
    const t = cariTekaTeki('u1.sari-tigor-umar-wulan')
    expect(selesaikan(t).status).toBe('tunggal')
    expect(ucapanPerlu(t)).toEqual([4, 2, 2])
    const l = k.latihan.find((x) => x.id === 'jp34-warga-diam')
    if (l?.kind !== 'pg') throw new Error('pg')
    expect(l.opsi.find((o) => o.benar)?.id).toBe('ya')
  })
  it('L3: rancang dengan minTokoh 3, rapi bukan gerbang; kunci lencana JP34', () => {
    const l = k.latihan.find((x) => x.id === 'jp34-buatanmu')
    if (l?.kind !== 'rancang-teka-teki') throw new Error('rancang')
    expect(l.syarat).toEqual({ minTokoh: 3 })
    expect(kunciLencana(l.id)).toBe('logika:lencana:JP34')
  })
})
