import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { LatihanPersimpangan } from '../../components/u5/LatihanPersimpangan.js'
import { Persimpangan } from '../../components/u5/Persimpangan.js'
import { lessonJP30En } from '../../content/u5/en/jp30-persimpangan.js'
import { lessonJP30 } from '../../content/u5/jp30-persimpangan.js'

/** Lesson #30 (log.JP30) "Satu Pertanyaan di Persimpangan". L1/L2 lewat slot khusus. */
export function LessonJP30({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP30En : lessonJP30
  const label = { sesuai: k.peraga.sesuaiSasaran, tidak: k.peraga.tidakSesuai }
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang, {
    'jp30-ke-kanan': (onSelesai) => <LatihanPersimpangan id="jp30-ke-kanan" teks={k.peraga.tahap.keKanan} teksDunia={k.peraga} label={label} lang={lang} onSelesai={onSelesai} />,
    'jp30-siapa-kamu': (onSelesai) => <LatihanPersimpangan id="jp30-siapa-kamu" teks={k.peraga.tahap.siapaKamu} teksDunia={k.peraga} label={label} lang={lang} onSelesai={onSelesai} />,
  })
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp30-persimpangan"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <Persimpangan teks={k.peraga} lang={lang} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
