/**
 * `Terjemahan<T>` versi logika (02 §E.2). Inti (`src/inti/lib/bahasa.ts`)
 * adalah salinan utuh fisika dan TIDAK disunting (keputusan pemimpin
 * 01 §11 butir 7), jadi kunci tetap khas logika dinyatakan di sini.
 *
 * Kunci tetap wajib LITERAL dan identik di ID dan EN: data mesin
 * (formula, id teka-teki, sasaran, ubin) tidak boleh berubah karena
 * terjemahan. Tes konten membandingkan semua kunci ini antarbahasa.
 */
export const KUNCI_TETAP_LOGIKA = [
  // dari inti fisika
  'kind',
  'id',
  'node',
  'miskonsepsi',
  'benar',
  'kunci',
  'tokoh',
  // logika (02 §E.2)
  'tekaTeki',
  'kisi',
  'kasus',
  'ruang',
  'sasaran',
  'formula',
  'keping',
  'mode',
  'syarat',
  'urutan',
  'href',
  // tambahan fondasi: data kalimat
  'ubin',
  'pengucap',
  'atomLain',
  'atom',
  'kosakata',
  'penjawab',
  'petunjukKisi',
  'aturan',
  'pasanganKursi',
  'orang',
  'fakta',
] as const

export type KunciTetapLogika = (typeof KUNCI_TETAP_LOGIKA)[number]

export type TerjemahanLogika<T> = T extends string
  ? string
  : T extends readonly unknown[]
    ? { readonly [K in keyof T]: TerjemahanLogika<T[K]> }
    : T extends object
      ? { readonly [K in keyof T]: K extends KunciTetapLogika ? T[K] : TerjemahanLogika<T[K]> }
      : T
