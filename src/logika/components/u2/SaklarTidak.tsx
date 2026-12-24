/**
 * Saklar besar Unit 2 (≥44 px, 03 L7): tombol `role="switch"`, bukan
 * kotak centang tersembunyi, supaya seluruh pil bisa disentuh di HP.
 * Keadaan dibawa tiga cara: posisi kenop, tulisan NYALA/MATI di samping
 * kenop (bukan warna saja, 03 L5), dan `aria-checked`.
 */
export interface SaklarTidakProps {
  readonly nyala: boolean
  readonly onUbah: (nyala: boolean) => void
  /** kata besar di pil, mis. "TIDAK" / "NOT" */
  readonly kata: string
  /** keterangan kecil di bawah kata */
  readonly keterangan: string
  readonly nonaktif?: boolean
  readonly dataAttr?: Readonly<Record<string, string>>
}

export function SaklarTidak({ nyala, onUbah, kata, keterangan, nonaktif = false, dataAttr }: SaklarTidakProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={nyala}
      disabled={nonaktif}
      onClick={() => onUbah(!nyala)}
      {...dataAttr}
      className={`inline-flex min-h-12 items-center gap-3 rounded-full border-2 px-3 py-1.5 text-left transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none ${
        nyala ? 'border-indigo-600 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-950' : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900'
      }`}
    >
      <span aria-hidden="true" className={`relative h-7 w-12 shrink-0 rounded-full transition-colors motion-reduce:transition-none ${nyala ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-slate-600'}`}>
        <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-transform motion-reduce:transition-none ${nyala ? 'translate-x-6' : 'translate-x-1'}`} />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-base font-extrabold tracking-wide text-slate-900 dark:text-white">{kata}</span>
        <span className="text-xs text-slate-600 dark:text-slate-400">{keterangan}</span>
      </span>
    </button>
  )
}
