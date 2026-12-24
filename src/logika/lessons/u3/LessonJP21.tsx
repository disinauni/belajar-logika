import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { PeragaPasar } from '../../components/u3/PeragaPasar.js'
import { lessonJP21En } from '../../content/u3/en/jp21-pasar-malam.js'
import { lessonJP21 } from '../../content/u3/jp21-pasar-malam.js'

/** Lesson #21 (log.JP21) "Kasus Pasar Malam", pola lesson acuan #1. */
export function LessonJP21({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP21En : lessonJP21
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang)
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp21-pasar-malam"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaPasar teks={k.peraga} lang={lang} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
