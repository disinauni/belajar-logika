import { useMemo } from 'react'
import { cariTekaTeki } from '../../../lib/teka-teki/index.js'
import { TigaLaci } from '../TigaLaci.js'
import type { PropsInstrumen } from './tipe.js'

/** `tandai-pasti` (#26 latihan): tiga laci mode 'periksa'. Peraga #26 memakai `TigaLaci` mode 'langsung'. */
export default function TandaiPastiInstrumen({ t, lang, onSelesai }: PropsInstrumen<'tandai-pasti'>) {
  const tt = useMemo(() => cariTekaTeki(t.tekaTeki), [t.tekaTeki])
  return (
    <div data-instrumen="tandai-pasti">
      <p className="mb-3 text-sm text-slate-700 dark:text-slate-300">{t.prompt}</p>
      <TigaLaci tekaTeki={tt} keping={t.keping} lang={lang} mode="periksa" onSelesai={onSelesai} petunjuk={t.petunjuk} {...(t.labelKeping ? { labelKeping: t.labelKeping } : {})} />
    </div>
  )
}
