import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { PulauEmpatWarga } from '../../components/u1/PulauEmpatWarga.js'
import { lessonJP07En } from '../../content/u1/en/jp07-pulau-empat-warga.js'
import { lessonJP07 } from '../../content/u1/jp07-pulau-empat-warga.js'

/** Lesson #7 (log.JP07, proyek unit), pola lesson acuan #1. Latihan terbuka sesudah panel "Dilepas pertama" terisi ketiganya. */
export function LessonJP07({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP07En : lessonJP07
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang)
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp07-pulau-empat-warga"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PulauEmpatWarga teks={k.peraga} lang={lang} ucapan={k.ucapan} onLengkap={onDicoba} />}
        />
      </div>
    </div>
  )
}
