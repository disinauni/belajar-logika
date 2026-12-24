import { describe, expect, it } from 'vitest'
import { nilaiPilihBiang, tanpaUcapan } from '../../../logika/components/u5/biang.js'
import { PULAU_BUNGKAM } from '../../../logika/components/u5/BengkelBungkam.js'
import { keFormula, semuaBentuk } from '../../../logika/components/u5/ruang-warga.js'
import { lessonJP32En } from '../../../logika/content/u5/en/jp32-pulau-mustahil.js'
import { lessonJP32 } from '../../../logika/content/u5/jp32-pulau-mustahil.js'
import { biang } from '../../../logika/lib/bengkel.js'
import { kunciDunia } from '../../../logika/lib/dunia.js'
import { periksaSusunKalimat } from '../../../logika/lib/periksa/susun-kalimat.js'
import { duniaLolos, selesaikan } from '../../../logika/lib/pulau.js'
import { cariTekaTeki } from '../../../logika/lib/teka-teki/index.js'

/* #32 (06 #32, Lampiran A): bungkam, biang, ganti. */

const tanpa = (id: string) => {
  const t = cariTekaTeki(id)
  return t.ucapan.map((_, i) => tanpaUcapan(t, i))
}

describe('peraga bungkam Cici–Dodi–Euis', () => {
  const t = cariTekaTeki(PULAU_BUNGKAM)
  it('mustahil; bungkam Cici/Dodi/Euis → 1/0/2; biang {Cici}', () => {
    expect(selesaikan(t).status).toBe('nol')
    expect(tanpa(PULAU_BUNGKAM)).toEqual([1, 0, 2])
    expect(biang(t)).toEqual([0])
  })
  it('tanpa Cici: PPJ', () => {
    const v = duniaLolos({ ...t, id: 'uji', ucapan: t.ucapan.filter((u) => u.tokoh !== 'cici') })
    expect(v.map((w) => kunciDunia(w, t.tokoh))).toEqual(['FFT'])
  })
})

describe('pilih-biang L1/L2 dan umpan balik', () => {
  it('L1 Martin: tanpa tiap = 0/1/2, biang {Neneng}', () => {
    expect(tanpa('u5.martin-neneng-rusdi')).toEqual([0, 1, 2])
    expect(biang(cariTekaTeki('u5.martin-neneng-rusdi'))).toEqual([1])
  })
  it('L2 Bimo: tanpa tiap = 1/1/2, biang {Bimo, Kemala}', () => {
    expect(tanpa('u5.bimo-kemala-yohana')).toEqual([1, 1, 2])
    expect(biang(cariTekaTeki('u5.bimo-kemala-yohana'))).toEqual([0, 1])
  })
  const l = (id: string): { umpanBalik: Readonly<Record<string, string>>; pesanBenar?: string } => {
    const x = lessonJP32.latihan.find((y) => y.id === id)
    if (x?.kind !== 'pilih-biang') throw new Error(id)
    return x
  }
  it('umpan balik per tanda: salah → kunci tokoh, sebagian → kurang, benar → pesanBenar', () => {
    const t1 = cariTekaTeki('u5.martin-neneng-rusdi')
    const L1 = l('jp32-martin')
    expect(nilaiPilihBiang(t1, 'biang', new Set([0]), false, L1, 'id').pesan).toBe(L1.umpanBalik.martin)
    expect(nilaiPilihBiang(t1, 'biang', new Set([1, 2]), false, L1, 'id').pesan).toBe(L1.umpanBalik.rusdi)
    expect(nilaiPilihBiang(t1, 'biang', new Set([1]), false, L1, 'id').benar).toBe(true)
    const t2 = cariTekaTeki('u5.bimo-kemala-yohana')
    const L2 = l('jp32-bimo')
    expect(nilaiPilihBiang(t2, 'biang', new Set([0]), false, L2, 'id')).toEqual({ benar: false, pesan: L2.umpanBalik.kurang })
    expect(nilaiPilihBiang(t2, 'biang', new Set([0, 1]), false, L2, 'id')).toEqual({ benar: true, pesan: L2.pesanBenar })
  })
  it('tanpa teks konten: bawaan mesin memuat nama dan angka', () => {
    const t1 = cariTekaTeki('u5.martin-neneng-rusdi')
    expect(nilaiPilihBiang(t1, 'biang', new Set([2]), false, {}, 'en').pesan).toContain('Rusdi')
    expect(nilaiPilihBiang(t1, 'biang', new Set([2]), false, {}, 'en').pesan).toContain('2')
  })
})

const berhasilGanti = (id: string, tokoh: string) => {
  const t = cariTekaTeki(id)
  const sasaran = { tunggalUntuk: { tekaTeki: id, tokoh, mode: 'ganti' as const } }
  return semuaBentuk(t.tokoh).filter((s) => periksaSusunKalimat(sasaran, keFormula(s, t.tokoh)).benar).length
}

describe('ganti kalimat (L3, L4; ruang 104)', () => {
  it('L3: Martin 0/104, Neneng 46/104, Rusdi 56/104', () => {
    expect(semuaBentuk(['martin', 'neneng', 'rusdi'])).toHaveLength(104)
    expect(berhasilGanti('u5.martin-neneng-rusdi', 'martin')).toBe(0)
    expect(berhasilGanti('u5.martin-neneng-rusdi', 'neneng')).toBe(46)
    expect(berhasilGanti('u5.martin-neneng-rusdi', 'rusdi')).toBe(56)
  })
  it('L4: ganti kalimat Yohana 34/104', () => {
    expect(berhasilGanti('u5.bimo-kemala-yohana', 'yohana')).toBe(34)
  })
})

describe.each([
  ['id', lessonJP32],
  ['en', lessonJP32En],
] as const)('konten jp32 (%s)', (_, k) => {
  it('PG: hanya Martin yang tak tertolong', () => {
    const t = k.latihan.find((x) => x.id === 'jp32-martin-tak-tertolong')
    if (t?.kind !== 'pg') throw new Error('pg')
    expect(t.opsi.find((o) => o.benar)?.id).toBe('martin')
  })
  it('penutup memakai versi terbatas (keputusan pemimpin)', () => {
    expect(k.explanation).toMatch(/Di ketiga pulau tadi|On all three islands here/)
  })
})
