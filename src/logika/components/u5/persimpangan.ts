import { atau, atom, dan, nilai, syss, tidak, type Formula, type Valuasi } from '../../lib/formula.js'
import { jawabYa } from '../../lib/periksa/susun-kalimat.js'

/**
 * Dunia persimpangan #30 (06 §0.3): dua atom, `jujur` (penjawab jujur) dan
 * `kiri` (desa di jalan kiri). Empat dunia, urutan baku (J,kiri),
 * (J,kanan), (P,kiri), (P,kanan). Jawaban "ya" ⇔ syss(jujur, Q)
 * (`jawabYa` fondasi). Aturan pakai: "ya" → ambil jalan kiri.
 */
export const RUANG_PERSIMPANGAN = ['jujur', 'kiri'] as const

export interface DuniaSimpang {
  readonly kunci: 'J-kiri' | 'J-kanan' | 'P-kiri' | 'P-kanan'
  readonly v: Valuasi
}

export const DUNIA_SIMPANG: readonly DuniaSimpang[] = [
  { kunci: 'J-kiri', v: { jujur: true, kiri: true } },
  { kunci: 'J-kanan', v: { jujur: true, kiri: false } },
  { kunci: 'P-kiri', v: { jujur: false, kiri: true } },
  { kunci: 'P-kanan', v: { jujur: false, kiri: false } },
]

export const J = atom('jujur')
export const KIRI = atom('kiri')

/** Pertanyaan peraga q1–q4. q4 ("kalau aku bertanya q1, apakah kamu menjawab ya?") = jawab-ya atas q1 = syss(jujur, kiri). */
export const PERTANYAAN_PERAGA = {
  q1: KIRI,
  q2: J,
  q3: syss(J, KIRI),
  q4: syss(J, KIRI),
} as const satisfies Record<string, Formula>

export type IdPertanyaan = keyof typeof PERTANYAAN_PERAGA

export interface IsiDunia {
  readonly kunci: DuniaSimpang['kunci']
  /** isi pertanyaan benar di dunia ini */
  readonly isi: boolean
  /** jawaban warga: ya? */
  readonly ya: boolean
  /** jawaban menunjuk benar menurut sasaran (ya ⇔ sasaran) */
  readonly tepat: boolean
}

/** Isi keempat dunia untuk pertanyaan q; sasaran bawaan "ya ⇔ desa di kiri". */
export function isiDunia(q: Formula, sasaran: Formula = KIRI): IsiDunia[] {
  return DUNIA_SIMPANG.map(({ kunci, v }) => {
    const ya = jawabYa(q, 'jujur', v)
    return { kunci, isi: nilai(q, v), ya, tepat: ya === nilai(sasaran, v) }
  })
}

export type Kategori = 'benar' | 'kebalikan' | 'tetap' | 'sebagian'

/**
 * Kategori umpan balik 06 #30 L1/L2: benar (4/4), tetap (jawaban sama di
 * keempat dunia), kebalikan (0/4: bekerja untuk sasaran kebalikannya),
 * sebagian (1–3 dari 4).
 */
export function kategori(q: Formula, sasaran: Formula): { readonly kategori: Kategori; readonly k: number } {
  const xs = isiDunia(q, sasaran)
  const k = xs.filter((x) => x.tepat).length
  if (k === 4) return { kategori: 'benar', k }
  if (xs.every((x) => x.ya === xs[0]?.ya)) return { kategori: 'tetap', k }
  if (k === 0) return { kategori: 'kebalikan', k }
  return { kategori: 'sebagian', k }
}

/** Ruang pertanyaan baku 06 §0.3: frasa, atau frasa + penghubung + frasa (frasa beda). 40 pertanyaan. */
export function ruangPertanyaan(): Formula[] {
  const frasa: Formula[] = [J, tidak(J), KIRI, tidak(KIRI)]
  return [...frasa, ...frasa.flatMap((a) => frasa.filter((b) => b !== a).flatMap((b) => [dan(a, b), atau(a, b), syss(a, b)]))]
}
