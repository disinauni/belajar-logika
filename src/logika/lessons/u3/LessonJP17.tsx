import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { PeragaBangku } from '../../components/u3/PeragaBangku.js'
import { lessonJP17En } from '../../content/u3/en/jp17-bangku-berderet.js'
import { lessonJP17 } from '../../content/u3/jp17-bangku-berderet.js'

/** Lesson #17 (log.JP17) "Bangku Berderet", pola lesson acuan #1. */
export function LessonJP17({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP17En : lessonJP17
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang)
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp17-bangku-berderet"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaBangku teks={k.peraga} lang={lang} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
