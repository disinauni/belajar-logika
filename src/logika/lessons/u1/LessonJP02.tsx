import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { HakimPulau } from '../../components/u1/HakimPulau.js'
import { lessonJP02En } from '../../content/u1/en/jp02-bahan-petunjuk.js'
import { lessonJP02 } from '../../content/u1/jp02-bahan-petunjuk.js'

/**
 * Lesson #2 (log.JP02), pola lesson acuan #1. Latihan dan prosa "yang
 * barusan terjadi" terbuka sesudah keenam kartu dinilai hakim (prosa
 * membahas kartu besok dan kartu kabur, jadi harus sesudah dijelajah).
 */
export function LessonJP02({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP02En : lessonJP02
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang)
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp02-bahan-petunjuk"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <HakimPulau teks={k.peraga} lang={lang} onLengkap={onDicoba} />}
        />
      </div>
    </div>
  )
}
