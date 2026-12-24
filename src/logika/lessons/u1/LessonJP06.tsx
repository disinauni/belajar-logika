import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { TigaKeranjang } from '../../components/u1/TigaKeranjang.js'
import { lessonJP06En } from '../../content/u1/en/jp06-tiga-nasib.js'
import { lessonJP06 } from '../../content/u1/jp06-tiga-nasib.js'

/** Lesson #6 (log.JP06), pola lesson acuan #1. Latihan terbuka sesudah ketiga kalimat tambahan Lusi dicoba. */
export function LessonJP06({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP06En : lessonJP06
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang)
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp06-tiga-nasib"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <TigaKeranjang teks={k.peraga} lang={lang} onLengkap={onDicoba} />}
        />
      </div>
    </div>
  )
}
