import { describe, expect, it } from 'vitest'
import { kunciDunia } from '../../../logika/lib/dunia.js'
import { jejakSaring, selesaikan } from '../../../logika/lib/pulau.js'
import { MODUL_UNIT, SEMUA_TEKA_TEKI } from '../../../logika/lib/teka-teki/index.js'
import { adaTokoh, gabungRegistri, infoTokoh, PALET_BAJU, TOKOH, warnaDeterministik } from '../../../logika/lib/tokoh.js'

/*
 * Registri per unit (02 §F.1): teka-teki dan tokoh digabung dari berkas
 * uN.ts milik agen unit. Tes ini menjaga tiga titik konflik lama:
 * id ganda, id tanpa awalan unit, dan tokoh yang tidak terdaftar.
 */
const entri = [...SEMUA_TEKA_TEKI.values()]

describe('registri teka-teki', () => {
  it('kelima berkas unit dimuat', () => {
    expect(MODUL_UNIT.map(([n]) => n)).toEqual(['u1', 'u2', 'u3', 'u4', 'u5'])
  })

  it('setiap id berawalan unit berkasnya', () => {
    for (const [unit, m] of MODUL_UNIT) for (const e of m.TEKA_TEKI ?? []) expect(e.tekaTeki.id.startsWith(`${unit}.`), e.tekaTeki.id).toBe(true)
  })

  it('setiap tokoh teka-teki terdaftar di registri tokoh', () => {
    for (const e of entri) for (const x of e.tekaTeki.tokoh) expect(adaTokoh(x), `${e.tekaTeki.id}: ${x}`).toBe(true)
  })

  it.each(entri.map((e) => [e.tekaTeki.id, e] as const))('%s: mesin setuju dengan klaim', (_, e) => {
    const t = e.tekaTeki
    const h = selesaikan(t)
    expect(h.status).toBe(e.harapan)
    if (e.jujurDiSolusi) expect(t.tokoh.filter((x) => h.solusi[0]?.[x])).toEqual(e.jujurDiSolusi)
    if (e.solusi) expect(h.solusi.map((v) => kunciDunia(v, t.tokoh))).toEqual(e.solusi)
    if (e.jejak) expect(jejakSaring(t)).toEqual(e.jejak)
    if (e.tanpaTiap) expect(t.ucapan.map((_, i) => selesaikan({ ...t, ucapan: t.ucapan.filter((_u, j) => j !== i) }).solusi.length)).toEqual(e.tanpaTiap)
  })

  it('teka-teki panggilan balik lintas unit tersedia sejak fondasi (02 §F.3)', () => {
    for (const id of ['u1.ani-budi', 'u1.cici-dodi-euis', 'u1.cici-dodi-euis-mustahil']) expect(SEMUA_TEKA_TEKI.get(id)?.panggilanBalik).toBe(true)
  })
})

describe('registri tokoh', () => {
  it('warna deterministik selalu dari palet dan stabil', () => {
    for (const id of ['ani', 'zahra', 'bu-ratna', 'x']) {
      expect(PALET_BAJU).toContain(warnaDeterministik(id))
      expect(warnaDeterministik(id)).toBe(warnaDeterministik(id))
    }
  })
  it('warna yang ditulis menimpa warna deterministik', () => {
    expect(infoTokoh('ani').warnaBaju).toBe('#6366f1')
    expect(infoTokoh('gita').warnaBaju).toBe(warnaDeterministik('gita'))
  })
  it('id tak terdaftar tidak melempar: nama = id berhuruf besar', () => {
    expect(infoTokoh('tak-ada').nama).toBe('Tak-ada')
  })
  it('nama sama di semua bahasa: registri hanya punya satu nama', () => {
    for (const d of Object.values(TOKOH)) expect(typeof d.nama).toBe('string')
  })
  it('id yang sama di dua unit hanya boleh dengan data identik', () => {
    // ATURAN NAMA (keputusan pemimpin, 04): id atau nama ganda lintas unit ditolak, unit belakang yang mengganti
    expect(() => gabungRegistri([['u1', { intan: { nama: 'Intan' } }], ['u3', { intan: { nama: 'Intan' } }]])).toThrow(/u3 harus mengganti nama/)
    expect(() => gabungRegistri([['u1', { intan: { nama: 'Intan' } }], ['u3', { 'intan-b': { nama: 'Intan' } }]])).toThrow(/sudah dipakai tokoh u1: intan/)
    expect(() => gabungRegistri([['u1', { intan: { nama: 'Intan' } }], ['u3', { ines: { nama: 'Ines' } }]])).not.toThrow()
    expect(() => gabungRegistri([['u1', { 'Bu Ratna': { nama: 'Bu Ratna' } }]])).toThrow(/huruf kecil/)
  })
})

describe('ucapan fakta (04 §0.1 butir 9)', () => {
  it('fakta: true ⇔ isi konstanta BENAR/SALAH', () => {
    for (const e of SEMUA_TEKA_TEKI.values())
      for (const u of e.tekaTeki.ucapan) expect(u.fakta === true, `${e.tekaTeki.id} ${u.tokoh}`).toBe(u.isi.kind === 'konst')
  })
})
