import { vonis, type Vonis } from '../bengkel.js'
import type { TekaTeki } from '../pulau.js'

export interface HasilRancang {
  readonly vonis: Vonis
  readonly cukupTokoh: boolean
  /** Lencana "Lengkap": tepat satu + cukup tokoh (01 #34). "rapi" lencana tambahan bila tidak diwajibkan. */
  readonly lulus: boolean
}

export function periksaRancang(syarat: { readonly minTokoh: number; readonly rapi?: boolean }, t: TekaTeki): HasilRancang {
  const v = vonis(t)
  const cukupTokoh = t.tokoh.length >= syarat.minTokoh
  return { vonis: v, cukupTokoh, lulus: v.status === 'tunggal' && cukupTokoh && (!syarat.rapi || v.rapi) }
}
