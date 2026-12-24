import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { PeragaKembar } from '../../components/u2/PeragaKembar.js'
import { lessonJP13En } from '../../content/u2/en/jp13-semua-ada.js'
import { lessonJP13 } from '../../content/u2/jp13-semua-ada.js'

/** Lesson #13 (log.JP13) "Semua, Ada, Tepat Satu", pola lesson acuan #1. */
export function LessonJP13({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP13En : lessonJP13
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang)
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp13-semua-ada"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaKembar teks={k.peraga} ucapan={k.ucapan} lang={lang} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
