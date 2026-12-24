import { useEffect, useMemo, useRef, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../../inti/components/TebakPilihan.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { nilai, type Formula } from '../../lib/formula.js'
import { ruangPulau } from '../../lib/ruang-dunia.js'
import { TOMBOL } from '../bersama/gaya.js'
import { bolehGerak } from '../bersama/gerak.js'
import { RakKecil } from './RakKecil.js'

/**
 * Peraga #27 "Sisi Balik Ubin" (05 #27). Empat kalimat Raka–Tika tersusun
 * dari ubin; tiap kalimat punya rak 4 kartu kecil yang menyala di dunia
 * tempat kalimat benar. "Balik ubin" memutar semua ubin ke sisi simbol
 * (rotateY 300 ms; reduced-motion langsung berganti); kartu tidak
 * bergerak sama sekali. Ubin juga bisa dibalik satu per satu. Legenda
 * terisi setiap kali simbol baru pertama kali terlihat.
 * Simbol ¬ ∧ ∨ → ↔ pertama kali boleh muncul di lesson ini (A9, SYM-L).
 */
export interface UbinSisi {
  readonly id: string
  readonly kata: string
  /** '' = ubin hilang di sisi simbol (mis. "kalau" pada "kalau … maka") */
  readonly simbol: string
}
export type BagianKalimat = UbinSisi | { readonly kelompok: readonly UbinSisi[] }

export interface TeksSisiBalik {
  readonly label: string
  readonly tebakTanya: string
  readonly opsiTebakan: readonly { readonly id: string; readonly teks: string }[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly tepat: string
  readonly meleset: string
  readonly pemicu: string
  readonly tombolBalik: string
  readonly tombolKata: string
  readonly kalimatKe: string
  readonly kalimat: readonly (readonly BagianKalimat[])[]
  readonly legendaJudul: string
  readonly legenda: Readonly<Record<string, string>>
  readonly ariaBalik: string
  readonly ariaKembali: string
  readonly namaSimbol: Readonly<Record<string, string>>
  readonly balikSatu: string
}

const PENGHUBUNG = ['¬', '∧', '∨', '→', '↔'] as const
const URUT_LEGENDA = ['¬', '∧', '∨', '→', '↔', 'R', 'T'] as const

const semuaUbin = (k: readonly BagianKalimat[]): UbinSisi[] => k.flatMap((b) => ('kelompok' in b ? b.kelompok : [b]))
const simbolDi = (u: UbinSisi): string[] => [...u.simbol].filter((c) => (URUT_LEGENDA as readonly string[]).includes(c))

function Ubin({ u, simbol, onKetuk, label, putar }: { u: UbinSisi; simbol: boolean; onKetuk: () => void; label: string; putar: number }) {
  const ref = useRef<HTMLButtonElement>(null)
  const awal = useRef(true)
  useEffect(() => {
    if (awal.current) {
      awal.current = false
      return
    }
    if (!bolehGerak() || !ref.current?.animate) return
    ref.current.animate([{ transform: 'rotateY(90deg)' }, { transform: 'rotateY(0deg)' }], { duration: 300, easing: 'ease-out' })
  }, [simbol, putar])
  const hilang = simbol && u.simbol === ''
  return (
    <button
      ref={ref}
      type="button"
      data-ubin={u.id}
      data-sisi={simbol ? 'simbol' : 'kata'}
      aria-label={label}
      onClick={onKetuk}
      className={`inline-flex min-h-11 items-center justify-center rounded-lg border-2 text-sm font-semibold transition-colors motion-reduce:transition-none ${
        hilang
          ? 'min-w-11 border-dashed border-slate-200 px-1 text-slate-300 dark:border-slate-700 dark:text-slate-600'
          : simbol
            ? 'min-w-11 border-indigo-400 bg-indigo-50 px-2 font-mono text-lg text-indigo-900 dark:border-indigo-500 dark:bg-indigo-950 dark:text-indigo-100'
            : 'border-slate-300 bg-white px-2.5 text-slate-800 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100'
      }`}
    >
      <span aria-hidden="true">{hilang ? '·' : simbol ? u.simbol : u.kata}</span>
    </button>
  )
}

export function PeragaSisiBalik({
  teks,
  lang,
  formula,
  onDicoba,
}: {
  readonly teks: TeksSisiBalik
  readonly lang: Lang
  readonly formula: readonly Formula[]
  readonly onDicoba?: () => void
}) {
  const tokoh = useMemo(() => ['raka', 'tika'] as const, [])
  const ruang = useMemo(() => ruangPulau(tokoh), [tokoh])
  const dunia = ruang.semua()
  const [tebakan, setTebakan] = useState<string | null>(null)
  /** sisi per ubin: kunci `${kalimat}:${ubin}` → true = simbol */
  const [sisi, setSisi] = useState<ReadonlyMap<string, boolean>>(new Map())
  const [terlihat, setTerlihat] = useState<readonly string[]>([])
  const [putar, setPutar] = useState(0)
  const [dibalik, setDibalik] = useState(false)
  const [aria, setAria] = useState('')

  const kunci = (i: number, u: UbinSisi) => `${i}:${u.id}`
  const catat = (us: readonly UbinSisi[]) =>
    setTerlihat((t) => {
      const baru = [...t]
      for (const c of us.flatMap(simbolDi)) if (!baru.includes(c)) baru.push(c)
      return baru
    })

  const balikSemua = () => {
    const keSimbol = !dibalik
    const m = new Map<string, boolean>()
    teks.kalimat.forEach((k, i) => semuaUbin(k).forEach((u) => m.set(kunci(i, u), keSimbol)))
    setSisi(m)
    setPutar((p) => p + 1)
    setDibalik(keSimbol)
    if (keSimbol) {
      catat(teks.kalimat.flatMap(semuaUbin))
      const s1 = teks.kalimat[0] ?? []
      const bacaan = s1
        .flatMap((b) => ('kelompok' in b ? ['(', ...b.kelompok.map((u) => u.simbol), ')'] : [b.simbol]))
        .filter((s) => s !== '')
        .map((s) => teks.namaSimbol[s] ?? s)
        .join(' ')
      setAria(teks.ariaBalik.replace('{s1}', bacaan))
      onDicoba?.()
    } else setAria(teks.ariaKembali)
  }

  const balikSatu = (i: number, u: UbinSisi) => {
    const k = kunci(i, u)
    const keSimbol = !sisi.get(k)
    setSisi((s) => new Map(s).set(k, keSimbol))
    if (keSimbol) catat([u])
  }

  const semuaTerlihat = PENGHUBUNG.every((c) => terlihat.includes(c))
  const terbuka = tebakan !== null

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.tebakTanya}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        <button type="button" data-aksi="balik" disabled={!terbuka} onClick={balikSemua} className={TOMBOL}>
          {dibalik ? teks.tombolKata : teks.tombolBalik}
        </button>
      }
      hasil={
        <>
          <p className="sr-only" aria-live="polite" data-aria-ringkas>
            {aria}
          </p>
          {dibalik && tebakan && (
            <HasilTebakan tepat={tebakan === 'tetap'} judul={tebakan === 'tetap' ? teks.tepat : teks.meleset}>
              {teks.umpanBalikTebakan[tebakan] ?? ''}
            </HasilTebakan>
          )}
        </>
      }
    >
      <div data-peraga="sisi-balik" data-simbol-terlihat={terlihat.join(',')} data-lengkap={semuaTerlihat ? 'ya' : 'tidak'} className="space-y-3">
        <p className="text-xs text-slate-600 dark:text-slate-400">{teks.pemicu}</p>
        <ol className="space-y-3">
          {teks.kalimat.map((k, i) => {
            const f = formula[i] as Formula
            const ubin = semuaUbin(k)
            const modeKalimat = ubin.every((u) => sisi.get(kunci(i, u))) ? 'simbol' : ubin.some((u) => sisi.get(kunci(i, u))) ? 'campur' : 'kata'
            const render = (u: UbinSisi) => (
              <Ubin
                key={u.id}
                u={u}
                simbol={terbuka && (sisi.get(kunci(i, u)) ?? false)}
                putar={putar}
                label={`${sisi.get(kunci(i, u)) ? (u.simbol ? teks.namaSimbol[u.simbol] ?? u.simbol : u.kata) : u.kata}. ${teks.balikSatu}`}
                onKetuk={() => terbuka && balikSatu(i, u)}
              />
            )
            return (
              <li key={i} data-kalimat={i + 1} data-mode={modeKalimat} className="grid grid-cols-1 items-center gap-2 rounded-xl border border-slate-200 p-2 min-[560px]:grid-cols-[1fr_auto] dark:border-slate-700">
                <div className="flex flex-wrap items-center gap-1" style={{ perspective: '600px' }}>
                  <span className="mr-1 text-xs font-semibold text-slate-500 dark:text-slate-400">{teks.kalimatKe.replace('{n}', String(i + 1))}</span>
                  {k.map((b, j) =>
                    'kelompok' in b ? (
                      <span
                        key={j}
                        data-kelompok
                        className={`inline-flex flex-wrap items-center gap-1 rounded-lg px-1 py-0.5 ${
                          modeKalimat === 'simbol' ? '' : 'border border-slate-400 dark:border-slate-500'
                        }`}
                      >
                        {modeKalimat === 'simbol' && (
                          <span aria-hidden="true" data-kurung className="font-mono text-xl font-bold text-indigo-700 dark:text-indigo-300">
                            (
                          </span>
                        )}
                        {b.kelompok.map(render)}
                        {modeKalimat === 'simbol' && (
                          <span aria-hidden="true" data-kurung className="font-mono text-xl font-bold text-indigo-700 dark:text-indigo-300">
                            )
                          </span>
                        )}
                      </span>
                    ) : (
                      render(b)
                    ),
                  )}
                </div>
                <div className="w-full max-w-60 justify-self-center min-[560px]:w-48">
                  <RakKecil dunia={dunia} tokoh={tokoh} lang={lang} kunci={ruang.kunci} keadaan={(v) => (nilai(f, v) ? 'menyala' : 'redup')} ukuran="mini" kolom={4} />
                </div>
              </li>
            )
          })}
        </ol>
        {terlihat.length > 0 && (
          <div data-legenda className="rounded-lg bg-slate-50 p-2 text-sm dark:bg-slate-800/60">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{teks.legendaJudul}</p>
            <ul className="grid grid-cols-1 gap-x-4 gap-y-0.5 min-[480px]:grid-cols-2">
              {URUT_LEGENDA.filter((c) => terlihat.includes(c)).map((c) => (
                <li key={c} data-legenda-simbol={c} className="text-slate-800 dark:text-slate-100">
                  <span className="inline-block w-6 font-mono text-base font-bold text-indigo-700 dark:text-indigo-300">{c}</span>
                  {teks.legenda[c]}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </PanggungPeraga>
  )
}
