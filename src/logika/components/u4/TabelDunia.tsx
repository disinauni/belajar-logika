import { forwardRef, useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import type { Valuasi } from '../../lib/formula.js'
import { namaTokoh } from '../../lib/tokoh.js'
import { bolehGerak } from '../bersama/gerak.js'
import { jenisTopi, TEKS_UMUM } from '../bersama/teks.js'
import { WARNA_TOPI } from '../bersama/Tokoh.js'

/**
 * Tabel Dunia (L-17, 02 §C): kartu dunia yang berbaris. Satu baris = satu
 * dunia dalam urutan baku (`semuaValuasi`: orang pertama berganti paling
 * lambat), satu kolom per orang/atom, lalu satu kolom per ucapan atau
 * kalimat. Tabel ini TIDAK PERNAH diisi pelajar: isi kolom dihitung mesin
 * oleh pemanggil (`sel`) dan baru ditaruh di DOM sesudah kolom itu
 * `terisi` (03 L6), sel demi sel dengan jeda (03 L1, ≤1 detik).
 *
 * Dibangun dari div ber-ARIA tabel (bukan <table>) supaya setiap baris
 * bisa digerakkan (FLIP kartu → baris di #22). Lebar kolom tetap kecil
 * supaya tujuh kolom muat di 360 px (03 L8). Makna sel dibawa simbol
 * ✓/✗ + teks pembaca layar, bukan warna saja (03 L5).
 */
export interface NilaiSel {
  readonly ya: boolean
}

export interface KolomTabel {
  readonly id: string
  /** Isi kepala kolom (pendek; boleh ikon). */
  readonly judul: ReactNode
  /** Nama kolom untuk pembaca layar. */
  readonly labelJudul: string
  readonly sel: (v: Valuasi, i: number) => NilaiSel
  /** Nilai baru ada di DOM sesudah kolom terisi. */
  readonly terisi: boolean
  /** Kepala kolom bisa diketuk (mengisi kolom, #22). */
  readonly onKetuk?: () => void
  /** Teks pembaca layar untuk ✓ / ✗ (bawaan: cocok / tidak cocok dengan topi). */
  readonly labelYa?: string
  readonly labelTidak?: string
  /** Kolom disorot (kolom kalimat besar, kolom bertahan). */
  readonly tebal?: boolean
}

export type KeadaanBaris = 'biasa' | 'redup' | 'sorot'

export interface TabelDuniaProps {
  readonly dunia: readonly Valuasi[]
  readonly atom: readonly string[]
  readonly lang: Lang
  readonly kolom: readonly KolomTabel[]
  readonly kunci: (v: Valuasi) => string
  /** Kepala kolom atom (bawaan: nama tokoh). */
  readonly judulAtom?: (a: string) => ReactNode
  /** Isi sel atom (bawaan: caping mini J/P bertanda bentuk). */
  readonly selAtom?: (a: string, v: Valuasi) => ReactNode
  /** Teks pembaca layar sel atom (bawaan: "Nama Jujur"). */
  readonly labelSelAtom?: (a: string, v: Valuasi) => string
  readonly keadaanBaris?: (v: Valuasi, i: number) => KeadaanBaris
  /** Baris tempat dua kolom berbeda (#24): garis tepi tebal + pendar. */
  readonly pembeda?: (v: Valuasi, i: number) => boolean
  /** Jeda pengisian per baris (ms). */
  readonly jeda?: number
  readonly nomor?: boolean
  readonly label: string
  /** Lebar kolom nilai (rem); bawaan 2.25. */
  readonly lebarKolom?: number
  /** Atribut tambahan per baris (mis. data-bertahan). */
  readonly dataBaris?: (v: Valuasi, i: number) => Readonly<Record<string, string | undefined>>
  /** Ref per baris (animasi FLIP pemanggil). */
  readonly refBaris?: (kunci: string, el: HTMLDivElement | null) => void
}

/** Caping mini berhuruf: bentuk + huruf + warna (03 L5). */
export function CapingMini({ topi, lang }: { readonly topi: boolean; readonly lang: Lang }) {
  const T = TEKS_UMUM[lang]
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-5 w-5 items-center justify-center text-[10px] font-bold leading-none text-white ${topi ? 'rounded-t-full' : '-skew-x-12 rounded-sm'}`}
      style={{ background: topi ? WARNA_TOPI.jujur : WARNA_TOPI.pembual }}
    >
      {topi ? T.hurufJujur : T.hurufPembual}
    </span>
  )
}

/** Sel ✓/✗ yang muncul dengan jeda (Web Animations API; reduced-motion: langsung). */
const SelNilai = ({ ya, tunda, label }: { readonly ya: boolean; readonly tunda: number; readonly label: string }) => {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !bolehGerak() || typeof el.animate !== 'function') return
    el.animate(
      [
        { opacity: 0, transform: 'scale(0.4)' },
        { opacity: 1, transform: 'scale(1)' },
      ],
      { duration: 220, delay: tunda, easing: 'ease-out', fill: 'backwards' },
    )
  }, [tunda])
  return (
    <span
      ref={ref}
      data-nilai={ya ? 'ya' : 'tidak'}
      className={`inline-flex h-6 w-6 items-center justify-center rounded-md text-sm font-bold ${
        ya ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200' : 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200'
      }`}
    >
      <span aria-hidden="true">{ya ? '✓' : '✗'}</span>
      <span className="sr-only">{label}</span>
    </span>
  )
}

export const TabelDunia = forwardRef<HTMLDivElement, TabelDuniaProps>(function TabelDunia(
  { dunia, atom, lang, kolom, kunci, judulAtom, selAtom, labelSelAtom, keadaanBaris, pembeda, jeda = 80, nomor = true, label, lebarKolom = 2.25, dataBaris, refBaris },
  ref,
) {
  const T = TEKS_UMUM[lang]
  const templat: CSSProperties = {
    gridTemplateColumns: `${nomor ? '1.5rem ' : ''}repeat(${atom.length}, 1.75rem) repeat(${kolom.length}, minmax(${lebarKolom}rem, 1fr))`,
  }
  const judulSel = 'flex min-h-11 min-w-0 items-end justify-center px-0.5 pb-1 text-center text-[10px] [overflow-wrap:anywhere] font-semibold leading-tight text-slate-600 dark:text-slate-300'
  return (
    <div ref={ref} role="table" aria-label={label} data-tabel-dunia className="max-w-full">
      <div role="row" className="grid gap-x-1 border-b-2 border-slate-300 dark:border-slate-600" style={templat}>
        {nomor && (
          <span role="columnheader" className={judulSel}>
            #
          </span>
        )}
        {atom.map((a) => (
          <span key={a} role="columnheader" className={`${judulSel} break-all`}>
            {judulAtom ? judulAtom(a) : namaTokoh(a)}
          </span>
        ))}
        {kolom.map((k) =>
          k.onKetuk && !k.terisi ? (
            <span key={k.id} role="columnheader" className="flex items-end justify-center pb-1">
              <button
                type="button"
                data-kolom={k.id}
                data-terisi="tidak"
                aria-label={k.labelJudul}
                onClick={k.onKetuk}
                className="flex min-h-11 w-full min-w-11 flex-col items-center justify-center rounded-lg border-2 border-dashed border-indigo-400 bg-indigo-50 px-0.5 text-[10px] font-semibold leading-tight text-indigo-800 transition hover:bg-indigo-100 active:scale-95 motion-reduce:transition-none dark:border-indigo-500 dark:bg-indigo-950 dark:text-indigo-100"
              >
                {k.judul}
              </button>
            </span>
          ) : (
            <span
              key={k.id}
              role="columnheader"
              aria-label={k.labelJudul}
              data-kolom={k.id}
              data-terisi={k.terisi ? 'ya' : 'tidak'}
              className={`${judulSel} ${k.tebal ? 'rounded-t-md bg-indigo-100 text-indigo-900 dark:bg-indigo-900/50 dark:text-indigo-100' : ''}`}
            >
              {k.judul}
            </span>
          ),
        )}
      </div>
      {dunia.map((v, i) => {
        const kb = keadaanBaris?.(v, i) ?? 'biasa'
        const beda = pembeda?.(v, i) ?? false
        const kd = kunci(v)
        return (
          <div
            key={kd}
            ref={refBaris ? (el) => refBaris(kd, el) : undefined}
            role="row"
            data-baris={i + 1}
            data-dunia={kd}
            data-pembeda={pembeda ? (beda ? 'ya' : 'tidak') : undefined}
            {...(dataBaris?.(v, i) ?? {})}
            className={`grid items-center gap-x-1 border-b border-slate-200 py-0.5 transition-[opacity,background-color,box-shadow] duration-300 motion-reduce:transition-none dark:border-slate-800 ${
              kb === 'redup' ? 'opacity-35' : kb === 'sorot' ? 'bg-amber-100 dark:bg-amber-900/40' : ''
            } ${beda ? 'relative z-[1] rounded-md bg-violet-50 shadow-[0_0_0_2px_rgb(124_58_237)] dark:bg-violet-950/60 dark:shadow-[0_0_0_2px_rgb(167_139_250)]' : ''}`}
            style={{ ...templat, transitionDelay: kb === 'redup' ? `${i * jeda}ms` : '0ms' }}
          >
            {nomor && <span role="rowheader" className="text-center text-xs font-semibold tabular-nums text-slate-500 dark:text-slate-400">{i + 1}</span>}
            {atom.map((a) => (
              <span key={a} role="cell" className="flex justify-center">
                {selAtom ? selAtom(a, v) : <CapingMini topi={v[a] === true} lang={lang} />}
                <span className="sr-only">{labelSelAtom ? labelSelAtom(a, v) : `${namaTokoh(a)} ${jenisTopi(lang, v[a])}`}</span>
              </span>
            ))}
            {kolom.map((k) => {
              const n = k.terisi ? k.sel(v, i) : null
              return (
                <span key={k.id} role="cell" data-sel={k.id} className={`flex min-h-7 justify-center ${k.tebal ? 'bg-indigo-50/70 dark:bg-indigo-950/40' : ''}`}>
                  {n ? (
                    <SelNilai ya={n.ya} tunda={i * jeda} label={n.ya ? (k.labelYa ?? T.cocok) : (k.labelTidak ?? T.tidakCocok)} />
                  ) : (
                    <span aria-hidden="true" className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-dashed border-slate-300 text-xs text-slate-400 dark:border-slate-700 dark:text-slate-500">
                      ·
                    </span>
                  )}
                </span>
              )
            })}
          </div>
        )
      })}
    </div>
  )
})
