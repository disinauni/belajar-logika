import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { PeragaKamus } from '../../components/u2/PeragaKamus.js'
import { lessonJP14En } from '../../content/u2/en/jp14-kamus-pulau.js'
import { lessonJP14 } from '../../content/u2/jp14-kamus-pulau.js'

/** Lesson #14 (log.JP14) "Kamus Pulau", pola lesson acuan #1. */
export function LessonJP14({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP14En : lessonJP14
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang)
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp14-kamus-pulau"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaKamus teks={k.peraga} lang={lang} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
