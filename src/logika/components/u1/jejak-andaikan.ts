import { atomDi, nilai, type Valuasi } from '../../lib/formula.js'
import { ucapanCocok, type TekaTeki, type Ucapan } from '../../lib/pulau.js'

/**
 * Mesin propagasi Jejak Andaikan (L-06, 04 #3), murni dan diuji.
 *
 * Mulai dari satu caping yang diandaikan, lalu ulangi:
 *   1. ucapan yang semua tokohnya (pengucap + isi) sudah bertopi diperiksa;
 *      tidak cocok = jejak RUNTUH;
 *   2. cari ucapan (urut) yang tinggal SATU tokoh belum bertopi dan hanya
 *      satu topi yang membuatnya cocok; pasang topi itu.
 * Semua tokoh bertopi dan semua ucapan cocok = BERTAHAN; tidak ada langkah
 * yang dipaksa padahal masih ada caping kosong = MACET.
 */
export type JenisLangkah = 'isi' | 'pengucap' | 'runtuh'

export interface LangkahAndaikan {
  readonly jenis: JenisLangkah
  /** indeks ucapan penyebab */
  readonly ucapan: number
  /** pengucap ucapan penyebab */
  readonly pengucap: string
  /** tokoh yang dipasangi topi (isi/pengucap); untuk runtuh = pengucap */
  readonly tokoh: string
  /** topi tokoh itu sesudah langkah */
  readonly jujur: boolean
  /** topi pengucap saat langkah */
  readonly jujurPengucap: boolean
  /** nilai isi ucapan saat langkah */
  readonly nilai: boolean
}

export type StatusJejak = 'bertahan' | 'runtuh' | 'macet'

export interface HasilJejak {
  readonly langkah: readonly LangkahAndaikan[]
  readonly status: StatusJejak
  readonly topi: Readonly<Record<string, boolean>>
}

const tokohUcapan = (u: Ucapan): string[] => [...new Set([u.tokoh, ...atomDi(u.isi)])]

export function jejakAndaikan(t: TekaTeki, mulai: { readonly tokoh: string; readonly jujur: boolean }): HasilJejak {
  if (!t.tokoh.includes(mulai.tokoh)) throw new Error(`${t.id}: ${mulai.tokoh} bukan tokoh`)
  const topi: Record<string, boolean> = { [mulai.tokoh]: mulai.jujur }
  const langkah: LangkahAndaikan[] = []
  const diperiksa = new Set<number>()
  const ada = (x: string) => x in topi

  for (;;) {
    for (const [i, u] of t.ucapan.entries()) {
      if (diperiksa.has(i) || !tokohUcapan(u).every(ada)) continue
      diperiksa.add(i)
      if (!ucapanCocok(u, topi as Valuasi)) {
        const pengucap = topi[u.tokoh] as boolean
        langkah.push({ jenis: 'runtuh', ucapan: i, pengucap: u.tokoh, tokoh: u.tokoh, jujur: pengucap, jujurPengucap: pengucap, nilai: nilai(u.isi, topi) })
        return { langkah, status: 'runtuh', topi }
      }
    }
    if (t.tokoh.every(ada)) return { langkah, status: 'bertahan', topi }

    let maju = false
    for (const [i, u] of t.ucapan.entries()) {
      const belum = tokohUcapan(u).filter((x) => !ada(x))
      const x = belum[0]
      if (belum.length !== 1 || x === undefined) continue
      const bisa = [true, false].filter((h) => ucapanCocok(u, { ...topi, [x]: h }))
      if (bisa.length === 0) {
        // tak satu topi pun menolong: langsung runtuh (topi dicoba = Jujur, untuk teks)
        const v = { ...topi, [x]: true }
        langkah.push({ jenis: 'runtuh', ucapan: i, pengucap: u.tokoh, tokoh: u.tokoh, jujur: v[u.tokoh] as boolean, jujurPengucap: v[u.tokoh] as boolean, nilai: nilai(u.isi, v) })
        return { langkah, status: 'runtuh', topi }
      }
      if (bisa.length !== 1) continue
      topi[x] = bisa[0] as boolean
      langkah.push({ jenis: x === u.tokoh ? 'pengucap' : 'isi', ucapan: i, pengucap: u.tokoh, tokoh: x, jujur: topi[x] as boolean, jujurPengucap: topi[u.tokoh] as boolean, nilai: nilai(u.isi, topi) })
      maju = true
      break
    }
    if (!maju) return { langkah, status: 'macet', topi }
  }
}
