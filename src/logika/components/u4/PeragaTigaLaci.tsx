import { useMemo, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../../inti/components/TebakPilihan.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import type { Formula } from '../../lib/formula.js'
import { cariTekaTeki, entriTekaTeki } from '../../lib/teka-teki/index.js'
import { PapanPulau } from '../bersama/PapanPulau.js'
import type { ParafrasaUcapan } from '../bersama/teks.js'
import { TigaLaci } from '../bersama/TigaLaci.js'

/**
 * Peraga #26 "Tiga Laci" (05 #26): Jefri–Kadek dari #3 (05 D10) dengan
 * Nadia; teka-teki bocor menyisakan J-J-P dan P-P-P. `TigaLaci` mode
 * 'langsung' (L12): keping yang cocok masuk, yang tidak memantul.
 *
 * Penyimpangan kecil dari naskah: rak dua kartu baru tampil sesudah
 * tebakan dikunci, karena kedua kartu memperlihatkan topi Nadia (= jawaban
 * tebakan, brief: tidak ada jawaban di DOM sebelum tebakan).
 */
export interface TeksTigaLaci {
  readonly label: string
  readonly tebakTanya: string
  readonly opsiTebakan: readonly { readonly id: string; readonly teks: string }[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly tepat: string
  readonly meleset: string
  readonly pemicu: string
  readonly bocor: string
  readonly jejak: string
  readonly labelKeping: readonly string[]
}

export function PeragaTigaLaci({
  teks,
  lang,
  ucapan,
  keping,
  onDicoba,
}: {
  readonly teks: TeksTigaLaci
  readonly lang: Lang
  readonly ucapan?: ParafrasaUcapan
  readonly keping: readonly Formula[]
  readonly onDicoba?: () => void
}) {
  const t = useMemo(() => cariTekaTeki('u4.jefri-kadek-nadia'), [])
  const jejak = entriTekaTeki('u4.jefri-kadek-nadia').jejak ?? []
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [selesai, setSelesai] = useState(false)

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.tebakTanya}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      hasil={
        selesai && tebakan ? (
          <HasilTebakan tepat={tebakan === 'pasti'} judul={tebakan === 'pasti' ? teks.tepat : teks.meleset}>
            {teks.umpanBalikTebakan[tebakan] ?? ''}
          </HasilTebakan>
        ) : undefined
      }
    >
      <div data-peraga="tiga-laci" data-fase={tebakan === null ? 'tebak' : selesai ? 'selesai' : 'laci'} className="space-y-3">
        <PapanPulau tekaTeki={t} lang={lang} topi={{}} periksaLangsung={false} denyut={0} {...(ucapan ? { ucapan } : {})} />
        <p className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-600 dark:text-slate-400">
          <span data-bocor className="rounded-full bg-amber-100 px-2 py-0.5 font-semibold text-amber-900 dark:bg-amber-900/40 dark:text-amber-100">
            {teks.bocor}
          </span>
          <span>
            {teks.jejak} {jejak.join(' → ')}
          </span>
        </p>
        <p className="text-xs text-slate-600 dark:text-slate-400">{teks.pemicu}</p>
        {tebakan !== null && (
          <TigaLaci
            tekaTeki={t}
            keping={keping}
            labelKeping={teks.labelKeping}
            lang={lang}
            mode="langsung"
            onSelesai={() => {
              setSelesai(true)
              onDicoba?.()
            }}
          />
        )}
      </div>
    </PanggungPeraga>
  )
}
