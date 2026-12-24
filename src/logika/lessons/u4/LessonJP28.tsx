import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { PeragaKalimatBesar } from '../../components/u4/PeragaKalimatBesar.js'
import { SyaratDodi } from '../../components/u4/SyaratDodi.js'
import { lessonJP28En } from '../../content/u4/en/jp28-satu-kalimat.js'
import { ATOM_28, KHUSUS_28, lessonJP28, SYARAT_28, TOKOH_ATOM_28 } from '../../content/u4/jp28-satu-kalimat.js'

/** Lesson #28 (log.JP28) "Satu Kalimat untuk Seluruh Pulau". L1 tahap khusus SyaratDodi. */
export function LessonJP28({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP28En : lessonJP28
  const s = k.peraga.syaratDodi
  const { tahap, khusus } = latihanBergerbang(k.latihan, lang, {
    'jp28-syarat-dodi': (onSelesai) => (
      <SyaratDodi
        data={{
          t: {
            kind: 'tulis-formula',
            id: 'jp28-syarat-dodi-tulis',
            judul: '',
            prompt: s.prompt,
            petunjuk: s.petunjuk,
            formula: SYARAT_28.dodi,
            atom: ATOM_28,
            tokohAtom: TOKOH_ATOM_28,
            umpanBalik: [
              { formula: KHUSUS_28.isiSaja, teks: s.khususIsiSaja },
              { formula: KHUSUS_28.dan, teks: s.khususDan },
              { formula: KHUSUS_28.panah, teks: s.khususPanah },
            ],
          },
          tetap: [
            { nama: s.namaCici, rumus: 'C ↔ ¬D', formula: SYARAT_28.cici },
            { nama: s.namaEuis, rumus: 'E ↔ D', formula: SYARAT_28.euis },
          ],
          namaDodi: s.namaDodi,
          labelTabel: s.labelTabel,
          kolomBesar: s.kolomBesar,
          teksBenar: s.teksBenar,
          teksSalah: s.teksSalah,
        }}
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
          id="jp28-satu-kalimat"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PeragaKalimatBesar teks={k.peraga} lang={lang} onDicoba={onDicoba} />}
        />
      </div>
    </div>
  )
}
