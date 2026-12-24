import { describe, expect, it } from 'vitest'
import { atau, atom, dan, jika, syss, tidak } from '../../../logika/lib/formula.js'
import { KIND_LOGIKA, adalahLogika } from '../../../logika/lib/instrumen.js'
import { kursi, type Kisi } from '../../../logika/lib/kisi.js'
import {
  bacaBilangan,
  normalKode,
  jawabYa,
  jejakUrutan,
  laciKeping,
  periksaAngka,
  periksaIsiKisi,
  periksaPilihBiang,
  periksaPilihDunia,
  periksaPilihPelaku,
  periksaRancang,
  periksaSusunKalimat,
  periksaSusunTopi,
  periksaTandaiPasti,
  periksaTebakSisa,
  periksaTulisFormula,
  sasaranPilihDunia,
  semuaPasangan,
  tekaTekiDenganKalimat,
  umpanBalikAngka,
} from '../../../logika/lib/periksa/index.js'
import { jujur as J, pembual as P, sejenis, type TekaTeki } from '../../../logika/lib/pulau.js'
import { atomPelaku, type Kasus } from '../../../logika/lib/ruang-dunia.js'
import { cariTekaTeki } from '../../../logika/lib/teka-teki/index.js'

/* Fungsi nilai per kind (02 §F.2 langkah 0.5): eksak, murni, dan tidak bergantung pada teks. */

describe('susun-topi', () => {
  const t = cariTekaTeki('u1.lala-mira')
  it('hanya satu-satunya solusi yang benar', () => {
    expect(periksaSusunTopi(t, { lala: false, mira: true })).toEqual({ lengkap: true, benar: true, gagal: [] })
    expect(periksaSusunTopi(t, { lala: true, mira: true })).toEqual({ lengkap: true, benar: false, gagal: ['mira'] })
    expect(periksaSusunTopi(t, { lala: false, mira: false })).toMatchObject({ benar: false, gagal: ['mira'] })
  })
  it('susunan belum lengkap tidak dinilai', () => {
    expect(periksaSusunTopi(t, { lala: true, mira: null })).toEqual({ lengkap: false, benar: false, gagal: [] })
  })
  it('teka-teki yang bukan tunggal ditolak', () => {
    expect(() => periksaSusunTopi(cariTekaTeki('u1.dewi'), { dewi: true })).toThrow(/tunggal/)
  })
})

describe('tebak-sisa', () => {
  const t = cariTekaTeki('u1.sari-tigor-umar-wulan')
  it('jejak menurut urutan pilihan pelajar (#7)', () => {
    expect(jejakUrutan(t)).toEqual([16, 4, 2, 1])
    expect(jejakUrutan(t, ['umar', 'tigor', 'sari'])).toEqual([16, 8, 4, 1])
    expect(periksaTebakSisa(t, ['umar', 'tigor', 'sari'], 1, 8)).toBe(true)
    expect(periksaTebakSisa(t, undefined, 1, 8)).toBe(false)
    expect(() => jejakUrutan(t, ['wulan'])).toThrow(/tidak berucap/)
  })
})

describe('pilih-dunia', () => {
  it('formula: tepat dunia yang membenarkan', () => {
    const s = { ruang: { atom: ['raka', 'tika'] }, formula: tidak(dan(atom('raka'), atom('tika'))) }
    expect([...sasaranPilihDunia(s)].sort()).toEqual(['FF', 'FT', 'TF'])
    expect(periksaPilihDunia(s, new Set(['TF', 'FT', 'FF']))).toEqual({ benar: true, salahPilih: 0, terlewat: 0 })
    expect(periksaPilihDunia(s, new Set(['TT', 'TF']))).toEqual({ benar: false, salahPilih: 1, terlewat: 2, contohSalah: 'TT', contohTerlewat: 'FT' })
  })
  it('kartu yang hilang dari daftar (#4)', () => {
    const daftarEuis = ['TTT', 'TTF', 'TFT', 'TFT', 'FTT', 'FTF', 'FFT', 'FFF']
    const s = { ruang: { atom: ['a', 'b', 'c'] }, syarat: { hilangDari: daftarEuis } }
    expect([...sasaranPilihDunia(s)]).toEqual(['TFF'])
  })
})

describe('pilih-dunia: ruang pasangan kursi (#17 L1)', () => {
  const s = { ruang: { pasanganKursi: 5, orang: ['danu', 'hamzah'] as const }, petunjukKisi: { jenis: 'bersebelahan' as const, a: 'danu', b: 'hamzah' } }
  it('kunci mesin: 8 sel', () => {
    expect(semuaPasangan(5)).toHaveLength(20)
    expect([...sasaranPilihDunia(s)]).toEqual(['1-2', '2-1', '2-3', '3-2', '3-4', '4-3', '4-5', '5-4'])
  })
  it('hanya "Danu di kiri" → terlewat 4', () => {
    expect(periksaPilihDunia(s, new Set(['1-2', '2-3', '3-4', '4-5']))).toMatchObject({ benar: false, salahPilih: 0, terlewat: 4, contohTerlewat: '2-1' })
  })
  it('tidakBersebelahan dan tepatKanan', () => {
    expect(sasaranPilihDunia({ ...s, petunjukKisi: { jenis: 'tidakBersebelahan', a: 'danu', b: 'hamzah' } }).size).toBe(12)
    expect([...sasaranPilihDunia({ ruang: { pasanganKursi: 4, orang: ['bayu', 'mei'] }, petunjukKisi: { jenis: 'tepatKanan', a: 'bayu', b: 'mei' } })]).toEqual(['2-1', '3-2', '4-3'])
  })
  it('petunjuk yang menyebut orang lain ditolak', () => {
    expect(() => sasaranPilihDunia({ ...s, petunjukKisi: { jenis: 'diUjung', orang: 'elsa' } })).toThrow(/di luar pasangan/)
  })
})

describe('kode dunia J/P (naskah 04)', () => {
  it('#4 L1: daftar ditulis J/P, kunci {JPP, PPJ}', () => {
    const s = { ruang: { atom: ['fadli', 'gendis', 'hamdan'] }, syarat: { hilangDari: ['PJP', 'JJJ', 'PPP', 'JPJ', 'PJJ', 'JJP'] } }
    expect([...sasaranPilihDunia(s)].sort()).toEqual(['FFT', 'TFF'])
    expect(() => normalKode('JX')).toThrow()
  })
  it('#14 L1–L3: sasaran dunia tanpa atom memakai tokoh', () => {
    expect(periksaSusunKalimat({ dunia: ['JP'] }, dan(J('raka'), P('tika')), ['raka', 'tika'])).toEqual({ benar: true })
    expect(periksaSusunKalimat({ dunia: ['JJ', 'PP'] }, sejenis('raka', 'tika'), ['raka', 'tika'])).toEqual({ benar: true })
    expect(periksaSusunKalimat({ dunia: ['JJ', 'JP', 'PP'] }, jika(J('tika'), J('raka')), ['raka', 'tika'])).toEqual({ benar: true })
    expect(() => periksaSusunKalimat({ dunia: ['JP'] }, J('raka'))).toThrow(/atom atau tokoh/)
  })
})

describe('angka', () => {
  it('pemisah ribuan diterima, desimal ditolak', () => {
    expect(bacaBilangan('1.024')).toBe(1024)
    expect(bacaBilangan('1,024')).toBe(1024)
    expect(bacaBilangan(' 32 ')).toBe(32)
    expect(bacaBilangan('1.5')).toBeNull()
    expect(bacaBilangan('abc')).toBeNull()
    expect(periksaAngka(32, '32')).toEqual({ valid: true, benar: true })
    expect(periksaAngka(32, '10')).toEqual({ valid: true, benar: false })
    expect(periksaAngka(32, '')).toEqual({ valid: false, benar: false })
  })
  it('umpan balik per nilai (#29)', () => {
    const khusus = { '512': 'Hampir!', '20': 'Itu 2 × 10.' }
    expect(umpanBalikAngka(512, khusus, 'Gandakan.', 'Belum.')).toBe('Hampir!')
    expect(umpanBalikAngka(7, khusus, 'Gandakan.', 'Belum.')).toBe('Gandakan.')
    expect(umpanBalikAngka(7, undefined, undefined, 'Belum.')).toBe('Belum.')
  })
})

describe('susun-kalimat', () => {
  it('sasaran dunia (#14)', () => {
    const s = { dunia: ['TT'], atom: ['raka', 'tika'] }
    expect(periksaSusunKalimat(s, dan(J('raka'), J('tika')))).toEqual({ benar: true })
    expect(periksaSusunKalimat(s, J('raka'))).toMatchObject({ benar: false, alasan: 'dunia-beda', penyangkal: { raka: true, tika: false } })
  })
  it('sasaran setara (#23)', () => {
    expect(periksaSusunKalimat({ setaraDengan: tidak(dan(J('a'), J('b'))) }, atau(P('a'), P('b')))).toEqual({ benar: true })
    expect(periksaSusunKalimat({ setaraDengan: tidak(dan(J('a'), J('b'))) }, dan(P('a'), P('b')))).toMatchObject({ benar: false, alasan: 'tidak-setara' })
  })
  it('sasaran tunggal untuk teka-teki (#14, #31)', () => {
    // Dewi "Aku jujur" bocor; tambahan dari Eko yang menyebut dirinya bisa menambal
    expect(periksaSusunKalimat({ tunggalUntuk: { tekaTeki: 'u1.jefri-kadek', tokoh: 'lala' } }, dan(P('lala'), P('jefri')))).toEqual({ benar: true })
    expect(periksaSusunKalimat({ tunggalUntuk: { tekaTeki: 'u1.jefri-kadek', tokoh: 'lala' } }, P('jefri'))).toMatchObject({ benar: false, alasan: 'tidak-tunggal', banyak: 2 })
  })
  it('pertanyaan persimpangan (#30): sasaran berupa Formula', () => {
    const ruang = ['jujur', 'kiri']
    const kiri = { jawabYaJika: { sasaran: atom('kiri'), penjawab: 'jujur', ruang } }
    expect(periksaSusunKalimat(kiri, syss(atom('jujur'), atom('kiri')))).toEqual({ benar: true })
    expect(periksaSusunKalimat(kiri, atom('kiri'))).toMatchObject({ benar: false, alasan: 'jawaban-salah' })
    // L1: jawaban ya ⇔ jalan KANAN, sasaran tidak(kiri)
    const kanan = { jawabYaJika: { sasaran: tidak(atom('kiri')), penjawab: 'jujur', ruang } }
    expect(periksaSusunKalimat(kanan, syss(atom('jujur'), tidak(atom('kiri'))))).toEqual({ benar: true })
    expect(periksaSusunKalimat(kanan, syss(tidak(atom('jujur')), atom('kiri')))).toEqual({ benar: true })
    expect(periksaSusunKalimat(kanan, syss(atom('jujur'), atom('kiri')))).toMatchObject({ benar: false })
    // L2: ya ⇔ penjawab jujur: pertanyaan yang isinya selalu benar
    const jujurQ = { jawabYaJika: { sasaran: atom('jujur'), penjawab: 'jujur', ruang } }
    expect(periksaSusunKalimat(jujurQ, atau(atom('kiri'), tidak(atom('kiri'))))).toEqual({ benar: true })
    expect(periksaSusunKalimat(jujurQ, atom('jujur'))).toMatchObject({ benar: false })
  })
  it('tunggalUntuk mode ganti (#32 L4) dan tambah (#31)', () => {
    const t = cariTekaTeki('u1.cici-dodi-euis')
    const euisAsli = t.ucapan.find((u) => u.tokoh === 'euis')?.isi
    if (!euisAsli) throw new Error('tidak ada ucapan euis')
    const ganti = { tunggalUntuk: { tekaTeki: 'u1.cici-dodi-euis-mustahil', tokoh: 'euis', mode: 'ganti' as const } }
    expect(periksaSusunKalimat(ganti, euisAsli)).toEqual({ benar: true })
    expect(periksaSusunKalimat(ganti, J('euis'))).toMatchObject({ benar: false, alasan: 'tidak-tunggal' })
    expect(tekaTekiDenganKalimat(ganti.tunggalUntuk, J('euis')).ucapan).toHaveLength(3)
    expect(() => periksaSusunKalimat({ tunggalUntuk: { tekaTeki: 'u1.jefri-kadek', tokoh: 'lala', mode: 'ganti' } }, J('lala'))).toThrow(/mode ganti/)
    expect(() => periksaSusunKalimat({ tunggalUntuk: { tekaTeki: 'u1.cici-dodi-euis-mustahil', tokoh: 'euis' } }, J('euis'))).toThrow(/mode tambah/)
  })
  it('jawabYa: jujur menjawab isi, pembual membalik', () => {
    expect(jawabYa(atom('kiri'), 'jujur', { jujur: true, kiri: true })).toBe(true)
    expect(jawabYa(atom('kiri'), 'jujur', { jujur: false, kiri: true })).toBe(false)
  })
})

describe('tulis-formula', () => {
  const sasaran = jika(atom('p'), atom('q'))
  it('setara diterima dalam notasi apa pun', () => {
    expect(periksaTulisFormula(sasaran, ['p', 'q'], '¬q → ¬p')).toMatchObject({ benar: true })
    expect(periksaTulisFormula(sasaran, ['p', 'q'], 'tidak p atau q')).toMatchObject({ benar: true })
  })
  it('tidak setara memberi baris penyangkal', () => {
    expect(periksaTulisFormula(sasaran, ['p', 'q'], 'q -> p')).toMatchObject({ benar: false, penyangkal: { p: false, q: true } })
  })
  it('galat parser dan atom asing', () => {
    expect(periksaTulisFormula(sasaran, ['p', 'q'], 'p ∧')).toMatchObject({ benar: false, galat: { kode: 'tak-terduga' } })
    expect(periksaTulisFormula(sasaran, ['p', 'q'], 'p → r')).toMatchObject({ benar: false, galat: { kode: 'atom-asing', atom: 'r' } })
  })
})

describe('isi-kisi dan pilih-pelaku', () => {
  const k: Kisi = {
    id: 'uji.bangku',
    orang: ['bayu', 'intan', 'ketut', 'mei'],
    benda: kursi(4),
    petunjuk: [
      { jenis: 'bersebelahan', a: 'mei', b: 'intan', tidak: true },
      { jenis: 'diUjung', orang: 'bayu' },
      { jenis: 'tepatKanan', a: 'bayu', b: 'mei' },
    ],
  }
  it('isi-kisi', () => {
    expect(periksaIsiKisi(k, { intan: '1', ketut: '2', mei: '3', bayu: '4' })).toEqual({ lengkap: true, benar: true })
    expect(periksaIsiKisi(k, { intan: '2', ketut: '1', mei: '3', bayu: '4' })).toEqual({ lengkap: true, benar: false })
    expect(periksaIsiKisi(k, { intan: '1' })).toEqual({ lengkap: false, benar: false })
  })
  it('pilih-pelaku', () => {
    const kasus: Kasus = {
      id: 'uji.kue',
      tersangka: ['dinda', 'melati', 'vina'],
      ucapan: [
        { tokoh: 'dinda', isi: atom(atomPelaku('melati')) },
        { tokoh: 'melati', isi: tidak(atom(atomPelaku('melati'))) },
        { tokoh: 'vina', isi: tidak(atom(atomPelaku('vina'))) },
      ],
      aturan: [{ jenis: 'banyakBenar', n: 1 }],
    }
    expect(periksaPilihPelaku(kasus, 'vina')).toBe(true)
    expect(periksaPilihPelaku(kasus, 'dinda')).toBe(false)
  })
})

describe('tandai-pasti, pilih-biang, rancang', () => {
  const nadia: TekaTeki = {
    id: 'uji.nadia',
    tokoh: ['jefri', 'kadek', 'nadia'],
    ucapan: [
      { tokoh: 'jefri', isi: J('kadek') },
      { tokoh: 'kadek', isi: J('jefri') },
      { tokoh: 'nadia', isi: tidak(sejenis('jefri', 'kadek')) },
    ],
  }
  it('tandai-pasti #26', () => {
    const keping = [P('nadia'), J('jefri'), sejenis('jefri', 'kadek'), tidak(sejenis('jefri', 'kadek'))]
    expect(keping.map((f) => laciKeping(nadia, f))).toEqual(['pasti', 'mungkin', 'pasti', 'mustahil'])
    expect(periksaTandaiPasti(nadia, keping, ['pasti', 'pasti', 'pasti', null])).toEqual([true, false, true, false])
  })
  it('pilih-biang #32 dan berlebih #33', () => {
    expect(periksaPilihBiang(cariTekaTeki('u1.cici-dodi-euis-mustahil'), 'biang', new Set([0]))).toBe(true)
    expect(periksaPilihBiang(cariTekaTeki('u1.cici-dodi-euis-mustahil'), 'biang', new Set([2]))).toBe(false)
    const kevin: TekaTeki = { id: 'k', tokoh: ['kevin', 'laras', 'mona'], ucapan: [{ tokoh: 'kevin', isi: P('laras') }, { tokoh: 'laras', isi: dan(P('laras'), P('kevin')) }, { tokoh: 'mona', isi: P('laras') }] }
    expect(periksaPilihBiang(kevin, 'berlebih', new Set([0]))).toBe(true)
    expect(periksaPilihBiang(kevin, 'berlebih', new Set([0, 2]))).toBe(false)
  })
  it('pilih-biang: himpunan kosong sah (#33 L3)', () => {
    const rapi = cariTekaTeki('u1.ani-budi')
    expect(periksaPilihBiang(rapi, 'berlebih', new Set())).toBe(true)
    expect(periksaPilihBiang(rapi, 'berlebih', new Set([0]))).toBe(false)
    expect(periksaPilihBiang(cariTekaTeki('u1.cici-dodi-euis-mustahil'), 'biang', new Set())).toBe(false)
  })
  it('rancang #34: tepat satu + cukup tokoh; rapi bila diminta', () => {
    const aniBudi = cariTekaTeki('u1.ani-budi')
    expect(periksaRancang({ minTokoh: 3 }, aniBudi)).toMatchObject({ cukupTokoh: false, lulus: false })
    expect(periksaRancang({ minTokoh: 2, rapi: true }, aniBudi)).toMatchObject({ lulus: true, vonis: { rapi: true } })
    expect(periksaRancang({ minTokoh: 2 }, cariTekaTeki('u1.dewi'))).toMatchObject({ lulus: false })
  })
})

describe('union instrumen', () => {
  it('KIND_LOGIKA unik dan tidak bertabrakan dengan inti', () => {
    expect(new Set(KIND_LOGIKA).size).toBe(KIND_LOGIKA.length)
    for (const k of ['pg', 'cocok', 'bebas', 'khusus', 'num-satuan']) expect(KIND_LOGIKA as readonly string[]).not.toContain(k)
    expect(adalahLogika({ kind: 'pg', id: 'x', judul: '', prompt: '', opsi: [] })).toBe(false)
    expect(adalahLogika({ kind: 'angka', id: 'x', judul: '', prompt: '', kunci: 1 })).toBe(true)
  })
})
