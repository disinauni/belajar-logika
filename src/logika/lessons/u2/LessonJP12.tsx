import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { PeragaJanji } from '../../components/u2/PeragaJanji.js'
import { lessonJP12En } from '../../content/u2/en/jp12-kalau-maka.js'
import { lessonJP12 } from '../../content/u2/jp12-kalau-maka.js'

/** Lesson #12 (log.JP12) "Janji Payung", pola lesson acuan #1. */
export function LessonJP12({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP12En : lessonJP12
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang)
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp12-kalau-maka"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaJanji teks={k.peraga} ucapan={k.ucapan} lang={lang} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
