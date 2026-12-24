import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { PeragaDanLampu } from '../../components/u2/PeragaDanLampu.js'
import { lessonJP09En } from '../../content/u2/en/jp09-dan.js'
import { lessonJP09 } from '../../content/u2/jp09-dan.js'

/** Lesson #9 (log.JP09) "Kata “Dan”", pola lesson acuan #1. */
export function LessonJP09({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP09En : lessonJP09
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang)
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp09-dan"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaDanLampu teks={k.peraga} ucapan={k.ucapan} lang={lang} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
