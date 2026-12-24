import { useEffect, useRef, type RefObject } from 'react'
import { getar, letup } from './gerak.js'

/**
 * Gelembung ucapan (L-01, 03 L3). Tiga keadaan periksa: netral (abu-abu,
 * garis putus), cocok (✓), tidak cocok (✗), plus `bungkam` (dicoret dan
 * meredup, tidak dihapus) dan `sorot` (ucapan yang sedang dilepas).
 * `denyut` dinaikkan pemanggil tiap kali susunan berubah, supaya
 * gelembung yang tetap merah tetap bergetar lagi.
 */
export type StatusGelembung = 'netral' | 'cocok' | 'tidak'

export interface GelembungProps {
  readonly teks: string
  readonly status: StatusGelembung
  readonly denyut: number
  readonly labelStatus: string
  readonly bungkam?: boolean
  readonly sorot?: boolean
  readonly onKetuk?: () => void
  readonly labelKetuk?: string
}

export function Gelembung({ teks, status, denyut, labelStatus, bungkam = false, sorot = false, onKetuk, labelKetuk }: GelembungProps) {
  const ref = useRef<HTMLElement>(null)
  const pertama = useRef(true)
  useEffect(() => {
    if (pertama.current) {
      pertama.current = false
      return
    }
    if (status === 'tidak') getar(ref.current)
    else if (status === 'cocok') letup(ref.current)
  }, [denyut, status])

  const warna = bungkam
    ? 'border-dashed border-slate-300 bg-slate-50 text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-500'
    : status === 'cocok'
      ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-900/30 dark:text-emerald-100'
      : status === 'tidak'
        ? 'border-red-600 bg-red-50 text-red-900 dark:border-red-400 dark:bg-red-900/30 dark:text-red-100'
        : 'border-dashed border-slate-400 bg-white text-slate-800 dark:border-slate-500 dark:bg-slate-900 dark:text-slate-100'
  const ikon = bungkam ? '' : status === 'cocok' ? '✓' : status === 'tidak' ? '✗' : ''
  const kelas = `relative block w-full rounded-2xl border-2 px-2.5 py-1.5 text-left text-sm leading-snug transition-colors duration-300 motion-reduce:transition-none ${warna} ${
    sorot ? 'ring-2 ring-indigo-400 ring-offset-1 dark:ring-offset-slate-950' : ''
  }`
  const isiGelembung = (
    <>
      <span className={bungkam ? 'line-through' : undefined}>“{teks}”</span>
      {ikon && (
        <span className="ml-1 font-bold" aria-hidden="true">
          {ikon}
        </span>
      )}
      <span className="sr-only"> ({labelStatus})</span>
      <span aria-hidden="true" className={`absolute -bottom-2 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b-2 border-r-2 ${warna}`} />
    </>
  )
  if (onKetuk)
    return (
      <button
        ref={ref as RefObject<HTMLButtonElement>}
        type="button"
        data-gelembung={status}
        data-bungkam={bungkam ? '' : undefined}
        aria-pressed={bungkam}
        aria-label={labelKetuk}
        onClick={onKetuk}
        className={`${kelas} min-h-11`}
      >
        {isiGelembung}
      </button>
    )
  return (
    <div ref={ref as RefObject<HTMLDivElement>} data-gelembung={status} data-bungkam={bungkam ? '' : undefined} className={kelas}>
      {isiGelembung}
    </div>
  )
}
