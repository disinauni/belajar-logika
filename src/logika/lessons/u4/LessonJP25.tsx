import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { PeragaTigaKalimat } from '../../components/u4/PeragaTigaKalimat.js'
import { PGKolom } from '../../components/u4/PGKolom.js'
import { lessonJP25En } from '../../content/u4/en/jp25-tiga-kalimat-aneh.js'
import { FORMULA_25_L3, lessonJP25 } from '../../content/u4/jp25-tiga-kalimat-aneh.js'

/** Lesson #25 (log.JP25) "Tiga Kalimat Aneh". L3 tahap khusus PGKolom. */
export function LessonJP25({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP25En : lessonJP25
  const ks = k.peraga.kolomSelalu
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang, {
    'jp25-kolom-selalu': (onSelesai) => (
      <PGKolom
        data={{ ...ks, tokoh: ['ikhsan', 'martha'], opsi: ks.opsi.map((o) => ({ ...o, formula: FORMULA_25_L3[o.id] })) }}
        lang={lang}
        onSelesai={onSelesai}
      />
    ),
  })
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp25-tiga-kalimat-aneh"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaTigaKalimat teks={k.peraga} lang={lang} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
