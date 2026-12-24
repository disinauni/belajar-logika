import { describe, expect, it } from 'vitest'
import { DAFTAR_KONTEN } from '../../../logika/content/daftar.js'
import { selesaikanKisi } from '../../../logika/lib/kisi.js'
import { SEMUA_KASUS, SEMUA_KISI, entriKisi } from '../../../logika/lib/teka-teki/index.js'
import { langkahTambahan, sisaSusunan } from '../../../logika/components/u3/kisi-bantu.js'
import { sasaranPilihDunia } from '../../../logika/lib/periksa/pilih-dunia.js'
import { lessonJP17 } from '../../../logika/content/u3/jp17-bangku-berderet.js'
import { lessonJP17En } from '../../../logika/content/u3/en/jp17-bangku-berderet.js'
import { rantaiAndaian } from '../../../logika/components/u3/PeragaLayangan.js'
import { langkahLangsung, andaikan, selRuntuh } from '../../../logika/lib/kisi.js'
import { lessonJP18 } from '../../../logika/content/u3/jp18-layangan.js'
import { lessonJP18En } from '../../../logika/content/u3/en/jp18-layangan.js'
import { banyakBenar } from '../../../logika/components/u3/pelaku-bantu.js'
import { periksaPilihPelaku } from '../../../logika/lib/periksa/pilih-pelaku.js'
import { selesaikanKasus } from '../../../logika/lib/ruang-dunia.js'
import { entriKasus } from '../../../logika/lib/teka-teki/index.js'
import { lessonJP19 } from '../../../logika/content/u3/jp19-kue-hilang.js'
import { lessonJP19En } from '../../../logika/content/u3/en/jp19-kue-hilang.js'
import { hidupKasus, nilaiPilihan, type KunciLepas } from '../../../logika/components/u3/pelaku-bantu.js'
import { lessonJP20 } from '../../../logika/content/u3/jp20-pot-pecah.js'
import { lessonJP20En } from '../../../logika/content/u3/en/jp20-pot-pecah.js'
import { lessonJP21 } from '../../../logika/content/u3/jp21-pasar-malam.js'
import { lessonJP21En } from '../../../logika/content/u3/en/jp21-pasar-malam.js'
import { lessonJP16 } from '../../../logika/content/u3/jp16-kisi-silang.js'
import { lessonJP16En } from '../../../logika/content/u3/en/jp16-kisi-silang.js'
import { lessonJP15 } from '../../../logika/content/u3/jp15-angkringan.js'
import { lessonJP15En } from '../../../logika/content/u3/en/jp15-angkringan.js'

/*
 * Tes konten Unit 3: data teks yang dipasang di instrumen/peraga harus
 * pas dengan data mesin (banyak petunjuk, label setiap benda, ucapan
 * setiap tersangka), dan setiap angka/kunci di konten dihitung ulang mesin.
 */
const U3 = DAFTAR_KONTEN.filter((e) => e.unit === 'u3')
const faktorial = (n: number): number => (n <= 1 ? 1 : n * faktorial(n - 1))

describe.each(U3.flatMap((e) => [[`${e.id} id`, e.id_] as const, [`${e.id} en`, e.en ?? e.id_] as const]))('instrumen Unit 3 %s', (_, k) => {
  it('isi-kisi: kisi terdaftar, teks petunjuk sebanyak petunjuk mesin, label setiap benda', () => {
    for (const t of k.latihan) {
      if (t.kind !== 'isi-kisi') continue
      expect(SEMUA_KISI.has(t.kisi), t.kisi).toBe(true)
      const kisi = entriKisi(t.kisi).kisi
      expect(t.teksPetunjuk?.length, t.id).toBe(kisi.petunjuk.length)
      if (t.mode !== 'bangku') for (const b of kisi.benda) expect(t.labelBenda?.[b], `${t.id} ${b}`).toBeTruthy()
    }
  })
  it('pilih-pelaku: kasus terdaftar, ucapan setiap pengucap', () => {
    for (const t of k.latihan) {
      if (t.kind !== 'pilih-pelaku') continue
      const e = SEMUA_KASUS.get(t.kasus)
      expect(e, t.kasus).toBeDefined()
      for (const u of e?.kasus.ucapan ?? []) expect(t.ucapan?.[u.tokoh], `${t.id} ${u.tokoh}`).toBeTruthy()
      for (const b of e?.kasus.kisi?.benda ?? []) expect(t.labelBenda?.[b], `${t.id} ${b}`).toBeTruthy()
    }
  })
})

describe.each([
  ['id', lessonJP15],
  ['en', lessonJP15En],
] as const)('#15 (%s)', (_, k) => {
  const kisi = entriKisi('u3.angkringan').kisi
  it('peraga: dua petunjuk, label tiga gelas', () => {
    expect(k.peraga.petunjuk).toHaveLength(kisi.petunjuk.length)
    for (const b of kisi.benda) expect(k.peraga.labelBenda[b as keyof typeof k.peraga.labelBenda]).toBeTruthy()
  })
  it('tebakan "pasti": minuman Zahra sama di setiap solusi (dan solusinya tunggal)', () => {
    const s = selesaikanKisi(kisi).solusi
    expect(new Set(s.map((w) => w.zahra)).size).toBe(1)
    expect(k.peraga.jawab).toBe('pasti')
    expect(k.peraga.opsiTebakan.map((o) => o.id)).toContain(k.peraga.jawab)
  })
  it('enam susunan; jejak P1, P2 = 6→4→1 dan P2, P1 = 6→2→1', () => {
    expect(selesaikanKisi(kisi).total).toBe(6)
    expect([[], [0], [0, 1]].map((i) => sisaSusunan(kisi, i).length)).toEqual([6, 4, 1])
    expect([[], [1], [1, 0]].map((i) => sisaSusunan(kisi, i).length)).toEqual([6, 2, 1])
  })
  it('L2 angka: 4 orang 4 minuman = 4!', () => {
    const t = k.latihan.find((x) => x.id === 'jp15-empat-orang')
    if (t?.kind !== 'angka') throw new Error('bukan angka')
    expect(t.kunci).toBe(faktorial(4))
    expect(Object.keys(t.umpanBalik).sort()).toEqual(['10', '16', '8'])
    expect(t.umpanBalik['16']).toBeTruthy()
    expect(4 * 4).toBe(16)
    expect(4 + 3 + 2 + 1).toBe(10)
  })
  it('L3 pg: 3 × 2 × 1 = 6 bukan 2³ = 8; 3³ = 27 di umpan balik', () => {
    expect(faktorial(3)).toBe(6)
    const t = k.latihan.find((x) => x.id === 'jp15-kenapa-enam')
    if (t?.kind !== 'pg') throw new Error('bukan pg')
    expect(t.opsi.find((o) => o.benar)?.id).toBe('sekali')
    expect(t.opsi.find((o) => o.id === 'tiga')?.umpanBalik).toContain(String(3 ** 3))
  })
})

describe.each([
  ['id', lessonJP16],
  ['en', lessonJP16En],
] as const)('#16 (%s)', (_, k) => {
  const kisi = entriKisi('u3.warung').kisi
  it('tebakan 7: rantai P2 lalu P3 mengisi tepat 7 sel; sisa 24→18→6', () => {
    const a = langkahTambahan(kisi, [], 1)
    const b = langkahTambahan(kisi, [1], 2, a.domain)
    expect(a.langkah.length + b.langkah.length).toBe(k.peraga.jawab)
    expect(k.peraga.opsiAngka).toContain(k.peraga.jawab)
    expect([[], [1], [1, 2]].map((i) => sisaSusunan(kisi, i).length)).toEqual([24, 18, 6])
  })
  it('semua urutan P1/P4 sesudah P2+P3 mengisi keenam belas sel', () => {
    for (const urut of [[0, 3], [3, 0]]) {
      let d = langkahTambahan(kisi, [], 1)
      let n = d.langkah.length
      const lepas = [1]
      for (const i of [2, ...urut]) {
        d = langkahTambahan(kisi, lepas, i, d.domain)
        lepas.push(i)
        n += d.langkah.length
      }
      expect(n).toBe(16)
      expect(d.keadaan).toBe('selesai')
    }
  })
  it('L2 pg: petunjuk terlemah = sisa terbanyak bila dibaca sendirian (12,12,18,12)', () => {
    const j = entriKisi('u3.latihan-16-jajanan').kisi
    const sisa = j.petunjuk.map((_, i) => sisaSusunan(j, [i]).length)
    expect(sisa).toEqual([12, 12, 18, 12])
    const t = k.latihan.find((x) => x.id === 'jp16-petunjuk-lemah')
    if (t?.kind !== 'pg') throw new Error('bukan pg')
    expect(t.opsi.find((o) => o.benar)?.id).toBe(`p${sisa.indexOf(Math.max(...sisa)) + 1}`)
  })
  it('L3 angka: satu ✓ di kisi 5×5 menyilang (5−1)+(5−1) = 8 sel', () => {
    const t = k.latihan.find((x) => x.id === 'jp16-lima-kali-lima')
    if (t?.kind !== 'angka') throw new Error('bukan angka')
    expect(t.kunci).toBe(2 * (5 - 1))
  })
})

describe.each([
  ['id', lessonJP17],
  ['en', lessonJP17En],
] as const)('#17 (%s)', (_, k) => {
  const kisi = entriKisi('u3.bangku').kisi
  const pasangan = (idx: number[]) => new Set(sisaSusunan(kisi, idx).map((w) => `${w.mei}-${w.bayu}`))
  it('tebakan 3: sesudah P3, pasangan (Mei, Bayu) = 1-2, 2-3, 3-4 dari 12; +P2 → 3-4; jejak 24→6→2→1', () => {
    expect(pasangan([]).size).toBe(12)
    expect([...pasangan([2])].sort()).toEqual(['1-2', '2-3', '3-4'])
    expect(pasangan([2]).size).toBe(k.peraga.jawab)
    expect([...pasangan([2, 1])]).toEqual(['3-4'])
    expect([[], [2], [2, 1], [2, 1, 0]].map((i) => sisaSusunan(kisi, i).length)).toEqual([24, 6, 2, 1])
  })
  it('L1: pasangan bersebelahan di 5 kursi = 8', () => {
    const t = k.latihan.find((x) => x.id === 'jp17-pasangan-lolos')
    if (t?.kind !== 'pilih-dunia') throw new Error('bukan pilih-dunia')
    expect([...sasaranPilihDunia(t)].sort()).toEqual(['1-2', '2-1', '2-3', '3-2', '3-4', '4-3', '4-5', '5-4'])
  })
  it('L3 angka: "tepat di kanan" di 5 kursi = 4 pasangan', () => {
    const t = k.latihan.find((x) => x.id === 'jp17-hitung-pasangan')
    if (t?.kind !== 'angka') throw new Error('bukan angka')
    expect(sasaranPilihDunia({ ruang: { pasanganKursi: 5, orang: ['ari', 'bela'] }, petunjukKisi: { jenis: 'tepatKanan', a: 'ari', b: 'bela' } }).size).toBe(t.kunci)
  })
})

describe.each([
  ['id', lessonJP18],
  ['en', lessonJP18En],
] as const)('#18 (%s)', (_, k) => {
  const kisi = entriKisi('u3.layangan').kisi
  const macet = langkahLangsung(kisi)
  it('langkah langsung macet sesudah 5 silang (Bima biru/merah, Ayu biru/merah, Lina hijau)', () => {
    expect(macet.keadaan).toBe('macet')
    expect(macet.langkah.map((l) => `${l.orang}-${l.benda}`)).toEqual(['bima-biru', 'bima-merah', 'ayu-biru', 'ayu-merah', 'lina-hijau'])
  })
  it('tebakan "bisa": pensil Ayu–kuning runtuh, baris pertama yang kosong adalah Rudi', () => {
    const r = rantaiAndaian(kisi, macet.domain, 'ayu', 'kuning')
    expect(r.hasil).toBe('runtuh')
    expect(r.runtuh).toBe('rudi')
    expect(k.peraga.jawab).toBe('bisa')
  })
  it('sesudah Ayu–kuning ✗ tinta, langkah langsung selesai di solusi', () => {
    const d = { ...macet.domain, ayu: (macet.domain.ayu ?? []).filter((b) => b !== 'kuning') }
    const h = langkahLangsung(kisi, d)
    expect(h.keadaan).toBe('selesai')
    expect(Object.fromEntries(Object.entries(h.domain).map(([o, b]) => [o, b[0]]))).toEqual(entriKisi('u3.layangan').solusi)
  })
  it('pensil Ayu–hijau bertahan sampai selesai (L3), tidak ada sel yang "macet lagi"', () => {
    expect(rantaiAndaian(kisi, macet.domain, 'ayu', 'hijau').hasil).toBe('bertahan')
    const terbuka = kisi.orang.flatMap((o) => ((macet.domain[o] ?? []).length > 1 ? (macet.domain[o] ?? []).map((b) => [o, b] as const) : []))
    expect(terbuka.every(([o, b]) => rantaiAndaian(kisi, macet.domain, o, b).hasil !== 'macet')).toBe(true)
  })
  it('L1 (cadangan isomorfik): macet, pensil Petrus–terong runtuh lalu selesai; L2: Benny–tomat runtuh', () => {
    const j = entriKisi('u3.latihan-18-kebun').kisi
    const m = langkahLangsung(j)
    expect(m.keadaan).toBe('macet')
    expect(andaikan(j, { orang: 'petrus', benda: 'terong' }, m.domain).keadaan).toBe('runtuh')
    const d = { ...m.domain, petrus: (m.domain.petrus ?? []).filter((b) => b !== 'terong') }
    expect(langkahLangsung(j, d).keadaan).toBe('selesai')
    const runtuh = selRuntuh(j, m.domain).map((s) => `${s.orang}-${s.benda}`)
    expect(runtuh).toContain('benny-tomat')
    const t = k.latihan.find((x) => x.id === 'jp18-arti-runtuh')
    if (t?.kind !== 'pg') throw new Error('bukan pg')
    expect(t.opsi.find((o) => o.benar)?.id).toBe('pasti-bukan')
  })
})

describe.each([
  ['id', lessonJP19],
  ['en', lessonJP19En],
] as const)('#19 (%s)', (_, k) => {
  const kue = entriKasus('u3.kue').kasus
  it('hitungan per kartu Dinda 2, Melati 2, Vina 1 → tebakan vina', () => {
    expect((kue.tersangka ?? []).map((x) => banyakBenar(kue, x))).toEqual([2, 2, 1])
    expect(selesaikanKasus(kue).solusi).toEqual([k.peraga.jawab])
    expect(Object.keys(k.peraga.ucapan).sort()).toEqual(kue.ucapan.map((u) => u.tokoh).sort())
  })
  it('L1 kandang: hitungan 2,3,1,2 → Rahma', () => {
    const j = entriKasus('u3.latihan-19-kandang').kasus
    expect((j.tersangka ?? []).map((x) => banyakBenar(j, x))).toEqual([2, 3, 1, 2])
    expect(periksaPilihPelaku(j, 'rahma')).toBe(true)
    expect(periksaPilihPelaku(j, 'butet')).toBe(false)
  })
  it('L2: aturan "hanya satu berbohong" (2 benar) → Dinda atau Melati (bocor)', () => {
    const h = selesaikanKasus({ ...kue, aturan: [{ jenis: 'banyakBenar', n: 2 }] })
    expect(h.solusi).toEqual(['dinda', 'melati'])
    const t = k.latihan.find((x) => x.id === 'jp19-aturan-dibalik')
    if (t?.kind !== 'pg') throw new Error('bukan pg')
    expect(t.opsi.find((o) => o.benar)?.id).toBe('dua')
  })
})

describe.each([
  ['id', lessonJP20],
  ['en', lessonJP20En],
] as const)('#20 (%s)', (_, k) => {
  const pot = entriKasus('u3.pot').kasus
  const n = (d: KunciLepas[]) => hidupKasus(pot, d).filter(Boolean).length
  it('tebakan 24 = 3 pelaku × 8 susunan topi', () => {
    expect(n([])).toBe(k.peraga.jawab)
    expect(k.peraga.opsiAngka).toContain(k.peraga.jawab)
  })
  it('jejak 24→9→5→2→1 (aturan dulu) dan 24→12→6→3→1 (aturan terakhir)', () => {
    const a: KunciLepas[] = ['aturan', 0, 1, 2]
    expect(a.map((_x, i) => n(a.slice(0, i + 1)))).toEqual([9, 5, 2, 1])
    const b: KunciLepas[] = [0, 1, 2, 'aturan']
    expect(b.map((_x, i) => n(b.slice(0, i + 1)))).toEqual([12, 6, 3, 1])
  })
  it('L3 "topi": ucapan Siti menjatuhkan pola yang sama di ketiga kolom', () => {
    const h = hidupKasus(pot, [2])
    const pola = (pot.tersangka ?? []).map((_x, c) => h.slice(c * 8, c * 8 + 8).join())
    expect(new Set(pola).size).toBe(1)
    expect(JSON.stringify(pot.ucapan[2]?.isi)).not.toContain('pelaku:')
    const t = k.latihan.find((x) => x.id === 'jp20-lapis-mana')
    if (t?.kind !== 'pg') throw new Error('bukan pg')
    expect(t.opsi.find((o) => o.benar)?.id).toBe('topi')
  })
  it('L1 susu: Kurnia; Ita P, Darma J, Kurnia P; salah topi → ucapan/aturan', () => {
    const j = entriKasus('u3.latihan-20-susu').kasus
    const ok = nilaiPilihan(j, 'kurnia', { ita: false, darma: true, kurnia: false })
    expect(ok.kunci).toBe('kurnia/FTF')
    expect(periksaPilihPelaku(j, ok.kunci)).toBe(true)
    expect(nilaiPilihan(j, 'kurnia', { ita: true, darma: true, kurnia: false }).ucapanSalah).toBe('ita')
  })
  it('L2 angka: 4 tersangka × 2^4 topi = 64', () => {
    const t = k.latihan.find((x) => x.id === 'jp20-empat-tersangka')
    if (t?.kind !== 'angka') throw new Error('bukan angka')
    expect(t.kunci).toBe(4 * 2 ** 4)
  })
})

describe.each([
  ['id', lessonJP21],
  ['en', lessonJP21En],
] as const)('#21 (%s)', (_, k) => {
  const pm = entriKasus('u3.pasar-malam').kasus
  const n = (kk: typeof pm, d: KunciLepas[]) => hidupKasus(kk, d).filter(Boolean).length
  it('jejak 48→18→10→5→1; pembual satu-satunya = tebakan (Ilham)', () => {
    const a: KunciLepas[] = ['aturan', 0, 1, 2]
    expect([n(pm, []), ...a.map((_x, i) => n(pm, a.slice(0, i + 1)))]).toEqual([48, 18, 10, 5, 1])
    const h = selesaikanKasus(pm)
    expect(h.solusi.length).toBe(1)
    const w = h.solusi[0] as { topi: Record<string, boolean> }
    expect((pm.tokoh ?? []).filter((x) => !w.topi[x])).toEqual([k.peraga.jawab])
    expect(Object.keys(k.peraga.labelBenda).sort()).toEqual([...(pm.kisi?.benda ?? [])].sort())
  })
  it('L1 warung tenda: Fadil bakmi J, Ningsih pecel P, Sammy nasgor J', () => {
    const j = entriKasus('u3.latihan-21-warung-tenda').kasus
    const ok = nilaiPilihan(j, { fadil: 'bakmi', ningsih: 'pecel', sammy: 'nasgor' }, { fadil: true, ningsih: false, sammy: true })
    expect(periksaPilihPelaku(j, ok.kunci)).toBe(true)
  })
  it('L2: sesudah aturan, ucapan saja menyisakan Fadil 10, Ningsih 8, Sammy 10 → ningsih', () => {
    const j = entriKasus('u3.latihan-21-warung-tenda').kasus
    const sisa = [0, 1, 2].map((i) => n(j, ['aturan', i]))
    expect(sisa).toEqual([10, 8, 10])
    const t = k.latihan.find((x) => x.id === 'jp21-mulai-dari-mana')
    if (t?.kind !== 'pg') throw new Error('bukan pg')
    expect(t.opsi.find((o) => o.benar)?.id).toBe(j.ucapan[sisa.indexOf(Math.min(...sisa))]?.tokoh)
  })
})
