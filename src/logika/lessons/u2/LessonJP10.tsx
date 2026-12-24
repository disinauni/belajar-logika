import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { KantinAtau } from '../../components/u2/KantinAtau.js'
import { lessonJP10En } from '../../content/u2/en/jp10-atau.js'
import { lessonJP10 } from '../../content/u2/jp10-atau.js'

/** Lesson #10 (log.JP10) "Teh atau Kopi?", pola lesson acuan #1. */
export function LessonJP10({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP10En : lessonJP10
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang)
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp10-atau"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <KantinAtau teks={k.peraga} ucapan={k.ucapan} lang={lang} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
