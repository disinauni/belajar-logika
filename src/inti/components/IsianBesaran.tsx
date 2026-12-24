import { useState } from 'react'
import type { Lang } from '../lib/bahasa.js'
import { periksaBesaran, type SoalBesaran, type Vonis } from '../lib/besaran/periksa.js'
import { pesanVonis } from '../lib/besaran/pesan.js'

/**
 * Instrumen NUM+sat (dipecah dari input-numerik-satuan/NumericUnitExercise,
 * issue #102): hanya kotak isian + vonis, tanpa judul/petunjuk/penjelasan
 * -- itu urusan LatihanBergerbang.
 *
 * Status `klarifikasi` tampil sebagai tombol "Ya, maksudku ..." yang
 * memeriksa ulang masukan pengganti dan TIDAK menambah hitungan percobaan.
 * autoCapitalize="off" penting di HP: huruf pertama yang otomatis kapital
 * mengubah m (meter) menjadi M (mega).
 */
export interface IsianBesaranProps {
  readonly prompt: string
  readonly soal: SoalBesaran
  readonly placeholder?: string
  readonly onBenar?: () => void
  readonly lang?: Lang
}

export function IsianBesaran({ prompt, soal, placeholder, onBenar, lang = 'id' }: IsianBesaranProps) {
  const [masukan, setMasukan] = useState('')
  const [vonis, setVonis] = useState<Vonis | null>(null)
  const [percobaan, setPercobaan] = useState(0)
  const benar = vonis?.status === 'benar'

  const periksa = (teks: string) => {
    if (benar) return
    const v = periksaBesaran(teks, soal, lang)
    setVonis(v)
    if (v.status !== 'klarifikasi') setPercobaan((p) => p + 1)
    if (v.status === 'benar') onBenar?.()
  }

  return (
    <div data-besaran-status={benar ? 'benar' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{prompt}</p>
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="text"
          inputMode="text"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          value={masukan}
          disabled={benar}
          onChange={(e) => setMasukan(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && periksa(masukan)}
          placeholder={placeholder ?? (lang === 'id' ? 'mis. 12,5 cm' : 'e.g. 12.5 cm')}
          aria-label={lang === 'id' ? 'Jawaban' : 'Answer'}
          className="w-44 rounded border border-slate-300 bg-white px-3 py-1.5 font-mono text-base text-slate-900 focus:border-indigo-500 focus:outline-none disabled:opacity-70 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
        />
        <button
          type="button"
          data-periksa
          disabled={benar}
          onClick={() => periksa(masukan)}
          className="rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          {lang === 'id' ? 'Periksa' : 'Check'}
        </button>
      </div>
      {vonis !== null && (
        <div
          role={benar ? 'status' : 'alert'}
          data-besaran-kode={vonis.status === 'benar' ? 'benar' : vonis.kode}
          className={
            benar
              ? 'mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
              : vonis.status === 'klarifikasi'
                ? 'mt-3 rounded border border-sky-200 bg-sky-50 px-3 py-2 text-sm text-sky-800 dark:border-sky-800 dark:bg-sky-900/20 dark:text-sky-200'
                : 'mt-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300'
          }
        >
          {pesanVonis(vonis, lang)}
          {vonis.status === 'klarifikasi' && (
            <span className="mt-2 flex flex-wrap gap-2">
              {vonis.pilihan.map((p) => (
                <button
                  key={p}
                  type="button"
                  data-klarifikasi={p}
                  onClick={() => {
                    setMasukan(p)
                    periksa(p)
                  }}
                  className="rounded-full border border-sky-400 bg-white px-3 py-0.5 font-mono text-sm text-sky-800 hover:bg-sky-100 dark:bg-slate-900 dark:text-sky-200"
                >
                  {p}
                </button>
              ))}
            </span>
          )}
          {vonis.status !== 'klarifikasi' && (
            <span className="ml-1 text-xs opacity-80">
              ({percobaan} {lang === 'id' ? 'percobaan' : percobaan === 1 ? 'attempt' : 'attempts'})
            </span>
          )}
        </div>
      )}
    </div>
  )
}
