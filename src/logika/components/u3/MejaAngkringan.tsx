import { useEffect, useRef, useState } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { namaTokoh } from '../../lib/tokoh.js'
import { bolehGerak } from '../bersama/gerak.js'
import { isi } from '../bersama/teks.js'
import { IkonBenda, Orang } from './gambar.js'
import type { SusunanSebagian } from './kisi-bantu.js'
import { TEKS_U3 } from './teks-u3.js'

/**
 * L-13 `MejaAngkringan`: meja kayu tampak atas, satu tempat per orang,
 * nampan berisi benda. Ketuk benda lalu ketuk orang (05 #15): benda
 * meluncur ke depan orang itu (400 ms, dilewati bila reduced-motion).
 * Ketuk benda di depan orang untuk mengembalikannya. Komponen ini tidak
 * menilai apa pun; peraga dan instrumen `isi-kisi` yang menilai.
 */
export interface MejaAngkringanProps {
  readonly orang: readonly string[]
  readonly benda: readonly string[]
  readonly label: (benda: string) => string
  readonly susunan: SusunanSebagian
  readonly onUbah?: (s: SusunanSebagian, pesan: string) => void
  readonly nonaktif?: boolean
  readonly lang: Lang
  /** Petunjuk sebab kecil di bawah benda (replay deduksi peraga #15). */
  readonly sebab?: Readonly<Record<string, string>>
}

function Meluncur({ children, kunci }: { readonly children: React.ReactNode; readonly kunci: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !bolehGerak() || typeof el.animate !== 'function') return
    el.animate(
      [
        { transform: 'translateY(36px) scale(0.85)', opacity: 0.2 },
        { transform: 'translateY(0) scale(1)', opacity: 1 },
      ],
      { duration: 400, easing: 'cubic-bezier(.2,.8,.3,1)' },
    )
  }, [kunci])
  return (
    <span ref={ref} className="flex flex-col items-center gap-0.5">
      {children}
    </span>
  )
}

export function MejaAngkringan({ orang, benda, label, susunan, onUbah, nonaktif = false, lang, sebab }: MejaAngkringanProps) {
  const T = TEKS_U3[lang]
  const [dipilih, setDipilih] = useState<string | null>(null)
  const terpasang = new Set(Object.values(susunan).filter((b): b is string => b !== undefined))
  const diNampan = benda.filter((b) => !terpasang.has(b))
  const bisa = !nonaktif && onUbah !== undefined

  const ketukTempat = (o: string) => {
    if (!bisa) return
    const ada = susunan[o]
    if (dipilih) {
      onUbah({ ...susunan, [o]: dipilih }, isi(T.diDepan, { benda: label(dipilih), orang: namaTokoh(o) }) + (ada ? ' ' + isi(T.kembali, { benda: label(ada) }) : ''))
      setDipilih(null)
    } else if (ada) onUbah({ ...susunan, [o]: undefined }, isi(T.kembali, { benda: label(ada) }))
  }

  return (
    <div data-meja-angkringan>
      <div
        className="grid gap-1 rounded-2xl border-4 border-amber-800/70 bg-amber-100 p-1.5 dark:border-amber-700 dark:bg-amber-950/60"
        style={{ gridTemplateColumns: `repeat(${orang.length}, minmax(0, 1fr))` }}
      >
        {orang.map((o) => {
          const b = susunan[o]
          return (
            <div key={o} className="flex min-w-0 flex-col items-center" data-orang={o} data-gelas={b ?? 'kosong'}>
              <Orang id={o} ukuran={40} />
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">{namaTokoh(o)}</span>
              <button
                type="button"
                data-tempat={o}
                disabled={!bisa || (!dipilih && !b)}
                onClick={() => ketukTempat(o)}
                aria-label={b ? isi(T.labelKursiMeja, { orang: namaTokoh(o), benda: label(b) }) : isi(T.labelKursiKosong, { orang: namaTokoh(o) })}
                className={`mt-1 flex min-h-16 w-full flex-col items-center justify-center rounded-xl border-2 px-0.5 py-1 transition motion-reduce:transition-none ${
                  b
                    ? 'border-amber-700/40 bg-white dark:border-amber-600/50 dark:bg-slate-900'
                    : dipilih && bisa
                      ? 'border-dashed border-indigo-500 bg-indigo-50 dark:bg-indigo-950'
                      : 'border-dashed border-amber-700/40 bg-amber-50/60 dark:border-amber-700/60 dark:bg-amber-950/40'
                }`}
              >
                {b ? (
                  <Meluncur kunci={`${o}-${b}`}>
                    <IkonBenda id={b} ukuran={28} />
                    <span className="text-center text-[11px] font-medium leading-tight text-slate-800 dark:text-slate-100">{label(b)}</span>
                  </Meluncur>
                ) : (
                  <span aria-hidden="true" className="text-lg text-amber-800/40 dark:text-amber-300/40">
                    ○
                  </span>
                )}
              </button>
              {sebab?.[o] && <span className="mt-0.5 text-center text-[11px] italic leading-tight text-indigo-700 dark:text-indigo-300">{sebab[o]}</span>}
            </div>
          )
        })}
      </div>
      {onUbah && (
        <div className="mt-2">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">{T.nampan}</p>
          <div className="flex min-h-12 flex-wrap gap-1.5" data-nampan>
            {diNampan.length === 0 && <span className="self-center text-xs italic text-slate-500 dark:text-slate-400">{T.nampanKosong}</span>}
            {diNampan.map((b) => (
              <button
                key={b}
                type="button"
                data-benda={b}
                aria-pressed={dipilih === b}
                disabled={!bisa}
                onClick={() => setDipilih((x) => (x === b ? null : b))}
                aria-label={isi(dipilih === b ? T.labelBendaDipilih : T.labelBendaNampan, { benda: label(b) })}
                className={`inline-flex min-h-11 items-center gap-1 rounded-full border-2 px-2.5 text-xs font-medium transition motion-reduce:transition-none disabled:opacity-50 ${
                  dipilih === b
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : 'border-slate-300 bg-white text-slate-800 hover:border-indigo-400 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100'
                }`}
              >
                <IkonBenda id={b} ukuran={20} />
                {label(b)}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
