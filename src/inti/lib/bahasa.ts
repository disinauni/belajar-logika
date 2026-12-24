/**
 * Fondasi dua bahasa (id/en), disalin dari peraga-daftar-diskret dengan
 * satu perubahan: kunci teknis (`KunciTetap`) tetap LITERAL di terjemahan.
 *
 * Di matematika, `Terjemahan<T>` mengubah setiap string menjadi `string`,
 * termasuk tag seperti `kind: 'num-satuan'`, sehingga union instrumen
 * kehilangan diskriminannya di EN, dan satuan kunci bisa diam-diam diganti.
 * Di sini id, kind, satuan, dan miskonsepsi wajib identik di semua bahasa;
 * atribut data selalu berasal dari kunci tetap, tidak pernah dari teks
 * (jebakan C35 matematika).
 *
 * Aturan lain tetap: bilangan, boolean, panjang tuple, dan kunci objek
 * harus sama persis.
 */
export type Lang = 'id' | 'en'

export const SEMUA_LANG: readonly Lang[] = ['id', 'en']

type KunciTetap = 'kind' | 'id' | 'node' | 'satuan' | 'satuanDiterima' | 'modeSatuan' | 'miskonsepsi' | 'benar' | 'kunci' | 'tokoh'

export type Terjemahan<T> = T extends string
  ? string
  : T extends readonly unknown[]
    ? { readonly [K in keyof T]: Terjemahan<T[K]> }
    : T extends object
      ? { readonly [K in keyof T]: K extends KunciTetap ? T[K] : Terjemahan<T[K]> }
      : T

export const bacaLang = (nilai: string | null | undefined): Lang => (nilai === 'en' ? 'en' : 'id')
