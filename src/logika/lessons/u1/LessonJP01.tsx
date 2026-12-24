import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { PeragaPulau } from '../../components/u1/PeragaPulau.js'
import { lessonJP01En } from '../../content/u1/en/jp01-siapa-berbohong.js'
import { lessonJP01 } from '../../content/u1/jp01-siapa-berbohong.js'

/**
 * Lesson #1 (log.JP01), LESSON ACUAN. Bentuk situs (pola LessonO01
 * fisika): tanpa <h1> (judul dari halaman), pembungkus `not-prose
 * data-lesson-island`, pengait <p>, lalu LatihanBergerbang. Instrumen
 * logika (susun-topi) diubah ke tahap `khusus` oleh `latihanBergerbang()`.
 */
export function LessonJP01({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP01En : lessonJP01
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang)
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp01-siapa-berbohong"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaPulau teks={k.peraga} ucapan={k.ucapan} lang={lang} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
