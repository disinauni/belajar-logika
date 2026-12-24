import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { PeragaPot } from '../../components/u3/PeragaPot.js'
import { lessonJP20En } from '../../content/u3/en/jp20-pot-pecah.js'
import { lessonJP20 } from '../../content/u3/jp20-pot-pecah.js'

/** Lesson #20 (log.JP20) "Pot yang Pecah", pola lesson acuan #1. */
export function LessonJP20({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP20En : lessonJP20
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang)
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp20-pot-pecah"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaPot teks={k.peraga} lang={lang} onDicoba={onDicoba} />}
        />
        {k.lihatJuga.map((l) => (
          <p key={l.href} data-lihat-juga className="text-sm">
            <a href={l.href.replace('{lang}', lang)} className="inline-flex min-h-11 items-center font-medium text-indigo-700 underline underline-offset-2 hover:text-indigo-900 dark:text-indigo-300 dark:hover:text-indigo-100">
              {l.teks}
            </a>
          </p>
        ))}
      </div>
    </div>
  )
}
