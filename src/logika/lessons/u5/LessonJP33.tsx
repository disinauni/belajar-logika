import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { BengkelSakelar } from '../../components/u5/BengkelSakelar.js'
import { lessonJP33En } from '../../content/u5/en/jp33-kalimat-berlebih.js'
import { lessonJP33 } from '../../content/u5/jp33-kalimat-berlebih.js'

/** Lesson #33 (log.JP33) "Kalimat Mana yang Bisa Dibuang?". */
export function LessonJP33({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP33En : lessonJP33
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang, {})
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp33-kalimat-berlebih"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <BengkelSakelar teks={k.peraga} ucapan={k.ucapan} lang={lang} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
