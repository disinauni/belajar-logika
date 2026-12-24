import type { Lang } from '../../../inti/lib/bahasa.js'
import { isi } from '../bersama/teks.js'
import { labelVonis, TEKS_U5, type Vonis3 } from './teks.js'

/**
 * Penghitung dunia + keranjang vonis mini (L-08 versi kecil, 06 §0.5):
 * tiga keranjang berlabel, yang aktif ditebalkan dan bertanda ●. Makna
 * dibawa teks (bukan warna saja, 03 L5). `n === null` = belum dibuka.
 */
export function KeranjangVonis({ n, lang, label }: { readonly n: number | null; readonly lang: Lang; readonly label?: string }) {
  const T = TEKS_U5[lang]
  const v: Vonis3 | null = n === null ? null : n === 0 ? 'nol' : n === 1 ? 'tunggal' : 'banyak'
  return (
    <div
      data-penghitung
      {...(n !== null && v ? { 'data-sisa': n, 'data-vonis': v } : {})}
      className="flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-900"
    >
      <span className="text-sm font-semibold tabular-nums text-slate-900 dark:text-white">{n === null ? (label ?? isi(T.sisa, { n: '?' })) : isi(T.sisa, { n })}</span>
      <span className="flex flex-wrap gap-1.5" aria-hidden={n === null}>
        {(['nol', 'banyak', 'tunggal'] as const).map((k) => {
          const aktif = k === v
          return (
            <span
              key={k}
              data-keranjang={k}
              data-aktif={aktif ? 'ya' : undefined}
              className={`inline-flex items-center gap-1 rounded-b-xl rounded-t-sm border-2 px-2 py-0.5 text-xs transition-colors duration-300 motion-reduce:transition-none ${
                aktif
                  ? k === 'tunggal'
                    ? 'border-emerald-600 bg-emerald-50 font-bold text-emerald-900 dark:border-emerald-400 dark:bg-emerald-900/30 dark:text-emerald-100'
                    : 'border-amber-600 bg-amber-50 font-bold text-amber-900 dark:border-amber-400 dark:bg-amber-900/30 dark:text-amber-100'
                  : 'border-slate-300 text-slate-500 dark:border-slate-700 dark:text-slate-400'
              }`}
            >
              {aktif && <span aria-hidden="true">●</span>}
              {labelVonis(lang, k)}
            </span>
          )
        })}
      </span>
    </div>
  )
}
