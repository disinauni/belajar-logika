import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { BengkelTambal } from '../../components/u5/BengkelTambal.js'
import { LatihanTambal } from '../../components/u5/LatihanTambal.js'
import { lessonJP31En } from '../../content/u5/en/jp31-tambal-bocor.js'
import { lessonJP31 } from '../../content/u5/jp31-tambal-bocor.js'

/** Lesson #31 (log.JP31) "Menambal Teka-teki Bocor". L1/L2 lewat slot khusus. */
export function LessonJP31({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP31En : lessonJP31
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang, {
    'jp31-tambal-rafi': (onSelesai) => <LatihanTambal id="jp31-tambal-rafi" teks={k.peraga.tahap.rafi} lang={lang} onSelesai={onSelesai} />,
    'jp31-tambal-winda': (onSelesai) => <LatihanTambal id="jp31-tambal-winda" teks={k.peraga.tahap.winda} lang={lang} onSelesai={onSelesai} />,
  })
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp31-tambal-bocor"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <BengkelTambal teks={k.peraga} ucapan={k.ucapan} lang={lang} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
