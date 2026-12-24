import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { PeragaTigaLaci } from '../../components/u4/PeragaTigaLaci.js'
import { lessonJP26En } from '../../content/u4/en/jp26-yang-pasti.js'
import { KEPING_26, lessonJP26 } from '../../content/u4/jp26-yang-pasti.js'

/** Lesson #26 (log.JP26) "Yang Pasti dan yang Mungkin". */
export function LessonJP26({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP26En : lessonJP26
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang)
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp26-yang-pasti"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaTigaLaci teks={k.peraga} ucapan={k.ucapan} keping={KEPING_26} lang={lang} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
