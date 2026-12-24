import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { PeragaDuaRak } from '../../components/u4/PeragaDuaRak.js'
import { lessonJP23En } from '../../content/u4/en/jp23-dua-kalimat.js'
import { KALIMAT_23, lessonJP23 } from '../../content/u4/jp23-dua-kalimat.js'

/** Lesson #22 (log.JP23) "Dua Kalimat, Satu Penyaring?". Pola lesson acuan #1. */
export function LessonJP23({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP23En : lessonJP23
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang)
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp23-dua-kalimat"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaDuaRak teks={k.peraga} lang={lang} formula={KALIMAT_23} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
