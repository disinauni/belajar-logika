import { useEffect, useRef } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { namaTokoh } from '../../lib/tokoh.js'
import { bolehGerak, getar } from '../bersama/gerak.js'
import { isi } from '../bersama/teks.js'
import { IkonBenda } from './gambar.js'
import { kunciSel, type IsiSel } from './kisi-bantu.js'
import { TEKS_U3 } from './teks-u3.js'

/**
 * L-14 `KisiSilang`: kisi n×n orang × benda, sel ✓/✗ (tinta) atau
 * bergaris putus (pensil andaikan, #18). Sel ≥44 px. Tanda dibawa simbol
 * DAN bentuk (✓/✗, garis putus + ✎ untuk pensil), bukan warna saja.
 * Sel yang baru terisi "mendarat" (skala 1,6 → 1, 300 ms; dilewati bila
 * reduced-motion). Baris yang `sorot` berpendar; baris `runtuh` bergetar
 * dan bergaris tebal (pengganti getar saat reduced-motion, 05 #18).
 */
export interface KisiSilangProps {
  readonly orang: readonly string[]
  readonly benda: readonly string[]
  readonly label: (benda: string) => string
  readonly isiSel: Readonly<Record<string, IsiSel>>
  readonly lang: Lang
  readonly onKetuk?: (orang: string, benda: string) => void
  readonly nonaktif?: boolean
  readonly sorotBaris?: string | null
  readonly sorotKolom?: string | null
  readonly runtuhBaris?: string | null
}

function Sel({ isi: s, label, onKetuk, nonaktif, sorot, k }: { isi: IsiSel; label: string; onKetuk?: (() => void) | undefined; nonaktif: boolean; sorot: boolean; k: string }) {
  const ref = useRef<HTMLElement>(null)
  const awal = useRef(true)
  useEffect(() => {
    if (awal.current) {
      awal.current = false
      return
    }
    const el = ref.current
    if (s === 'kosong' || !el || !bolehGerak() || typeof el.animate !== 'function') return
    el.animate([{ transform: 'scale(1.6)', opacity: 0.3 }, { transform: 'scale(1)', opacity: 1 }], { duration: 300, easing: 'ease-out' })
  }, [s])
  const pensil = s.startsWith('pensil')
  const tanda = s === 'centang' || s === 'pensil-centang' ? '✓' : s === 'silang' || s === 'pensil-silang' ? '✗' : ''
  const gaya =
    s === 'centang'
      ? 'border-emerald-600 bg-emerald-100 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-900/50 dark:text-emerald-100'
      : s === 'silang'
        ? 'border-slate-300 bg-slate-100 text-slate-600 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300'
        : pensil
          ? 'border-dashed border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-400 dark:bg-indigo-950 dark:text-indigo-200'
          : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900'
  const kelas = `relative flex h-11 w-11 items-center justify-center rounded-md border-2 text-lg font-bold transition-colors duration-300 motion-reduce:transition-none ${gaya} ${sorot ? 'ring-2 ring-amber-400' : ''}`
  const isiSel = (
    <>
      <span ref={ref as React.RefObject<HTMLSpanElement>} aria-hidden="true">
        {tanda}
      </span>
      {pensil && (
        <span aria-hidden="true" className="absolute right-0.5 top-0 text-[9px] font-normal">
          ✎
        </span>
      )}
    </>
  )
  if (onKetuk)
    return (
      <button type="button" data-sel={k} data-isi={s} aria-label={label} disabled={nonaktif} onClick={onKetuk} className={`${kelas} hover:border-indigo-400 disabled:cursor-default`}>
        {isiSel}
      </button>
    )
  return (
    <div role="img" data-sel={k} data-isi={s} aria-label={label} className={kelas}>
      {isiSel}
    </div>
  )
}

export function KisiSilang({ orang, benda, label, isiSel, lang, onKetuk, nonaktif = false, sorotBaris, sorotKolom, runtuhBaris }: KisiSilangProps) {
  const T = TEKS_U3[lang]
  const barisRef = useRef<Record<string, HTMLDivElement | null>>({})
  useEffect(() => {
    if (runtuhBaris) getar(barisRef.current[runtuhBaris] ?? null)
  }, [runtuhBaris])
  const kata = (s: IsiSel) => (s === 'centang' ? T.pasti : s === 'silang' ? T.bukan : s === 'pensil-centang' ? T.pensilPasti : s === 'pensil-silang' ? T.pensilBukan : T.kosong)
  return (
    <div data-kisi-silang className="max-w-full">
      <div className="grid items-end gap-0.5" style={{ gridTemplateColumns: `minmax(2.25rem, 1fr) repeat(${benda.length}, 2.75rem)` }}>
        <span />
        {benda.map((b) => (
          <span key={b} className={`flex flex-col items-center gap-0.5 rounded px-0.5 pb-0.5 ${sorotKolom === b ? 'bg-amber-100 dark:bg-amber-900/40' : ''}`}>
            <IkonBenda id={b} ukuran={20} />
            <span className={`w-full break-words text-center ${label(b).length > 8 ? 'text-[9px] tracking-tight' : 'text-[10px]'} font-medium leading-tight text-slate-700 [hyphens:auto] dark:text-slate-300`}>{label(b)}</span>
          </span>
        ))}
      </div>
      {orang.map((o) => (
        <div
          key={o}
          ref={(el) => {
            barisRef.current[o] = el
          }}
          data-baris={o}
          data-runtuh={runtuhBaris === o ? 'ya' : undefined}
          className={`mt-0.5 grid items-center gap-0.5 rounded-md transition-colors duration-300 motion-reduce:transition-none ${sorotBaris === o ? 'bg-amber-100 dark:bg-amber-900/40' : ''} ${
            runtuhBaris === o ? 'outline outline-[3px] outline-amber-600 dark:outline-amber-400' : ''
          }`}
          style={{ gridTemplateColumns: `minmax(2.25rem, 1fr) repeat(${benda.length}, 2.75rem)` }}
        >
          <span className="truncate pr-0.5 text-xs font-semibold text-slate-800 dark:text-slate-100" title={namaTokoh(o)}>
            {namaTokoh(o)}
          </span>
          {benda.map((b) => {
            const k = kunciSel(o, b)
            const s = isiSel[k] ?? 'kosong'
            const lbl = isi(onKetuk ? T.labelSel : T.labelSelDiam, { orang: namaTokoh(o), benda: label(b), isi: kata(s) })
            return <Sel key={b} k={`${o}-${b}`} isi={s} label={lbl} onKetuk={onKetuk ? () => onKetuk(o, b) : undefined} nonaktif={nonaktif} sorot={sorotKolom === b && s === 'kosong'} />
          })}
        </div>
      ))}
    </div>
  )
}
