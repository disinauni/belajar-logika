import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { BacaanOpsional } from '../../components/u5/BacaanOpsional.js'
import { MesinLangkah } from '../../components/u5/MesinLangkah.js'
import { lessonJP29En } from '../../content/u5/en/jp29-mesin-tak-lelah.js'
import { lessonJP29 } from '../../content/u5/jp29-mesin-tak-lelah.js'

/** Lesson #29 (log.JP29) "Mesin yang Tak Pernah Lelah". Pola lesson acuan #1. */
export function LessonJP29({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP29En : lessonJP29
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang)
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp29-mesin-tak-lelah"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <MesinLangkah teks={k.peraga} ucapan={k.ucapan} lang={lang} onDicoba={onDicoba} />}
        />
        <BacaanOpsional judul={k.peraga.bacaanJudul} teks={k.peraga.bacaanTeks} tautan={k.lihatJuga} lang={lang} />
      </div>
    </div>
  )
}
