import { describe, expect, it } from 'vitest'
import { arahTebakan } from '../../../logika/components/u1/MesinDuniaU1.js'
import { lessonJP05En } from '../../../logika/content/u1/en/jp05-mesin-dunia.js'
import { lessonJP05 } from '../../../logika/content/u1/jp05-mesin-dunia.js'
import { duniaLolos, jejakSaring, selesaikan } from '../../../logika/lib/pulau.js'
import { cariTekaTeki, entriTekaTeki } from '../../../logika/lib/teka-teki/index.js'
import { tulisDunia } from '../../../logika/components/bersama/teks.js'

describe('lesson #5 Mesin Dunia-dunia', () => {
  it('jejak Cici–Dodi–Euis 8 → 4 → 2 → 1, solusi Cici J, Dodi P, Euis P', () => {
    const t = cariTekaTeki('u1.cici-dodi-euis')
    expect(jejakSaring(t)).toEqual([8, 4, 2, 1])
    const [v] = duniaLolos(t)
    expect(v).toEqual({ cici: true, dodi: false, euis: false })
    expect(tulisDunia('id', t.tokoh, v!)).toBe('Cici Jujur, Dodi Pembual, Euis Pembual')
  })
  it('ganti kalimat Euis: 8 → 4 → 2 → 0 (mustahil)', () => {
    const t = cariTekaTeki('u1.cici-dodi-euis-mustahil')
    expect(jejakSaring(t)).toEqual([8, 4, 2, 0])
    expect(selesaikan(t).status).toBe('nol')
  })
  it('Cici–Dodi–Euis terdaftar sebagai panggilan balik (dipakai #22, #32)', () => {
    expect(entriTekaTeki('u1.cici-dodi-euis').panggilanBalik).toBe(true)
    expect(entriTekaTeki('u1.cici-dodi-euis-mustahil').panggilanBalik).toBe(true)
  })
  it('umpan balik tebakan pertama menurut arah', () => {
    expect([0, 3, 4, 5, 8].map((n) => arahTebakan(n, 4))).toEqual(['kurang', 'kurang', 'tepat', 'lebih', 'lebih'])
  })
  it('L2 tebak-sisa Oki–Putri–Rani: 8 → 4 → 2 → 1', () => {
    expect(jejakSaring(cariTekaTeki('u1.oki-putri-rani'))).toEqual([8, 4, 2, 1])
  })
  it('L3: urutan terbalik memberi solusi yang sama', () => {
    const t = cariTekaTeki('u1.oki-putri-rani')
    const balik = { ...t, ucapan: [...t.ucapan].reverse() }
    expect(duniaLolos(balik)).toEqual(duniaLolos(t))
    expect(lessonJP05.latihan[2].opsi.find((o) => o.benar)?.id).toBe('sama')
  })
  it('ID/EN: jenis latihan, id, dan kunci ucapan sama', () => {
    const f = (k: typeof lessonJP05 | typeof lessonJP05En) => k.latihan.map((t) => `${t.kind}:${t.id}`)
    expect(f(lessonJP05En)).toEqual(f(lessonJP05))
    expect(Object.keys(lessonJP05En.ucapan)).toEqual(Object.keys(lessonJP05.ucapan))
  })
})
