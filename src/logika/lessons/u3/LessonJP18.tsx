import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { PeragaLayangan } from '../../components/u3/PeragaLayangan.js'
import { lessonJP18En } from '../../content/u3/en/jp18-layangan.js'
import { lessonJP18 } from '../../content/u3/jp18-layangan.js'

/** Lesson #18 (log.JP18) "Layangan Empat Warna", pola lesson acuan #1. */
export function LessonJP18({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP18En : lessonJP18
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang)
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp18-layangan"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaLayangan teks={k.peraga} lang={lang} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
