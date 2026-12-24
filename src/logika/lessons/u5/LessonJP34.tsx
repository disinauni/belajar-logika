import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { PeragaPembuat } from '../../components/u5/PeragaPembuat.js'
import { lessonJP34En } from '../../content/u5/en/jp34-teka-teki-buatanmu.js'
import { lessonJP34 } from '../../content/u5/jp34-teka-teki-buatanmu.js'

/** Lesson #34 (log.JP34) "Teka-teki Buatanmu": proyek penutup Unit 5. */
export function LessonJP34({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP34En : lessonJP34
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang, {})
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp34-teka-teki-buatanmu"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaPembuat teks={k.peraga} ucapanAniBudi={k.ucapan} lang={lang} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
