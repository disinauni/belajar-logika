import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { PeragaSejenis } from '../../components/u2/PeragaSejenis.js'
import { lessonJP11En } from '../../content/u2/en/jp11-sejenis.js'
import { lessonJP11 } from '../../content/u2/jp11-sejenis.js'

/** Lesson #11 (log.JP11) "Sejenis Denganku", pola lesson acuan #1. */
export function LessonJP11({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP11En : lessonJP11
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang)
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp11-sejenis"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaSejenis teks={k.peraga} ucapan={k.ucapan} lang={lang} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
