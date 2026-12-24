import { describe, expect, it } from 'vitest'
import { setara } from '../../../logika/lib/dunia.js'
import { atau, atom, dan, jika, tidak, type Formula } from '../../../logika/lib/formula.js'
import { andaikan, kursi, langkahLangsung, petunjukPerlu, selesaikanKisi, type Kisi, type PetunjukKisi } from '../../../logika/lib/kisi.js'
import { laciKeping, periksaPilihPelaku } from '../../../logika/lib/periksa/index.js'
import { jujur as J, pembual as P, sejenis, selesaikan, jejakSaring, type TekaTeki } from '../../../logika/lib/pulau.js'
import { atomPelaku, atomSel, ruangKasus, saring, selesaikanKasus, type Kasus } from '../../../logika/lib/ruang-dunia.js'

/*
 * Data teka-teki naskah Unit 3–4 (05 §0, nama final) sebagai tes permanen
 * fondasi. Agen Unit 3/4 menyalin data ini ke `teka-teki/u3.ts`/`u4.ts`
 * dengan `harapan`; tes ini memastikan mesin fondasi setuju dengan setiap
 * angka di tabel 05 §0 sebelum pembekuan.
 */

const bukan = (orang: string, benda: string[]): PetunjukKisi => ({ jenis: 'bukan', orang, benda })
const salahSatu = (orang: string, benda: string[]): PetunjukKisi => ({ jenis: 'salahSatu', orang, benda })
const jikaK = (a: [string, string], m: [string, string]): PetunjukKisi => ({ jenis: 'jika', syarat: { orang: a[0], benda: a[1] }, akibat: { orang: m[0], benda: m[1] } })
const K = (id: string, orang: string[], benda: string[], petunjuk: PetunjukKisi[]): Kisi => ({ id, orang, benda, petunjuk })
const solusiKisi = (k: Kisi) => selesaikanKisi(k).solusi

describe('05 §0.1 kisi', () => {
  const kasus: [Kisi, Record<string, string>, number[], 'selesai' | 'macet'][] = [
    [K('u3.angkringan', ['sekar', 'yosef', 'zahra'], ['esteh', 'kopi', 'jahe'], [bukan('sekar', ['kopi']), bukan('yosef', ['esteh', 'kopi'])]), { sekar: 'esteh', yosef: 'jahe', zahra: 'kopi' }, [2, 4], 'selesai'],
    [
      K('u3.latihan-15-angkringan', ['bonar', 'made', 'rosa'], ['nasi', 'sate', 'tempe'], [bukan('bonar', ['sate']), salahSatu('made', ['tempe', 'nasi']), salahSatu('bonar', ['tempe', 'sate'])]),
      { bonar: 'tempe', made: 'nasi', rosa: 'sate' },
      [3, 2, 2],
      'selesai',
    ],
    [
      K('u3.warung', ['ayu', 'bima', 'lina', 'rudi'], ['bakso', 'sate', 'soto', 'gado'], [salahSatu('bima', ['sate', 'gado']), bukan('ayu', ['sate']), bukan('ayu', ['gado', 'soto']), bukan('lina', ['sate', 'soto'])]),
      { ayu: 'bakso', bima: 'sate', lina: 'gado', rudi: 'soto' },
      [2, 2, 5, 4],
      'selesai',
    ],
    [
      K('u3.latihan-16-jajanan', ['hendrik', 'nurul', 'panji', 'tiur'], ['klepon', 'lemper', 'onde', 'serabi'], [
        bukan('panji', ['lemper', 'onde']),
        salahSatu('hendrik', ['klepon', 'onde']),
        bukan('nurul', ['serabi']),
        bukan('nurul', ['onde', 'lemper']),
      ]),
      { hendrik: 'onde', nurul: 'klepon', panji: 'serabi', tiur: 'lemper' },
      [2, 2, 2, 5],
      'selesai',
    ],
    [
      K('u3.bangku', ['bayu', 'intan', 'ketut', 'mei'], kursi(4), [{ jenis: 'tidakBersebelahan', a: 'mei', b: 'intan' }, { jenis: 'diUjung', orang: 'bayu' }, { jenis: 'tepatKanan', a: 'bayu', b: 'mei' }]),
      { intan: '1', ketut: '2', mei: '3', bayu: '4' },
      [2, 4, 4],
      'selesai',
    ],
    [
      K('u3.latihan-17-bangku-lima', ['danu', 'elsa', 'hamzah', 'oktavia', 'yohanes'], kursi(5), [
        bukan('elsa', ['4']),
        { jenis: 'tepatKanan', a: 'danu', b: 'oktavia' },
        { jenis: 'diUjung', orang: 'oktavia' },
        { jenis: 'bersebelahan', a: 'danu', b: 'hamzah' },
      ]),
      { oktavia: '1', danu: '2', hamzah: '3', yohanes: '4', elsa: '5' },
      [2, 18, 5, 4],
      'selesai',
    ],
    [
      K('u3.layangan', ['ayu', 'bima', 'lina', 'rudi'], ['biru', 'hijau', 'kuning', 'merah'], [
        bukan('bima', ['biru', 'merah']),
        salahSatu('ayu', ['kuning', 'hijau']),
        jikaK(['ayu', 'kuning'], ['lina', 'merah']),
        jikaK(['lina', 'merah'], ['rudi', 'hijau']),
      ]),
      { ayu: 'hijau', bima: 'kuning', lina: 'biru', rudi: 'merah' },
      [5, 8, 2, 3],
      'macet',
    ],
    [
      K('u3.latihan-18-kebun', ['arum', 'benny', 'laila', 'petrus'], ['cabai', 'tomat', 'terong', 'kangkung'], [
        salahSatu('laila', ['tomat', 'terong']),
        bukan('petrus', ['cabai', 'kangkung']),
        jikaK(['laila', 'tomat'], ['benny', 'cabai']),
        jikaK(['arum', 'kangkung'], ['petrus', 'tomat']),
        jikaK(['arum', 'cabai'], ['laila', 'tomat']),
      ]),
      { arum: 'kangkung', benny: 'cabai', laila: 'terong', petrus: 'tomat' },
      [6, 4, 2, 2, 2],
      'macet',
    ],
  ]
  for (const [k, solusi, perlu, langkah] of kasus)
    it(`${k.id}: tunggal, tanpa tiap ${perlu.join(',')}, langkah langsung ${langkah}`, () => {
      expect(solusiKisi(k)).toEqual([solusi])
      expect(petunjukPerlu(k)).toEqual(perlu)
      expect(langkahLangsung(k).keadaan).toBe(langkah)
    })

  const kisi = (id: string) => (kasus.find(([k]) => k.id === id) as (typeof kasus)[number])[0]
  it('u3.warung: hanya P2+P3 → 6 susunan, 7 sel terisi (✗6 + ✓1)', () => {
    const w = kisi('u3.warung')
    const k2: Kisi = { ...w, petunjuk: [w.petunjuk[1] as PetunjukKisi, w.petunjuk[2] as PetunjukKisi] }
    expect(selesaikanKisi(k2).solusi).toHaveLength(6)
    const l = langkahLangsung(k2)
    expect(l.langkah.filter((x) => x.aksi === 'silang')).toHaveLength(6)
    expect(l.langkah.filter((x) => x.aksi === 'centang')).toEqual([{ sebab: { jenis: 'baris', orang: 'ayu' }, aksi: 'centang', orang: 'ayu', benda: 'bakso' }])
  })
  it('u3.latihan-16-jajanan: sisa bila dilepas sendirian 12, 12, 18, 12', () => {
    const k = kisi('u3.latihan-16-jajanan')
    expect(k.petunjuk.map((p) => selesaikanKisi({ ...k, petunjuk: [p] }).solusi.length)).toEqual([12, 12, 18, 12])
  })
  it('u3.bangku: jejak P3, P2, P1 = 24→6→2→1', () => {
    const k = kisi('u3.bangku')
    const [p1, p2, p3] = k.petunjuk as [PetunjukKisi, PetunjukKisi, PetunjukKisi]
    expect([[], [p3], [p3, p2], [p3, p2, p1]].map((ps) => selesaikanKisi({ ...k, petunjuk: ps }).solusi.length)).toEqual([24, 6, 2, 1])
  })
  it('u3.layangan: macet di domain naskah; andaikan ayu–kuning runtuh, ayu–hijau selesai', () => {
    const k = kisi('u3.layangan')
    const d = langkahLangsung(k).domain
    expect([...(d.ayu ?? [])].sort()).toEqual(['hijau', 'kuning'])
    expect([...(d.bima ?? [])].sort()).toEqual(['hijau', 'kuning'])
    expect([...(d.lina ?? [])].sort()).toEqual(['biru', 'kuning', 'merah'])
    expect(d.rudi?.length ?? [...(d.rudi ?? [])].length).toBe(4)
    expect(andaikan(k, { orang: 'ayu', benda: 'kuning' }).keadaan).toBe('runtuh')
    expect(andaikan(k, { orang: 'ayu', benda: 'hijau' }).keadaan).toBe('selesai')
  })
  it('u3.latihan-18-kebun: andaikan laila–tomat runtuh lalu langkah langsung selesai; juga runtuh benny–tomat, petrus–terong, arum–cabai', () => {
    const k = kisi('u3.latihan-18-kebun')
    for (const [orang, benda] of [['laila', 'tomat'], ['benny', 'tomat'], ['petrus', 'terong'], ['arum', 'cabai']] as const)
      expect(andaikan(k, { orang, benda }).keadaan, `${orang}–${benda}`).toBe('runtuh')
  })
})

describe('05 §0.2 kasus', () => {
  const pel = (x: string) => atom(atomPelaku(x))
  const sel = (o: string, b: string) => atom(atomSel(o, b))
  const KUE: Kasus = {
    id: 'u3.kue',
    tersangka: ['dinda', 'melati', 'vina'],
    ucapan: [
      { tokoh: 'dinda', isi: pel('melati') },
      { tokoh: 'melati', isi: tidak(pel('melati')) },
      { tokoh: 'vina', isi: tidak(pel('vina')) },
    ],
    aturan: [{ jenis: 'banyakBenar', n: 1 }],
  }
  it('u3.kue: tepat 1 benar → vina; dibalik (tepat 2 benar) → dinda dan melati', () => {
    expect(selesaikanKasus(KUE).solusi).toEqual(['vina'])
    expect(periksaPilihPelaku(KUE, 'vina')).toBe(true)
    expect(selesaikanKasus({ ...KUE, aturan: [{ jenis: 'banyakBenar', n: 2 }] }).solusi).toEqual(['dinda', 'melati'])
    expect(() => periksaPilihPelaku(KUE, 'dinda', [{ jenis: 'banyakBenar', n: 2 }])).toThrow(/tunggal/)
    // banyak dunia tempat tiap ucapan benar: dinda 1, melati 2, vina 2
    const r = ruangKasus(KUE)
    expect(KUE.ucapan.map((u) => saring(r, [u.isi]).length)).toEqual([1, 2, 2])
  })
  it('u3.latihan-19-kandang: rahma', () => {
    const k: Kasus = {
      id: 'u3.latihan-19-kandang',
      tersangka: ['butet', 'lukas', 'rahma', 'wawan'],
      ucapan: [
        { tokoh: 'butet', isi: tidak(pel('butet')) },
        { tokoh: 'lukas', isi: pel('butet') },
        { tokoh: 'rahma', isi: pel('lukas') },
        { tokoh: 'wawan', isi: tidak(pel('rahma')) },
      ],
      aturan: [{ jenis: 'banyakBenar', n: 1 }],
    }
    expect(selesaikanKasus(k).solusi).toEqual(['rahma'])
  })
  it('u3.pot: nyoman/TFT; tanpa tiap 2,2,2; tanpa aturan 3', () => {
    const k: Kasus = {
      id: 'u3.pot',
      tersangka: ['agus', 'nyoman', 'siti'],
      tokoh: ['agus', 'nyoman', 'siti'],
      ucapan: [
        { tokoh: 'agus', isi: tidak(pel('agus')) },
        { tokoh: 'nyoman', isi: pel('siti') },
        { tokoh: 'siti', isi: J('agus') },
      ],
      aturan: [{ jenis: 'tepatSatuPembual' }],
    }
    const h = selesaikanKasus(k)
    expect(h.solusi.map((w) => ruangKasus(k).kunci(w))).toEqual(['nyoman/TFT'])
    expect(h.tanpaTiapUcapan).toEqual([2, 2, 2])
    expect(h.tanpaAturan).toBe(3)
  })
  it('u3.latihan-20-susu: tepat DUA pembual (banyakPembual) → kurnia/FTF; tanpa tiap 3,2,3', () => {
    const k: Kasus = {
      id: 'u3.latihan-20-susu',
      tersangka: ['ita', 'johan', 'kurnia'],
      tokoh: ['ita', 'johan', 'kurnia'],
      ucapan: [
        { tokoh: 'ita', isi: tidak(pel('kurnia')) },
        { tokoh: 'johan', isi: pel('kurnia') },
        { tokoh: 'kurnia', isi: P('johan') },
      ],
      aturan: [{ jenis: 'banyakPembual', n: 2 }],
    }
    const h = selesaikanKasus(k)
    expect(h.solusi.map((w) => ruangKasus(k).kunci(w))).toEqual(['kurnia/FTF'])
    expect(h.tanpaTiapUcapan).toEqual([3, 2, 3])
    expect(h.tanpaAturan).toBe(3)
    expect(periksaPilihPelaku(k, 'kurnia/FTF')).toBe(true)
  })
  it('u3.pasar-malam dan u3.latihan-21-warung-tenda (kisi × topi)', () => {
    const pasar: Kasus = {
      id: 'u3.pasar-malam',
      kisi: { orang: ['asep', 'ilham', 'yoga'], benda: ['balon', 'kerupuk', 'jagung'] },
      tokoh: ['asep', 'ilham', 'yoga'],
      ucapan: [
        { tokoh: 'asep', isi: tidak(sel('asep', 'balon')) },
        { tokoh: 'ilham', isi: sel('yoga', 'kerupuk') },
        { tokoh: 'yoga', isi: sel('asep', 'jagung') },
      ],
      aturan: [{ jenis: 'tepatSatuPembual' }],
    }
    const h = selesaikanKasus(pasar)
    expect(h.total).toBe(48)
    expect(h.solusi.map((w) => ruangKasus(pasar).kunci(w))).toEqual(['jagung|kerupuk|balon/TFT'])
    expect(h.tanpaTiapUcapan).toEqual([3, 4, 5])
    expect(h.tanpaAturan).toBe(6)
    const tenda: Kasus = {
      id: 'u3.latihan-21-warung-tenda',
      kisi: { orang: ['fadil', 'ningsih', 'sammy'], benda: ['nasgor', 'bakmi', 'pecel'] },
      tokoh: ['fadil', 'ningsih', 'sammy'],
      ucapan: [
        { tokoh: 'fadil', isi: tidak(sel('fadil', 'nasgor')) },
        { tokoh: 'ningsih', isi: sel('ningsih', 'nasgor') },
        { tokoh: 'sammy', isi: tidak(sel('ningsih', 'bakmi')) },
      ],
      aturan: [{ jenis: 'tepatSatuPembual' }],
    }
    const g = selesaikanKasus(tenda)
    expect(g.solusi.map((w) => ruangKasus(tenda).kunci(w))).toEqual(['bakmi|pecel|nasgor/TFT'])
    expect(g.tanpaTiapUcapan).toEqual([4, 5, 4])
    expect(g.tanpaAturan).toBe(6)
  })
})

describe('05 §0.3 pulau dan kalimat Unit 4', () => {
  const T = (id: string, tokoh: string[], ucapan: TekaTeki['ucapan']): TekaTeki => ({ id, tokoh, ucapan })
  it('jefri-kadek-nadia: JJP, PPP; jejak 8→4→4→2; laci #26 (lima keping, D6)', () => {
    const t = T('u4.jefri-kadek-nadia', ['jefri', 'kadek', 'nadia'], [
      { tokoh: 'jefri', isi: J('kadek') },
      { tokoh: 'kadek', isi: J('jefri') },
      { tokoh: 'nadia', isi: tidak(sejenis('jefri', 'kadek')) },
    ])
    expect(selesaikan(t).solusi).toHaveLength(2)
    expect(jejakSaring(t)).toEqual([8, 4, 4, 2])
    expect([P('nadia'), J('jefri'), sejenis('jefri', 'kadek'), P('kadek'), J('nadia')].map((f) => laciKeping(t, f))).toEqual(['pasti', 'mungkin', 'pasti', 'mungkin', 'mustahil'])
  })
  it('imam dan bagas (latihan #26)', () => {
    expect(selesaikan(T('i', ['imam', 'kezia', 'lestari'], [{ tokoh: 'imam', isi: P('kezia') }, { tokoh: 'kezia', isi: P('imam') }, { tokoh: 'lestari', isi: dan(J('imam'), J('kezia')) }])).solusi).toHaveLength(2)
    const b = T('b', ['bagas', 'clara', 'wahyu'], [{ tokoh: 'bagas', isi: atau(J('clara'), J('wahyu')) }, { tokoh: 'clara', isi: sejenis('clara', 'bagas') }])
    expect(selesaikan(b).solusi).toHaveLength(3)
    expect(jejakSaring(b)).toEqual([8, 4, 3])
  })
  it('raka-tika (#23) dan payung (#24)', () => {
    const A: Formula = tidak(dan(J('raka'), J('tika')))
    expect(setara(A, dan(P('raka'), P('tika')))).toMatchObject({ setara: false, penyangkal: { raka: true, tika: false } })
    expect(setara(A, atau(P('raka'), P('tika'))).setara).toBe(true)
    const H = atom('hujan')
    const Y = atom('payung')
    expect(setara(jika(H, Y), jika(tidak(Y), tidak(H))).setara).toBe(true)
    expect(setara(jika(Y, H), jika(tidak(H), tidak(Y))).setara).toBe(true)
    expect(setara(jika(H, Y), jika(Y, H)).setara).toBe(false)
  })
  it('febri dan ucok (#25)', () => {
    expect(selesaikan(T('f1', ['febri'], [{ tokoh: 'febri', isi: atau(J('febri'), P('febri')) }])).solusi).toEqual([{ febri: true }])
    expect(selesaikan(T('f2', ['febri'], [{ tokoh: 'febri', isi: dan(J('febri'), P('febri')) }])).solusi).toEqual([{ febri: false }])
    expect(selesaikan(T('f3', ['febri'], [{ tokoh: 'febri', isi: P('febri') }])).status).toBe('nol')
    expect(selesaikan(T('u', ['ucok'], [{ tokoh: 'ucok', isi: jika(P('ucok'), J('ucok')) }])).solusi).toHaveLength(2)
  })
})
