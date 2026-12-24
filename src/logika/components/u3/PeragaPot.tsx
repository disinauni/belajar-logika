import { useEffect, useMemo, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import { TebakAngka } from '../../../inti/components/TebakAngka.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import type { Valuasi } from '../../lib/formula.js'
import { ruangKasus, type DuniaLapis } from '../../lib/ruang-dunia.js'
import { entriKasus } from '../../lib/teka-teki/index.js'
import { infoTokoh, namaTokoh } from '../../lib/tokoh.js'
import { isi, TEKS_UMUM } from '../bersama/teks.js'
import { Tokoh } from '../bersama/Tokoh.js'
import { hidupKasus, type KunciLepas } from './pelaku-bantu.js'
import { RakBerlapis } from './RakBerlapis.js'
import { TEKS_U3 } from './teks-u3.js'

/**
 * Peraga #20 "Rak Dua Lapis" (L-16 berlapis + caping), 05 #20. 3 kolom
 * pelaku × 8 kartu mini topi = 24 dunia (`ruangKasus`, bukan ditulis).
 * Empat tombol pelepas (aturan, tiga ucapan) urutan bebas; dunia yang
 * tidak memenuhi semua yang dilepas jatuh di semua kolom sekaligus.
 * Ucapan Siti hanya menyangkut topi: pola jatuhnya sama di ketiga kolom,
 * disorot 1 detik.
 */
export interface TeksPeragaPot {
  readonly label: string
  readonly pemicu: string
  readonly tanya: string
  readonly opsiAngka: readonly number[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly jawab: number
  readonly ucapan: Readonly<Record<string, string>>
  readonly papanAturan: string
  readonly kolomPelaku: string
  readonly lepasAturan: string
  readonly lepasUcapan: string
  readonly kolomMustahil: string
  readonly ariaAturan: string
  readonly ariaUcapan: string
  readonly ariaSeragam: string
  readonly pelaku: string
  readonly tepat: string
  readonly meleset: string
}

export function PeragaPot({ teks, lang, onDicoba }: { readonly teks: TeksPeragaPot; readonly lang: Lang; readonly onDicoba: () => void }) {
  const T = TEKS_U3[lang]
  const TU = TEKS_UMUM[lang]
  const k = useMemo(() => entriKasus('u3.pot').kasus, [])
  const tokoh = k.tokoh ?? []
  const semua = useMemo(() => ruangKasus(k).semua() as DuniaLapis<string>[], [k])
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [dilepas, setDilepas] = useState<readonly KunciLepas[]>([])
  const [seragam, setSeragam] = useState(false)
  const [pesan, setPesan] = useState('')
  const hidup = useMemo(() => hidupKasus(k, dilepas), [k, dilepas])
  const sisa = hidup.filter(Boolean).length
  const fase = tebakan === null ? 'tebak' : sisa === 1 ? 'selesai' : 'main'
  const akhir = sisa === 1 ? semua[hidup.indexOf(true)] : undefined

  useEffect(() => {
    if (!seragam) return
    const id = window.setTimeout(() => setSeragam(false), 1000)
    return () => window.clearTimeout(id)
  }, [seragam])

  const kolom = (k.tersangka ?? []).map((x) => {
    const idx = semua.flatMap((w, i) => (w.fakta === x ? [i] : []))
    return { id: x, judul: isi(teks.kolomPelaku, { nama: namaTokoh(x) }), topi: idx.map((i) => (semua[i] as DuniaLapis<string>).topi), hidup: idx.map((i) => hidup[i] ?? false) }
  })

  const lepas = (d: KunciLepas) => {
    if (dilepas.length === 0) onDicoba()
    const baru = [...dilepas, d]
    setDilepas(baru)
    const h = hidupKasus(k, baru)
    const n = h.filter(Boolean).length
    const perKolom = (k.tersangka ?? []).map((x) => semua.filter((w, i) => w.fakta === x && h[i]).length)
    const u = typeof d === 'number' ? k.ucapan[d] : undefined
    const sama = u !== undefined && !JSON.stringify(u.isi).includes('pelaku:')
    if (sama) setSeragam(true)
    setPesan(
      `${d === 'aturan' ? isi(teks.ariaAturan, { n, rinci: perKolom.join(', ') }) : isi(teks.ariaUcapan, { nama: namaTokoh(u?.tokoh ?? ''), n })}${sama ? ' ' + teks.ariaSeragam : ''}`,
    )
  }

  const tombol = (d: KunciLepas, label: string) => (
    <button
      key={String(d)}
      type="button"
      data-lepas={String(d)}
      data-dilepas={dilepas.includes(d) ? 'ya' : 'tidak'}
      disabled={tebakan === null || dilepas.includes(d)}
      onClick={() => lepas(d)}
      className="inline-flex min-h-11 items-center rounded-lg border-2 border-indigo-400 bg-white px-3 text-sm font-semibold text-indigo-900 hover:bg-indigo-50 disabled:border-slate-300 disabled:text-slate-500 dark:border-indigo-500 dark:bg-slate-900 dark:text-indigo-100 dark:disabled:border-slate-700 dark:disabled:text-slate-500"
    >
      {dilepas.includes(d) ? '✓ ' : ''}
      {label}
    </button>
  )

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={
        <div data-tebakan-peraga>
          <p className="mb-2 text-sm text-slate-800 dark:text-slate-200">{teks.tanya}</p>
          <TebakAngka opsi={teks.opsiAngka} nilai={tebakan} onPilih={setTebakan} lang={lang} />
        </div>
      }
      kontrol={
        tebakan !== null ? (
          <div className="flex flex-wrap gap-1.5">
            {tombol('aturan', teks.lepasAturan)}
            {k.ucapan.map((u, i) => tombol(i, isi(teks.lepasUcapan, { nama: namaTokoh(u.tokoh) })))}
          </div>
        ) : undefined
      }
      hasil={
        tebakan !== null ? (
          <HasilTebakan tepat={tebakan === teks.jawab} judul={tebakan === teks.jawab ? teks.tepat : teks.meleset}>
            {teks.umpanBalikTebakan[String(tebakan)] ?? ''}
          </HasilTebakan>
        ) : undefined
      }
    >
      <div data-peraga="rak-berlapis" data-fase={fase} data-sisa={sisa} className="space-y-3">
        <ul className="grid gap-1">
          {k.ucapan.map((u) => (
            <li key={u.tokoh} className="text-sm text-slate-900 dark:text-slate-100">
              <span className="font-semibold">{namaTokoh(u.tokoh)}:</span> “{teks.ucapan[u.tokoh] ?? ''}”
            </li>
          ))}
        </ul>
        <p className="rounded-lg border-2 border-amber-500 bg-amber-50 px-3 py-1.5 text-center text-sm font-bold text-amber-900 dark:border-amber-400 dark:bg-amber-950/40 dark:text-amber-100">{teks.papanAturan}</p>
        {tebakan !== null && (
          <>
            <p data-penghitung className="text-sm font-medium text-slate-800 dark:text-slate-200">
              {isi(T.dunia, { n: sisa })}
            </p>
            <RakBerlapis kolom={kolom} tokoh={tokoh} lang={lang} labelMustahil={teks.kolomMustahil} seragam={seragam} />
          </>
        )}
        {akhir && (
          <div data-dunia-akhir className="flex flex-wrap items-end justify-center gap-3 rounded-xl border-2 border-emerald-500 bg-emerald-50 p-2 dark:border-emerald-400 dark:bg-emerald-950/30">
            {tokoh.map((x) => (
              <div key={x} className="flex flex-col items-center">
                {akhir.fakta === x && <span className="mb-0.5 rounded bg-rose-700 px-1.5 text-[10px] font-bold uppercase text-white">{teks.pelaku}</span>}
                <Tokoh ukuran="kecil" nama={infoTokoh(x).nama} topi={(akhir.topi as Valuasi)[x] ?? null} warnaBaju={infoTokoh(x).warnaBaju} labelAria="" huruf={{ jujur: TU.hurufJujur, pembual: TU.hurufPembual }} />
                <span className="text-[11px] font-semibold text-slate-800 dark:text-slate-100">{namaTokoh(x)}</span>
              </div>
            ))}
          </div>
        )}
        <p className="sr-only" aria-live="polite">
          {pesan}
        </p>
      </div>
    </PanggungPeraga>
  )
}
