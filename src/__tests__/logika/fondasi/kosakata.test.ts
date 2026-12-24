import { describe, expect, it } from 'vitest'
import type { Kosakata } from '../../../logika/kosakata/tipe.js'
import { setara } from '../../../logika/lib/dunia.js'
import { atau, atom, dan, jika, syss, tepatSatu, tidak, type Formula } from '../../../logika/lib/formula.js'
import { bacaKalimat, formulaKeUbin, kalimat, pertanyaan, U, ubinKeFormula, type KonteksKalimat } from '../../../logika/lib/kalimat.js'
import { gabungKosakata, KOSAKATA, konteksKosakata, kosakata } from '../../../logika/lib/kosakata.js'
import { jawabYa } from '../../../logika/lib/periksa/susun-kalimat.js'
import { jujur as J, pembual as P, sejenis } from '../../../logika/lib/pulau.js'

/*
 * Kosakata ubin per unit (permintaan naskah Unit 5, Lampiran B butir 2).
 * Definisi `u5-persimpangan` dan ruang `u5-warga` di bawah ditulis di tes
 * fondasi supaya mekanismenya teruji sebelum Unit 5 dibangun; agen Unit 5
 * menyalinnya ke `kosakata/u5.ts` (berkas miliknya).
 */

const PERSIMPANGAN: Kosakata = {
  ubin: [U.atom('jujur'), U.atom('kiri'), U.tidak, U.dan, U.atau, U.sejenis, U.dengan],
  atomLain: {
    jujur: { id: 'kamu jujur', en: 'you tell the truth', tidak: { id: 'kamu tidak jujur', en: 'you do not tell the truth' } },
    kiri: {
      id: 'jalan kiri menuju desa',
      en: 'the left road leads to the village',
      tidak: { id: 'jalan kiri tidak menuju desa', en: 'the left road does not lead to the village' },
    },
  },
  keterangan: { sejenis: { id: 'sejenis = sama-sama benar atau sama-sama salah', en: 'same kind = both true or both false' } },
}

const cocok = (a: Formula, b: Formula) => setara(a, b).setara

describe('registri kosakata', () => {
  it('berkas unit dimuat; id berawalan unit dan unik', () => {
    for (const id of Object.keys(KOSAKATA)) expect(id).toMatch(/^u[1-5]-/)
    expect(() => gabungKosakata([['u5', { 'u4-x': PERSIMPANGAN }]])).toThrow(/berawalan/)
    expect(() => gabungKosakata([['u5', { 'u5-x': PERSIMPANGAN }], ['u5', { 'u5-x': PERSIMPANGAN }]])).toThrow(/dua kali/)
    expect(gabungKosakata([['u5', { 'u5-persimpangan': PERSIMPANGAN }]])['u5-persimpangan']).toBe(PERSIMPANGAN)
    expect(() => kosakata('u9-tak-ada')).toThrow(/belum terdaftar/)
  })
})

describe('u5-persimpangan (06 §0.3)', () => {
  const ctx = konteksKosakata(PERSIMPANGAN, { tokoh: [] })
  const frasa: Formula[] = [atom('jujur'), tidak(atom('jujur')), atom('kiri'), tidak(atom('kiri'))]
  const pertanyaanSemua: Formula[] = [
    ...frasa,
    ...frasa.flatMap((a) => frasa.filter((b) => b !== a).flatMap((b) => [dan(a, b), atau(a, b), syss(a, b)])),
  ]

  it('ruang pertanyaan = 40 (dihitung mesin)', () => {
    expect(pertanyaanSemua).toHaveLength(40)
  })

  it('bentuk baku ID/EN dengan ingkar menempel dan "sejenis dengan"', () => {
    expect(pertanyaan(syss(atom('jujur'), atom('kiri')), ctx, 'id')).toBe('Apakah kamu jujur sejenis dengan jalan kiri menuju desa?')
    expect(pertanyaan(syss(atom('jujur'), atom('kiri')), ctx, 'en')).toBe('Is it true that you tell the truth is the same kind as the left road leads to the village?')
    expect(pertanyaan(tidak(atom('kiri')), ctx, 'id')).toBe('Apakah jalan kiri tidak menuju desa?')
    expect(kalimat(dan(tidak(atom('jujur')), atom('kiri')), ctx, 'en')).toBe('You do not tell the truth and the left road leads to the village.')
    expect(formulaKeUbin(syss(tidak(atom('jujur')), atom('kiri')), ctx)).toEqual([U.tidak, U.atom('jujur'), U.sejenis, U.dengan, U.atom('kiri')])
  })

  it('ke-40 pertanyaan terbaca balik (ubin, ID, EN)', () => {
    for (const q of pertanyaanSemua) {
      const ubin = formulaKeUbin(q, ctx)
      const u = ubinKeFormula(ubin, ctx)
      expect(u.ok && cocok(u.formula, q), JSON.stringify(q)).toBe(true)
      for (const lang of ['id', 'en'] as const) {
        const teks = pertanyaan(q, ctx, lang)
        const b = bacaKalimat(teks, ctx, lang)
        expect(b.ok && cocok(b.formula, q), teks).toBe(true)
      }
    }
  })

  it('aturan jawab warga: pertanyaan "kiri sejenis dengan jujur" membuka jalan (#30)', () => {
    const q = syss(atom('jujur'), atom('kiri'))
    for (const jujur of [true, false]) for (const kiri of [true, false]) expect(jawabYa(q, 'jujur', { jujur, kiri })).toBe(kiri)
  })
})

describe('u5-warga (06 §0.2): 8 bentuk × variasi "aku"', () => {
  /** Ruang kalimat satu pengucap: satu, dan, atau, kalau (L1 ≠ L2, berurutan), sejenis, beda (x ≠ y), tepat1j, tepat1p. */
  function ruangWarga(tokoh: readonly string[]): Formula[] {
    const lit = tokoh.flatMap((x) => [J(x), P(x)])
    const pasang = lit.flatMap((a, i) => lit.filter((_, j) => j !== i).map((b) => [a, b] as const))
    const dua = tokoh.flatMap((x, i) => tokoh.slice(i + 1).map((y) => [x, y] as const))
    return [
      ...lit,
      ...pasang.flatMap(([a, b]) => [dan(a, b), atau(a, b), jika(a, b)]),
      ...dua.flatMap(([x, y]) => [sejenis(x, y), tidak(sejenis(x, y))]),
      tepatSatu(tokoh.map(J)),
      tepatSatu(tokoh.map(P)),
    ]
  }

  it('banyak kalimat per pengucap: 44 / 104 / 190', () => {
    expect(ruangWarga(['hana', 'ivan'])).toHaveLength(44)
    expect(ruangWarga(['hana', 'ivan', 'joko'])).toHaveLength(104)
    expect(ruangWarga(['arum', 'sigit', 'tiur', 'wahyu'])).toHaveLength(190)
  })

  it('setiap kalimat, dari sudut setiap pengucap, terucap dan terbaca balik ID/EN', () => {
    for (const tokoh of [['hana', 'ivan'], ['hana', 'ivan', 'joko'], ['arum', 'sigit', 'tiur', 'wahyu']])
      for (const pengucap of tokoh) {
        const ctx: KonteksKalimat = { tokoh, pengucap }
        for (const f of ruangWarga(tokoh))
          for (const lang of ['id', 'en'] as const) {
            const teks = kalimat(f, ctx, lang)
            const b = bacaKalimat(teks, ctx, lang)
            expect(b.ok && cocok(b.formula, f), `${pengucap}: ${teks}`).toBe(true)
          }
      }
  })

  it('contoh bentuk naskah', () => {
    const ctx: KonteksKalimat = { tokoh: ['hana', 'ivan', 'joko'], pengucap: 'joko' }
    expect(kalimat(dan(P('joko'), P('hana')), ctx, 'id')).toBe('Aku dan Hana dua-duanya pembual.')
    expect(kalimat(dan(P('joko'), P('hana')), ctx, 'en')).toBe('Hana and I are both liars.')
    expect(kalimat(jika(J('joko'), P('hana')), ctx, 'id')).toBe('Kalau aku jujur, maka Hana pembual.')
    expect(kalimat(tidak(sejenis('hana', 'ivan')), ctx, 'id')).toBe('Hana dan Ivan beda jenis.')
    expect(kalimat(atau(J('joko'), P('joko')), ctx, 'en')).toBe('I tell the truth or I am a liar.')
    // bentuk naskah "Di antara kami bertiga, tepat satu yang jujur." diterima sebagai parafrasa
    const b = bacaKalimat('Di antara kami bertiga, tepat satu yang jujur.', ctx, 'id')
    expect(b.ok && cocok(b.formula, tepatSatu(['hana', 'ivan', 'joko'].map(J)))).toBe(true)
  })
})
