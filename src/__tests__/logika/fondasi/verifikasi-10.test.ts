import { describe, expect, it } from 'vitest'
import { berlebih, biang, calonTambal, peringatan, rapi, ucapanPerlu, vonis } from '../../../logika/lib/bengkel.js'
import { duniaMemenuhi, kunciDunia, semuaValuasi, setara, tabelKebenaran } from '../../../logika/lib/dunia.js'
import { atom, atau, dan, danSemua, jika, nilai, syss, tepatSatu, tidak, type Formula } from '../../../logika/lib/formula.js'
import { andaikan, kursi, langkahLangsung, petunjukPerlu, selesaikanKisi, selRuntuh, type Kisi } from '../../../logika/lib/kisi.js'
import { jejakSaring, jujur, pembual, sejenis, selesaikan, syaratUcapan, tepatSatuJujur, type TekaTeki } from '../../../logika/lib/pulau.js'
import { atomPelaku, atomSel, ruangKasus, ruangPulau, saring, selesaikanKasus, type Kasus } from '../../../logika/lib/ruang-dunia.js'
import { SEMUA_KASUS, SEMUA_KISI, SEMUA_TEKA_TEKI } from '../../../logika/lib/teka-teki/index.js'

/*
 * Lampiran 01 §10 sebagai tes permanen (02 §F.2 langkah 0.3). Teka-teki
 * Unit 1 dibaca dari registri (teka-teki/u1.ts, diuji generik di
 * registri.test.ts); teka-teki unit lain ditulis di sini apa adanya
 * dari dokumen, supaya klaimnya terkunci sebelum agen unit
 * memindahkannya ke berkas unit masing-masing.
 */
const J = jujur
const P = pembual
const beda = (a: string, b: string) => tidak(sejenis(a, b))
const T = (tokoh: readonly string[], u: readonly (readonly [string, Formula])[]): TekaTeki => ({ id: 'uji', tokoh, ucapan: u.map(([tokoh, isi]) => ({ tokoh, isi })) })
const solusi = (t: TekaTeki) => selesaikan(t).solusi.map((v) => kunciDunia(v, t.tokoh))

function cekPulau(t: TekaTeki, h: { status: string; solusi?: string[]; jejak?: number[]; tanpa?: number[] }) {
  expect(selesaikan(t).status).toBe(h.status)
  if (h.solusi) expect(solusi(t)).toEqual(h.solusi)
  if (h.jejak) expect(jejakSaring(t)).toEqual(h.jejak)
  if (h.tanpa) expect(ucapanPerlu(t)).toEqual(h.tanpa)
}

describe('§10 Unit 1 lewat registri', () => {
  const id = (x: string) => SEMUA_TEKA_TEKI.get(x)?.tekaTeki as TekaTeki
  it.each([
    ['u1.ani-budi', 'tunggal', ['TF'], [4, 2, 1], [2, 2]],
    ['u1.citra', 'nol', [], [2, 0], undefined],
    ['u1.dewi', 'banyak', ['T', 'F'], [2, 2], undefined],
    ['u1.eko-fajar', 'tunggal', ['FT'], [4, 1], undefined],
    ['u1.lala-mira', 'tunggal', ['FT'], [4, 3, 1], [2, 3]],
    ['u1.hakim-gita', 'tunggal', ['T'], [2, 1], undefined],
    ['u1.hakim-hendra', 'tunggal', ['F'], [2, 1], undefined],
    ['u1.gita-hendra-intan', 'tunggal', ['FTF'], [8, 4, 2, 1], [3, 2, 2]],
    ['u1.jefri-kadek', 'banyak', ['TT', 'FF'], [4, 2, 2], undefined],
    ['u1.cici-dodi-euis', 'tunggal', ['TFF'], [8, 4, 2, 1], [2, 2, 2]],
    ['u1.cici-dodi-euis-mustahil', 'nol', [], [8, 4, 2, 0], [1, 0, 2]],
    ['u1.oki-putri-rani', 'tunggal', ['FFT'], [8, 4, 2, 1], [2, 2, 2]],
    ['u1.lingkar-tiga', 'nol', [], [8, 4, 2, 0], [2, 2, 2]],
    ['u1.lingkar-empat', 'banyak', ['TFTF', 'FTFT'], [16, 8, 4, 2, 2], [2, 2, 2, 2]],
    ['u1.sari-tigor-umar-wulan', 'tunggal', ['FTFF'], [16, 4, 2, 1], [4, 2, 2]],
    ['u1.sari-tigor-umar-wulan-umar-dulu', 'tunggal', ['FTFF'], [16, 8, 4, 1], undefined],
  ] as const)('%s', (x, status, s, jejak, tanpa) => {
    cekPulau(id(x), { status, solusi: [...s], jejak: [...jejak], ...(tanpa ? { tanpa: [...tanpa] } : {}) })
  })

  it('#3 Gita–Hendra–Intan: andaikan Gita J runtuh, andaikan Gita P bertahan', () => {
    const t = id('u1.gita-hendra-intan')
    expect(saring(ruangPulau(t.tokoh), [atom('gita'), ...t.ucapan])).toHaveLength(0)
    expect(saring(ruangPulau(t.tokoh), [tidak(atom('gita')), ...t.ucapan])).toHaveLength(1)
  })

  it('#3 Jefri–Kadek: kedua andaian bertahan', () => {
    const t = id('u1.jefri-kadek')
    expect(saring(ruangPulau(t.tokoh), [atom('jefri'), ...t.ucapan])).toHaveLength(1)
    expect(saring(ruangPulau(t.tokoh), [tidak(atom('jefri')), ...t.ucapan])).toHaveLength(1)
  })

  it('#7 hukum separuh: isi apa pun yang tidak menyebut pengucap menyisakan tepat separuh', () => {
    // 16 fungsi boolean atas (b, c), termasuk konstanta, diucapkan a
    const dunia = semuaValuasi(['a', 'b', 'c'])
    for (let tabel = 0; tabel < 16; tabel++) {
      const f = (v: Record<string, boolean>) => ((tabel >> ((v.b ? 2 : 0) + (v.c ? 1 : 0))) & 1) === 1
      expect(dunia.filter((v) => v.a === f(v))).toHaveLength(4)
    }
  })

  it('#7 isi yang menyebut pengucap bisa menyisakan selain separuh (contoh-contoh naskah)', () => {
    // Catatan: klaim 01 §10 "0, 2, 4, 6, atau 8" berlaku untuk bentuk
    // kalimat naskah; atas SEMUA isi yang menyebut pengucap, sisa 1, 3,
    // 5, 7 juga mungkin (mis. "Aku, B, dan C semuanya jujur" → 5).
    const r = ruangPulau(['a', 'b', 'c'])
    const sisa = (isi: Formula) => saring(r, [{ tokoh: 'a', isi }]).length
    expect(sisa(P('a'))).toBe(0)
    expect(sisa(dan(P('a'), P('b')))).toBe(2)
    expect(sisa(atau(J('a'), J('b')))).toBe(6)
    expect(sisa(J('a'))).toBe(8)
    expect(sisa(danSemua([J('a'), J('b'), J('c')]))).toBe(5)
  })

  it('#7 ucapan Sari menjatuhkan 12 dari 16 bila dilepas pertama', () => {
    const t = id('u1.sari-tigor-umar-wulan')
    expect(saring(ruangPulau(t.tokoh), [t.ucapan[0]!])).toHaveLength(4)
  })
})

describe('§10 Unit 2', () => {
  it('#9 Tasya "Aku pembual dan Rara jujur"', () => cekPulau(T(['tasya', 'rara'], [['tasya', dan(P('tasya'), J('rara'))]]), { status: 'tunggal', solusi: ['FF'], jejak: [4, 1] }))
  it('#9 Galih–Nia–Theo', () =>
    cekPulau(T(['galih', 'nia', 'theo'], [['galih', dan(J('nia'), J('theo'))], ['nia', J('galih')], ['theo', dan(P('galih'), P('nia'))]]), {
      status: 'tunggal',
      solusi: ['FFT'],
      jejak: [8, 4, 3, 1],
      tanpa: [2, 2, 3],
    }))
  it('#9 pembual yang berkata "A dan B": 3 dari 4 keadaan mungkin', () => {
    expect(duniaMemenuhi([tidak(dan(atom('a'), atom('b')))], ['a', 'b'])).toHaveLength(3)
  })
  it('#10 Fikri, atau longgar', () => cekPulau(T(['fikri', 'hesti'], [['fikri', atau(P('fikri'), J('hesti'))]]), { status: 'tunggal', solusi: ['TT'], jejak: [4, 1] }))
  it('#10 Fikri, atau ketat: bocor', () => cekPulau(T(['fikri', 'hesti'], [['fikri', tidak(syss(P('fikri'), J('hesti')))]]), { status: 'banyak', solusi: ['TT', 'FT'], jejak: [4, 2] }))
  it('#11 Gilang "Aku dan Kirana sejenis": Kirana jujur di kedua dunia', () => {
    const t = T(['gilang', 'kirana'], [['gilang', sejenis('gilang', 'kirana')]])
    cekPulau(t, { status: 'banyak', solusi: ['TT', 'FT'], jejak: [4, 2] })
  })
  it('#11 + Kirana "Gilang pembual"', () =>
    cekPulau(T(['gilang', 'kirana'], [['gilang', sejenis('gilang', 'kirana')], ['kirana', P('gilang')]]), { status: 'tunggal', solusi: ['FT'], jejak: [4, 2, 1], tanpa: [2, 2] }))
  it('#12 Lutfi "Kalau aku jujur, maka Yudi jujur"', () => cekPulau(T(['lutfi', 'yudi'], [['lutfi', jika(J('lutfi'), J('yudi'))]]), { status: 'tunggal', solusi: ['TT'], jejak: [4, 1] }))
  it('#12 Lutfi "Kalau Yudi jujur, maka aku pembual"', () => cekPulau(T(['lutfi', 'yudi'], [['lutfi', jika(J('yudi'), P('lutfi'))]]), { status: 'tunggal', solusi: ['TF'], jejak: [4, 1] }))
  it('#13 Andre–Puspa–Rizal', () =>
    cekPulau(T(['andre', 'puspa', 'rizal'], [['andre', danSemua(['andre', 'puspa', 'rizal'].map(P))], ['puspa', tepatSatuJujur(['andre', 'puspa', 'rizal'])]]), {
      status: 'tunggal',
      solusi: ['FTF'],
      jejak: [8, 3, 1],
      tanpa: [3, 3],
    }))
  it('#13 "tidak semua jujur" benar di 7/8, "semua tidak jujur" di 1/8', () => {
    const xs = ['a', 'b', 'c']
    expect(duniaMemenuhi([tidak(danSemua(xs.map(atom)))], xs)).toHaveLength(7)
    expect(duniaMemenuhi([danSemua(xs.map((x) => tidak(atom(x))))], xs)).toHaveLength(1)
  })
})

/* ---------- Unit 3 ---------- */

const ANGKRINGAN: Kisi = {
  id: 'uji.angkringan',
  orang: ['sekar', 'yosef', 'zahra'],
  benda: ['es-teh', 'kopi', 'wedang-jahe'],
  petunjuk: [
    { jenis: 'bukan', orang: 'sekar', benda: ['kopi'] },
    { jenis: 'bukan', orang: 'yosef', benda: ['es-teh', 'kopi'] },
  ],
}
const WARUNG: Kisi = {
  id: 'uji.warung',
  orang: ['ayu', 'bima', 'lina', 'rudi'],
  benda: ['bakso', 'sate', 'soto', 'gado-gado'],
  petunjuk: [
    { jenis: 'salahSatu', orang: 'bima', benda: ['sate', 'gado-gado'] },
    { jenis: 'bukan', orang: 'ayu', benda: ['sate'] },
    { jenis: 'bukan', orang: 'ayu', benda: ['gado-gado', 'soto'] },
    { jenis: 'bukan', orang: 'lina', benda: ['sate', 'soto'] },
  ],
}
const BANGKU: Kisi = {
  id: 'uji.bangku',
  orang: ['bayu', 'intan', 'ketut', 'mei'],
  benda: kursi(4),
  petunjuk: [
    { jenis: 'bersebelahan', a: 'mei', b: 'intan', tidak: true },
    { jenis: 'diUjung', orang: 'bayu' },
    { jenis: 'tepatKanan', a: 'bayu', b: 'mei' },
  ],
}
const LAYANGAN: Kisi = {
  id: 'uji.layangan',
  orang: ['ayu', 'bima', 'lina', 'rudi'],
  benda: ['biru', 'hijau', 'kuning', 'merah'],
  petunjuk: [
    { jenis: 'bukan', orang: 'bima', benda: ['biru', 'merah'] },
    { jenis: 'salahSatu', orang: 'ayu', benda: ['kuning', 'hijau'] },
    { jenis: 'jika', syarat: { orang: 'ayu', benda: 'kuning' }, akibat: { orang: 'lina', benda: 'merah' } },
    { jenis: 'jika', syarat: { orang: 'lina', benda: 'merah' }, akibat: { orang: 'rudi', benda: 'hijau' } },
  ],
}

describe('§10 Unit 3: kisi', () => {
  it('#15 Angkringan: tunggal dari 6, Zahra kopi, langkah langsung selesai', () => {
    const h = selesaikanKisi(ANGKRINGAN)
    expect(h.total).toBe(6)
    expect(h.solusi).toEqual([{ sekar: 'es-teh', yosef: 'wedang-jahe', zahra: 'kopi' }])
    expect(petunjukPerlu(ANGKRINGAN)).toEqual([2, 4])
    expect(langkahLangsung(ANGKRINGAN).keadaan).toBe('selesai')
  })
  it('#16 Warung: tunggal dari 24, setiap petunjuk perlu, langkah langsung cukup dan berakhir di kolom soto', () => {
    const h = selesaikanKisi(WARUNG)
    expect(h.total).toBe(24)
    expect(h.solusi).toEqual([{ ayu: 'bakso', bima: 'sate', lina: 'gado-gado', rudi: 'soto' }])
    expect(petunjukPerlu(WARUNG)).toEqual([2, 2, 5, 4])
    const l = langkahLangsung(WARUNG)
    expect(l.keadaan).toBe('selesai')
    expect(l.langkah.at(-1)).toEqual({ sebab: { jenis: 'kolom', benda: 'soto' }, aksi: 'centang', orang: 'rudi', benda: 'soto' })
  })
  it('#17 Bangku: Intan 1, Ketut 2, Mei 3, Bayu 4; setiap petunjuk perlu; langkah langsung cukup', () => {
    const h = selesaikanKisi(BANGKU)
    expect(h.solusi).toEqual([{ bayu: '4', intan: '1', ketut: '2', mei: '3' }])
    expect(petunjukPerlu(BANGKU)).toEqual([2, 4, 4])
    expect(langkahLangsung(BANGKU).keadaan).toBe('selesai')
  })
  it('#18 Layangan: langkah langsung macet di Ayu/Bima {hijau, kuning}', () => {
    const h = selesaikanKisi(LAYANGAN)
    expect(h.solusi).toEqual([{ ayu: 'hijau', bima: 'kuning', lina: 'biru', rudi: 'merah' }])
    expect(petunjukPerlu(LAYANGAN)).toEqual([5, 8, 2, 3])
    const l = langkahLangsung(LAYANGAN)
    expect(l.keadaan).toBe('macet')
    expect(l.domain.ayu).toEqual(['hijau', 'kuning'])
    expect(l.domain.bima).toEqual(['hijau', 'kuning'])
  })
  it('#18 andaikan Ayu kuning runtuh; andaikan Ayu hijau menyelesaikan', () => {
    expect(andaikan(LAYANGAN, { orang: 'ayu', benda: 'kuning' }).keadaan).toBe('runtuh')
    expect(andaikan(LAYANGAN, { orang: 'ayu', benda: 'hijau' }).keadaan).toBe('selesai')
    expect(selRuntuh(LAYANGAN)).toContainEqual({ orang: 'ayu', benda: 'kuning' })
  })
})

describe('§10 Unit 3: kasus berlapis', () => {
  const KUE: Kasus = {
    id: 'uji.kue',
    tersangka: ['dinda', 'melati', 'vina'],
    ucapan: [
      { tokoh: 'dinda', isi: atom(atomPelaku('melati')) },
      { tokoh: 'melati', isi: tidak(atom(atomPelaku('melati'))) },
      { tokoh: 'vina', isi: tidak(atom(atomPelaku('vina'))) },
    ],
    aturan: [{ jenis: 'banyakBenar', n: 1 }],
  }
  const POT: Kasus = {
    id: 'uji.pot',
    tersangka: ['agus', 'nyoman', 'siti'],
    tokoh: ['agus', 'nyoman', 'siti'].map((x) => `t-${x}`),
    ucapan: [
      { tokoh: 't-agus', isi: tidak(atom(atomPelaku('agus'))) },
      { tokoh: 't-nyoman', isi: atom(atomPelaku('siti')) },
      { tokoh: 't-siti', isi: atom('t-agus') },
    ],
    aturan: [{ jenis: 'tepatSatuPembual' }],
  }
  const PASAR: Kasus = {
    id: 'uji.pasar',
    kisi: { orang: ['asep', 'ilham', 'yoga'], benda: ['balon', 'kerupuk', 'jagung'] },
    tokoh: ['t-asep', 't-ilham', 't-yoga'],
    ucapan: [
      { tokoh: 't-asep', isi: tidak(atom(atomSel('asep', 'balon'))) },
      { tokoh: 't-ilham', isi: atom(atomSel('yoga', 'kerupuk')) },
      { tokoh: 't-yoga', isi: atom(atomSel('asep', 'jagung')) },
    ],
    aturan: [{ jenis: 'tepatSatuPembual' }],
  }

  it('#19 Kue: hanya satu berkata benar → Vina', () => {
    const h = selesaikanKasus(KUE)
    expect(h.total).toBe(3)
    expect(h.solusi).toEqual(['vina'])
  })
  it('#20 Pot: 24 dunia, Nyoman pelaku dan pembual, setiap ucapan dan aturan perlu', () => {
    const h = selesaikanKasus(POT)
    expect(h.total).toBe(24)
    expect(h.solusi.map((w) => ruangKasus(POT).kunci(w))).toEqual(['nyoman/TFT'])
    expect(h.tanpaTiapUcapan).toEqual([2, 2, 2])
    expect(h.tanpaAturan).toBe(3)
  })
  it('#21 Pasar malam: 48 dunia, Ilham pembual', () => {
    const h = selesaikanKasus(PASAR)
    expect(h.total).toBe(48)
    expect(h.solusi.map((w) => ruangKasus(PASAR).kunci(w))).toEqual(['jagung|kerupuk|balon/TFT'])
    expect(h.tanpaTiapUcapan).toEqual([3, 4, 5])
    expect(h.tanpaAturan).toBe(6)
  })
})

describe('§10 Unit 4', () => {
  const a = atom('a')
  const b = atom('b')
  it('#23 De Morgan dan penyangkalnya', () => {
    expect(setara(tidak(dan(a, b)), atau(tidak(a), tidak(b)))).toEqual({ setara: true })
    expect(setara(tidak(dan(a, b)), dan(tidak(a), tidak(b)))).toEqual({ setara: false, penyangkal: { a: true, b: false } })
    expect(setara(tidak(atau(a, b)), dan(tidak(a), tidak(b)))).toEqual({ setara: true })
  })
  it('#24 kontrapositif setara, konvers tidak', () => {
    expect(setara(jika(a, b), jika(tidak(b), tidak(a))).setara).toBe(true)
    expect(setara(jika(a, b), jika(b, a)).setara).toBe(false)
    expect(setara(jika(b, a), jika(tidak(a), tidak(b))).setara).toBe(true)
  })
  it('#25 Febri: tiga kalimat aneh', () => {
    cekPulau(T(['febri'], [['febri', atau(J('febri'), P('febri'))]]), { status: 'tunggal', solusi: ['T'] })
    cekPulau(T(['febri'], [['febri', dan(J('febri'), P('febri'))]]), { status: 'tunggal', solusi: ['F'] })
    cekPulau(T(['febri'], [['febri', P('febri')]]), { status: 'nol' })
  })
  it('#26 Jefri–Kadek–Nadia: bocor, tetapi Nadia pasti pembual', () => {
    const t = T(['jefri', 'kadek', 'nadia'], [['jefri', J('kadek')], ['kadek', J('jefri')], ['nadia', beda('jefri', 'kadek')]])
    cekPulau(t, { status: 'banyak', solusi: ['TTF', 'FFF'], jejak: [8, 4, 4, 2], tanpa: [2, 2, 4] })
    const sisa = selesaikan(t).solusi
    expect(sisa.every((v) => nilai(P('nadia'), v))).toBe(true)
    expect(sisa.every((v) => nilai(J('jefri'), v))).toBe(false)
  })
  it('#28 kalimat besar Ani–Budi: tepat satu baris benar', () => {
    const t = SEMUA_TEKA_TEKI.get('u1.ani-budi')!.tekaTeki
    const besar = danSemua(t.ucapan.map(syaratUcapan))
    const tabel = tabelKebenaran(besar, t.tokoh)
    expect(tabel.filter((r) => r.nilai).map((r) => kunciDunia(r.valuasi, t.tokoh))).toEqual(['TF'])
  })
})

describe('§10 Unit 5', () => {
  it('#30 persimpangan: hanya pertanyaan "kamu jujur sejenis dengan kiri" yang berhasil di 4 dunia', () => {
    const dunia = semuaValuasi(['penjawab', 'kiri'])
    const jawabYa = (q: Formula, v: Record<string, boolean>) => (v.penjawab ? nilai(q, v) : !nilai(q, v))
    const berhasil = (q: Formula) => dunia.every((v) => jawabYa(q, v) === v.kiri)
    expect(berhasil(atom('kiri'))).toBe(false)
    expect(berhasil(syss(atom('penjawab'), atom('kiri')))).toBe(true)
    expect(dunia.every((v) => jawabYa(atom('penjawab'), v))).toBe(true)
  })
  const hanaIvan: TekaTeki = T(['hana', 'ivan'], [['hana', J('ivan')], ['ivan', J('hana')]])
  it('#31 tambalan Hana–Ivan: hanya calon C yang tunggal', () => {
    expect(selesaikan(hanaIvan).status).toBe('banyak')
    const h = calonTambal(
      hanaIvan,
      [
        { tokoh: 'joko', isi: P('hana') },
        { tokoh: 'joko', isi: sejenis('joko', 'hana') },
        { tokoh: 'joko', isi: dan(P('joko'), P('hana')) },
        { tokoh: 'joko', isi: beda('hana', 'ivan') },
      ],
      'joko',
    )
    expect(h.map((x) => x.status)).toEqual(['banyak', 'banyak', 'tunggal', 'banyak'])
    const c = { ...hanaIvan, tokoh: ['hana', 'ivan', 'joko'], ucapan: [...hanaIvan.ucapan, { tokoh: 'joko', isi: dan(P('joko'), P('hana')) }] }
    expect(solusi(c)).toEqual(['TTF'])
    expect(jejakSaring(c)).toEqual([8, 4, 4, 1])
    expect(ucapanPerlu(c)).toEqual([1, 1, 4])
    expect(berlebih(c)).toEqual([0, 1])
  })
  it('#32 pulau mustahil: biangnya Cici', () => {
    const t = SEMUA_TEKA_TEKI.get('u1.cici-dodi-euis-mustahil')!.tekaTeki
    expect(biang(t)).toEqual([0])
    expect(ucapanPerlu(t)).toEqual([1, 0, 2])
    const tanpaCici = { ...t, ucapan: t.ucapan.slice(1) }
    expect(solusi(tanpaCici)).toEqual(['FFT'])
  })
  it('#33 Kevin–Laras–Mona: ucapan Kevin berlebih, Mona tidak', () => {
    const t = T(['kevin', 'laras', 'mona'], [['kevin', P('laras')], ['laras', dan(P('laras'), P('kevin'))], ['mona', P('laras')]])
    cekPulau(t, { status: 'tunggal', solusi: ['TFT'], jejak: [8, 4, 2, 1], tanpa: [1, 2, 2] })
    expect(berlebih(t)).toEqual([0])
    expect(rapi(t)).toBe(false)
  })
  it('#34 Ani–Budi lolos "rapi"', () => {
    const t = SEMUA_TEKA_TEKI.get('u1.ani-budi')!.tekaTeki
    expect(rapi(t)).toBe(true)
    expect(vonis(t)).toEqual({ status: 'tunggal', banyak: 1, perlu: [2, 2], rapi: true })
  })
  it('#34 peringatan untuk ucapan yang aneh', () => {
    expect(peringatan({ tokoh: 'a', isi: P('a') })).toEqual(['mustahil'])
    expect(peringatan({ tokoh: 'a', isi: J('a') })).toEqual(['tak-menyaring'])
    expect(peringatan({ tokoh: 'a', isi: atau(J('a'), P('a')) })).toEqual(['isi-selalu-benar'])
    expect(peringatan({ tokoh: 'a', isi: dan(J('a'), P('a')) })).toEqual(['isi-selalu-salah'])
    expect(peringatan({ tokoh: 'a', isi: P('b') })).toEqual([])
  })
})

describe('kisi dan kasus di berkas unit: mesin setuju dengan klaim', () => {
  it.each([...SEMUA_KISI.values()].map((e) => [e.kisi.id, e] as const))('%s', (_, e) => {
    const h = selesaikanKisi(e.kisi)
    expect(h.status).toBe(e.harapan)
    if (e.solusi) expect(h.solusi).toEqual([e.solusi])
    if (e.tanpaTiap) expect(petunjukPerlu(e.kisi)).toEqual(e.tanpaTiap)
    if (e.langkahLangsung) expect(langkahLangsung(e.kisi).keadaan).toBe(e.langkahLangsung)
    for (const s of e.andaikanRuntuh ?? []) expect(andaikan(e.kisi, s).keadaan).toBe('runtuh')
  })
  it.each([...SEMUA_KASUS.values()].map((e) => [e.kasus.id, e] as const))('%s', (_, e) => {
    const h = selesaikanKasus(e.kasus)
    expect(h.status).toBe(e.harapan)
    if (e.solusi) expect(h.solusi.map((w) => ruangKasus(e.kasus).kunci(w))).toEqual(e.solusi)
    if (e.total !== undefined) expect(h.total).toBe(e.total)
    if (e.tanpaTiapUcapan) expect(h.tanpaTiapUcapan).toEqual(e.tanpaTiapUcapan)
    if (e.tanpaAturan !== undefined) expect(h.tanpaAturan).toBe(e.tanpaAturan)
  })
  it('placeholder supaya describe tidak kosong sebelum unit mengisi', () => expect(tepatSatu([atom('a')])).toBeTruthy())
})
