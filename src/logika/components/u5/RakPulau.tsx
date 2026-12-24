import type { Lang } from '../../../inti/lib/bahasa.js'
import type { Valuasi } from '../../lib/formula.js'
import { ruangPulau } from '../../lib/ruang-dunia.js'
import { IsiKartuPulau, labelKartuPulau } from '../bersama/KartuPulau.js'
import { RakDunia, type KeadaanKartu } from '../bersama/RakDunia.js'
import { TEKS_U5 } from './teks.js'

/**
 * Rak dunia jujur–pembual untuk bengkel Unit 5 (L-03/L-10): `bertahan`
 * menentukan kartu berdiri/jatuh. `tertutup` = kartu terbalik (tanpa
 * isi) sampai pelajar memeriksa (#31 L1, #34): tidak ada jawaban di DOM.
 */
export function RakPulau({
  tokoh,
  bertahan,
  lang,
  tertutup = false,
  nyala = false,
}: {
  readonly tokoh: readonly string[]
  readonly bertahan: (v: Valuasi) => boolean
  readonly lang: Lang
  readonly tertutup?: boolean
  /** kartu bertahan ditandai menyala (kuning) alih-alih berdiri biasa */
  readonly nyala?: boolean
}) {
  const ruang = ruangPulau(tokoh)
  const dunia = ruang.semua()
  if (tertutup)
    return (
      <div data-rak-dunia="tertutup" className="space-y-2">
        <div className={`grid gap-1.5 ${dunia.length > 8 ? 'grid-cols-8' : 'grid-cols-4'}`} aria-hidden="true">
          {dunia.map((_, i) => (
            <div key={i} className="flex h-8 items-center justify-center rounded-md border-2 border-indigo-200 bg-indigo-100 text-xs font-bold text-indigo-400 dark:border-indigo-900 dark:bg-indigo-950 dark:text-indigo-500">?</div>
          ))}
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-400">{TEKS_U5[lang].tutupRak}</p>
      </div>
    )
  const keadaan = (v: Valuasi): KeadaanKartu => (bertahan(v) ? (nyala ? 'nyala' : 'berdiri') : 'jatuh')
  return (
    <RakDunia
      dunia={dunia}
      kunci={ruang.kunci}
      keadaan={keadaan}
      isiKartu={(v, ukuran) => <IsiKartuPulau tokoh={tokoh} v={v} ukuran={ukuran} lang={lang} />}
      labelKartu={(v) => labelKartuPulau(lang, tokoh, v, keadaan(v))}
    />
  )
}
