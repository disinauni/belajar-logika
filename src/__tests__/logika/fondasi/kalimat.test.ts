import { describe, expect, it } from 'vitest'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { duniaMemenuhi, setara } from '../../../logika/lib/dunia.js'
import { atau, atom, BENAR, dan, danSemua, jika, syss, tidak, type Formula } from '../../../logika/lib/formula.js'
import { bacaKalimat, bisaDiucapkan, formulaKeUbin, kalimat, kalimatUbin, labelUbin, tulisSimbol, U, ubinKeFormula, type KonteksKalimat } from '../../../logika/lib/kalimat.js'
import { jujur as J, pembual as P, sejenis, tepatSatuJujur } from '../../../logika/lib/pulau.js'
import { SEMUA_TEKA_TEKI } from '../../../logika/lib/teka-teki/index.js'
import { TOKOH } from '../../../logika/lib/tokoh.js'

/*
 * Putar balik (02 §F.2 langkah 0.4): setiap ucapan ter-render ID/EN dan
 * terbaca balik ke formula yang sama. ID dibandingkan persis (struktur),
 * EN dibandingkan setara (urutan "Ani and I" dibalik demi bahasa).
 */
const persis = (a: Formula, b: Formula) => expect(JSON.stringify(a)).toBe(JSON.stringify(b))

function putarBalik(f: Formula, ctx: KonteksKalimat) {
  for (const lang of ['id', 'en'] as const) {
    const teks = kalimat(f, ctx, lang)
    const h = bacaKalimat(teks, ctx, lang)
    if (!h.ok) throw new Error(`${lang} "${teks}" tak terbaca: ${h.kode} @${h.posisi} ${h.kata ?? ''}`)
    if (lang === 'id') persis(h.formula, f)
    expect(setara(h.formula, f).setara, `${lang}: ${teks}`).toBe(true)
  }
  persis((ubinKeFormula(formulaKeUbin(f, ctx), ctx) as { formula: Formula }).formula, f)
}

describe('setiap ucapan di registri teka-teki', () => {
  const kasus = [...SEMUA_TEKA_TEKI.values()].flatMap((e) =>
    e.tekaTeki.ucapan.filter((u) => !u.fakta).map((u) => [`${e.tekaTeki.id} ${u.tokoh}`, u, e.tekaTeki.tokoh] as const),
  )
  it.each(kasus)('%s', (_, u, tokoh) => putarBalik(u.isi, { tokoh, pengucap: u.tokoh }))
})

/* Ucapan 01 §3.2 dengan teks baku yang diharapkan (ID, EN). */
const BAKU: readonly (readonly [string, readonly string[], string, Formula, string, string])[] = [
  ['#1 Ani', ['ani', 'budi'], 'ani', P('budi'), 'Budi pembual.', 'Budi is a liar.'],
  ['#1 Budi', ['ani', 'budi'], 'budi', sejenis('budi', 'ani'), 'Aku dan Ani sejenis.', 'Ani and I are the same kind.'],
  ['#1 Citra', ['citra'], 'citra', P('citra'), 'Aku pembual.', 'I am a liar.'],
  ['#1 Dewi', ['dewi'], 'dewi', J('dewi'), 'Aku jujur.', 'I tell the truth.'],
  ['#1 Eko', ['eko', 'fajar'], 'eko', dan(P('eko'), P('fajar')), 'Kami berdua pembual.', 'We are both liars.'],
  ['#1 Lala', ['lala', 'mira'], 'lala', dan(J('lala'), J('mira')), 'Kami berdua jujur.', 'We both tell the truth.'],
  ['#3 Intan', ['gita', 'hendra', 'intan'], 'intan', dan(P('gita'), P('hendra')), 'Gita dan Hendra dua-duanya pembual.', 'Gita and Hendra are both liars.'],
  ['#5 Dodi', ['cici', 'dodi', 'euis'], 'dodi', sejenis('cici', 'euis'), 'Cici dan Euis sejenis.', 'Cici and Euis are the same kind.'],
  ['#5 Euis diganti', ['cici', 'dodi', 'euis'], 'euis', tepatSatuJujur(['cici', 'dodi', 'euis']), 'Tepat satu di antara kami bertiga jujur.', 'Exactly one of the three of us tells the truth.'],
  ['#5 Rani', ['oki', 'putri', 'rani'], 'rani', tidak(sejenis('rani', 'oki')), 'Aku dan Oki beda jenis.', 'Oki and I are different kinds.'],
  ['#7 Sari', ['sari', 'tigor', 'umar', 'wulan'], 'sari', dan(P('sari'), P('tigor')), 'Aku dan Tigor dua-duanya pembual.', 'Tigor and I are both liars.'],
  ['#9 Tasya', ['tasya', 'rara'], 'tasya', dan(P('tasya'), J('rara')), 'Aku pembual dan Rara jujur.', 'I am a liar and Rara tells the truth.'],
  ['#10 Fikri', ['fikri', 'hesti'], 'fikri', atau(P('fikri'), J('hesti')), 'Aku pembual atau Hesti jujur.', 'I am a liar or Hesti tells the truth.'],
  ['#12 Lutfi a', ['lutfi', 'yudi'], 'lutfi', jika(J('lutfi'), J('yudi')), 'Kalau aku jujur, maka Yudi jujur.', 'If I tell the truth, then Yudi tells the truth.'],
  ['#12 Lutfi b', ['lutfi', 'yudi'], 'lutfi', jika(J('yudi'), P('lutfi')), 'Kalau Yudi jujur, maka aku pembual.', 'If Yudi tells the truth, then I am a liar.'],
  ['#13 Andre', ['andre', 'puspa', 'rizal'], 'andre', danSemua(['andre', 'puspa', 'rizal'].map(P)), 'Kami bertiga semuanya pembual.', 'We are all liars.'],
  ['#25 Febri a', ['febri'], 'febri', atau(J('febri'), P('febri')), 'Aku jujur atau aku pembual.', 'I tell the truth or I am a liar.'],
  ['#25 Febri b', ['febri'], 'febri', dan(J('febri'), P('febri')), 'Aku jujur dan aku pembual.', 'I tell the truth and I am a liar.'],
  ['#31 Joko C', ['hana', 'ivan', 'joko'], 'joko', dan(P('joko'), P('hana')), 'Aku dan Hana dua-duanya pembual.', 'Hana and I are both liars.'],
  ['#33 Laras', ['kevin', 'laras', 'mona'], 'laras', dan(P('laras'), P('kevin')), 'Aku dan Kevin dua-duanya pembual.', 'Kevin and I are both liars.'],
]

describe('teks baku ucapan 01 §3.2', () => {
  it.each(BAKU)('%s', (_, tokoh, pengucap, f, id, en) => {
    const ctx = { tokoh, pengucap }
    expect(kalimat(f, ctx, 'id')).toBe(id)
    expect(kalimat(f, ctx, 'en')).toBe(en)
    putarBalik(f, ctx)
  })
})

/* Parafrasa tulisan tangan (konten boleh memakainya bila terbaca balik). */
const PARAFRASA: readonly (readonly [Lang, string, KonteksKalimat, Formula])[] = [
  ['id', 'Budi itu pembual.', { tokoh: ['ani', 'budi'], pengucap: 'ani' }, P('budi')],
  ['id', 'Di antara kami bertiga, tepat satu yang jujur.', { tokoh: ['cici', 'dodi', 'euis'], pengucap: 'euis' }, tepatSatuJujur(['cici', 'dodi', 'euis'])],
  ['en', 'Dodi tells the truth.', { tokoh: ['cici', 'dodi', 'euis'], pengucap: 'euis' }, J('dodi')],
  ['id', 'Kirana sejenis denganku.', { tokoh: ['gilang', 'kirana'], pengucap: 'gilang' }, syss(atom('kirana'), atom('gilang'))],
  ['en', 'Kirana is the same kind as me.', { tokoh: ['gilang', 'kirana'], pengucap: 'gilang' }, syss(atom('kirana'), atom('gilang'))],
  ['id', 'Tidak benar bahwa Raka dan Tika sama-sama jujur.', { tokoh: ['raka', 'tika'] }, tidak(dan(J('raka'), J('tika')))],
  ['id', 'Paling sedikit satu dari Raka dan Tika pembual.', { tokoh: ['raka', 'tika'] }, atau(P('raka'), P('tika'))],
  ['en', 'At least one of Raka and Tika is a liar.', { tokoh: ['raka', 'tika'] }, atau(P('raka'), P('tika'))],
  ['id', 'Raka dan Tika sama-sama pembual.', { tokoh: ['raka', 'tika'] }, dan(P('raka'), P('tika'))],
  ['en', 'None of us tells the truth.', { tokoh: ['a1', 'a2', 'a3'], pengucap: 'a1' }, danSemua(['a1', 'a2', 'a3'].map((x) => tidak(J(x))))],
  ['en', 'Not all of us tell the truth.', { tokoh: ['a1', 'a2', 'a3'], pengucap: 'a1' }, tidak(danSemua(['a1', 'a2', 'a3'].map(J)))],
  ['id', 'Budi bukan pembual.', { tokoh: ['ani', 'budi'], pengucap: 'ani' }, tidak(P('budi'))],
]

describe('parafrasa tulisan tangan terbaca ke formula yang dimaksud', () => {
  it.each(PARAFRASA)('%s: %s', (lang, teks, ctx, f) => {
    const h = bacaKalimat(teks, ctx, lang)
    if (!h.ok) throw new Error(`${h.kode} @${h.posisi} ${h.kata ?? ''}`)
    persis(h.formula, f)
  })

  it('#13 "Tidak semua dari kami jujur" (7/8) ≠ "Kami semua tidak jujur" (1/8)', () => {
    const ctx = { tokoh: ['andre', 'puspa', 'rizal'], pengucap: 'andre' }
    const a = bacaKalimat('Tidak semua dari kami jujur.', ctx, 'id')
    const b = bacaKalimat('Kami semua tidak jujur.', ctx, 'id')
    if (!a.ok || !b.ok) throw new Error('tak terbaca')
    expect(duniaMemenuhi([a.formula], ctx.tokoh)).toHaveLength(7)
    expect(duniaMemenuhi([b.formula], ctx.tokoh)).toHaveLength(1)
  })

  it('kata di luar kosakata ditolak dengan posisinya', () => {
    expect(bacaKalimat('Budi sangat pembual.', { tokoh: ['ani', 'budi'] }, 'id')).toEqual({ ok: false, kode: 'kata-asing', posisi: 1, kata: 'sangat' })
  })
})

describe('atom bukan tokoh (#12, #24, #30)', () => {
  const ctx: KonteksKalimat = {
    tokoh: [],
    atomLain: { hujan: { id: 'hujan turun', en: 'it rains' }, payung: { id: 'Lutfi bawa payung', en: 'Lutfi brings an umbrella' } },
  }
  it('janji payung dan kontrapositifnya', () => {
    const janji = jika(atom('hujan'), atom('payung'))
    expect(kalimat(janji, ctx, 'id')).toBe('Kalau hujan turun, maka Lutfi bawa payung.')
    expect(kalimat(janji, ctx, 'en')).toBe('If it rains, then Lutfi brings an umbrella.')
    putarBalik(janji, ctx)
    putarBalik(jika(tidak(atom('payung')), tidak(atom('hujan'))), ctx)
  })
})

describe('ubin (L-18)', () => {
  const ctx = { tokoh: ['raka', 'tika'] }
  it('galat penyusunan', () => {
    expect(ubinKeFormula([], ctx)).toMatchObject({ ok: false, kode: 'kosong' })
    expect(ubinKeFormula([U.nama('raka')], ctx)).toMatchObject({ ok: false, kode: 'tak-lengkap', posisi: 1 })
    expect(ubinKeFormula([U.nama('raka'), U.jujur, U.jujur], ctx)).toMatchObject({ ok: false, kode: 'berlebih', posisi: 2 })
    expect(ubinKeFormula([U.dan], ctx)).toMatchObject({ ok: false, kode: 'tak-cocok', posisi: 0 })
    expect(ubinKeFormula([U.kalau, U.nama('raka'), U.jujur], ctx)).toMatchObject({ ok: false, kode: 'tak-lengkap' })
    expect(ubinKeFormula([U.aku, U.jujur], ctx)).toMatchObject({ ok: false, kode: 'tak-cocok' })
  })
  it('ubin yang sama menghasilkan kalimat lengkap di dua bahasa', () => {
    const us = [U.tidak, U.nama('raka'), U.dan, U.nama('tika'), U.semua, U.jujur]
    expect(kalimatUbin(us, ctx, 'id')).toBe('Tidak benar bahwa Raka dan Tika dua-duanya jujur.')
    expect(kalimatUbin(us, ctx, 'en')).toBe('It is not true that Raka and Tika both tell the truth.')
    expect(kalimatUbin([U.nama('raka')], ctx, 'id')).toBeNull()
  })
  it('kurung muncul bila dan/atau bercampur, dan terbaca balik', () => {
    const f = atau(dan(J('raka'), P('tika')), J('tika'))
    expect(kalimat(f, ctx, 'id')).toBe('(Raka jujur dan Tika pembual) atau Tika jujur.')
    putarBalik(f, ctx)
    putarBalik(tidak(atau(J('raka'), dan(J('tika'), P('raka')))), ctx)
  })
  it('label sisi kata dan sisi simbol', () => {
    expect(labelUbin(U.dan, 'id')).toBe('dan')
    expect(labelUbin(U.dan, 'en')).toBe('and')
    expect(labelUbin(U.dan, 'id', 'simbol')).toBe('∧')
    expect(labelUbin(U.nama('raka'), 'id', 'simbol')).toBe('R')
    expect(tulisSimbol(jika(J('ani'), P('budi')))).toBe('A → ¬B')
  })
  it('formula tanpa bentuk kata ditolak, bukan dirender salah', () => {
    expect(bisaDiucapkan(BENAR, ctx)).toBe(false)
    expect(bisaDiucapkan(syss(atom('raka'), dan(atom('raka'), atom('tika'))), ctx)).toBe(false)
    expect(() => formulaKeUbin(BENAR, ctx)).toThrow()
  })
})

describe('putar balik menyeluruh: semua formula kecil yang bisa diucapkan', () => {
  // literal × penghubung × negasi, kedalaman 2, atas tiga tokoh terdaftar
  const xs = ['ani', 'budi', 'citra'].filter((x) => x in TOKOH)
  const lit = xs.flatMap((x) => [J(x), P(x)])
  const biner = (a: Formula, b: Formula) => [dan(a, b), atau(a, b), jika(a, b), syss(a, b)]
  const d1 = lit.flatMap((a) => lit.flatMap((b) => biner(a, b)))
  const d2 = [...d1.map(tidak), ...d1.slice(0, 40).flatMap((a) => [dan(a, J('citra')), atau(P('ani'), a), jika(a, J('budi'))])]
  const semua = [...lit, ...d1, ...d2]
  for (const pengucap of ['ani', 'citra']) {
    const ctx = { tokoh: xs, pengucap }
    const bisa = semua.filter((f) => bisaDiucapkan(f, ctx))
    it(`pengucap ${pengucap}: ${bisa.length} formula`, () => {
      expect(bisa.length).toBeGreaterThan(300)
      for (const f of bisa) putarBalik(f, ctx)
    })
  }
})
