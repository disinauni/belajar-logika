import { useMemo, useState } from 'react'
import { PilihanGandaExercise } from '../../../inti/components/PilihanGandaExercise.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import type { OpsiPG } from '../../../inti/lib/pilihan-ganda.js'
import { nilai, type Formula } from '../../lib/formula.js'
import { ruangPulau } from '../../lib/ruang-dunia.js'
import { TabelDunia } from './TabelDunia.js'

/**
 * PG dengan tabel kecil (#25 L3, 05: "tabel 4 baris dengan empat kolom
 * berisi '?' yang baru terisi sesudah jawaban diperiksa"). PG inti tidak
 * punya slot tabel, jadi tahap ini `khusus` milik lesson; datanya (opsi
 * + formula kolom) di `peraga.kolomSelalu` konten dan diuji tes unit.
 * Nilai kolom baru masuk DOM sesudah PG benar (03 L6).
 */
export interface DataPGKolom {
  readonly prompt: string
  readonly tokoh: readonly string[]
  readonly opsi: readonly (OpsiPG & { readonly kolom: string; readonly formula: Formula })[]
  readonly labelTabel: string
  readonly teksBenar: string
  readonly teksSalah: string
}

export function PGKolom({ data, lang, onSelesai }: { readonly data: DataPGKolom; readonly lang: Lang; readonly onSelesai: () => void }) {
  const ruang = useMemo(() => ruangPulau(data.tokoh), [data.tokoh])
  const [terisi, setTerisi] = useState(false)
  return (
    <div data-pg-kolom={terisi ? 'terisi' : 'kosong'} className="space-y-3">
      <TabelDunia
        dunia={ruang.semua()}
        atom={data.tokoh}
        lang={lang}
        kunci={ruang.kunci}
        label={data.labelTabel}
        lebarKolom={2.5}
        kolom={data.opsi.map((o) => ({
          id: o.id,
          judul: o.kolom,
          labelJudul: o.teks,
          sel: (v) => ({ ya: nilai(o.formula, v) }),
          terisi,
          labelYa: data.teksBenar,
          labelTidak: data.teksSalah,
          tebal: terisi && o.benar,
        }))}
      />
      <PilihanGandaExercise
        prompt={data.prompt}
        opsi={data.opsi.map((o) => ({ id: o.id, teks: `${o.kolom}: ${o.teks}`, benar: o.benar, ...(o.umpanBalik ? { umpanBalik: o.umpanBalik } : {}) }))}
        onBenar={() => {
          setTerisi(true)
          onSelesai()
        }}
        lang={lang}
      />
    </div>
  )
}
