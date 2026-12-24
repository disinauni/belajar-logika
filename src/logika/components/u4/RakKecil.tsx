import { useEffect, useRef } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import type { Valuasi } from '../../lib/formula.js'
import { getar } from '../bersama/gerak.js'
import { IsiKartuPulau } from '../bersama/KartuPulau.js'
import { TEKS_UMUM, tulisDunia } from '../bersama/teks.js'

/**
 * Rak kartu kecil Unit 4 (#23, #27): kartu dunia jujur–pembual dalam
 * urutan baku, dengan dua keadaan tambahan yang tidak dimiliki RakDunia
 * bersama: `pembeda` (garis tepi tebal + getar, baris tempat dua kalimat
 * berbeda, 05 #23) dan `menyala` (kartu tempat kalimat benar, #27).
 * Kartu hanya tampilan (bukan tombol), jadi boleh <44 px (03 L7).
 */
export type KeadaanKartuKecil = 'berdiri' | 'jatuh' | 'menyala' | 'redup'

export interface RakKecilProps {
  readonly dunia: readonly Valuasi[]
  readonly tokoh: readonly string[]
  readonly lang: Lang
  readonly keadaan: (v: Valuasi) => KeadaanKartuKecil
  readonly pembeda?: (v: Valuasi) => boolean
  readonly kunci: (v: Valuasi) => string
  /** Naik tiap kali kartu pembeda harus bergetar lagi. */
  readonly denyut?: number
  readonly ukuran?: 'penuh' | 'mini'
  readonly kolom?: 2 | 4
}

function Kartu({ v, tokoh, lang, kd, beda, k, denyut, ukuran, i }: { v: Valuasi; tokoh: readonly string[]; lang: Lang; kd: KeadaanKartuKecil; beda: boolean; k: string; denyut: number; ukuran: 'penuh' | 'mini'; i: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (beda && denyut > 0) getar(ref.current)
  }, [beda, denyut])
  const T = TEKS_UMUM[lang]
  const status = kd === 'jatuh' ? T.jatuh : kd === 'menyala' ? T.nyala : kd === 'redup' ? T.redup : T.berdiri
  return (
    <div
      ref={ref}
      role="img"
      data-dunia={k}
      data-berdiri={kd === 'jatuh' ? 'tidak' : 'ya'}
      data-menyala={kd === 'menyala' ? 'ya' : kd === 'redup' ? 'tidak' : undefined}
      data-pembeda={beda ? 'ya' : 'tidak'}
      aria-label={`${tulisDunia(lang, tokoh, v)}: ${status}`}
      style={{ transitionDelay: kd === 'jatuh' ? `${i * 60}ms` : '0ms' }}
      className={`flex min-w-0 justify-center rounded-lg border-2 px-0.5 py-1 transition-all duration-500 ease-in motion-reduce:transition-none ${
        kd === 'jatuh'
          ? 'translate-y-2 rotate-6 border-dashed border-slate-300 opacity-30 dark:border-slate-700'
          : kd === 'menyala'
            ? 'border-amber-500 bg-amber-50 dark:border-amber-400 dark:bg-amber-900/30'
            : kd === 'redup'
              ? 'border-slate-200 opacity-40 dark:border-slate-800'
              : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900'
      } ${beda ? 'outline outline-[3px] outline-offset-1 outline-violet-600 dark:outline-violet-400' : ''}`}
    >
      <IsiKartuPulau tokoh={tokoh} v={v} ukuran={ukuran} lang={lang} />
    </div>
  )
}

export function RakKecil({ dunia, tokoh, lang, keadaan, pembeda, kunci, denyut = 0, ukuran = 'penuh', kolom = 2 }: RakKecilProps) {
  return (
    <div className={`grid gap-1.5 ${kolom === 2 ? 'grid-cols-2' : 'grid-cols-4'}`} data-sisa={dunia.filter((v) => keadaan(v) !== 'jatuh').length}>
      {dunia.map((v, i) => (
        <Kartu key={kunci(v)} v={v} tokoh={tokoh} lang={lang} kd={keadaan(v)} beda={pembeda?.(v) ?? false} k={kunci(v)} denyut={denyut} ukuran={ukuran} i={i} />
      ))}
    </div>
  )
}
