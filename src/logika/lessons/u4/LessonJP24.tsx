import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { PeragaBalikJanji } from '../../components/u4/PeragaBalikJanji.js'
import { lessonJP24En } from '../../content/u4/en/jp24-balik-janji.js'
import { JANJI_24, lessonJP24 } from '../../content/u4/jp24-balik-janji.js'

/** Lesson #22 (log.JP24) "Membalik Janji". Pola lesson acuan #1. */
export function LessonJP24({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP24En : lessonJP24
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang)
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp24-balik-janji"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaBalikJanji teks={k.peraga} lang={lang} formula={JANJI_24} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
