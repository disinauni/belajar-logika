import type { Lang } from '../../../inti/lib/bahasa.js'
import { isi } from '../bersama/teks.js'
import { namaP, TEKS_U3 } from './teks-u3.js'

/**
 * Kartu petunjuk bernomor (P1, P2, …) Unit 3. Keadaan dibawa teks dan
 * bentuk, bukan warna saja (03 L5): dilanggar = garis putus + ✗ + kata
 * "dilanggar" untuk pembaca layar; dilepas = ✓ kecil; nanti = redup +
 * label "nanti".
 */
export type StatusPetunjuk = 'biasa' | 'dilanggar' | 'nanti' | 'dilepas' | 'siap'

export function KartuPetunjuk({
  indeks,
  teks,
  status,
  lang,
  onKetuk,
  nonaktif = false,
}: {
  readonly indeks: number
  readonly teks: string
  readonly status: StatusPetunjuk
  readonly lang: Lang
  readonly onKetuk?: () => void
  readonly nonaktif?: boolean
}) {
  const T = TEKS_U3[lang]
  const p = namaP(indeks)
  const gaya =
    status === 'dilanggar'
      ? 'border-dashed border-amber-500 bg-amber-50 text-amber-950 dark:border-amber-400 dark:bg-amber-900/30 dark:text-amber-100'
      : status === 'dilepas'
        ? 'border-emerald-300 bg-emerald-50/60 text-slate-700 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-slate-300'
        : status === 'nanti'
          ? 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500'
          : status === 'siap'
            ? 'border-indigo-400 bg-white text-slate-800 shadow-sm hover:border-indigo-600 dark:border-indigo-500 dark:bg-slate-900 dark:text-slate-100'
            : 'border-slate-300 bg-white text-slate-800 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100'
  const isiKartu = (
    <>
      <span className="mr-1.5 inline-flex h-6 min-w-7 shrink-0 items-center justify-center rounded bg-slate-800 px-1 text-xs font-bold text-white dark:bg-slate-200 dark:text-slate-900">{p}</span>
      <span className="min-w-0 flex-1">{teks}</span>
      {status === 'dilanggar' && (
        <span className="ml-1 shrink-0 font-bold" aria-hidden="true">
          ✗
        </span>
      )}
      {status === 'dilepas' && (
        <span className="ml-1 shrink-0 text-emerald-700 dark:text-emerald-300" aria-hidden="true">
          ✓
        </span>
      )}
      {status === 'nanti' && <span className="ml-1 shrink-0 text-[11px] italic">{T.nanti}</span>}
      <span className="sr-only">
        {' '}
        ({status === 'dilanggar' ? T.dilanggar : status === 'dilepas' ? T.sudahDilepas : status === 'nanti' ? T.nanti : T.tidakDilanggar})
      </span>
    </>
  )
  const kelas = `flex w-full items-start rounded-lg border-2 px-2 py-1.5 text-left text-sm leading-snug transition-colors duration-300 motion-reduce:transition-none ${gaya}`
  if (onKetuk)
    return (
      <button
        type="button"
        data-petunjuk={p}
        data-dilanggar={status === 'dilanggar' ? 'ya' : 'tidak'}
        data-aktif={status === 'siap' ? 'ya' : 'tidak'}
        data-dilepas={status === 'dilepas' ? 'ya' : 'tidak'}
        aria-label={`${isi(T.lepaskan, { p })}: ${teks}`}
        disabled={nonaktif || status !== 'siap'}
        onClick={onKetuk}
        className={`${kelas} min-h-11 disabled:cursor-default`}
      >
        {isiKartu}
      </button>
    )
  return (
    <div data-petunjuk={p} data-dilanggar={status === 'dilanggar' ? 'ya' : 'tidak'} data-dilepas={status === 'dilepas' ? 'ya' : 'tidak'} className={kelas}>
      {isiKartu}
    </div>
  )
}
