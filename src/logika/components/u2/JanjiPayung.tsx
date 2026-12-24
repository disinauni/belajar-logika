import { useRef } from 'react'
import { getar, letup } from '../bersama/gerak.js'
import { isi } from '../bersama/teks.js'
import { janjiDitepati, type Hari } from './data.js'

/**
 * L-12 Janji Payung: pembuat janji (Bu Ratna, SVG sendiri tanpa caping
 * karena bukan warga pulau), gelembung janji, dan kartu-kartu hari.
 * Isi kartu (cuaca, payung, stempel) tidak ada di DOM sebelum dibuka
 * (03 L6). Stempel dihitung `janjiDitepati` (formula jika).
 *
 * Dipakai ulang Unit 4 #24: komponen murni, keadaan (terbuka, mode cap)
 * dipegang pemanggil.
 */
export interface TeksJanjiPayung {
  readonly hari: Readonly<Record<string, string>>
  readonly tertutup: string
  readonly hujan: string
  readonly cerah: string
  readonly denganPayung: string
  readonly tanpaPayung: string
  readonly stempelIngkar: string
  readonly stempelTepati: string
  readonly catatanCerah: string
  readonly capKe: string
}

export interface JanjiPayungProps {
  readonly nama: string
  readonly janji: string
  readonly hari: readonly Hari[]
  readonly terbuka: ReadonlySet<string>
  readonly teks: TeksJanjiPayung
  readonly nonaktif?: boolean
  /** mode 'buka' (default): ketuk membuka kartu; 'cap': ketuk mencoba mencap INGKAR, stempel memantul */
  readonly mode?: 'buka' | 'cap'
  readonly onKetuk?: (id: string) => void
}

export function SosokBuRatna({ payung }: { readonly payung: boolean | null }) {
  return (
    <svg viewBox="0 0 80 96" className="h-24 w-20" aria-hidden="true">
      {payung && (
        <g>
          <path d="M8 34 Q30 4 52 34 Z" fill="#2563eb" stroke="#1e3a8a" strokeWidth="1.5" />
          <line x1="30" y1="20" x2="30" y2="62" stroke="#334155" strokeWidth="2" />
          <path d="M30 62 q0 5 -4 5" fill="none" stroke="#334155" strokeWidth="2" />
        </g>
      )}
      {/* kepala berkerudung */}
      <path d="M40 22 a14 14 0 0 1 14 14 v8 h-28 v-8 a14 14 0 0 1 14 -14 Z" fill="#7c3aed" />
      <circle cx="40" cy="38" r="9" fill="#f2c79b" />
      <circle cx="37" cy="37" r="1.3" fill="#334155" />
      <circle cx="43" cy="37" r="1.3" fill="#334155" />
      <path d="M37 41 q3 2 6 0" stroke="#334155" strokeWidth="1.2" fill="none" />
      {/* badan */}
      <path d="M24 92 L28 50 Q40 44 52 50 L56 92 Z" fill="#a855f7" />
      <path d="M34 92 v-10 M46 92 v-10" stroke="#6b21a8" strokeWidth="1.5" />
    </svg>
  )
}

function Cuaca({ hujan }: { readonly hujan: boolean }) {
  return hujan ? (
    <svg viewBox="0 0 40 32" className="h-8 w-10" aria-hidden="true">
      <path d="M10 18 a7 7 0 0 1 2 -13 a9 9 0 0 1 17 3 a6 6 0 0 1 1 10 Z" fill="#94a3b8" />
      <path d="M13 22 l-2 6 M20 22 l-2 6 M27 22 l-2 6" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ) : (
    <svg viewBox="0 0 40 32" className="h-8 w-10" aria-hidden="true">
      <circle cx="20" cy="16" r="7" fill="#fbbf24" />
      <g stroke="#f59e0b" strokeWidth="2" strokeLinecap="round">
        <path d="M20 3 v3 M20 26 v3 M7 16 h3 M30 16 h3 M11 7 l2 2 M27 23 l2 2 M29 7 l-2 2 M13 23 l-2 2" />
      </g>
    </svg>
  )
}

export function JanjiPayung({ nama, janji, hari, terbuka, teks, nonaktif = false, mode = 'buka', onKetuk }: JanjiPayungProps) {
  const ref = useRef<Record<string, HTMLButtonElement | null>>({})
  const ketuk = (h: Hari) => {
    const el = ref.current[h.id] ?? null
    if (mode === 'cap') getar(el)
    else if (!terbuka.has(h.id)) letup(el)
    onKetuk?.(h.id)
  }
  const terakhirBuka = [...terbuka].pop()
  const hTerakhir = hari.find((h) => h.id === terakhirBuka)
  return (
    <div data-janji-payung className="space-y-3">
      <div className="flex items-end justify-center gap-2">
        <div className="relative max-w-[60%] rounded-2xl border-2 border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white" data-gelembung-janji>
          “{janji}”
        </div>
        <div className="flex flex-col items-center">
          <SosokBuRatna payung={hTerakhir ? hTerakhir.akibat : null} />
          <span className="text-xs font-semibold text-slate-900 dark:text-white">{nama}</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {hari.map((h) => {
          const buka = terbuka.has(h.id)
          const tepati = janjiDitepati(h)
          const label = buka
            ? `${teks.hari[h.id] ?? h.id}: ${h.syarat ? teks.hujan : teks.cerah}, ${nama} ${h.akibat ? teks.denganPayung : teks.tanpaPayung}. ${tepati ? teks.stempelTepati : teks.stempelIngkar}.`
            : mode === 'cap'
              ? isi(teks.capKe, { hari: teks.hari[h.id] ?? h.id })
              : `${teks.hari[h.id] ?? h.id}: ${teks.tertutup}`
          return (
            <button
              key={h.id}
              ref={(el) => {
                ref.current[h.id] = el
              }}
              type="button"
              data-hari={h.id}
              data-terbuka={buka ? 'ya' : 'tidak'}
              {...(buka ? { 'data-stempel': tepati ? 'tepati' : 'ingkar' } : {})}
              disabled={nonaktif || (mode === 'buka' && buka)}
              onClick={() => ketuk(h)}
              aria-label={label}
              className={`relative flex min-h-28 flex-col items-center justify-center gap-1 rounded-xl border-2 p-2 text-xs transition motion-reduce:transition-none disabled:cursor-default ${
                buka ? (h.syarat ? 'border-sky-400 bg-sky-50 dark:border-sky-600 dark:bg-sky-950/60' : 'border-amber-300 bg-amber-50 dark:border-amber-600 dark:bg-amber-950/40') : 'border-slate-400 bg-slate-200 hover:border-indigo-400 dark:border-slate-600 dark:bg-slate-800'
              } ${nonaktif && !buka ? 'opacity-50' : ''}`}
            >
              <span className="font-bold text-slate-900 dark:text-white">{teks.hari[h.id] ?? h.id}</span>
              {buka ? (
                <>
                  <Cuaca hujan={h.syarat} />
                  <span className="text-slate-800 dark:text-slate-200">
                    {h.syarat ? teks.hujan : teks.cerah} · {h.akibat ? `☂ ${teks.denganPayung}` : teks.tanpaPayung}
                  </span>
                  <span
                    className={`mt-0.5 -rotate-6 rounded border-2 px-1.5 text-[11px] font-black tracking-wider ${tepati ? 'border-emerald-700 text-emerald-800 dark:border-emerald-400 dark:text-emerald-200' : 'border-red-700 bg-red-50 text-red-800 dark:border-red-400 dark:bg-red-950 dark:text-red-200'}`}
                  >
                    {tepati ? '✓' : '✗'} {tepati ? teks.stempelTepati : teks.stempelIngkar}
                  </span>
                  {!h.syarat && <span className="text-[11px] italic text-slate-600 dark:text-slate-400">{teks.catatanCerah}</span>}
                </>
              ) : (
                <span aria-hidden="true" className="text-2xl text-slate-500">
                  ?
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
