import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { PeragaAngkringan } from '../../components/u3/PeragaAngkringan.js'
import { lessonJP15En } from '../../content/u3/en/jp15-angkringan.js'
import { lessonJP15 } from '../../content/u3/jp15-angkringan.js'

/** Lesson #15 (log.JP15) "Di Angkringan", pola lesson acuan #1. */
export function LessonJP15({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP15En : lessonJP15
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang)
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp15-angkringan"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaAngkringan teks={k.peraga} lang={lang} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
