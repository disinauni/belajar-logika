import { useState } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { kalimatUbin, labelUbin, pertanyaan, ubinKeFormula, type HasilBaca, type KonteksKalimat, type Ubin } from '../../lib/kalimat.js'
import { TEKS_UMUM } from './teks.js'

/**
 * Penyusun Kalimat (L-18): ubin kosakata tertutup → `Formula` lewat
 * `kalimat.ts`. Ketuk ubin palet untuk menambah, ketuk ubin di untaian
 * untuk melepasnya (ketuk, bukan seret; keputusan prototipe P4). Setiap
 * perubahan langsung dikirim ke pemanggil (`onUbah`), supaya rak dunia di
 * sebelahnya bisa bergerak dalam <1 detik (01 #14).
 *
 * `mode: 'simbol'` memperlihatkan sisi balik ubin (#27): ¬ ∧ ∨ → ↔ dan
 * huruf awal nama. Sebelum #27 hanya mode 'kata' (02 §A9).
 */
export interface PenyusunKalimatProps {
  readonly palet: readonly Ubin[]
  readonly ctx: KonteksKalimat
  readonly lang: Lang
  readonly mode?: 'kata' | 'simbol'
  readonly onUbah?: (ubin: readonly Ubin[], hasil: HasilBaca) => void
  readonly awal?: readonly Ubin[]
  readonly maks?: number
  readonly nonaktif?: boolean
  /** 'pertanyaan' = pratinjau "Apakah …?" / "Is it true that …?" (#30) */
  readonly bentuk?: 'pernyataan' | 'pertanyaan'
  /** label kecil di bawah ubin tertentu (kosakata `keterangan`) */
  readonly keterangan?: Readonly<Partial<Record<Ubin['k'], string>>>
}

const kunciUbin = (u: Ubin) => ('id' in u ? `${u.k}:${u.id}` : u.k)

export function PenyusunKalimat({ palet, ctx, lang, mode = 'kata', onUbah, awal = [], maks = 14, nonaktif = false, bentuk = 'pernyataan', keterangan }: PenyusunKalimatProps) {
  const T = TEKS_UMUM[lang]
  const [untai, setUntai] = useState<readonly Ubin[]>(awal)
  const ubah = (baru: readonly Ubin[]) => {
    setUntai(baru)
    onUbah?.(baru, ubinKeFormula(baru, ctx))
  }
  const kalimat = ((): string | null => {
    if (bentuk === 'pernyataan') return kalimatUbin(untai, ctx, lang)
    const h = ubinKeFormula(untai, ctx)
    return h.ok ? pertanyaan(h.formula, ctx, lang) : null
  })()
  const ubinKelas = (aktif: boolean) =>
    `inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border-2 px-2.5 text-sm font-semibold transition active:scale-95 disabled:opacity-40 motion-reduce:transition-none ${
      aktif
        ? 'border-indigo-500 bg-indigo-50 text-indigo-900 dark:border-indigo-400 dark:bg-indigo-950 dark:text-indigo-100'
        : 'border-slate-300 bg-white text-slate-800 hover:border-indigo-400 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100'
    }`
  const label = (u: Ubin) => labelUbin(u, lang, mode, ctx) || '·'

  return (
    <div data-penyusun-kalimat data-mode={mode} className="space-y-2">
      <div>
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">{T.labelUntai}</p>
        <div
          data-untai
          className="flex min-h-14 flex-wrap items-center gap-1.5 rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 p-1.5 dark:border-slate-700 dark:bg-slate-900/50"
        >
          {untai.length === 0 && <span className="px-1 text-sm text-slate-500 dark:text-slate-400">{T.kalimatKosong}</span>}
          {untai.map((u, i) => (
            <button
              key={i}
              type="button"
              data-ubin-untai={kunciUbin(u)}
              disabled={nonaktif}
              aria-label={`${labelUbin(u, lang, 'kata', ctx)} (${T.hapus})`}
              onClick={() => ubah(untai.filter((_, j) => j !== i))}
              className={ubinKelas(true)}
            >
              {label(u)}
            </button>
          ))}
        </div>
        <p data-kalimat={kalimat ? 'lengkap' : 'belum'} aria-live="polite" className="mt-1 min-h-5 text-sm text-slate-700 dark:text-slate-300">
          {kalimat ? `“${kalimat}”` : untai.length ? T.kalimatBelum : ''}
        </p>
      </div>
      <div>
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">{T.labelPalet}</p>
        <div data-palet className="flex flex-wrap gap-1.5">
          {palet.map((u) => (
            <button
              key={kunciUbin(u)}
              type="button"
              data-ubin={kunciUbin(u)}
              disabled={nonaktif || untai.length >= maks}
              aria-label={labelUbin(u, lang, 'kata', ctx)}
              onClick={() => ubah([...untai, u])}
              className={ubinKelas(false)}
            >
              <span className="flex flex-col items-center leading-tight">
                {label(u)}
                {keterangan?.[u.k] && <span className="text-[10px] font-normal text-slate-600 dark:text-slate-400">{keterangan[u.k]}</span>}
              </span>
            </button>
          ))}
          <button type="button" data-aksi="hapus" disabled={nonaktif || untai.length === 0} aria-label={T.hapus} onClick={() => ubah(untai.slice(0, -1))} className={ubinKelas(false)}>
            ⌫
          </button>
          <button type="button" data-aksi="kosongkan" disabled={nonaktif || untai.length === 0} onClick={() => ubah([])} className={ubinKelas(false)}>
            {T.kosongkan}
          </button>
        </div>
      </div>
    </div>
  )
}
