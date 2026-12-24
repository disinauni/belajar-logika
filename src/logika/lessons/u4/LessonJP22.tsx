import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { PeragaKartuBaris } from '../../components/u4/PeragaKartuBaris.js'
import { lessonJP22En } from '../../content/u4/en/jp22-kartu-jadi-baris.js'
import { lessonJP22 } from '../../content/u4/jp22-kartu-jadi-baris.js'

/** Lesson #22 (log.JP22) "Kartu Menjadi Baris". Pola lesson acuan #1. */
export function LessonJP22({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP22En : lessonJP22
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang)
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp22-kartu-jadi-baris"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaKartuBaris teks={k.peraga} ucapan={k.ucapan} lang={lang} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
