import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { JejakAndaikan } from '../../components/u1/JejakAndaikan.js'
import { lessonJP03En } from '../../content/u1/en/jp03-andaikan.js'
import { lessonJP03 } from '../../content/u1/jp03-andaikan.js'

/** Lesson #3 (log.JP03), pola lesson acuan #1. Latihan terbuka sesudah keempat jejak (Gita J/P, Jefri J/P). */
export function LessonJP03({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP03En : lessonJP03
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang)
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp03-andaikan"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <JejakAndaikan teks={k.peraga} lang={lang} onLengkap={onDicoba} />}
        />
      </div>
    </div>
  )
}
