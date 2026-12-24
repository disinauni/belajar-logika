import { describe, expect, it } from 'vitest'
import { DAFTAR_KONTEN } from '../../../logika/content/daftar.js'
import { KUNCI_TETAP_LOGIKA } from '../../../logika/lib/bahasa-logika.js'
import { setara } from '../../../logika/lib/dunia.js'
import { adalahLogika, KIND_LOGIKA } from '../../../logika/lib/instrumen.js'
import { bacaKalimat } from '../../../logika/lib/kalimat.js'
import { SEMUA_TEKA_TEKI } from '../../../logika/lib/teka-teki/index.js'
import { KOMPONEN_INSTRUMEN } from '../../../logika/components/bersama/instrumen/RenderInstrumen.js'

/*
 * Tes lintas lesson (02 §G), otomatis untuk setiap konten di
 * content/uN/: agen unit cukup menambah berkas kontennya.
 */

const kata = (s: string) => s.trim().split(/\s+/).filter(Boolean).length
const lolosRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
/** Kata/frasa utuh, tanpa membedakan huruf besar. */
const memuat = (teks: string, frasa: string) => new RegExp(`(^|[^\\p{L}\\p{N}])${lolosRegex(frasa)}($|[^\\p{L}\\p{N}])`, 'iu').test(teks)

describe('pemeriksa tes judul', () => {
  it('kata utuh, tanpa beda huruf besar; tidak tertipu potongan kata', () => {
    expect(memuat('Siapa yang Berbohong?', 'Ani')).toBe(false)
    expect(memuat('Ani dan Budi', 'ani')).toBe(true)
    expect(memuat('Berapa Banyak Kemungkinan?', '16')).toBe(false)
    expect(memuat('Teh dan Kopi?', 'dan kopi')).toBe(true)
    expect(memuat('Kanani', 'ani')).toBe(false)
  })
})

describe('daftar konten', () => {
  it('ada lesson acuan #1 dan setiap lesson punya EN', () => {
    expect(DAFTAR_KONTEN.map((e) => e.id)).toContain('jp01')
    for (const e of DAFTAR_KONTEN) expect(e.en, `${e.jalur} tanpa EN`).toBeDefined()
  })
})

describe.each(DAFTAR_KONTEN.map((e) => [e.id, e] as const))('konten %s', (_, e) => {
  const nomor = Number(e.id.slice(2))
  const bahasa = [
    ['id', e.id_],
    ['en', e.en ?? e.id_],
  ] as const

  it('node log.JPnn sesuai nama berkas, sama di kedua bahasa', () => {
    expect(e.id_.node).toBe(`log.JP${String(nomor).padStart(2, '0')}`)
    expect(e.en?.node).toBe(e.id_.node)
  })

  it.each(bahasa)('tes judul (%s): judul tidak memuat jawaban tebakan peraga (02 §G)', (_, k) => {
    expect(k.jawabanTebakan.length, 'jawabanTebakan kosong: isi kata kunci tebakan').toBeGreaterThan(0)
    for (const j of k.jawabanTebakan) expect(memuat(k.title, j), `judul "${k.title}" memuat "${j}"`).toBe(false)
  })

  if (e.id === 'jp13')
    it('#13: satu/one bukan kata terlarang (keputusan pemimpin 04 butir 6)', () => {
      for (const [, k] of bahasa) for (const j of k.jawabanTebakan) expect(['satu', 'one']).not.toContain(j.toLowerCase())
    })

  it.each(bahasa)('id latihan berawalan jpNN- dan unik (%s)', (_, k) => {
    const ids = k.latihan.map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const id of ids) expect(id.startsWith(`${e.id}-`), id).toBe(true)
  })

  it('setiap instrumen logika punya komponen dan teka-tekinya terdaftar', () => {
    for (const t of e.id_.latihan) {
      if (!adalahLogika(t)) continue
      expect((KIND_LOGIKA as readonly string[]).includes(t.kind)).toBe(true)
      expect(KOMPONEN_INSTRUMEN[t.kind], `komponen ${t.kind}`).toBeDefined()
      if ('tekaTeki' in t) expect(SEMUA_TEKA_TEKI.has(t.tekaTeki), t.tekaTeki).toBe(true)
    }
  })

  it.each(bahasa)('setiap PG: tepat satu opsi benar, opsi salah membawa umpan balik (%s)', (_, k) => {
    for (const t of k.latihan)
      if (t.kind === 'pg') {
        expect(t.opsi.filter((o) => o.benar)).toHaveLength(1)
        for (const o of t.opsi) if (!o.benar) expect(o.umpanBalik, `${t.id}/${o.id}`).toBeTruthy()
      }
  })

  it.each(bahasa)('parafrasa ucapan terbaca balik ke formula registri (%s)', (lang, k) => {
    const cek = (ucapan: Readonly<Record<string, string>> | undefined, idTeka: readonly string[]) => {
      for (const [tokoh, teks] of Object.entries(ucapan ?? {})) {
        // ucapan fakta ("Ayam berkaki empat."): teks tulisan tangan, dikecualikan dari putar balik (04 §0.1 butir 9)
        const semuaUcapan = idTeka.flatMap((id) => SEMUA_TEKA_TEKI.get(id)?.tekaTeki.ucapan.filter((u) => u.tokoh === tokoh) ?? [])
        if (semuaUcapan.length > 0 && semuaUcapan.every((u) => u.fakta)) continue
        const kandidat = idTeka.map((id) => SEMUA_TEKA_TEKI.get(id)?.tekaTeki).flatMap((t) => (t ? t.ucapan.filter((u) => u.tokoh === tokoh && !u.fakta).map((u) => ({ t, u })) : []))
        expect(kandidat.length, `${tokoh}: tidak ada ucapan di ${idTeka.join(', ')}`).toBeGreaterThan(0)
        const ok = kandidat.some(({ t, u }) => {
          const b = bacaKalimat(teks, { tokoh: t.tokoh, pengucap: tokoh }, lang)
          return b.ok && setara(b.formula, u.isi).setara
        })
        expect(ok, `${lang} "${teks}"`).toBe(true)
      }
    }
    cek(k.ucapan, [...SEMUA_TEKA_TEKI.keys()].filter((id) => id.startsWith(`${e.unit}.`) || SEMUA_TEKA_TEKI.get(id)?.panggilanBalik))
    for (const t of k.latihan) if ('ucapan' in t && 'tekaTeki' in t && t.ucapan) cek(t.ucapan as Record<string, string>, [t.tekaTeki])
  })

  it('pengait ≤40 kata (03 P4)', () => {
    expect(kata(e.id_.pengait)).toBeLessThanOrEqual(40)
  })

  it('EN tanpa he/she (01 §6)', () => {
    const semua: string[] = []
    const kumpul = (o: unknown) => {
      if (typeof o === 'string') semua.push(o)
      else if (Array.isArray(o)) o.forEach(kumpul)
      else if (o && typeof o === 'object') Object.values(o).forEach(kumpul)
    }
    kumpul(e.en)
    for (const s of semua) expect(/\b(she|her|hers|he|his|him)\b/i.test(s), s).toBe(false)
  })

  describe('kunci tetap identik dan placeholder sama di kedua bahasa', () => {
    const tetap = new Set<string>(KUNCI_TETAP_LOGIKA)
    const jalan = (o: unknown, jalur: string, str: Map<string, string>, data: Map<string, string>, dalamTetap: boolean) => {
      if (typeof o === 'string') (dalamTetap ? data : str).set(jalur, o)
      else if (Array.isArray(o)) o.forEach((v, i) => jalan(v, `${jalur}[${i}]`, str, data, dalamTetap))
      else if (o && typeof o === 'object') for (const [kk, v] of Object.entries(o)) jalan(v, `${jalur}.${kk}`, str, data, dalamTetap || tetap.has(kk))
      else data.set(jalur, String(o))
    }
    const [sId, dId, sEn, dEn] = [new Map<string, string>(), new Map<string, string>(), new Map<string, string>(), new Map<string, string>()]
    jalan(e.id_, '', sId, dId, false)
    jalan(e.en, '', sEn, dEn, false)
    it('data kunci tetap (formula, id, tekaTeki, …) identik', () => {
      expect(Object.fromEntries(dEn)).toEqual(Object.fromEntries(dId))
    })
    it('jalur teks identik', () => {
      expect([...sEn.keys()].sort()).toEqual([...sId.keys()].sort())
    })
    it('placeholder {kunci} sama', () => {
      const tanda = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort()
      for (const [j, s] of sId) expect(tanda(sEn.get(j) ?? ''), j).toEqual(tanda(s))
    })
  })
})
