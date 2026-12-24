import { useState } from 'react'
import type { Lang } from '../lib/bahasa.js'
import { periksaCocok, type ButirCocok, type GolonganCocok, type HasilCocok } from '../lib/cocok.js'

/**
 * COCOK generik: tiap butir punya deret tombol golongan (mudah disentuh di
 * HP, tanpa seret). "Periksa" menandai butir yang meleset dan menampilkan
 * umpan baliknya; butir yang sudah benar terkunci.
 */
export interface CocokExerciseProps {
  readonly prompt: string
  readonly butir: readonly ButirCocok[]
  readonly golongan: readonly GolonganCocok[]
  readonly onBenar?: () => void
  readonly lang?: Lang
}

export function CocokExercise({ prompt, butir, golongan, onBenar, lang = 'id' }: CocokExerciseProps) {
  const [jawaban, setJawaban] = useState<Record<string, string | undefined>>({})
  const [hasil, setHasil] = useState<HasilCocok | null>(null)
  const [percobaan, setPercobaan] = useState(0)
  const benarSemua = hasil?.semuaBenar === true
  const terkunci = (id: string) => hasil !== null && !hasil.salah.includes(id) && !hasil.kosong.includes(id)

  const periksa = () => {
    const h = periksaCocok(butir, jawaban)
    setHasil(h)
    setPercobaan((p) => p + 1)
    if (h.semuaBenar) onBenar?.()
  }

  return (
    <div data-cocok-status={benarSemua ? 'benar' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{prompt}</p>
      <ul className="space-y-2">
        {butir.map((b) => {
          const salah = hasil?.salah.includes(b.id) === true
          const pilihan = jawaban[b.id]
          return (
            <li key={b.id} data-butir={b.id} className="rounded-md border border-slate-200 p-2 dark:border-slate-700">
              <div className="flex flex-wrap items-center gap-2">
                <span className="min-w-36 flex-1 text-sm text-slate-800 dark:text-slate-200">{b.teks}</span>
                {golongan.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    data-golongan={g.id}
                    aria-pressed={pilihan === g.id}
                    disabled={terkunci(b.id)}
                    onClick={() => {
                      setJawaban((j) => ({ ...j, [b.id]: g.id }))
                      if (salah) setHasil((h) => (h ? { ...h, salah: h.salah.filter((x) => x !== b.id) } : h))
                    }}
                    className={`min-h-11 rounded-full border px-3 py-1 text-sm font-medium ${
                      pilihan === g.id
                        ? terkunci(b.id)
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200'
                          : 'border-indigo-600 bg-indigo-600 text-white'
                        : 'border-slate-300 bg-white text-slate-700 disabled:opacity-40 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {g.teks}
                  </button>
                ))}
              </div>
              {salah && pilihan !== undefined && (
                <p role="alert" className="mt-2 rounded border border-amber-200 bg-amber-50 px-2 py-1 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200">
                  {b.umpanBalik?.[pilihan] ?? (lang === 'id' ? 'Belum tepat, coba golongan lain.' : 'Not quite, try the other group.')}
                </p>
              )}
            </li>
          )
        })}
      </ul>
      <div className="mt-3 flex items-center gap-3">
        {!benarSemua && (
          <button type="button" data-periksa onClick={periksa} className="min-h-11 rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-indigo-700">
            {lang === 'id' ? 'Periksa' : 'Check'}
          </button>
        )}
        {hasil !== null && (
          <span role={benarSemua ? 'status' : 'alert'} className={`text-sm ${benarSemua ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-600 dark:text-slate-400'}`}>
            {benarSemua
              ? lang === 'id' ? 'Tepat semua!' : 'All correct!'
              : hasil.kosong.length > 0
                ? lang === 'id' ? `${hasil.kosong.length} butir belum dipasangkan.` : `${hasil.kosong.length} item(s) not matched yet.`
                : lang === 'id' ? `${hasil.salah.length} butir belum tepat.` : `${hasil.salah.length} item(s) not right yet.`}{' '}
            ({percobaan} {lang === 'id' ? 'percobaan' : percobaan === 1 ? 'attempt' : 'attempts'})
          </span>
        )}
      </div>
    </div>
  )
}
