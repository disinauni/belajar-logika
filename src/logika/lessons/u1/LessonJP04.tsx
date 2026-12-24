import { LatihanBergerbang } from '../../../inti/components/LatihanBergerbang.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import type { InstrumenLesson } from '../../lib/instrumen.js'
import { valuasiDariKunci } from '../../lib/periksa/pilih-dunia.js'
import { RenderInstrumen, latihanBergerbang } from '../../components/bersama/instrumen/RenderInstrumen.js'
import { KartuTangan, PabrikDunia } from '../../components/u1/PabrikDunia.js'
import { lessonJP04En } from '../../content/u1/en/jp04-banyak-dunia.js'
import { lessonJP04 } from '../../content/u1/jp04-banyak-dunia.js'

/**
 * Lesson #4 (log.JP04), pola lesson acuan #1. Latihan L1 tetap
 * `pilih-dunia` di konten (dinilai `periksaPilihDunia`, diuji tes lintas
 * lesson), tetapi dirender lewat slot `khusus` supaya daftar tulisan
 * tangannya tampil sebagai kartu di atas rak (prompt saja tidak memuat
 * daftarnya). Tautan "lihat juga" mengikuti bahasa halaman.
 */
const ID_DAFTAR = 'jp04-kartu-hilang'

export function LessonJP04({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonJP04En : lessonJP04
  const l1 = k.latihan.find((t) => t.id === ID_DAFTAR)
  if (l1?.kind !== 'pilih-dunia' || !('atom' in l1.ruang) || !l1.syarat) throw new Error(`${ID_DAFTAR} harus pilih-dunia dengan daftar`)
  const atom = l1.ruang.atom
  const daftar = l1.syarat.hilangDari
  const latihan: readonly InstrumenLesson[] = k.latihan.map((t) => (t.id === ID_DAFTAR ? { kind: 'khusus', id: t.id, judul: t.judul } : t))
  const { tahap, khusus } = latihanBergerbang(latihan, lang, {
    [ID_DAFTAR]: (onSelesai) => (
      <div className="space-y-3">
        <div data-daftar-latihan className="rounded-lg bg-amber-50/60 p-2 ring-1 ring-amber-200 dark:bg-amber-950/20 dark:ring-amber-900">
          <p className="mb-1.5 text-xs font-semibold text-amber-900 dark:text-amber-200">{k.peraga.daftarLatihan}</p>
          <div className="grid grid-cols-3 gap-1.5 min-[400px]:grid-cols-6">
            {daftar.map((kode, i) => (
              <KartuTangan key={i} tokoh={atom} v={valuasiDariKunci(kode, atom)} lang={lang} miring={i % 2 ? 1.5 : -1.5} />
            ))}
          </div>
        </div>
        <RenderInstrumen t={l1} lang={lang} onSelesai={onSelesai} />
      </div>
    ),
  })
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
        <LatihanBergerbang
          id="jp04-banyak-dunia"
          title={k.judulLatihan}
          description={k.description}
          tahap={tahap}
          khusus={khusus}
          explanation={k.explanation}
          sesudahPeraga={k.sesudahPeraga}
          lang={lang}
          peraga={(onDicoba) => <PabrikDunia teks={k.peraga} lang={lang} onLengkap={onDicoba} />}
        />
        {k.lihatJuga.map((l) => (
          <p key={l.href} data-lihat-juga className="text-sm text-slate-600 dark:text-slate-400">
            <a href={l.href.replace('/id/', `/${lang}/`)} className="underline hover:text-slate-900 dark:hover:text-white">
              {l.teks}
            </a>
          </p>
        ))}
      </div>
    </div>
  )
}
