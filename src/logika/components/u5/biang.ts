import type { Lang } from '../../../inti/lib/bahasa.js'
import { periksaPilihBiang, sasaranPilihBiang } from '../../lib/periksa/pilih-biang.js'
import { duniaLolos, type TekaTeki } from '../../lib/pulau.js'
import { namaTokoh } from '../../lib/tokoh.js'
import { isi } from '../bersama/teks.js'
import { labelVonis, TEKS_U5, vonisDari } from './teks.js'

/** Banyak dunia bila ucapan ke-i dihapus sendirian (dibungkam #32, dimatikan #33). */
export const tanpaUcapan = (t: TekaTeki, i: number): number => duniaLolos({ ...t, id: `${t.id}#tanpa-${i}`, ucapan: t.ucapan.filter((_, k) => k !== i) }).length

/** Banyak dunia bila himpunan ucapan (indeks) dihapus sekaligus. */
export const tanpaUcapanSekaligus = (t: TekaTeki, hapus: ReadonlySet<number>): number =>
  duniaLolos({ ...t, id: `${t.id}#tanpa-${[...hapus].sort().join('-')}`, ucapan: t.ucapan.filter((_, k) => !hapus.has(k)) }).length

export interface TeksPilihBiang {
  readonly umpanBalik?: Readonly<Record<string, string>>
  readonly pesanBenar?: string
}

/**
 * Penilaian + umpan balik `pilih-biang` (fungsi murni, diuji). Urutan:
 * benar → pesanBenar; memilih kosong padahal ada sasaran → `kosong`;
 * ada tanda salah → kunci tokoh pertama yang salah, lalu `salah`, lalu
 * bawaan mesin; selebihnya (benar sebagian) → `kurang`.
 */
export function nilaiPilihBiang(t: TekaTeki, mode: 'biang' | 'berlebih', pilihan: ReadonlySet<number>, kosong: boolean, teks: TeksPilihBiang, lang: Lang): { benar: boolean; pesan: string } {
  const T = TEKS_U5[lang]
  const sasaran = sasaranPilihBiang(t, mode)
  const benar = kosong ? sasaran.length === 0 : periksaPilihBiang(t, mode, pilihan)
  if (benar) return { benar, pesan: teks.pesanBenar ?? T.benarBiang }
  if (kosong) return { benar, pesan: teks.umpanBalik?.kosong ?? T.kurangBiang }
  const salah = [...pilihan].sort((a, b) => a - b).find((i) => !sasaran.includes(i))
  if (salah !== undefined) {
    const x = t.ucapan[salah]?.tokoh ?? ''
    const n = tanpaUcapan(t, salah)
    const bawaan = mode === 'biang' ? T.salahBiang : T.salahBerlebih
    return { benar, pesan: isi(teks.umpanBalik?.[x] ?? teks.umpanBalik?.salah ?? bawaan, { nama: namaTokoh(x), n, vonis: labelVonis(lang, vonisDari(n)) }) }
  }
  return { benar, pesan: teks.umpanBalik?.kurang ?? T.kurangBiang }
}
