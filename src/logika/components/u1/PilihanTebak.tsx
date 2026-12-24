/**
 * Tebakan kualitatif peraga Unit 1: sama dengan `TebakPilihan` inti
 * (atribut `data-tebak-pilihan`, terkunci sesudah satu dipilih), tetapi
 * setiap tombol ≥44 px (03 L7) dan membungkus teks panjang di HP.
 * Tidak ada tanda benar/salah di DOM sebelum dipilih (03 L6).
 */
export interface PilihanTebakProps<T extends string> {
  readonly opsi: readonly { readonly id: T; readonly teks: string }[]
  readonly nilai: T | null
  readonly onPilih: (id: T) => void
  readonly label?: string
}

export function PilihanTebak<T extends string>({ opsi, nilai, onPilih, label }: PilihanTebakProps<T>) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-stretch gap-2">
      {opsi.map((o) => (
        <button
          key={o.id}
          type="button"
          data-tebak-pilihan={o.id}
          aria-pressed={nilai === o.id}
          disabled={nilai !== null}
          onClick={() => onPilih(o.id)}
          className={`min-h-11 rounded-2xl border-2 px-3 py-1.5 text-left text-sm font-medium leading-snug transition motion-reduce:transition-none ${
            nilai === o.id
              ? 'border-indigo-600 bg-indigo-600 text-white'
              : 'border-indigo-300 bg-white text-indigo-800 hover:border-indigo-500 disabled:opacity-40 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200'
          }`}
        >
          {o.teks}
        </button>
      ))}
    </div>
  )
}
