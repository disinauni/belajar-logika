import { useEffect, useRef } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import type { Kasus } from '../../lib/ruang-dunia.js'
import { namaTokoh } from '../../lib/tokoh.js'
import { bolehGerak } from '../bersama/gerak.js'
import { isi } from '../bersama/teks.js'
import { Orang } from './gambar.js'
import { benarPerUcapan } from './pelaku-bantu.js'
import { TEKS_U3 } from './teks-u3.js'

/**
 * L-16 `RakPelaku` (satu lapis, #19): satu kartu dunia per tersangka
 * ("Kalau X pelakunya"). Kartu terbuka menampilkan setiap pengucap dengan
 * ✓ (isinya benar di dunia itu) atau ✗ bergaris (tidak benar), plus
 * lencana "yang berkata benar: n". Isi kartu tidak ada di DOM sebelum
 * dibuka. Kartu yang `jatuh` miring dan meredup (L4); makna dibawa simbol
 * dan teks, bukan warna saja.
 */
export interface RakPelakuProps {
  readonly kasus: Kasus
  readonly lang: Lang
  readonly terbuka: readonly string[]
  readonly onBuka?: (x: string) => void
  readonly jatuh?: readonly string[]
  readonly pilihan?: string | null
  readonly onPilih?: (x: string) => void
  readonly nonaktif?: boolean
  /** penanda pelaku (remah kue) di kartu ini */
  readonly tanda?: string | null
}

function Remah() {
  return (
    <svg viewBox="0 0 28 16" width="28" height="16" aria-hidden="true">
      <ellipse cx="14" cy="10" rx="13" ry="5" fill="#e2e8f0" stroke="#94a3b8" />
      <circle cx="9" cy="9" r="1.6" fill="#b45309" />
      <circle cx="15" cy="8" r="1.2" fill="#92400e" />
      <circle cx="19" cy="10" r="1.5" fill="#b45309" />
    </svg>
  )
}

function Kartu({ x, p }: { readonly x: string; readonly p: RakPelakuProps }) {
  const T = TEKS_U3[p.lang]
  const buka = p.terbuka.includes(x)
  const jatuh = p.jatuh?.includes(x) ?? false
  const dipilih = p.pilihan === x
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!jatuh || !el || !bolehGerak() || typeof el.animate !== 'function') return
    el.animate([{ transform: 'none' }, { transform: 'translateY(6px) rotate(-3deg)' }], { duration: 500, easing: 'ease-in', fill: 'forwards' })
  }, [jatuh])
  const benar = buka ? benarPerUcapan(p.kasus, x) : []
  const n = benar.filter(Boolean).length
  return (
    <div
      ref={ref}
      data-tersangka={x}
      data-terbuka={buka ? 'ya' : 'tidak'}
      data-jatuh={jatuh ? 'ya' : 'tidak'}
      {...(buka ? { 'data-benar': n } : {})}
      className={`rounded-xl border-2 p-2 transition motion-reduce:transition-none ${jatuh ? 'border-dashed border-slate-300 opacity-50 dark:border-slate-700' : dipilih ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/50' : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900'}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
          {isi(T.kalauPelaku, { nama: namaTokoh(x) })}
          {p.tanda === x && <Remah />}
        </span>
        <span className="flex gap-1.5">
          {!buka && p.onBuka && (
            <button
              type="button"
              data-aksi="buka"
              disabled={p.nonaktif}
              onClick={() => p.onBuka?.(x)}
              className="inline-flex min-h-11 items-center rounded-lg border-2 border-slate-400 bg-slate-50 px-3 text-sm font-semibold text-slate-800 hover:border-indigo-500 disabled:opacity-40 dark:border-slate-500 dark:bg-slate-800 dark:text-slate-100"
            >
              {T.bukaKartu}
            </button>
          )}
          {p.onPilih && (
            <button
              type="button"
              data-pilih={x}
              aria-pressed={dipilih}
              disabled={p.nonaktif}
              onClick={() => p.onPilih?.(x)}
              className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border-2 px-3 text-sm font-semibold disabled:opacity-60 ${
                dipilih ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-indigo-300 bg-white text-indigo-800 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200'
              }`}
            >
              {dipilih ? '● ' : '○ '}
              {namaTokoh(x)}
            </button>
          )}
        </span>
      </div>
      {buka && (
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
          {p.kasus.ucapan.map((u, i) => (
            <span
              key={i}
              data-ucapan-benar={benar[i] ? 'ya' : 'tidak'}
              className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium ${
                benar[i]
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-400 dark:bg-emerald-900/30 dark:text-emerald-100'
                  : 'border-dashed border-rose-400 bg-[repeating-linear-gradient(135deg,transparent_0_4px,rgba(244,63,94,.12)_4px_6px)] text-rose-900 dark:border-rose-500 dark:text-rose-100'
              }`}
            >
              {namaTokoh(u.tokoh)} {benar[i] ? '✓' : '✗'}
            </span>
          ))}
          <span data-lencana className="ml-auto rounded-md bg-slate-800 px-2 py-0.5 text-xs font-bold text-white dark:bg-slate-200 dark:text-slate-900">
            {isi(T.yangBenar, { n })}
          </span>
        </div>
      )}
    </div>
  )
}

export function RakPelaku(p: RakPelakuProps) {
  return (
    <div data-rak-pelaku className="grid gap-1.5">
      {(p.kasus.tersangka ?? []).map((x) => (
        <Kartu key={x} x={x} p={p} />
      ))}
    </div>
  )
}

/** Deretan pengucap dengan gelembung ucapannya (tanpa caping, #19). */
export function DeretUcapan({ kasus, ucapan }: { readonly kasus: Kasus; readonly ucapan: Readonly<Record<string, string>> }) {
  return (
    <ul data-deret-ucapan className="grid gap-1.5">
      {kasus.ucapan.map((u) => (
        <li key={u.tokoh} className="flex items-center gap-2">
          <span className="flex w-14 shrink-0 flex-col items-center">
            <Orang id={u.tokoh} ukuran={30} />
            <span className="text-[11px] font-semibold text-slate-800 dark:text-slate-100">{namaTokoh(u.tokoh)}</span>
          </span>
          <span className="relative rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100">
            “{ucapan[u.tokoh] ?? ''}”
          </span>
        </li>
      ))}
    </ul>
  )
}
