import { setara } from '../dunia.js'
import { atomDi, type Formula, type Valuasi } from '../formula.js'
import { parseFormula, type KodeGalat } from '../parser.js'

export type HasilTulisFormula =
  | { readonly benar: true; readonly formula: Formula }
  | { readonly benar: false; readonly galat: { readonly kode: KodeGalat | 'atom-asing'; readonly posisi: number; readonly atom?: string } }
  | { readonly benar: false; readonly formula: Formula; readonly penyangkal: Valuasi }

/** `tulis-formula`: parser SYM-L, atom harus dari daftar, lalu `setara()` (baris penyangkal sebagai umpan balik). */
export function periksaTulisFormula(sasaran: Formula, atom: readonly string[], teks: string): HasilTulisFormula {
  const p = parseFormula(teks)
  if (!p.ok) return { benar: false, galat: { kode: p.kode, posisi: p.posisi } }
  const asing = atomDi(p.formula).find((a) => !atom.includes(a))
  if (asing) return { benar: false, galat: { kode: 'atom-asing', posisi: Math.max(0, teks.indexOf(asing)), atom: asing } }
  const h = setara(p.formula, sasaran)
  return h.setara ? { benar: true, formula: p.formula } : { benar: false, formula: p.formula, penyangkal: h.penyangkal }
}
