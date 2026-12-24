import { useEffect, useRef, useState } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { namaTokoh } from '../../lib/tokoh.js'
import { bolehGerak } from '../bersama/gerak.js'
import { isi } from '../bersama/teks.js'
import { Orang } from './gambar.js'
import type { SusunanSebagian } from './kisi-bantu.js'
import { TEKS_U3 } from './teks-u3.js'

/**
 * L-15 `BangkuDeret`: kursi berderet bernomor 1..n (1 paling kiri), orang
 * yang belum duduk berdiri di bawah. Ketuk orang lalu ketuk kursi; ketuk
 * orang yang duduk untuk membuatnya berdiri. Orang yang baru duduk
 * meluncur turun ke kursinya (dilewati bila reduced-motion). Susunan =
 * orang → id kursi ('1'..'n'), sama dengan benda kisi deret.
 */
export interface BangkuDeretProps {
  readonly orang: readonly string[]
  readonly kursi: readonly string[]
  readonly susunan: SusunanSebagian
  readonly lang: Lang
  readonly onUbah?: (s: SusunanSebagian, pesan: string) => void
  readonly nonaktif?: boolean
}

function Duduk({ id }: { readonly id: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !bolehGerak() || typeof el.animate !== 'function') return
    el.animate([{ transform: 'translateY(28px)', opacity: 0.3 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 400, easing: 'cubic-bezier(.2,.8,.3,1)' })
  }, [id])
  return (
    <span ref={ref} className="flex flex-col items-center">
      <Orang id={id} ukuran={30} />
      <span className="max-w-full truncate text-[10px] font-semibold leading-tight text-slate-800 dark:text-slate-100">{namaTokoh(id)}</span>
    </span>
  )
}

export function BangkuDeret({ orang, kursi, susunan, lang, onUbah, nonaktif = false }: BangkuDeretProps) {
  const T = TEKS_U3[lang]
  const [dipilih, setDipilih] = useState<string | null>(null)
  const penghuni = (k: string) => orang.find((o) => susunan[o] === k)
  const berdiri = orang.filter((o) => susunan[o] === undefined)
  const bisa = !nonaktif && onUbah !== undefined

  const ketukKursi = (k: string) => {
    if (!bisa) return
    const ada = penghuni(k)
    if (dipilih) {
      onUbah({ ...susunan, ...(ada ? { [ada]: undefined } : {}), [dipilih]: k }, isi(T.duduk, { orang: namaTokoh(dipilih), n: k }))
      setDipilih(null)
    } else if (ada) onUbah({ ...susunan, [ada]: undefined }, `${namaTokoh(ada)}: ${T.berdiri}`)
  }

  return (
    <div data-bangku-deret>
      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${kursi.length}, minmax(0, 1fr))` }}>
        {kursi.map((k, i) => {
          const o = penghuni(k)
          return (
            <div key={k} className="flex min-w-0 flex-col items-center">
              <button
                type="button"
                data-kursi={k}
                data-orang={o ?? 'kosong'}
                disabled={!bisa || (!dipilih && !o)}
                onClick={() => ketukKursi(k)}
                aria-label={o ? isi(T.labelKursi, { n: k, orang: namaTokoh(o) }) : isi(T.labelKursiKosongBangku, { n: k })}
                className={`flex h-20 w-full min-w-11 flex-col items-center justify-end rounded-t-xl border-x-2 border-t-2 border-b-[6px] px-0.5 pb-0.5 transition motion-reduce:transition-none ${
                  o
                    ? 'border-amber-800/60 bg-amber-50 dark:border-amber-600 dark:bg-amber-950/50'
                    : dipilih && bisa
                      ? 'border-dashed border-indigo-500 bg-indigo-50 dark:bg-indigo-950'
                      : 'border-amber-800/40 bg-amber-100/60 dark:border-amber-700/60 dark:bg-amber-950/30'
                }`}
              >
                {o && <Duduk id={o} />}
              </button>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{k}</span>
              <span className="h-4 text-[10px] italic text-slate-500 dark:text-slate-400">{i === 0 ? T.kiri : i === kursi.length - 1 ? T.kanan : ''}</span>
            </div>
          )
        })}
      </div>
      {berdiri.length > 0 && (
        <div className="mt-1 flex flex-wrap justify-center gap-1.5" data-berdiri>
          {berdiri.map((o) =>
            bisa ? (
              <button
                key={o}
                type="button"
                data-orang-berdiri={o}
                aria-pressed={dipilih === o}
                onClick={() => setDipilih((x) => (x === o ? null : o))}
                aria-label={isi(dipilih === o ? T.labelOrangDipilih : T.labelOrangBerdiri, { orang: namaTokoh(o) })}
                className={`flex min-h-11 min-w-11 flex-col items-center rounded-xl border-2 px-1.5 py-0.5 transition motion-reduce:transition-none ${
                  dipilih === o ? 'border-indigo-600 bg-indigo-100 dark:bg-indigo-900' : 'border-slate-300 bg-white hover:border-indigo-400 dark:border-slate-600 dark:bg-slate-900'
                }`}
              >
                <Orang id={o} ukuran={28} />
                <span className="text-[11px] font-semibold text-slate-800 dark:text-slate-100">{namaTokoh(o)}</span>
              </button>
            ) : (
              <span key={o} data-orang-berdiri={o} className="flex flex-col items-center px-1">
                <Orang id={o} ukuran={28} />
                <span className="text-[11px] font-semibold text-slate-800 dark:text-slate-100">{namaTokoh(o)}</span>
              </span>
            ),
          )}
        </div>
      )}
    </div>
  )
}
