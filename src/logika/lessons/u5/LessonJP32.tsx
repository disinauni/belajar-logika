import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { BengkelBungkam } from '../../components/u5/BengkelBungkam.js'
import { LatihanTambal } from '../../components/u5/LatihanTambal.js'
import { lessonJP32En } from '../../content/u5/en/jp32-pulau-mustahil.js'
import { lessonJP32 } from '../../content/u5/jp32-pulau-mustahil.js'

/** Lesson #32 (log.JP32) "Menyelamatkan Pulau Mustahil". L4 lewat slot khusus. */
export function LessonJP32({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP32En : lessonJP32
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang, {
    'jp32-ganti-yohana': (onSelesai) => <LatihanTambal id="jp32-ganti-yohana" teks={k.peraga.tahap.gantiYohana} lang={lang} onSelesai={onSelesai} />,
  })
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp32-pulau-mustahil"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <BengkelBungkam teks={k.peraga} ucapan={k.ucapan} lang={lang} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
