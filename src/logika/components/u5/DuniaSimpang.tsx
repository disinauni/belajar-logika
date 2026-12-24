import type { Lang } from '../../../inti/lib/bahasa.js'
import { TEKS_UMUM } from '../bersama/teks.js'
import { WARNA_TOPI } from '../bersama/Tokoh.js'
import type { IsiDunia } from './persimpangan.js'

/**
 * Empat dunia mini persimpangan (L-20, 06 #30): baris = penjawab
 * Jujur/Pembual, kolom = desa di kiri/kanan. Setiap dunia: lampu isi
 * pertanyaan, panah "dibalik" (hanya dunia Pembual), gelembung ya/tidak,
 * tanda ✓/✗. Atribut data-isi/-jawaban/-tepat hanya ada sesudah ditanya
 * (03 L6). Isi muncul berurutan lewat transisi CSS `starting:` (≤1 detik;
 * reduced-motion: langsung).
 */
export interface TeksDuniaSimpang {
  readonly barisJujur: string
  readonly barisPembual: string
  readonly desaKiri: string
  readonly desaKanan: string
  readonly isiPertanyaan: string
  readonly isiBenar: string
  readonly isiSalah: string
  readonly jawaban: string
  readonly ya: string
  readonly tidak: string
  readonly dibalik: string
}

const MUNCUL = 'transition duration-200 starting:opacity-0 starting:scale-90 motion-reduce:transition-none'

function Rumah({ desa }: { readonly desa: boolean }) {
  return desa ? (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      <path d="M3 10 L10 3 L17 10 Z" fill="#b45309" />
      <rect x="5" y="10" width="10" height="7" fill="#f59e0b" />
      <rect x="9" y="12" width="3" height="5" fill="#78350f" />
    </svg>
  ) : (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      <path d="M10 2 L16 12 L4 12 Z" fill="#15803d" />
      <rect x="9" y="12" width="2" height="5" fill="#78350f" />
    </svg>
  )
}

export function DuniaSimpang({
  teks,
  hasil,
  kunciUlang,
  lang,
  tetap = false,
  dobel = false,
  labelTepat,
}: {
  readonly teks: TeksDuniaSimpang
  /** null = belum ada pertanyaan (tempat kosong) */
  readonly hasil: readonly IsiDunia[] | null
  /** dinaikkan tiap pertanyaan baru supaya urutan muncul terulang */
  readonly kunciUlang: string
  readonly lang: Lang
  /** jawaban sama di semua dunia: ✓/✗ diganti "—" */
  readonly tetap?: boolean
  /** q4: dua panah dibalik di dunia Pembual */
  readonly dobel?: boolean
  readonly labelTepat: { readonly ya: string; readonly tidak: string }
}) {
  const T = TEKS_UMUM[lang]
  const sel = (kunci: IsiDunia['kunci'], i: number) => {
    const jujur = kunci.startsWith('J')
    const kiri = kunci.endsWith('kiri')
    const h = hasil?.[i]
    return (
      <div
        key={`${kunci}-${kunciUlang}`}
        data-dunia={kunci}
        {...(h ? { 'data-isi': h.isi ? 'benar' : 'salah', 'data-jawaban': h.ya ? 'ya' : 'tidak', 'data-tepat': tetap ? 'tetap' : h.tepat ? 'ya' : 'tidak' } : {})}
        className="min-w-0 space-y-1 rounded-lg border-2 border-slate-200 bg-white p-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
      >
        <div className="flex items-center justify-between gap-1">
          <span className="flex items-center gap-1">
            <span
              className={`inline-flex h-4 w-4 items-center justify-center text-[9px] font-bold text-white ${jujur ? 'rounded-t-full' : 'rounded-sm -skew-x-12'}`}
              style={{ background: jujur ? WARNA_TOPI.jujur : WARNA_TOPI.pembual }}
              aria-hidden="true"
            >
              {jujur ? T.hurufJujur : T.hurufPembual}
            </span>
            <span className="sr-only">{jujur ? teks.barisJujur : teks.barisPembual}, </span>
          </span>
          <span className="flex items-center gap-0.5" aria-hidden="true">
            <Rumah desa={kiri} />
            <span className="text-slate-400">·</span>
            <Rumah desa={!kiri} />
          </span>
          <span className="sr-only">{kiri ? teks.desaKiri : teks.desaKanan}</span>
        </div>
        {!h ? (
          <div className="space-y-1" aria-hidden="true">
            {[0, 1, 2].map((k) => (
              <div key={k} className="h-5 rounded border border-dashed border-slate-300 dark:border-slate-700" />
            ))}
          </div>
        ) : (
          <>
            <p className={`${MUNCUL} flex items-center gap-1 rounded px-1 py-0.5 ${h.isi ? 'bg-yellow-100 text-yellow-900 dark:bg-yellow-900/40 dark:text-yellow-100' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}>
              <span aria-hidden="true">{h.isi ? '●' : '○'}</span>
              {teks.isiPertanyaan}: <strong>{h.isi ? teks.isiBenar : teks.isiSalah}</strong>
            </p>
            {!jujur && (
              <p className={`${MUNCUL} font-semibold text-amber-700 delay-200 dark:text-amber-300`}>
                <span aria-hidden="true">↻</span> {teks.dibalik}
                {dobel ? ' ×2' : ''}
              </p>
            )}
            <p className={`${MUNCUL} delay-500`}>
              {teks.jawaban}: <span className="rounded-full border-2 border-slate-400 px-1.5 font-bold text-slate-900 dark:border-slate-500 dark:text-white">“{h.ya ? teks.ya : teks.tidak}”</span>
            </p>
            <p className={`${MUNCUL} delay-700 font-semibold ${tetap ? 'text-slate-600 dark:text-slate-400' : h.tepat ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'}`}>
              <span aria-hidden="true">{tetap ? '—' : h.tepat ? '✓' : '✗'}</span> {tetap ? '' : h.tepat ? labelTepat.ya : labelTepat.tidak}
            </p>
          </>
        )}
      </div>
    )
  }
  const urut: readonly IsiDunia['kunci'][] = ['J-kiri', 'J-kanan', 'P-kiri', 'P-kanan']
  return (
    <div data-dunia-simpang className="grid grid-cols-[auto_1fr_1fr] gap-1.5">
      <span />
      <span className="text-center text-[11px] font-semibold text-slate-600 dark:text-slate-400">{teks.desaKiri}</span>
      <span className="text-center text-[11px] font-semibold text-slate-600 dark:text-slate-400">{teks.desaKanan}</span>
      {[0, 1].map((r) => (
        <div key={r} className="contents">
          <span className="self-center text-[11px] font-semibold text-slate-600 [writing-mode:vertical-rl] rotate-180 dark:text-slate-400">{r === 0 ? teks.barisJujur : teks.barisPembual}</span>
          {sel(urut[r * 2] as IsiDunia['kunci'], r * 2)}
          {sel(urut[r * 2 + 1] as IsiDunia['kunci'], r * 2 + 1)}
        </div>
      ))}
    </div>
  )
}
