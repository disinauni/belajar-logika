import { describe, expect, it } from 'vitest'
import { lessonJP08En } from '../../../logika/content/u2/en/jp08-tidak.js'
import { lessonJP08 } from '../../../logika/content/u2/jp08-tidak.js'
import { KAUS, KUCING, kucingMungkin, periksaKaus, WARNA_LAWAN } from '../../../logika/components/u2/data.js'
import { setara } from '../../../logika/lib/dunia.js'
import { syss, tidak } from '../../../logika/lib/formula.js'
import { jujur, pembual } from '../../../logika/lib/pulau.js'
import { ketat } from '../../../logika/lib/teka-teki/u2.js'

/*
 * Konten Unit 2 (04 #8–#14): angka dan kunci yang diklaim naskah
 * dihitung ulang mesin, bukan dipercaya dari teks.
 */
const kata = (s: string) => s.trim().split(/\s+/).filter(Boolean).length

describe('#8 Kata “Tidak”', () => {
  it('kucing yang mungkin = 7 (semua kecuali hitam), lawan kata putih = 1', () => {
    expect(kucingMungkin()).toHaveLength(7)
    expect(KUCING.filter((k) => k.warna === WARNA_LAWAN)).toHaveLength(1)
  })
  it.each([lessonJP08, lessonJP08En])('opsi tebakan memuat jawaban mesin, umpan balik untuk setiap opsi', (k) => {
    expect(k.peraga.opsiAngka).toContain(kucingMungkin().length)
    expect(Object.keys(k.peraga.umpanBalikTebakan).sort()).toEqual(k.peraga.opsiAngka.map(String).sort())
    for (const w of new Set(KUCING.map((x) => x.warna))) expect(k.peraga.warna[w as keyof typeof k.peraga.warna]).toBeTruthy()
    for (const w of new Set(KAUS.map((x) => x.warna))) expect(k.peraga.kaus.warna[w as keyof typeof k.peraga.kaus.warna]).toBeTruthy()
  })
  it('L1 kaus Wati: tepat enam kaus bukan biru', () => {
    const bukanBiru = new Set(KAUS.filter((x) => x.warna !== 'biru').map((x) => x.id))
    expect(bukanBiru.size).toBe(6)
    expect(periksaKaus(bukanBiru).benar).toBe(true)
    expect(periksaKaus(new Set([...bukanBiru, 's2']))).toEqual({ benar: false, alasan: 'ada-biru' })
    expect(periksaKaus(new Set(['s1']))).toEqual({ benar: false, alasan: 'kurang' })
  })
  it('PG Teguh: opsi benar "tidak panas"', () => {
    const t = lessonJP08.latihan.find((x) => x.id === 'jp08-teh-teguh')
    if (t?.kind !== 'pg') throw new Error('bukan pg')
    expect(t.opsi.find((o) => o.benar)?.id).toBe('tidak-panas')
  })
  it('"bukan pembual" ⇔ "jujur" di pulau', () => {
    expect(setara(tidak(pembual('x')), jujur('x')).setara).toBe(true)
  })
  it('pengait ≤40 kata', () => expect(kata(lessonJP08.pengait)).toBeLessThanOrEqual(40))
})

describe('#10 "atau" ketat', () => {
  it('bentuk ketat registri setara dengan tidak(syss(…)) naskah 04 §0.3', () => {
    expect(setara(ketat(pembual('fikri'), jujur('hesti')), tidak(syss(pembual('fikri'), jujur('hesti')))).setara).toBe(true)
  })
})

describe('#9 Kata “Dan”', async () => {
  const { lessonJP09 } = await import('../../../logika/content/u2/jp09-dan.js')
  const { cariTekaTeki } = await import('../../../logika/lib/teka-teki/index.js')
  const { ruangPulau } = await import('../../../logika/lib/ruang-dunia.js')
  const { nilai } = await import('../../../logika/lib/formula.js')
  it('kalimat Tasya salah di 3 dari 4 kartu, dan jawaban ada di opsi', () => {
    const t = cariTekaTeki('u2.tasya-rara')
    const u = t.ucapan[0]
    if (!u) throw new Error('tanpa ucapan')
    const salah = ruangPulau(t.tokoh).semua().filter((v) => !nilai(u.isi, v)).length
    expect(salah).toBe(3)
    expect(lessonJP09.peraga.opsiAngka).toContain(salah)
  })
})

describe('#10 Kantin “Atau”', async () => {
  const { kasirTerima, NAMPAN } = await import('../../../logika/components/u2/data.js')
  const { lessonJP10 } = await import('../../../logika/content/u2/jp10-atau.js')
  it('kasir hanya berbeda di nampan teh-dan-kopi, dan opsi tebakan memuatnya', () => {
    const beda = NAMPAN.filter((n) => kasirTerima('ketat', n) !== kasirTerima('longgar', n))
    expect(beda).toEqual(['keduanya'])
    expect(lessonJP10.peraga.opsiTebakan.map((o) => o.id)).toEqual([...NAMPAN])
  })
})

describe('#11 Sejenis', async () => {
  const { syss, atom } = await import('../../../logika/lib/formula.js')
  const { cariTekaTeki } = await import('../../../logika/lib/teka-teki/index.js')
  const { duniaLolos } = await import('../../../logika/lib/pulau.js')
  it('siapa pun yang berkata "aku dan X sejenis" membuat X Jujur', () => {
    expect(setara(syss(atom('s'), syss(atom('s'), atom('x'))), atom('x')).setara).toBe(true)
  })
  it('sesudah ucapan Gilang hanya Kirana yang pasti (Jujur)', () => {
    const sisa = duniaLolos(cariTekaTeki('u2.gilang-kirana-1'))
    expect(sisa).toHaveLength(2)
    expect(sisa.every((v) => v.kirana === true)).toBe(true)
    expect(new Set(sisa.map((v) => v.gilang)).size).toBe(2)
  })
  it('Markus–Nabila: Nabila Pembual di semua dunia', () => {
    const sisa = duniaLolos(cariTekaTeki('u2.markus-nabila'))
    expect(sisa.length).toBe(2)
    expect(sisa.every((v) => v.nabila === false)).toBe(true)
  })
})

describe('#12 Janji Payung', async () => {
  const { HARI_PAYUNG, janjiDitepati } = await import('../../../logika/components/u2/data.js')
  const { lessonJP12 } = await import('../../../logika/content/u2/jp12-kalau-maka.js')
  const { jika, atom, nilai } = await import('../../../logika/lib/formula.js')
  it('janji payung hanya ingkar di Rabu (hujan tanpa payung)', () => {
    expect(HARI_PAYUNG.filter((h) => !janjiDitepati(h)).map((h) => h.id)).toEqual(['rabu'])
  })
  it('kunci cocok Tiur dihitung ulang dengan nilai(jika(menang, traktir))', () => {
    const kejadian: Record<string, { menang: boolean; traktir: boolean }> = {
      'menang-traktir': { menang: true, traktir: true },
      'menang-tidak': { menang: true, traktir: false },
      'kalah-traktir': { menang: false, traktir: true },
      'kalah-tidak': { menang: false, traktir: false },
    }
    const L1 = lessonJP12.latihan[0]
    if (L1.kind !== 'cocok') throw new Error('L1 harus cocok')
    for (const b of L1.butir) {
      const v = kejadian[b.id]
      if (!v) throw new Error(b.id)
      expect(b.kunci, b.id).toBe(nilai(jika(atom('menang'), atom('traktir')), v) ? 'tepati' : 'langgar')
    }
  })
})

describe('#13 Semua, Ada, Tepat Satu', async () => {
  const { K1_TIDAK_SEMUA, K2_SEMUA_TIDAK, tepatDua } = await import('../../../logika/components/u2/data.js')
  const { lessonJP13 } = await import('../../../logika/content/u2/jp13-semua-ada.js')
  const { nilai, atom, tidak, danSemua, atauSalahSatu, tepatSatu } = await import('../../../logika/lib/formula.js')
  const { semuaValuasi } = await import('../../../logika/lib/dunia.js')
  const X = ['a', 'b', 'c']
  const W = semuaValuasi(X)
  const hitung = (f: Parameters<typeof nilai>[0]) => semuaValuasi(['andre', 'puspa', 'rizal']).filter((v) => nilai(f, v)).length
  it('k1 menyala di 7 kartu, k2 di 1, beda di 6', () => {
    expect(hitung(K1_TIDAK_SEMUA)).toBe(7)
    expect(hitung(K2_SEMUA_TIDAK)).toBe(1)
    expect(semuaValuasi(['andre', 'puspa', 'rizal']).filter((v) => nilai(K1_TIDAK_SEMUA, v) !== nilai(K2_SEMUA_TIDAK, v)).length).toBe(6)
  })
  it('tepat dua = tiga kartu dengan dua topi Jujur', () => {
    const f = tepatDua('a', 'b', 'c')
    expect(W.filter((v) => nilai(f, v)).every((v) => X.filter((x) => v[x]).length === 2)).toBe(true)
    expect(W.filter((v) => nilai(f, v)).length).toBe(3)
  })
  it('kunci pasangan kebalikan diperiksa setara(tidak(butir), golongan)', () => {
    const A = X.map((x) => atom(x))
    const G: Record<string, Parameters<typeof nilai>[0]> = {
      'ada-p': atauSalahSatu(A.map((a) => tidak(a))),
      'semua-p': danSemua(A.map((a) => tidak(a))),
      'semua-j': danSemua(A),
      'bukan-satu': tidak(tepatSatu(A)),
    }
    const B: Record<string, Parameters<typeof nilai>[0]> = {
      'semua-jujur': danSemua(A),
      'ada-jujur': atauSalahSatu(A),
      'tidak-semua': tidak(danSemua(A)),
      'tepat-satu': tepatSatu(A),
    }
    const L2 = lessonJP13.latihan[1]
    if (L2.kind !== 'cocok') throw new Error('L2 harus cocok')
    for (const b of L2.butir) {
      const fb = B[b.id]
      if (!fb) throw new Error(b.id)
      const cocokGol = Object.keys(G).filter((g) => W.every((v) => nilai(tidak(fb), v) === nilai(G[g] as never, v)))
      expect(cocokGol, b.id).toEqual([b.kunci])
    }
  })
})
