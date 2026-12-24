import { describe, expect, it } from 'vitest'
import { kunciDunia, semuaValuasi } from '../../logika/lib/dunia.js'
import { atom, dan, nilai } from '../../logika/lib/formula.js'
import { duniaLolos, jejakSaring, jujur, pembual, sejenis, selesaikan, tepatSatuJujur, ucapanCocok, validasi, type TekaTeki } from '../../logika/lib/pulau.js'
import { SEMUA_TEKA_TEKI as PETA } from '../../logika/lib/teka-teki/index.js'
import { ANI_BUDI, CICI_DODI_EUIS, CICI_DODI_EUIS_MUSTAHIL, CITRA, DEWI, EKO_FAJAR } from '../../logika/lib/teka-teki/u1.js'

const SEMUA_TEKA_TEKI = [...PETA.values()]

const kunci = (t: TekaTeki) => (vs: readonly Record<string, boolean>[]) => vs.map((v) => kunciDunia(v, t.tokoh))

/** Solver pembanding yang ditulis ulang secara naif (tanpa formula ↔). */
function solverNaif(t: TekaTeki): string[] {
  return semuaValuasi(t.tokoh)
    .filter((v) =>
      t.ucapan.every((u) => {
        const isiBenar = nilai(u.isi, v)
        return v[u.tokoh] ? isiBenar : !isiBenar
      }),
    )
    .map((v) => kunciDunia(v, t.tokoh))
}

describe('syarat konsistensi satu ucapan', () => {
  it('Jujur cocok hanya dengan kalimat benar, Pembual hanya dengan kalimat salah', () => {
    const u = { tokoh: 'a', isi: jujur('b') }
    expect(ucapanCocok(u, { a: true, b: true })).toBe(true)
    expect(ucapanCocok(u, { a: true, b: false })).toBe(false)
    expect(ucapanCocok(u, { a: false, b: true })).toBe(false)
    expect(ucapanCocok(u, { a: false, b: false })).toBe(true)
  })
})

describe('setiap teka-teki konten: solver setuju dengan klaim penulis', () => {
  it.each(SEMUA_TEKA_TEKI.map((e) => [e.tekaTeki.id, e] as const))('%s', (_, e) => {
    const h = selesaikan(e.tekaTeki)
    expect(h.status).toBe(e.harapan)
    if (e.harapan === 'tunggal' && e.jujurDiSolusi) {
      const s = h.solusi[0] as Record<string, boolean>
      expect(e.tekaTeki.tokoh.filter((x) => s[x])).toEqual(e.jujurDiSolusi)
    }
    expect(kunci(e.tekaTeki)(h.solusi)).toEqual(solverNaif(e.tekaTeki))
  })
})

describe('teka-teki dokumen arc §2', () => {
  it('Ani–Budi: hanya Ani jujur', () => {
    expect(kunci(ANI_BUDI.tekaTeki)(selesaikan(ANI_BUDI.tekaTeki).solusi)).toEqual(['TF'])
  })
  it('Citra "Aku pembual": nol dunia di kedua kemungkinan topinya', () => {
    expect(semuaValuasi(['citra']).every((v) => !ucapanCocok(CITRA.tekaTeki.ucapan[0]!, v))).toBe(true)
  })
  it('Dewi "Aku jujur": kedua dunia lolos', () => {
    expect(selesaikan(DEWI.tekaTeki).solusi).toHaveLength(2)
  })
  it('Eko "kami berdua pembual": Eko pembual, Fajar jujur', () => {
    expect(kunci(EKO_FAJAR.tekaTeki)(selesaikan(EKO_FAJAR.tekaTeki).solusi)).toEqual(['FT'])
  })
  it('Cici–Dodi–Euis: jejak 8 → 4 → 2 → 1, sisa J-P-P', () => {
    expect(jejakSaring(CICI_DODI_EUIS.tekaTeki)).toEqual([8, 4, 2, 1])
    expect(kunci(CICI_DODI_EUIS.tekaTeki)(duniaLolos(CICI_DODI_EUIS.tekaTeki))).toEqual(['TFF'])
  })
  it('ganti kalimat Euis: 8 → 4 → 2 → 0, pulau mustahil', () => {
    expect(jejakSaring(CICI_DODI_EUIS_MUSTAHIL.tekaTeki)).toEqual([8, 4, 2, 0])
  })
  it('urutan melepas ucapan tidak mengubah dunia akhir', () => {
    const t = CICI_DODI_EUIS.tekaTeki
    const urutan = [
      [0, 1, 2],
      [2, 1, 0],
      [1, 0, 2],
      [2, 0, 1],
    ]
    for (const u of urutan) {
      const balik = { ...t, ucapan: u.map((i) => t.ucapan[i]!) }
      expect(kunci(t)(duniaLolos(balik))).toEqual(['TFF'])
    }
  })
})

describe('validasi menangkap kesalahan penulis konten', () => {
  it('pengucap tak terdaftar', () => {
    expect(() => validasi({ id: 'x', tokoh: ['a'], ucapan: [{ tokoh: 'b', isi: jujur('a') }] })).toThrow(/pengucap/)
  })
  it('isi menyebut tokoh tak terdaftar', () => {
    expect(() => validasi({ id: 'x', tokoh: ['a'], ucapan: [{ tokoh: 'a', isi: pembual('z') }] })).toThrow(/tak terdaftar/)
  })
  it('tokoh duplikat', () => {
    expect(() => validasi({ id: 'x', tokoh: ['a', 'a'], ucapan: [] })).toThrow(/duplikat/)
  })
})

describe('sifat umum', () => {
  it('tanpa ucapan: semua 2ⁿ dunia, status banyak', () => {
    const h = selesaikan({ id: 'x', tokoh: ['a', 'b', 'c'], ucapan: [] })
    expect(h.solusi).toHaveLength(8)
    expect(h.status).toBe('banyak')
  })
  it('"Aku pembual" membuat pulau mana pun mustahil, berapa pun tokoh lainnya', () => {
    for (const n of [1, 2, 3, 4]) {
      const tokoh = Array.from({ length: n }, (_, i) => `t${i}`)
      expect(selesaikan({ id: 'x', tokoh, ucapan: [{ tokoh: 't0', isi: pembual('t0') }] }).status).toBe('nol')
    }
  })
  it('"Kami sejenis" dari A tentang B memaksa B jujur (sifat klasik)', () => {
    // A: "A dan B sejenis". Kalau A jujur, B jujur. Kalau A pembual, mereka beda, jadi B jujur.
    const sol = duniaLolos({ id: 'x', tokoh: ['a', 'b'], ucapan: [{ tokoh: 'a', isi: sejenis('a', 'b') }] })
    expect(sol.every((v) => v.b)).toBe(true)
    expect(sol).toHaveLength(2)
  })
  it('jejak saring tidak pernah naik', () => {
    const t: TekaTeki = {
      id: 'x',
      tokoh: ['a', 'b', 'c', 'd'],
      ucapan: [
        { tokoh: 'a', isi: tepatSatuJujur(['b', 'c', 'd']) },
        { tokoh: 'b', isi: dan(atom('c'), pembual('d')) },
        { tokoh: 'd', isi: jujur('a') },
      ],
    }
    const j = jejakSaring(t)
    for (let i = 1; i < j.length; i++) expect(j[i]!).toBeLessThanOrEqual(j[i - 1]!)
  })
})
