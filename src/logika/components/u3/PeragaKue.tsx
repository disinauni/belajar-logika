import { useEffect, useMemo, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../../inti/components/TebakPilihan.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { entriKasus } from '../../lib/teka-teki/index.js'
import { namaTokoh } from '../../lib/tokoh.js'
import { isi } from '../bersama/teks.js'
import { banyakBenar, benarPerUcapan } from './pelaku-bantu.js'
import { DeretUcapan, RakPelaku } from './RakPelaku.js'

/**
 * Peraga #19 "Tiga Kartu Tersangka" (L-16 satu lapis), 05 #19. Kartu
 * dunia dibuka satu per satu; hitungan "yang berkata benar" dihitung dari
 * formula kasus. Sesudah ketiganya terbuka, stempel aturan turun dan
 * kartu yang hitungannya tidak sama dengan aturan jatuh.
 */
export interface TeksPeragaKue {
  readonly label: string
  readonly pemicu: string
  readonly tanya: string
  readonly opsiTebakan: readonly { readonly id: string; readonly teks: string }[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly jawab: string
  readonly ucapan: Readonly<Record<string, string>>
  readonly papanAturan: string
  readonly stempel: string
  readonly ariaBuka: string
  readonly benarSingkat: string
  readonly tidakSingkat: string
  readonly tepat: string
  readonly meleset: string
}

export function PeragaKue({ teks, lang, onDicoba }: { readonly teks: TeksPeragaKue; readonly lang: Lang; readonly onDicoba: () => void }) {
  const e = useMemo(() => entriKasus('u3.kue'), [])
  const k = e.kasus
  const tersangka = k.tersangka ?? []
  const target = k.aturan?.find((a) => a.jenis === 'banyakBenar')
  const n = target && 'n' in target ? target.n : 1
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [terbuka, setTerbuka] = useState<readonly string[]>([])
  const [stempel, setStempel] = useState(false)
  const [pesan, setPesan] = useState('')
  const semua = terbuka.length === tersangka.length
  const jatuh = stempel ? tersangka.filter((x) => banyakBenar(k, x) !== n) : []
  const sisa = stempel ? tersangka.filter((x) => !jatuh.includes(x)) : []
  const fase = tebakan === null ? 'tebak' : stempel ? 'selesai' : 'buka'

  useEffect(() => {
    if (!semua) return
    const id = window.setTimeout(() => setStempel(true), 700)
    return () => window.clearTimeout(id)
  }, [semua])

  const buka = (x: string) => {
    if (terbuka.length === 0) onDicoba()
    setTerbuka([...terbuka, x])
    const b = benarPerUcapan(k, x)
    const rinci = k.ucapan.map((u, i) => `${namaTokoh(u.tokoh)} ${b[i] ? teks.benarSingkat : teks.tidakSingkat}`).join(', ')
    setPesan(isi(teks.ariaBuka, { nama: namaTokoh(x), rinci, n: b.filter(Boolean).length }))
  }

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={
        <div data-tebakan-peraga>
          <p className="mb-2 text-sm text-slate-800 dark:text-slate-200">{teks.tanya}</p>
          <TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />
        </div>
      }
      hasil={
        stempel && tebakan !== null ? (
          <HasilTebakan tepat={tebakan === teks.jawab} judul={tebakan === teks.jawab ? teks.tepat : teks.meleset}>
            {teks.umpanBalikTebakan[tebakan] ?? ''}
          </HasilTebakan>
        ) : undefined
      }
    >
      <div data-peraga="rak-pelaku" data-fase={fase} className="space-y-3">
        <DeretUcapan kasus={k} ucapan={teks.ucapan} />
        <p data-papan-aturan className="rounded-lg border-2 border-amber-500 bg-amber-50 px-3 py-1.5 text-center text-sm font-bold text-amber-900 dark:border-amber-400 dark:bg-amber-950/40 dark:text-amber-100">
          {teks.papanAturan}
        </p>
        {stempel && (
          <p data-stempel className="mx-auto w-fit -rotate-2 rounded-md border-4 border-double border-rose-600 px-3 py-1 text-sm font-black uppercase tracking-wide text-rose-700 motion-safe:animate-[pulse_0.6s_ease-out_1] dark:border-rose-400 dark:text-rose-300">
            {teks.stempel}
          </p>
        )}
        <RakPelaku kasus={k} lang={lang} terbuka={terbuka} {...(tebakan !== null && !semua ? { onBuka: buka } : {})} jatuh={jatuh} tanda={sisa.length === 1 ? (sisa[0] ?? null) : null} />
        <p className="sr-only" aria-live="polite">
          {pesan}
        </p>
      </div>
    </PanggungPeraga>
  )
}
