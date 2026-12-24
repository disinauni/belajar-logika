import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { PeragaKue } from '../../components/u3/PeragaKue.js'
import { lessonJP19En } from '../../content/u3/en/jp19-kue-hilang.js'
import { lessonJP19 } from '../../content/u3/jp19-kue-hilang.js'

/** Lesson #19 (log.JP19) "Siapa yang Menghabiskan Kue?", pola lesson acuan #1. */
export function LessonJP19({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP19En : lessonJP19
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang)
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp19-kue-hilang"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaKue teks={k.peraga} lang={lang} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
