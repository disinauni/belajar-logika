import { useEffect, useMemo, useRef, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { duniaLolos, semuaDunia, type TekaTeki, type Ucapan } from '../../lib/pulau.js'
import { cariTekaTeki } from '../../lib/teka-teki/index.js'
import { infoTokoh, namaTokoh } from '../../lib/tokoh.js'
import { TOMBOL_SEKUNDER } from '../bersama/gaya.js'
import { letup } from '../bersama/gerak.js'
import { isi, TEKS_UMUM, teksUcapan, tulisDunia, type ParafrasaUcapan } from '../bersama/teks.js'
import { Tokoh } from '../bersama/Tokoh.js'
import { PilihanTebak } from './PilihanTebak.js'
import { RakPulau } from './RakPulau.js'

/**
 * Mesin pilih-urut untuk proyek #7 (L-03 mode `pilih-urut`, 04 #7).
 * Sesudah tebakan dikunci, satu ketukan pada gelembung langsung melepas
 * ucapan itu (tanpa tebakan sisa per ucapan: yang ditebak di sini
 * ucapan terkuat, bukan banyak sisa). Panel "Dilepas pertama" mencatat
 * banyak kartu yang jatuh oleh ucapan yang dilepas paling dulu; tombol
 * "Mulai lagi dari 16 kartu" mengembalikan rak. Umpan balik tebakan
 * muncul begitu panel terisi ketiganya, karena baru saat itu ketiga
 * ucapan bisa dibandingkan. Wulan diam: gelembung kosong "diam saja".
 */
export interface TeksPulauEmpatWarga {
  readonly label: string
  readonly pemicu: string
  readonly opsiTebakan: readonly { readonly id: string; readonly teks: string }[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly tepat: string
  readonly meleset: string
  readonly ketukUcapan: string
  readonly lepaskan: string
  readonly jatuh: string
  readonly tersisa: string
  readonly mulaiLagi: string
  readonly judulPanel: string
  readonly barisPanel: string
  readonly belumPanel: string
  readonly lengkapiPanel: string
  readonly satu: string
  readonly dilepas: string
  readonly ariaLepas: string
}

/** Banyak kartu yang jatuh oleh setiap ucapan bila dilepas paling dulu (dihitung mesin). */
export function jatuhPertama(t: TekaTeki): Record<string, number> {
  const n = semuaDunia(t).length
  return Object.fromEntries(t.ucapan.map((u) => [u.tokoh, n - duniaLolos(t, [u]).length]))
}

/** Jejak sisa untuk urutan pelepasan tertentu (id tokoh). */
export function jejakUrutan(t: TekaTeki, urutan: readonly string[]): number[] {
  const pilih = urutan.map((x) => t.ucapan.find((u) => u.tokoh === x)).filter((u): u is Ucapan => u !== undefined)
  return [semuaDunia(t).length, ...pilih.map((_, i) => duniaLolos(t, pilih.slice(0, i + 1)).length)]
}

/** Tebakan "ucapan terkuat": id tokoh dengan jatuh pertama terbanyak, atau 'sama' bila seri. */
export function terkuat(t: TekaTeki): string {
  const j = jatuhPertama(t)
  const maks = Math.max(...Object.values(j))
  const juara = Object.keys(j).filter((x) => j[x] === maks)
  return juara.length === 1 ? (juara[0] as string) : 'sama'
}

export function PulauEmpatWarga({ teks, lang, ucapan, onLengkap }: { readonly teks: TeksPulauEmpatWarga; readonly lang: Lang; readonly ucapan?: ParafrasaUcapan; readonly onLengkap?: () => void }) {
  const T = TEKS_UMUM[lang]
  const t = useMemo(() => cariTekaTeki('u1.sari-tigor-umar-wulan'), [])
  const kunci = useMemo(() => terkuat(t), [t])
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [urutan, setUrutan] = useState<readonly string[]>([])
  const [panel, setPanel] = useState<Readonly<Record<string, number>>>({})
  const [terakhir, setTerakhir] = useState<{ k: number; n: number } | null>(null)
  const [pesan, setPesan] = useState('')
  const pencacah = useRef<HTMLSpanElement>(null)

  const aktif = urutan.map((x) => t.ucapan.find((u) => u.tokoh === x)).filter((u): u is Ucapan => u !== undefined)
  const sisa = duniaLolos(t, aktif).length
  const pembicara = t.ucapan.map((u) => u.tokoh)
  const panelLengkap = pembicara.every((x) => x in panel)
  const solusi = duniaLolos(t)

  useEffect(() => letup(pencacah.current), [sisa])
  useEffect(() => {
    if (panelLengkap) onLengkap?.()
  }, [panelLengkap]) // eslint-disable-line react-hooks/exhaustive-deps

  const lepas = (x: string) => {
    if (!tebakan || urutan.includes(x)) return
    const baru = [...urutan, x]
    const sesudah = duniaLolos(t, baru.map((y) => t.ucapan.find((u) => u.tokoh === y)).filter((u): u is Ucapan => u !== undefined)).length
    const k = sisa - sesudah
    setUrutan(baru)
    setTerakhir({ k, n: sisa })
    if (urutan.length === 0) setPanel((p) => ({ ...p, [x]: k }))
    setPesan(isi(teks.ariaLepas, { nama: namaTokoh(x), k, n: sisa, sisa: sesudah }))
  }
  const mulaiLagi = () => {
    setUrutan([])
    setTerakhir(null)
    setPesan('')
  }

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<PilihanTebak<string> opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} label={T.tebakanmu} />}
      kontrol={
        tebakan ? (
          <div className="space-y-3">
            <div data-panel-pertama className="rounded-lg border border-slate-200 bg-white p-2 dark:border-slate-700 dark:bg-slate-950">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">{teks.judulPanel}</p>
              <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-800 dark:text-slate-200">
                {pembicara.map((x) => (
                  <li key={x} {...{ [`data-jatuh-pertama-${x}`]: x in panel ? String(panel[x]) : '' }} className={x in panel ? 'font-semibold' : 'text-slate-500 dark:text-slate-400'}>
                    {x in panel ? isi(teks.barisPanel, { nama: namaTokoh(x), k: panel[x] ?? 0 }) : isi(teks.belumPanel, { nama: namaTokoh(x) })}
                  </li>
                ))}
              </ul>
            </div>
            {urutan.length > 0 && (
              <button type="button" data-aksi="mulai-lagi" onClick={mulaiLagi} className={TOMBOL_SEKUNDER}>
                {teks.mulaiLagi}
              </button>
            )}
            {!panelLengkap && urutan.length === pembicara.length && <p className="text-sm text-slate-700 dark:text-slate-300">{teks.lengkapiPanel}</p>}
          </div>
        ) : undefined
      }
      hasil={
        tebakan && panelLengkap ? (
          <HasilTebakan tepat={tebakan === kunci} judul={tebakan === kunci ? teks.tepat : teks.meleset}>
            {teks.umpanBalikTebakan[tebakan]}
          </HasilTebakan>
        ) : undefined
      }
    >
      <div data-mesin-dunia="pilih-urut" data-mode="pilih-urut" data-urutan={urutan.join(',')} className="space-y-3">
        {tebakan && urutan.length < pembicara.length && <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{teks.ketukUcapan}</p>}
        <ul className="grid gap-1.5 min-[480px]:grid-cols-2">
          {t.tokoh.map((x) => {
            const info = infoTokoh(x)
            const u = t.ucapan.find((v) => v.tokoh === x)
            const sudah = urutan.includes(x)
            const bisa = tebakan !== null && u !== undefined && !sudah
            const kalimat = u ? teksUcapan(t, x, lang, ucapan) : T.diam
            const isiBaris = (
              <>
                <Tokoh id={x} ukuran="kecil" nama={info.nama} topi={null} warnaBaju={info.warnaBaju} labelAria="" huruf={{ jujur: T.hurufJujur, pembual: T.hurufPembual }} />
                <span className="min-w-0 flex-1 text-left">
                  <strong className="font-semibold">{info.nama}:</strong> {u ? `“${kalimat}”` : <em className="text-slate-500 dark:text-slate-400">{kalimat}</em>}
                </span>
                {sudah && (
                  <span className="shrink-0 text-xs font-medium text-emerald-800 dark:text-emerald-300">
                    ▼ {urutan.indexOf(x) + 1}. {teks.dilepas}
                  </span>
                )}
              </>
            )
            const kelas = `flex w-full items-center gap-2 rounded-xl border-2 px-2 py-1 text-sm transition-colors duration-300 motion-reduce:transition-none ${
              sudah
                ? 'border-emerald-300 bg-emerald-50/60 text-slate-700 dark:border-emerald-800 dark:bg-emerald-900/10 dark:text-slate-300'
                : u
                  ? 'border-slate-300 bg-white text-slate-800 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'
                  : 'border-dashed border-slate-300 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-400'
            }`
            return (
              <li key={x} data-ucapan={u ? x : undefined} data-diam={u ? undefined : ''} data-dilepas={sudah ? '' : undefined}>
                {bisa ? (
                  <button type="button" aria-label={isi(teks.lepaskan, { nama: info.nama })} onClick={() => lepas(x)} className={`${kelas} min-h-11 hover:border-indigo-500`}>
                    {isiBaris}
                  </button>
                ) : (
                  <div className={`${kelas} min-h-11`}>{isiBaris}</div>
                )}
              </li>
            )
          })}
        </ul>
        <div className="flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1">
          <span className="flex items-baseline gap-2">
            <span ref={pencacah} data-tersisa={sisa} className="inline-block text-3xl font-bold tabular-nums text-indigo-700 dark:text-indigo-300">
              {sisa}
            </span>
            <span className="text-sm text-slate-600 dark:text-slate-400">{teks.tersisa}</span>
          </span>
          {terakhir && (
            <span data-jatuh={terakhir.k} className="text-sm font-medium text-slate-700 dark:text-slate-300">
              ({isi(teks.jatuh, { k: terakhir.k, n: terakhir.n })})
            </span>
          )}
        </div>
        <RakPulau t={t} aktif={aktif} lang={lang} tampilan="mini" />
        {sisa === 1 && solusi[0] && urutan.length === pembicara.length && (
          <p data-satu-dunia className="text-sm font-medium text-slate-900 dark:text-slate-100">
            {isi(teks.satu, { solusi: tulisDunia(lang, t.tokoh, solusi[0]) })}
          </p>
        )}
        <p className="sr-only" aria-live="polite">
          {pesan}
        </p>
      </div>
    </PanggungPeraga>
  )
}
