import { useEffect, useMemo, useRef, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../../inti/components/TebakPilihan.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { nilai } from '../../lib/formula.js'
import { selesaikan, ucapanCocok } from '../../lib/pulau.js'
import { cariTekaTeki } from '../../lib/teka-teki/index.js'
import { infoTokoh } from '../../lib/tokoh.js'
import { TOMBOL } from '../bersama/gaya.js'
import { bolehGerak } from '../bersama/gerak.js'
import { Gelembung } from '../bersama/Gelembung.js'
import { isi, TEKS_UMUM } from '../bersama/teks.js'
import { Tokoh, type Topi } from '../bersama/Tokoh.js'

/**
 * Peraga #25 "Tiga Kartu Febri" (05 #25): satu warga, tiga kartu ucapan.
 * Untuk setiap kartu: tebak dulu siapa yang bisa mengucapkannya, lalu
 * Ucapkan. Caping berputar ke J (gelembung menyala ✓/✗), lalu ke P;
 * panel dua dunia mini terisi "isi kalimat" dan "cocok dengan topi".
 * Putusan dihitung `selesaikan` atas teka-teki `u4.febri-1/2/3`.
 * K3 (kalimat Citra): caping berganti-ganti tiga kali lalu berhenti;
 * di reduced-motion tidak berputar (L9).
 */
type IdKartu = 'K1' | 'K2' | 'K3'
type Putusan = 'jujur' | 'pembual' | 'dua' | 'tak-seorang'

export interface TeksTigaKalimat {
  readonly label: string
  readonly pemicu: string
  readonly tebakTanya: string
  readonly opsiTebakan: readonly { readonly id: string; readonly teks: string }[]
  readonly umpanBalikPerKartu: Readonly<Record<IdKartu, Readonly<Record<string, string>>>>
  readonly kartu: Readonly<Record<IdKartu, string>>
  readonly kartuKe: string
  readonly ucapkan: string
  readonly isiKalimat: string
  readonly cocokTopi: string
  readonly teksBenar: string
  readonly teksSalah: string
  readonly duniaJujur: string
  readonly duniaPembual: string
  readonly putusan: Readonly<Record<Putusan, string>>
  readonly tepat: string
  readonly meleset: string
  readonly aria: string
  readonly ariaDunia: string
  readonly ya: string
  readonly tidak: string
}

const KARTU: readonly IdKartu[] = ['K1', 'K2', 'K3']
const ID_TEKA: Record<IdKartu, string> = { K1: 'u4.febri-1', K2: 'u4.febri-2', K3: 'u4.febri-3' }
const LANGKAH = 700

export function PeragaTigaKalimat({ teks, lang, onDicoba }: { readonly teks: TeksTigaKalimat; readonly lang: Lang; readonly onDicoba?: () => void }) {
  const T = TEKS_UMUM[lang]
  const tt = useMemo(() => Object.fromEntries(KARTU.map((k) => [k, cariTekaTeki(ID_TEKA[k])])) as Record<IdKartu, ReturnType<typeof cariTekaTeki>>, [])
  const [tebakan, setTebakan] = useState<Partial<Record<IdKartu, string>>>({})
  const [aktif, setAktif] = useState(0)
  /** 0 belum, 1 topi J, 2 topi P (selesai) */
  const [tahap, setTahap] = useState<Partial<Record<IdKartu, number>>>({})
  const [topi, setTopi] = useState<Topi>(null)
  const [denyut, setDenyut] = useState(0)
  const timer = useRef<number[]>([])
  useEffect(() => () => timer.current.forEach((id) => window.clearTimeout(id)), [])

  const kartu = KARTU[aktif] as IdKartu
  const t = tt[kartu]
  const u = t.ucapan[0]
  const tahapIni = tahap[kartu] ?? 0
  const semuaSelesai = KARTU.every((k) => tahap[k] === 2)

  const putusan = (k: IdKartu): Putusan => {
    const h = selesaikan(tt[k])
    if (h.status === 'nol') return 'tak-seorang'
    if (h.status === 'banyak') return 'dua'
    return h.solusi[0]?.febri ? 'jujur' : 'pembual'
  }

  const tunda = (f: () => void, ms: number) => timer.current.push(window.setTimeout(f, ms))

  const ucapkan = () => {
    const gerak = bolehGerak()
    setTopi(true)
    setDenyut((d) => d + 1)
    setTahap((s) => ({ ...s, [kartu]: 1 }))
    const akhir = () => {
      setTopi(false)
      setDenyut((d) => d + 1)
      setTahap((s) => ({ ...s, [kartu]: 2 }))
      // K3: caping terus berganti, tiga putaran, lalu berhenti (L9)
      if (putusan(kartu) === 'tak-seorang' && gerak)
        [1, 2, 3, 4].forEach((n) => tunda(() => (setTopi(n === 4 ? null : n % 2 === 1), setDenyut((d) => d + 1)), n * 380))
    }
    if (gerak) tunda(akhir, LANGKAH)
    else akhir()
  }

  useEffect(() => {
    if (semuaSelesai) onDicoba?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- sekali
  }, [semuaSelesai])

  const cocokDi = (febri: boolean) => (u ? ucapanCocok(u, { febri }) : false)
  const isiDi = (febri: boolean) => (u ? nilai(u.isi, { febri }) : false)
  const status = tahapIni === 0 ? 'netral' : topi === null ? 'tidak' : cocokDi(topi) ? 'cocok' : 'tidak'
  const info = infoTokoh('febri')
  const p = tahapIni === 2 ? putusan(kartu) : null
  const tebak = tebakan[kartu] ?? null

  const ringkas =
    tahapIni === 2
      ? isi(teks.aria, {
          n: aktif + 1,
          j: isi(teks.ariaDunia, { isi: isiDi(true) ? teks.teksBenar : teks.teksSalah, cocok: cocokDi(true) ? teks.ya : teks.tidak }),
          p: isi(teks.ariaDunia, { isi: isiDi(false) ? teks.teksBenar : teks.teksSalah, cocok: cocokDi(false) ? teks.ya : teks.tidak }),
          putusan: p ? teks.putusan[p] : '',
        })
      : ''

  const dunia = (febri: boolean) => {
    const terisi = tahapIni === 2 || (tahapIni === 1 && febri)
    return (
      <div
        data-dunia={febri ? 'J' : 'P'}
        {...(terisi ? { 'data-isi': isiDi(febri) ? 'benar' : 'salah', 'data-cocok': cocokDi(febri) ? 'ya' : 'tidak' } : {})}
        className="rounded-lg border-2 border-slate-300 bg-white p-2 text-xs dark:border-slate-600 dark:bg-slate-900"
      >
        <p className="mb-1 font-semibold text-slate-800 dark:text-slate-100">{febri ? teks.duniaJujur : teks.duniaPembual}</p>
        <p className="mt-1 text-slate-600 dark:text-slate-400">
          <span className="block">{teks.isiKalimat}</span>
          <strong className="text-sm text-slate-900 dark:text-white">{terisi ? (isiDi(febri) ? teks.teksBenar : teks.teksSalah) : '…'}</strong>
        </p>
        <p className="mt-1 text-slate-600 dark:text-slate-400">
          <span className="block">{teks.cocokTopi}</span>
          <strong className={`text-sm ${terisi ? (cocokDi(febri) ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300') : ''}`}>
            {terisi ? (cocokDi(febri) ? `✓ ${teks.ya}` : `✗ ${teks.tidak}`) : '…'}
          </strong>
        </p>
      </div>
    )
  }

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={
        <div data-tebak-kartu={kartu}>
          <p className="mb-2 text-sm text-slate-800 dark:text-slate-200">{isi(teks.tebakTanya, { n: aktif + 1 })}</p>
          <TebakPilihan key={kartu} opsi={teks.opsiTebakan} nilai={tebak} onPilih={(x) => setTebakan((s) => ({ ...s, [kartu]: x }))} />
        </div>
      }
      kontrol={
        tahapIni === 0 ? (
          <button type="button" data-aksi="ucapkan" disabled={tebak === null} onClick={ucapkan} className={TOMBOL}>
            {teks.ucapkan}
          </button>
        ) : tahapIni === 2 && aktif < KARTU.length - 1 ? (
          <button
            type="button"
            data-aksi="kartu-berikut"
            onClick={() => {
              setAktif((a) => a + 1)
              setTopi(null)
            }}
            className={TOMBOL}
          >
            {isi(teks.kartuKe, { n: aktif + 2 })}
          </button>
        ) : undefined
      }
      hasil={
        <>
          <p className="sr-only" data-aria-ringkas>
            {ringkas}
          </p>
          {p && tebak && (
            <div className="space-y-2" data-putusan={p}>
              <p className="rounded-lg bg-slate-800 px-3 py-2 text-center text-sm font-semibold text-white dark:bg-slate-200 dark:text-slate-900">{teks.putusan[p]}</p>
              <HasilTebakan tepat={tebak === p} judul={tebak === p ? teks.tepat : teks.meleset}>
                {teks.umpanBalikPerKartu[kartu][tebak] ?? ''}
              </HasilTebakan>
            </div>
          )}
        </>
      }
    >
      <div data-peraga="tiga-kalimat" className="space-y-3">
        <div className="flex flex-wrap justify-center gap-1.5">
          {KARTU.map((k, i) => (
            <span
              key={k}
              data-kartu={k}
              data-diucapkan={tahap[k] === 2 ? 'ya' : 'tidak'}
              className={`rounded-lg border-2 px-2 py-1 text-xs font-medium ${
                i === aktif ? 'border-indigo-500 bg-indigo-50 text-indigo-900 dark:bg-indigo-950 dark:text-indigo-100' : tahap[k] === 2 ? 'border-slate-200 text-slate-500 line-through dark:border-slate-700' : 'border-slate-300 text-slate-700 dark:border-slate-600 dark:text-slate-300'
              }`}
            >
              {i + 1}. “{teks.kartu[k]}”
            </span>
          ))}
        </div>
        <div className="mx-auto flex max-w-56 flex-col items-center gap-3">
          {tahapIni > 0 ? (
            <Gelembung teks={teks.kartu[kartu]} status={status} denyut={denyut} labelStatus={status === 'cocok' ? T.cocok : status === 'tidak' ? T.tidakCocok : T.belumBisa} />
          ) : (
            <div className="min-h-9 w-full rounded-2xl border-2 border-dashed border-slate-300 px-2.5 py-1.5 text-center text-sm text-slate-500 dark:border-slate-600 dark:text-slate-400">…</div>
          )}
          <Tokoh id="febri" nama={info.nama} topi={topi} warnaBaju={info.warnaBaju} labelAria={`${info.nama}: ${topi === null ? T.belum : topi ? T.jujur : T.pembual}`} huruf={{ jujur: T.hurufJujur, pembual: T.hurufPembual }} />
        </div>
        <div className="grid grid-cols-2 gap-2">
          {dunia(true)}
          {dunia(false)}
        </div>
      </div>
    </PanggungPeraga>
  )
}
