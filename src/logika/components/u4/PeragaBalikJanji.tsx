import { useEffect, useMemo, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../../inti/components/TebakPilihan.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { nilai, type Formula, type Valuasi } from '../../lib/formula.js'
import { ruangValuasi } from '../../lib/ruang-dunia.js'
import { infoTokoh } from '../../lib/tokoh.js'
import { isi } from '../bersama/teks.js'
import { TabelDunia, type KolomTabel } from './TabelDunia.js'

/**
 * Peraga #24 "Empat Kartu Janji" (05 #24): L-17 dua kolom bersanding +
 * baris pembeda, dengan hari dari #12 (☔/☀, payung/tanpa) sebagai label
 * baris. Bu Ratna (tokoh `ratna`, #12 Unit 2) kembali dengan janjinya.
 *
 *   1. Tebak kalimat mana yang sama dengan janji (kartu terkunci).
 *   2. Kartu `asli` sudah terpilih; ketuk satu kartu lain: dua kolom
 *      terisi ditepati ✓ / dilanggar ✗ per hari (100 ms per baris), baris
 *      yang berbeda berpendar, penanda kembar / tidak kembar.
 *   3. Bandingkan asli dengan ketiga kartu lain → onDicoba (onLengkap).
 * Pasangan bebas: dua kartu mana pun bisa dibandingkan (bonus: dibalik
 * vs ditidakkan ternyata kembar).
 */
export type IdKalimatJanji = 'asli' | 'dibalik' | 'ditidakkan' | 'dibalik-ditidakkan'

export interface TeksBalikJanji {
  readonly label: string
  readonly namaRatna: string
  readonly tebakTanya: string
  readonly opsiTebakan: readonly { readonly id: string; readonly teks: string }[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly tepat: string
  readonly meleset: string
  readonly pemicu: string
  readonly kalimat: Readonly<Record<IdKalimatJanji, string>>
  readonly kolom: Readonly<Record<IdKalimatJanji, string>>
  readonly ditepati: string
  readonly dilanggar: string
  readonly kembar: string
  readonly tidakKembar: string
  readonly hujan: string
  readonly cerah: string
  readonly payung: string
  readonly tanpaPayung: string
  readonly hari: string
  readonly labelTabel: string
  readonly pilihDua: string
  readonly ariaBanding: string
  readonly ariaBeda: string
  readonly dan: string
}

const URUT: readonly IdKalimatJanji[] = ['asli', 'dibalik', 'ditidakkan', 'dibalik-ditidakkan']
const JEDA = 100

export function PeragaBalikJanji({
  teks,
  lang,
  formula,
  onDicoba,
}: {
  readonly teks: TeksBalikJanji
  readonly lang: Lang
  readonly formula: Readonly<Record<IdKalimatJanji, Formula>>
  readonly onDicoba?: () => void
}) {
  const atomHari = useMemo(() => ['hujan', 'payung'] as const, [])
  const ruang = useMemo(() => ruangValuasi(atomHari), [atomHari])
  const dunia = ruang.semua()
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [pilih, setPilih] = useState<readonly IdKalimatJanji[]>(['asli'])
  const [dibanding, setDibanding] = useState<ReadonlySet<string>>(new Set())
  const [lengkap, setLengkap] = useState(false)

  const terbuka = tebakan !== null
  const dua = pilih.length === 2
  const [a, b] = pilih
  const fa = a ? formula[a] : null
  const fb = b ? formula[b] : null
  const beda = (v: Valuasi) => (fa && fb ? nilai(fa, v) !== nilai(fb, v) : false)
  const kembar = dua && dunia.every((v) => !beda(v))

  const ketuk = (id: IdKalimatJanji) => {
    if (!terbuka) return
    setPilih((s) => {
      if (s.includes(id)) return s.filter((x) => x !== id)
      const baru = s.length < 2 ? [...s, id] : [s[0] as IdKalimatJanji, id]
      if (baru.length === 2) setDibanding((d) => new Set([...d, [...baru].sort().join('|')]))
      return baru
    })
  }

  useEffect(() => {
    if (lengkap) return
    const semua = URUT.filter((x) => x !== 'asli').every((x) => dibanding.has(['asli', x].sort().join('|')))
    if (!semua) return
    const id = window.setTimeout(() => setLengkap(true), dunia.length * JEDA + 300)
    return () => window.clearTimeout(id)
  }, [dibanding, lengkap, dunia.length])

  useEffect(() => {
    if (lengkap) onDicoba?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- sekali
  }, [lengkap])

  const namaHari = (v: Valuasi) => `${v.hujan ? teks.hujan : teks.cerah}, ${v.payung ? teks.payung : teks.tanpaPayung}`
  const kolom: KolomTabel[] = terbuka
    ? pilih.map((id) => ({
        id,
        judul: teks.kolom[id],
        labelJudul: teks.kalimat[id],
        sel: (v: Valuasi) => ({ ya: nilai(formula[id], v) }),
        terisi: true,
        labelYa: teks.ditepati,
        labelTidak: teks.dilanggar,
      }))
    : []
  const pembeda = dunia.filter(beda)
  const ringkas =
    dua && a && b
      ? isi(teks.ariaBanding, { a: teks.kolom[a], b: teks.kolom[b], status: kembar ? teks.kembar : teks.tidakKembar }) +
        (pembeda.length ? ' ' + isi(teks.ariaBeda, { hari: pembeda.map(namaHari).join(` ${teks.dan} `) }) : '')
      : ''
  const ratna = infoTokoh('ratna')

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.tebakTanya}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      hasil={
        <>
          <p className="sr-only" data-aria-ringkas>
            {ringkas}
          </p>
          {lengkap && tebakan && (
            <HasilTebakan tepat={tebakan === 'dibalik-ditidakkan'} judul={tebakan === 'dibalik-ditidakkan' ? teks.tepat : teks.meleset}>
              {teks.umpanBalikTebakan[tebakan] ?? ''}
            </HasilTebakan>
          )}
        </>
      }
    >
      <div data-peraga="balik-janji" data-fase={!terbuka ? 'tebak' : lengkap ? 'selesai' : 'banding'} className="space-y-3">
        <p className="text-xs text-slate-600 dark:text-slate-400">{teks.pemicu}</p>
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 60 72" width="48" height="58" aria-hidden="true" className="shrink-0">
            <path d="M6 22 Q30 -4 54 22 Z" fill="#6366f1" />
            <line x1="30" y1="20" x2="30" y2="44" stroke="#334155" strokeWidth="2" />
            <path d="M14 72 Q14 50 30 48 Q46 50 46 72 Z" fill={ratna.warnaBaju} />
            <circle cx="30" cy="38" r="10" fill="#f2c79b" />
            <circle cx="26.5" cy="38" r="1.3" fill="#334155" />
            <circle cx="33.5" cy="38" r="1.3" fill="#334155" />
          </svg>
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            {teks.namaRatna}: “{teks.kalimat.asli}”
          </p>
        </div>
        <div role="group" aria-label={teks.pilihDua} className="grid grid-cols-1 gap-1.5 min-[480px]:grid-cols-2">
          {URUT.map((id) => {
            const dipilih = terbuka && pilih.includes(id)
            return (
              <button
                key={id}
                type="button"
                data-kalimat={id}
                data-dipilih={dipilih ? 'ya' : 'tidak'}
                aria-pressed={dipilih}
                disabled={!terbuka}
                onClick={() => ketuk(id)}
                className={`flex min-h-11 items-start gap-2 rounded-lg border-2 px-2.5 py-1.5 text-left text-sm transition active:scale-[.98] disabled:cursor-default disabled:opacity-70 motion-reduce:transition-none ${
                  dipilih
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-950 dark:border-indigo-400 dark:bg-indigo-950 dark:text-indigo-50'
                    : 'border-slate-300 bg-white text-slate-800 hover:border-indigo-400 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100'
                }`}
              >
                <span aria-hidden="true" className="mt-0.5 font-bold text-indigo-700 dark:text-indigo-300">
                  {dipilih ? '●' : '○'}
                </span>
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{teks.kolom[id]}</span>“{teks.kalimat[id]}”
                </span>
              </button>
            )
          })}
        </div>
        {terbuka && !dua && <p className="text-xs text-slate-600 dark:text-slate-400">{teks.pilihDua}</p>}
        <TabelDunia
          key={pilih.join('|')}
          dunia={dunia}
          atom={atomHari}
          lang={lang}
          kolom={kolom}
          kunci={ruang.kunci}
          label={teks.labelTabel}
          jeda={JEDA}
          lebarKolom={4.5}
          nomor={false}
          judulAtom={(x) => (x === 'hujan' ? teks.hari : '')}
          selAtom={(x, v) =>
            x === 'hujan' ? (
              <span aria-hidden="true" className="text-lg leading-none">
                {v.hujan ? '☔' : '☀️'}
              </span>
            ) : (
              <span aria-hidden="true" className={`relative text-lg leading-none ${v.payung ? '' : 'opacity-40'}`}>
                ☂️
                {!v.payung && <span className="absolute inset-x-0 top-1/2 h-0.5 -rotate-45 bg-slate-700 dark:bg-slate-200" />}
              </span>
            )
          }
          labelSelAtom={(x, v) => (x === 'hujan' ? (v.hujan ? teks.hujan : teks.cerah) : v.payung ? teks.payung : teks.tanpaPayung)}
          {...(dua ? { pembeda: beda } : {})}
          dataBaris={(v) => ({ 'data-hari': `${v.hujan ? 'hujan' : 'cerah'}-${v.payung ? 'payung' : 'tanpa'}` })}
        />
        {dua && (
          <p data-kembar={kembar ? 'ya' : 'tidak'} className="text-center">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold ${
                kembar ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-100' : 'bg-violet-100 text-violet-900 dark:bg-violet-900/40 dark:text-violet-100'
              }`}
            >
              <span aria-hidden="true">{kembar ? '=' : '≠'}</span>
              {kembar ? teks.kembar : teks.tidakKembar}
            </span>
          </p>
        )}
      </div>
    </PanggungPeraga>
  )
}

