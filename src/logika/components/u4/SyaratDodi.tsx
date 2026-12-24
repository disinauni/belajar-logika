import { useMemo, useState, type ReactNode } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { dan, nilai, type Formula, type Valuasi } from '../../lib/formula.js'
import { ruangValuasi } from '../../lib/ruang-dunia.js'
import { TulisFormula, type TulisFormulaT } from '../instrumen/tulis-formula.js'
import { TEKS_UMUM } from '../bersama/teks.js'
import { TabelDunia } from './TabelDunia.js'

/**
 * #28 L1 "Syarat Dodi" (tahap khusus): syarat Cici dan Euis terisi dan
 * terkunci; pelajar menulis syarat Dodi dengan `TulisFormula`. Sesudah
 * benar, ketiga syarat digabung ∧ dan tabel 8 baris tampil: hanya baris 4
 * (C J, D P, E P) yang hijau, sama dengan baris yang bertahan di #22.
 * Tabel baru masuk DOM sesudah jawaban benar.
 */
export interface DataSyaratDodi {
  readonly t: TulisFormulaT
  readonly tetap: readonly { readonly nama: string; readonly rumus: string; readonly formula: Formula }[]
  readonly namaDodi: string
  readonly labelTabel: string
  readonly kolomBesar: string
  readonly teksBenar: string
  readonly teksSalah: string
}

export function SyaratDodi({ data, lang, onSelesai }: { readonly data: DataSyaratDodi; readonly lang: Lang; readonly onSelesai: () => void }) {
  const atom = data.t.atom
  const ruang = useMemo(() => ruangValuasi(atom), [atom])
  const [benar, setBenar] = useState(false)
  const besar = useMemo(() => [data.tetap[0]!.formula, data.t.formula, data.tetap[1]!.formula].reduce((a, b) => dan(a, b)), [data])
  const baris = (nama: string, isiBaris: ReactNode) => (
    <div className="grid grid-cols-[4.5rem_1fr] items-center gap-2 text-sm">
      <span className="font-semibold text-slate-700 dark:text-slate-300">{nama}</span>
      {isiBaris}
    </div>
  )
  return (
    <div data-syarat-dodi={benar ? 'benar' : 'belum'} className="space-y-3">
      {baris(
        data.tetap[0]!.nama,
        <code className="rounded bg-slate-100 px-2 py-1 font-mono text-base dark:bg-slate-800">{data.tetap[0]!.rumus}</code>,
      )}
      {baris(data.namaDodi, <span className="text-xs text-slate-500 dark:text-slate-400">↓</span>)}
      <TulisFormula
        t={data.t}
        lang={lang}
        onSelesai={() => {
          setBenar(true)
          onSelesai()
        }}
      />
      {baris(
        data.tetap[1]!.nama,
        <code className="rounded bg-slate-100 px-2 py-1 font-mono text-base dark:bg-slate-800">{data.tetap[1]!.rumus}</code>,
      )}
      {benar && (
        <TabelDunia
          dunia={ruang.semua()}
          atom={atom}
          lang={lang}
          kunci={ruang.kunci}
          label={data.labelTabel}
          judulAtom={(a) => a}
          selAtom={(a, v: Valuasi) => <span className="font-mono text-xs">{v[a] ? TEKS_UMUM[lang].hurufJujur : TEKS_UMUM[lang].hurufPembual}</span>}
          labelSelAtom={(a, v) => `${a} ${v[a] ? data.teksBenar : data.teksSalah}`}
          kolom={[
            {
              id: 'besar',
              judul: data.kolomBesar,
              labelJudul: data.kolomBesar,
              sel: (v) => ({ ya: nilai(besar, v) }),
              terisi: true,
              labelYa: data.teksBenar,
              labelTidak: data.teksSalah,
              tebal: true,
            },
          ]}
          keadaanBaris={(v) => (nilai(besar, v) ? 'sorot' : 'redup')}
          dataBaris={(v) => ({ 'data-hijau': nilai(besar, v) ? 'ya' : 'tidak' })}
        />
      )}
    </div>
  )
}
