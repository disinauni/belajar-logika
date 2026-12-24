import { useEffect, useMemo, useRef, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { duniaLolos, jejakSaring, type TekaTeki, type Ucapan } from '../../lib/pulau.js'
import { cariTekaTeki } from '../../lib/teka-teki/index.js'
import { infoTokoh, namaTokoh } from '../../lib/tokoh.js'
import { TOMBOL_SEKUNDER } from '../bersama/gaya.js'
import { bolehGerak, letup } from '../bersama/gerak.js'
import { PilihBilangan } from '../bersama/PilihBilangan.js'
import { isi, TEKS_UMUM, teksUcapan, tulisDunia, type ParafrasaUcapan } from '../bersama/teks.js'
import { Tokoh } from '../bersama/Tokoh.js'
import { RakPulau } from './RakPulau.js'

/**
 * Mesin Dunia-dunia untuk #5 (L-03 mode `urut-tetap` + `ganti`, naskah
 * 04 #5). Dibangun di folder unit, bukan memakai `bersama/MesinDuniaDunia`,
 * karena #5 memakai blok teks `mesin` R01 apa adanya (pemicu, tebak,
 * alasan, satu, tebakGanti, mustahil…) dan umpan balik khusus tebakan
 * pertama; teks tetap komponen bersama berbeda. Rak, kartu, dan tombol
 * bilangan tetap komponen bersama.
 *
 * Memilih angka sekaligus melepas ucapan; kartu yang tidak cocok jatuh.
 * Sesudah tiga ucapan: "Ganti kalimat Euis", tebak dulu (0–8), lalu
 * ketiga ucapan diputar ulang (8 → 4 → 2 → 0; reduced-motion langsung).
 */
export interface TeksMesinU1 {
  readonly label: string
  readonly pemicu: string
  readonly tebak: string
  readonly tersisa: string
  readonly tepat: string
  readonly meleset: string
  readonly alasan: string
  readonly satu: string
  readonly ganti: string
  readonly tebakGanti: string
  readonly mustahilJudul: string
  readonly mustahilBadan: string
  readonly umpanBalikPertama: { readonly kurang: string; readonly lebih: string }
  readonly umpanBalikGanti: { readonly ada: string; readonly nol: string }
  readonly tebakanmu: string
  readonly dilepas: string
  readonly belumDilepas: string
  readonly ariaLepas: string
  readonly ariaMustahil: string
}

type Fase = 'jalan' | 'selesai' | 'tebak-ganti' | 'putar' | 'akhir'
const JEDA_PUTAR = 1100

export interface MesinDuniaU1Props {
  readonly teks: TeksMesinU1
  readonly lang: Lang
  /** Parafrasa gelembung (kalimat baru Euis). */
  readonly ucapan?: ParafrasaUcapan
  readonly onLengkap?: () => void
}

/** Umpan balik tebakan pertama (#5): dibanding kunci mesin. */
export const arahTebakan = (tebakan: number, nyata: number): 'kurang' | 'lebih' | 'tepat' => (tebakan < nyata ? 'kurang' : tebakan > nyata ? 'lebih' : 'tepat')

export function MesinDuniaU1({ teks, lang, ucapan, onLengkap }: MesinDuniaU1Props) {
  const T = TEKS_UMUM[lang]
  const asal = useMemo(() => cariTekaTeki('u1.cici-dodi-euis'), [])
  const baru = useMemo(() => cariTekaTeki('u1.cici-dodi-euis-mustahil'), [])
  const [fase, setFase] = useState<Fase>('jalan')
  const [n, setN] = useState(0) // banyak ucapan yang sudah dilepas
  const [hasil, setHasil] = useState<{ tebakan: number; nyata: number; tokoh: string; ke: number } | null>(null)
  const [tebakGanti, setTebakGanti] = useState<number | null>(null)
  const [pesan, setPesan] = useState('')
  const pencacah = useRef<HTMLSpanElement>(null)

  const t: TekaTeki = fase === 'jalan' || fase === 'selesai' ? asal : baru
  const aktif: readonly Ucapan[] = t.ucapan.slice(0, n)
  const sisa = duniaLolos(t, aktif).length
  const jejak = useMemo(() => jejakSaring(t), [t])
  const tokohGanti = 'euis'

  useEffect(() => letup(pencacah.current), [sisa])

  const umumkan = (ke: number, tt: TekaTeki) => {
    const u = tt.ucapan[ke - 1]
    const sebelum = jejak[ke - 1] ?? 0
    const sesudah = duniaLolos(tt, tt.ucapan.slice(0, ke)).length
    if (!u) return
    setPesan(isi(teks.ariaLepas, { nama: namaTokoh(u.tokoh), jatuh: sebelum - sesudah, sisa: sesudah }) + (sesudah === 0 ? ` ${teks.ariaMustahil}` : ''))
  }

  const lepas = (tebakan: number) => {
    const u = asal.ucapan[n]
    if (!u) return
    const ke = n + 1
    const nyata = duniaLolos(asal, asal.ucapan.slice(0, ke)).length
    setN(ke)
    setHasil({ tebakan, nyata, tokoh: u.tokoh, ke })
    umumkan(ke, asal)
    if (ke === asal.ucapan.length) setFase('selesai')
  }

  // putar ulang sesudah ganti kalimat; reduced-motion: keadaan akhir langsung
  useEffect(() => {
    if (fase !== 'putar') return
    const k = baru.ucapan.length
    if (!bolehGerak()) {
      setN(k)
      umumkan(k, baru)
      setFase('akhir')
      return
    }
    const ids = Array.from({ length: k }, (_, i) =>
      window.setTimeout(() => {
        setN(i + 1)
        umumkan(i + 1, baru)
      }, JEDA_PUTAR * (i + 1)),
    )
    ids.push(window.setTimeout(() => setFase('akhir'), JEDA_PUTAR * (k + 1)))
    return () => ids.forEach((id) => window.clearTimeout(id))
  }, [fase]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (fase === 'akhir') onLengkap?.()
  }, [fase]) // eslint-disable-line react-hooks/exhaustive-deps

  const solusi = duniaLolos(asal)
  const giliran = fase === 'jalan' ? t.ucapan[n] : undefined

  const umpanBalikHasil = (h: NonNullable<typeof hasil>): string => {
    const alasan = isi(teks.alasan, { nama: namaTokoh(h.tokoh) })
    if (h.ke !== 1) return alasan
    const arah = arahTebakan(h.tebakan, h.nyata)
    return arah === 'tepat' ? alasan : `${teks.umpanBalikPertama[arah]} ${alasan}`
  }

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      kontrol={
        <div className="space-y-3">
          {hasil && fase !== 'tebak-ganti' && fase !== 'putar' && fase !== 'akhir' && (
            <HasilTebakan tepat={hasil.tebakan === hasil.nyata} judul={isi(hasil.tebakan === hasil.nyata ? teks.tepat : teks.meleset, { n: hasil.nyata })}>
              <span className="mb-1 block text-xs opacity-80">{isi(teks.tebakanmu, { n: hasil.tebakan })}</span>
              {umpanBalikHasil(hasil)}
            </HasilTebakan>
          )}
          {giliran && (
            <div data-langkah={n}>
              <p className="mb-2 text-sm font-medium text-slate-800 dark:text-slate-200">{isi(teks.tebak, { nama: namaTokoh(giliran.tokoh) })}</p>
              <PilihBilangan key={n} opsi={Array.from({ length: sisa + 1 }, (_, k) => k)} onPilih={lepas} lang={lang} />
            </div>
          )}
          {fase === 'selesai' && solusi[0] && (
            <div className="space-y-3">
              <p data-satu-dunia className="text-sm font-medium text-slate-900 dark:text-slate-100">
                {isi(teks.satu, { solusi: tulisDunia(lang, asal.tokoh, solusi[0]) })}
              </p>
              <button
                type="button"
                data-aksi="ganti"
                onClick={() => {
                  setHasil(null)
                  setN(0)
                  setPesan('')
                  setFase('tebak-ganti')
                }}
                className={TOMBOL_SEKUNDER}
              >
                {teks.ganti}
              </button>
            </div>
          )}
          {fase === 'tebak-ganti' && (
            <div data-tebak-ganti>
              <p className="mb-2 text-sm font-medium text-slate-800 dark:text-slate-200">{isi(teks.tebakGanti, { kalimat: teksUcapan(baru, tokohGanti, lang, ucapan) })}</p>
              <PilihBilangan
                opsi={Array.from({ length: (jejak[0] ?? 0) + 1 }, (_, k) => k)}
                onPilih={(k) => {
                  setTebakGanti(k)
                  setFase('putar')
                }}
                lang={lang}
              />
            </div>
          )}
          {fase === 'putar' && tebakGanti !== null && (
            <p data-tebakan-ganti={tebakGanti} className="text-sm text-slate-700 dark:text-slate-300">
              {isi(teks.tebakanmu, { n: tebakGanti })}
            </p>
          )}
        </div>
      }
      hasil={
        fase === 'akhir' && tebakGanti !== null ? (
          <div className="space-y-3">
            <HasilTebakan tepat={tebakGanti === sisa} judul={isi(tebakGanti === sisa ? teks.tepat : teks.meleset, { n: sisa })}>
              <span className="mb-1 block text-xs opacity-80">{isi(teks.tebakanmu, { n: tebakGanti })}</span>
              {tebakGanti === sisa ? teks.umpanBalikGanti.nol : teks.umpanBalikGanti.ada}
            </HasilTebakan>
            {sisa === 0 && (
              <div data-mustahil className="rounded-lg border-2 border-red-300 bg-red-50 p-3 dark:border-red-800 dark:bg-red-950/30">
                <p className="font-semibold text-red-900 dark:text-red-200">
                  <span aria-hidden="true">✗ </span>
                  {teks.mustahilJudul}
                </p>
                <p className="mt-1 text-sm text-red-900 dark:text-red-200">{teks.mustahilBadan}</p>
              </div>
            )}
          </div>
        ) : undefined
      }
    >
      <div data-mesin-dunia="urut-tetap" data-mode="urut-tetap" data-fase={fase} data-dunia-runtuh={(jejak[0] ?? 0) - sisa} className="space-y-3">
        <ol className="space-y-2">
          {t.ucapan.map((u, i) => {
            const info = infoTokoh(u.tokoh)
            const sudah = i < n
            const sekarang = giliran?.tokoh === u.tokoh
            const diganti = t === baru && u.tokoh === tokohGanti
            return (
              <li
                key={`${t.id}-${u.tokoh}`}
                data-ucapan={u.tokoh}
                data-dilepas={sudah ? '' : undefined}
                className={`flex items-center gap-2 rounded-xl border-2 px-2 py-1.5 text-sm transition-colors duration-500 motion-reduce:transition-none ${
                  sudah
                    ? 'border-emerald-300 bg-emerald-50/60 text-slate-700 dark:border-emerald-800 dark:bg-emerald-900/10 dark:text-slate-300'
                    : sekarang
                      ? 'border-indigo-500 bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white'
                      : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                <Tokoh id={u.tokoh} ukuran="kecil" nama={info.nama} topi={null} warnaBaju={info.warnaBaju} labelAria="" huruf={{ jujur: T.hurufJujur, pembual: T.hurufPembual }} />
                <span className="min-w-0 flex-1">
                  <strong className="font-semibold">{info.nama}:</strong> “{teksUcapan(t, u.tokoh, lang, diganti ? ucapan : undefined)}”
                  {diganti && <span aria-hidden="true" className="ml-1 rounded bg-amber-100 px-1 text-xs font-semibold text-amber-900 dark:bg-amber-900/40 dark:text-amber-200">✎</span>}
                </span>
                <span className="shrink-0 text-xs font-medium text-slate-500 dark:text-slate-400">{sudah ? `▼ ${teks.dilepas}` : teks.belumDilepas}</span>
              </li>
            )
          })}
        </ol>
        <div className="flex items-baseline justify-center gap-2">
          <span ref={pencacah} data-tersisa={sisa} className="inline-block text-3xl font-bold tabular-nums text-indigo-700 dark:text-indigo-300">
            {sisa}
          </span>
          <span className="text-sm text-slate-600 dark:text-slate-400">{teks.tersisa}</span>
        </div>
        <RakPulau t={t} aktif={aktif} lang={lang} />
        <p className="sr-only" aria-live="polite">
          {pesan}
        </p>
      </div>
    </PanggungPeraga>
  )
}
