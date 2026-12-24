import { useState, type ReactNode } from 'react'
import type { Lang } from '../lib/bahasa.js'
import type { Instrumen } from '../lib/latihan.js'
import { CocokExercise } from './CocokExercise.js'
import { IsianBesaran } from './IsianBesaran.js'
import { PilihanGandaExercise } from './PilihanGandaExercise.js'
import { RefleksiBebas } from './RefleksiBebas.js'
import { SesudahPeraga } from './SesudahPeraga.js'

/**
 * Runner latihan generik fisika. Urutan sama dengan *Exercise matematika
 * (dan nama data-section yang sama, supaya pola pemeriksa Playwright bisa
 * dipakai ulang):
 *   peraga -> "yang barusan terjadi" -> tahap 1 -> tahap 2 -> ... ->
 *   lencana Lengkap -> penjelasan.
 * Tahap berikut baru muncul setelah tahap sebelumnya benar/selesai, dan
 * tahap pertama baru muncul setelah peraga memanggil `onDicoba`.
 */
export interface LatihanBergerbangProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly tahap: readonly Instrumen[]
  readonly explanation?: string
  readonly sesudahPeraga?: readonly string[]
  readonly lang?: Lang
  /** Peraga panggung; latihan terkunci sampai `onDicoba` dipanggil. */
  readonly peraga?: (onDicoba: () => void) => ReactNode
  /** Renderer instrumen `khusus`, per id tahap. */
  readonly khusus?: Readonly<Record<string, (onSelesai: () => void) => ReactNode>>
}

export function LatihanBergerbang({ id, title, description, tahap, explanation, sesudahPeraga, lang = 'id', peraga, khusus }: LatihanBergerbangProps) {
  const [dicoba, setDicoba] = useState(peraga === undefined)
  const [selesai, setSelesai] = useState(0)
  const [lihatPenjelasan, setLihatPenjelasan] = useState(false)
  const lengkap = dicoba && selesai >= tahap.length
  const label = 'mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400'

  const maju = (i: number) => () => setSelesai((s) => Math.max(s, i + 1))

  const render = (t: Instrumen, i: number): ReactNode => {
    switch (t.kind) {
      case 'pg':
        return <PilihanGandaExercise prompt={t.prompt} opsi={t.opsi} onBenar={maju(i)} lang={lang} />
      case 'num-satuan':
        return <IsianBesaran prompt={t.prompt} soal={t.soal} onBenar={maju(i)} lang={lang} {...(t.placeholder ? { placeholder: t.placeholder } : {})} />
      case 'cocok':
        return <CocokExercise prompt={t.prompt} butir={t.butir} golongan={t.golongan} onBenar={maju(i)} lang={lang} />
      case 'bebas':
        return <RefleksiBebas prompt={t.prompt} onSelesai={maju(i)} lang={lang} />
      case 'khusus': {
        const r = khusus?.[t.id]
        if (!r) throw new Error(`Instrumen khusus "${t.id}" tidak punya renderer`)
        return r(maju(i))
      }
    }
  }

  return (
    <div className="my-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900" data-exercise-id={id}>
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{description}</p>
        </div>
        {lengkap && (
          <span role="status" className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
            {lang === 'id' ? 'Lengkap' : 'Complete'}
          </span>
        )}
      </div>

      {peraga && (
        <div data-section="peraga">
          {peraga(() => setDicoba(true))}
          {dicoba && sesudahPeraga && sesudahPeraga.length > 0 && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
        </div>
      )}

      {dicoba &&
        tahap.map((t, i) =>
          i <= selesai ? (
            <div key={t.id} data-section={t.kind} data-tahap={t.id} className="mt-4">
              <div className={label}>{t.judul}</div>
              {render(t, i)}
            </div>
          ) : null,
        )}

      {lengkap && explanation && (
        <div data-section="explanation" className="mt-3">
          {!lihatPenjelasan ? (
            <button type="button" onClick={() => setLihatPenjelasan(true)} className="text-sm text-slate-600 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
              {lang === 'id' ? 'Lihat Penjelasan' : 'Show Explanation'}
            </button>
          ) : (
            <div role="note" className="rounded border border-blue-200 bg-blue-50 px-3 py-2 text-sm text-blue-800 dark:border-blue-800 dark:bg-blue-900/20 dark:text-blue-200">
              {explanation}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
