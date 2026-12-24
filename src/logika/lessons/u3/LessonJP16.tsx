import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { PeragaKisiWarung } from '../../components/u3/PeragaKisiWarung.js'
import { lessonJP16En } from '../../content/u3/en/jp16-kisi-silang.js'
import { lessonJP16 } from '../../content/u3/jp16-kisi-silang.js'

/** Lesson #16 (log.JP16) "Kisi Silang", pola lesson acuan #1. */
export function LessonJP16({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP16En : lessonJP16
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang)
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp16-kisi-silang"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaKisiWarung teks={k.peraga} lang={lang} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
