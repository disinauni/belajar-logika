import type { ReactNode } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import type { Valuasi } from '../../lib/formula.js'
import { IsiKartuPulau } from '../bersama/KartuPulau.js'

/**
 * L-16 `RakPelaku` mode berlapis (#20, #21): satu kolom per fakta (pelaku
 * atau susunan kisi), masing-masing berisi strip kartu mini topi dengan
 * urutan baku. Kartu mini hanya tampilan (boleh <44 px, L7). Kartu yang
 * jatuh dicoret, mengecil, dan meredup (bentuk + simbol, bukan warna saja);
 * kolom yang kosong diberi label `labelMustahil`.
 */
export interface KolomLapis {
  readonly id: string
  readonly judul: ReactNode
  readonly topi: readonly Valuasi[]
  readonly hidup: readonly boolean[]
}

export function RakBerlapis({ kolom, tokoh, lang, labelMustahil, seragam = false, kolomMin = '4.5rem' }: { readonly kolom: readonly KolomLapis[]; readonly tokoh: readonly string[]; readonly lang: Lang; readonly labelMustahil: string; readonly seragam?: boolean; readonly kolomMin?: string }) {
  return (
    <div data-rak-berlapis className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(${kolomMin}, 1fr))` }}>
      {kolom.map((c) => {
        const sisa = c.hidup.filter(Boolean).length
        return (
          <div
            key={c.id}
            data-kolom={c.id}
            data-sisa-kolom={sisa}
            className={`rounded-lg border p-1 transition motion-reduce:transition-none ${seragam ? 'ring-2 ring-sky-400 ring-offset-1 dark:ring-offset-slate-900' : ''} ${
              sisa === 0 ? 'border-dashed border-slate-300 opacity-60 dark:border-slate-700' : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900'
            }`}
          >
            <div className="mb-1 text-center text-[11px] font-semibold leading-tight text-slate-800 dark:text-slate-100">{c.judul}</div>
            <div className="grid justify-items-center gap-0.5">
              {c.topi.map((v, i) => {
                const h = c.hidup[i] ?? false
                return (
                  <span
                    key={i}
                    data-mini={h ? 'hidup' : 'jatuh'}
                    className={`relative rounded border px-1 py-0.5 transition-all duration-500 motion-reduce:transition-none ${
                      h ? 'border-slate-300 bg-slate-50 dark:border-slate-600 dark:bg-slate-800' : 'translate-y-0.5 scale-75 border-transparent opacity-25'
                    }`}
                  >
                    <IsiKartuPulau tokoh={tokoh} v={v} ukuran="mini" lang={lang} />
                    {!h && <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center text-xs font-black text-slate-700 dark:text-slate-200">✕</span>}
                  </span>
                )
              })}
            </div>
            {sisa === 0 && <p className="mt-1 text-center text-[10px] italic leading-tight text-slate-600 dark:text-slate-400">{labelMustahil}</p>}
          </div>
        )
      })}
    </div>
  )
}
