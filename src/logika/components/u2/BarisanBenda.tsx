/**
 * L-09 Barisan Benda (#8): delapan benda polos berlabel teks (kucing di
 * peraga, kaus di latihan). Warna hanya pembeda benda, dan setiap benda
 * SELALU berlabel nama warnanya (03 L5). Keadaan menyala/redup dibawa
 * bingkai + tanda ✦ + label aksesibel, bukan warna saja.
 *
 * Dua mode: tampilan (peraga, `keadaan`) atau pilih (latihan, tombol
 * ≥44 px, `pilih`). Kunci jawaban tidak pernah ada di DOM: `data-warna`
 * adalah identitas benda (yang memang terlihat), bukan penilaian.
 */
export type BentukBenda = 'kucing' | 'kaus'
export type KeadaanBenda = 'nyala' | 'redup'

export interface Benda {
  readonly id: string
  /** kunci warna, mis. 'hitam' */
  readonly warna: string
}

/** Isi warna SVG per kunci warna. */
export const ISI_WARNA: Readonly<Record<string, string>> = {
  oranye: '#f97316',
  hitam: '#111827',
  abu: '#9ca3af',
  krem: '#f3e1b9',
  putih: '#ffffff',
  cokelat: '#8b5a2b',
  merah: '#dc2626',
  biru: '#2563eb',
  hijau: '#16a34a',
  kuning: '#facc15',
  ungu: '#7c3aed',
}

function GambarKucing({ isi }: { readonly isi: string }) {
  return (
    <svg viewBox="0 0 64 56" className="block h-auto w-full max-w-14" aria-hidden="true">
      <path d="M50 44 Q62 40 58 28" fill="none" stroke="#64748b" strokeWidth="7" strokeLinecap="round" />
      <path d="M50 44 Q62 40 58 28" fill="none" stroke={isi} strokeWidth="4.5" strokeLinecap="round" />
      <ellipse cx="34" cy="42" rx="18" ry="11" fill={isi} stroke="#64748b" strokeWidth="1.5" />
      <path d="M10 14 L13 2 L21 10 Z M33 14 L30 2 L22 10 Z" fill={isi} stroke="#64748b" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="21.5" cy="20" r="12" fill={isi} stroke="#64748b" strokeWidth="1.5" />
      <circle cx="17" cy="19" r="1.8" fill={isi === '#111827' ? '#facc15' : '#334155'} />
      <circle cx="26" cy="19" r="1.8" fill={isi === '#111827' ? '#facc15' : '#334155'} />
      <path d="M19.5 24 Q21.5 25.5 23.5 24" stroke={isi === '#111827' ? '#cbd5e1' : '#334155'} strokeWidth="1.2" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function GambarKaus({ isi }: { readonly isi: string }) {
  return (
    <svg viewBox="0 0 64 56" className="block h-auto w-full max-w-14" aria-hidden="true">
      <path
        d="M22 4 Q32 10 42 4 L58 14 L52 26 L46 23 L46 52 L18 52 L18 23 L12 26 L6 14 Z"
        fill={isi}
        stroke="#64748b"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export interface BarisanBendaProps {
  readonly benda: readonly Benda[]
  readonly bentuk: BentukBenda
  /** label warna per kunci warna (dua bahasa, dari konten) */
  readonly labelWarna: Readonly<Record<string, string>>
  /** label aksesibel satu benda, mis. "Kucing oranye, menyala" */
  readonly labelBenda: (b: Benda, k: KeadaanBenda | 'dipilih' | 'biasa') => string
  readonly keadaan?: (b: Benda) => KeadaanBenda
  readonly pilih?: { readonly terpilih: ReadonlySet<string>; readonly onPilih: (id: string) => void; readonly nonaktif?: boolean }
  readonly dataAttr?: Readonly<Record<string, string>>
}

export function BarisanBenda({ benda, bentuk, labelWarna, labelBenda, keadaan, pilih, dataAttr }: BarisanBendaProps) {
  return (
    <div {...dataAttr} className="grid grid-cols-4 gap-1.5 min-[480px]:gap-3">
      {benda.map((b) => {
        const isi = ISI_WARNA[b.warna] ?? '#94a3b8'
        const gambar = bentuk === 'kucing' ? <GambarKucing isi={isi} /> : <GambarKaus isi={isi} />
        const label = <span className="mt-0.5 block text-center text-xs font-medium leading-tight text-slate-800 dark:text-slate-100">{labelWarna[b.warna] ?? b.warna}</span>
        if (pilih) {
          const dipilih = pilih.terpilih.has(b.id)
          return (
            <button
              key={b.id}
              type="button"
              data-benda={b.id}
              data-warna={b.warna}
              aria-pressed={dipilih}
              aria-label={labelBenda(b, dipilih ? 'dipilih' : 'biasa')}
              disabled={pilih.nonaktif}
              onClick={() => pilih.onPilih(b.id)}
              className={`relative flex min-h-11 min-w-0 flex-col items-center rounded-lg border-2 p-1 transition active:scale-95 motion-reduce:transition-none ${
                dipilih
                  ? 'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-500 ring-offset-1 dark:border-indigo-400 dark:bg-indigo-950 dark:ring-offset-slate-950'
                  : 'border-slate-300 bg-white hover:border-indigo-400 dark:border-slate-600 dark:bg-slate-900'
              }`}
            >
              {gambar}
              {label}
              {dipilih && (
                <span aria-hidden="true" className="absolute right-0.5 top-0.5 rounded-full bg-indigo-600 px-1 text-[10px] font-bold leading-4 text-white">
                  ✓
                </span>
              )}
            </button>
          )
        }
        const k = keadaan?.(b) ?? 'redup'
        return (
          <div
            key={b.id}
            role="img"
            data-kucing={bentuk === 'kucing' ? b.id : undefined}
            data-benda={b.id}
            data-warna={b.warna}
            data-menyala={k === 'nyala' ? 'true' : 'false'}
            aria-label={labelBenda(b, k)}
            className={`relative flex min-w-0 flex-col items-center rounded-lg border-2 p-1 transition-all duration-500 motion-reduce:transition-none ${
              k === 'nyala'
                ? 'border-amber-500 bg-amber-50 opacity-100 shadow-[0_0_14px_rgba(245,158,11,0.55)] dark:border-amber-400 dark:bg-amber-900/30'
                : 'border-dashed border-slate-300 opacity-40 dark:border-slate-700'
            }`}
          >
            {gambar}
            {label}
            {k === 'nyala' && (
              <span aria-hidden="true" className="absolute right-0.5 top-0 text-sm font-bold text-amber-600 dark:text-amber-300">
                ✦
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}
