import type { Lang } from '../../../inti/lib/bahasa.js'
import { TEKS_UMUM } from './teks.js'

/**
 * Deret tombol bilangan untuk tebakan/isian cepat. Sama dengan
 * `TebakAngka` inti (atribut `data-tebak`), tetapi target sentuh ≥44 px
 * (03 L7) dan tidak terkunci: pemanggil yang memutuskan kapan selesai.
 */
export function PilihBilangan({
  opsi,
  onPilih,
  lang,
  nonaktif = false,
  label,
}: {
  readonly opsi: readonly number[]
  readonly onPilih: (n: number) => void
  readonly lang: Lang
  readonly nonaktif?: boolean
  readonly label?: string
}) {
  return (
    <div role="group" aria-label={label ?? TEKS_UMUM[lang].tebakanmu} className="flex flex-wrap items-center gap-1.5">
      {opsi.map((n) => (
        <button
          key={n}
          type="button"
          data-tebak={n}
          disabled={nonaktif}
          onClick={() => onPilih(n)}
          className="h-11 min-w-11 rounded-full border-2 border-indigo-300 bg-white px-3 text-base font-semibold tabular-nums text-indigo-700 transition-colors hover:border-indigo-500 hover:bg-indigo-100 active:scale-95 disabled:opacity-40 motion-reduce:transition-none dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200 dark:hover:bg-indigo-900/50"
        >
          {n}
        </button>
      ))}
    </div>
  )
}
