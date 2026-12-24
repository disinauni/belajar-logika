import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { KausWati } from '../../components/u2/KausWati.js'
import { PeragaKucing } from '../../components/u2/PeragaKucing.js'
import { lessonJP08En } from '../../content/u2/en/jp08-tidak.js'
import { lessonJP08 } from '../../content/u2/jp08-tidak.js'

/** Lesson #8 (log.JP08) "Kata “Tidak”", pola lesson acuan #1. */
export function LessonJP08({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP08En : lessonJP08
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang, {
    'jp08-kaus-wati': (onSelesai) => <KausWati teks={k.peraga.kaus} lang={lang} onSelesai={onSelesai} />,
  })
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp08-tidak"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaKucing teks={k.peraga} lang={lang} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
