import type { Lang } from '../lib/bahasa.js'

/**
 * Eksperimen rumah opsional. Tidak pernah menjadi syarat lulus (tidak bisa
 * diverifikasi), tapi aturan keselamatannya selalu tampil, tidak tersembunyi
 * di balik lipatan.
 */
export interface EksperimenRumahProps {
  readonly langkah: string
  readonly keselamatan: string
  readonly lang?: Lang
  /** Tampilkan kotak keselamatan SEBELUM langkah (node keselamatan, mis. lup & matahari #23). Opsional, aditif Unit 4. */
  readonly keselamatanDulu?: boolean
}

export function EksperimenRumah({ langkah, keselamatan, lang = 'id', keselamatanDulu = false }: EksperimenRumahProps) {
  return (
    <details data-eksperimen-rumah className="mt-4 rounded-lg border border-teal-200 bg-teal-50/60 p-3 text-sm dark:border-teal-900 dark:bg-teal-950/30">
      <summary className="cursor-pointer font-medium text-teal-800 dark:text-teal-200">
        {lang === 'id' ? 'Coba di rumah (opsional)' : 'Try it at home (optional)'}
      </summary>
      {!keselamatanDulu && <p className="mt-2 text-slate-700 dark:text-slate-300">{langkah}</p>}
      <p data-keselamatan className="mt-2 rounded border border-amber-300 bg-amber-50 px-2 py-1 text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200">
        <span className="font-semibold">{lang === 'id' ? 'Keselamatan: ' : 'Safety: '}</span>
        {keselamatan}
      </p>
      {keselamatanDulu && <p className="mt-2 text-slate-700 dark:text-slate-300">{langkah}</p>}
    </details>
  )
}
