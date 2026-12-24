import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { MesinDuniaU1 } from '../../components/u1/MesinDuniaU1.js'
import { lessonJP05En } from '../../content/u1/en/jp05-mesin-dunia.js'
import { lessonJP05 } from '../../content/u1/jp05-mesin-dunia.js'

/** Lesson #5 (log.JP05), pola lesson acuan #1. Latihan terbuka sesudah tahap ganti kalimat selesai. */
export function LessonJP05({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP05En : lessonJP05
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang)
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp05-mesin-dunia"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <MesinDuniaU1 teks={k.peraga} lang={lang} ucapan={k.ucapan} onLengkap={onDicoba} />}
        />
      </div>
    </div>
  )
}
