import { describe, expect, it } from 'vitest'
import { MODUL_UNIT, SEMUA_TEKA_TEKI, type ModulUnit } from '../../../logika/lib/teka-teki/index.js'
import { unitTokoh } from '../../../logika/lib/tokoh.js'

/*
 * Tes pemeran (02 §G, 01 §6): dalam satu unit, satu nama hanya untuk satu
 * teka-teki/kisi/kasus, KECUALI kelompok yang didaftarkan di
 * `KELANJUTAN` berkas unit itu. Pemakaian ulang teka-teki unit lain
 * didaftarkan di `PANGGILAN_BALIK` dan teka-teki asalnya wajib
 * `panggilanBalik: true`.
 */

function pemeranUnit(m: ModulUnit): Map<string, Set<string>> {
  const peta = new Map<string, Set<string>>()
  const catat = (id: string, nama: readonly string[]) => {
    for (const x of nama) {
      const s = peta.get(x) ?? new Set<string>()
      s.add(id)
      peta.set(x, s)
    }
  }
  for (const e of m.TEKA_TEKI ?? []) catat(e.tekaTeki.id, e.tekaTeki.tokoh)
  for (const e of m.KISI ?? []) catat(e.kisi.id, e.kisi.orang)
  for (const e of m.KASUS ?? []) catat(e.kasus.id, [...(e.kasus.tersangka ?? []), ...(e.kasus.tokoh ?? []), ...(e.kasus.kisi?.orang ?? [])])
  return peta
}

/** Pelanggaran: nama yang dipakai ≥2 entri yang tidak satu kelompok kelanjutan. */
function pelanggaranPemeran(m: ModulUnit): string[] {
  const kelompok = (id: string) => (m.KELANJUTAN ?? []).findIndex((g) => g.includes(id))
  const salah: string[] = []
  for (const [nama, ids] of pemeranUnit(m)) {
    const xs = [...ids]
    const g = xs.map(kelompok)
    if (xs.length > 1 && (g.some((k) => k < 0) || new Set(g).size > 1)) salah.push(`${nama}: ${xs.join(', ')}`)
  }
  return salah
}

describe('pemeran per unit', () => {
  for (const [unit, m] of MODUL_UNIT) {
    it(`${unit}: tidak ada nama ganda di luar kelanjutan`, () => {
      expect(pelanggaranPemeran(m)).toEqual([])
    })
    it(`${unit}: kelanjutan dan panggilan balik merujuk entri yang ada`, () => {
      const milik = new Set([...(m.TEKA_TEKI ?? []).map((e) => e.tekaTeki.id), ...(m.KISI ?? []).map((e) => e.kisi.id), ...(m.KASUS ?? []).map((e) => e.kasus.id)])
      for (const g of m.KELANJUTAN ?? []) {
        expect(g.length).toBeGreaterThanOrEqual(2)
        for (const id of g) expect(milik.has(id), id).toBe(true)
      }
      for (const id of m.PANGGILAN_BALIK ?? []) {
        expect(id.startsWith(`${unit}.`), `${id} bukan unit lain`).toBe(false)
        expect(SEMUA_TEKA_TEKI.get(id)?.panggilanBalik, `${id} harus panggilanBalik: true`).toBe(true)
      }
    })
  }

  for (const [unit, m] of MODUL_UNIT)
    it(`${unit}: setiap tokoh terdaftar di unit ini, atau panggilan balik tokoh unit lebih awal`, () => {
      const balik = new Set(m.TOKOH_PANGGILAN_BALIK ?? [])
      for (const x of balik) {
        const asal = unitTokoh(x)
        expect(asal, `${x} tidak terdaftar`).toBeDefined()
        expect((asal ?? '') < unit, `${x} (${asal}) bukan dari unit lebih awal`).toBe(true)
      }
      for (const nama of pemeranUnit(m).keys()) {
        const asal = unitTokoh(nama)
        expect(asal === unit || balik.has(nama), `${nama} dipakai ${unit} tapi terdaftar di ${asal ?? '(tidak ada)'}`).toBe(true)
      }
    })

  it('pemeriksa menangkap nama ganda dan menerima kelanjutan', () => {
    const t = (id: string, tokoh: string[]) => ({ tekaTeki: { id, tokoh, ucapan: [] }, harapan: 'banyak' as const })
    const m: ModulUnit = { TEKA_TEKI: [t('u5.hana-ivan', ['hana', 'ivan']), t('u5.hana-ivan-joko-a', ['hana', 'ivan', 'joko'])] }
    expect(pelanggaranPemeran(m)).toHaveLength(2)
    expect(pelanggaranPemeran({ ...m, KELANJUTAN: [['u5.hana-ivan', 'u5.hana-ivan-joko-a']] })).toEqual([])
  })

  it('panggilan balik yang sudah disetujui tersedia di u1 (01 §6, 05 D10, 06 Lampiran B)', () => {
    for (const id of ['u1.ani-budi', 'u1.cici-dodi-euis', 'u1.cici-dodi-euis-mustahil', 'u1.sari-tigor-umar-wulan', 'u1.jefri-kadek']) expect(SEMUA_TEKA_TEKI.get(id)?.panggilanBalik).toBe(true)
    // tokoh #3→#26 (Jefri, Kadek) terdaftar di Unit 1 untuk dipakai ulang Unit 4
    for (const x of ['jefri', 'kadek']) expect(unitTokoh(x)).toBe('u1')
  })
})
