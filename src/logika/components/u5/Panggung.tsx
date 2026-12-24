import type { ReactNode } from 'react'

/**
 * Bingkai panggung Unit 5: tampilan dan urutan slot sama dengan
 * PanggungPeraga inti (pemicu, tebakan, panggung, kontrol, hasil), tetapi
 * dengan padding lebih rapat di HP. Papan tiga–empat warga di 360–390 px
 * kehabisan lebar di dalam tiga lapis padding (LatihanBergerbang →
 * panggung → kotak putih), sehingga "pembual" terpatah di tengah kata.
 */
export interface PanggungProps {
  readonly label: string
  readonly pemicu: ReactNode
  readonly tebakan?: ReactNode
  readonly kontrol?: ReactNode
  readonly hasil?: ReactNode
  readonly children: ReactNode
}

/** Kelas pembungkus papan pulau 3–4 warga: gelembung sedikit lebih kecil di HP (tanpa menyunting komponen bersama). */
export const PAPAN_RAPAT = 'max-sm:[&_[data-gelembung]]:px-1.5 max-sm:[&_[data-gelembung]]:text-xs'

export function Panggung({ label, pemicu, tebakan, kontrol, hasil, children }: PanggungProps) {
  return (
    <div data-panggung className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 sm:p-4 dark:border-indigo-900 dark:bg-indigo-950/30">
      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-300">
        <span aria-hidden="true">▶</span>
        {label}
      </div>
      <div className="mt-2 text-base font-medium leading-snug text-slate-900 dark:text-white">{pemicu}</div>
      {tebakan && <div className="mt-3">{tebakan}</div>}
      <div className="mt-3 rounded-lg bg-white p-2 ring-1 ring-slate-200 sm:p-3 dark:bg-slate-950 dark:ring-slate-800">{children}</div>
      {kontrol && <div className="mt-3">{kontrol}</div>}
      {hasil && (
        <div className="mt-3" aria-live="polite">
          {hasil}
        </div>
      )}
    </div>
  )
}
