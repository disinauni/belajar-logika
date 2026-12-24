import { describe, expect, it } from 'vitest'
import { jejakAndaikan } from '../../../logika/components/u1/jejak-andaikan.js'
import { selesaikan } from '../../../logika/lib/pulau.js'
import { cariTekaTeki } from '../../../logika/lib/teka-teki/index.js'

/* Jejak Andaikan (L-06, 04 #3 dan Lampiran A): propagasi diuji terhadap solver. */

describe('Jejak Andaikan', () => {
  it('Gita J: Hendra P (ucapan Gita) → Intan J (ucapan Hendra) → ucapan Intan tidak cocok, runtuh', () => {
    const h = jejakAndaikan(cariTekaTeki('u1.gita-hendra-intan'), { tokoh: 'gita', jujur: true })
    expect(h.status).toBe('runtuh')
    expect(h.langkah.map((l) => [l.jenis, l.pengucap, l.tokoh, l.jujur])).toEqual([
      ['isi', 'gita', 'hendra', false],
      ['isi', 'hendra', 'intan', true],
      ['runtuh', 'intan', 'intan', true],
    ])
    expect(h.langkah[2]?.nilai).toBe(false)
  })
  it('Gita P: Hendra J → Intan P → bertahan, sama dengan solusi solver', () => {
    const h = jejakAndaikan(cariTekaTeki('u1.gita-hendra-intan'), { tokoh: 'gita', jujur: false })
    expect(h.status).toBe('bertahan')
    expect(h.topi).toEqual({ gita: false, hendra: true, intan: false })
    expect(h.langkah).toHaveLength(2)
  })
  it('Jefri J dan Jefri P: dua-duanya bertahan (teka-teki bocor)', () => {
    const t = cariTekaTeki('u1.jefri-kadek')
    expect(jejakAndaikan(t, { tokoh: 'jefri', jujur: true }).topi).toEqual({ jefri: true, kadek: true })
    expect(jejakAndaikan(t, { tokoh: 'jefri', jujur: false }).topi).toEqual({ jefri: false, kadek: false })
    expect(jejakAndaikan(t, { tokoh: 'jefri', jujur: false }).status).toBe('bertahan')
  })
  it('Kinan J bertahan, Kinan P runtuh (L1 pesanBenar)', () => {
    const t = cariTekaTeki('u1.kinan-yusuf-bonar')
    expect(jejakAndaikan(t, { tokoh: 'kinan', jujur: true }).status).toBe('bertahan')
    expect(jejakAndaikan(t, { tokoh: 'kinan', jujur: false }).status).toBe('runtuh')
  })
  it.each(['u1.gita-hendra-intan', 'u1.jefri-kadek', 'u1.kinan-yusuf-bonar'])('%s: dari setiap titik mulai, tidak pernah macet dan setuju dengan solver', (id) => {
    const t = cariTekaTeki(id)
    const solusi = selesaikan(t).solusi
    for (const x of t.tokoh)
      for (const j of [true, false]) {
        const h = jejakAndaikan(t, { tokoh: x, jujur: j })
        expect(h.status, `${x}:${j}`).not.toBe('macet')
        const adaSolusi = solusi.some((v) => v[x] === j)
        expect(h.status === 'bertahan', `${x}:${j}`).toBe(adaSolusi)
        if (h.status === 'bertahan') expect(solusi).toContainEqual(h.topi)
      }
  })
})
