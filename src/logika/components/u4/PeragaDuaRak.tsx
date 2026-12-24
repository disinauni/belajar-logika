import { useEffect, useMemo, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../../inti/components/TebakPilihan.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { nilai, type Formula, type Valuasi } from '../../lib/formula.js'
import { ruangPulau } from '../../lib/ruang-dunia.js'
import { TOMBOL, TOMBOL_SEKUNDER } from '../bersama/gaya.js'
import { bolehGerak } from '../bersama/gerak.js'
import { isi, tulisDunia } from '../bersama/teks.js'
import { RakKecil, type KeadaanKartuKecil } from './RakKecil.js'

/**
 * Peraga #23 "Dua Rak Bersanding" (05 #23, L-10 dua rak). Kalimat ditulis
 * di papan, tidak diucapkan (kesepakatan Unit 4): kartu tempat kalimat
 * BENAR tetap berdiri.
 *
 *   1. Tebak: kembar atau tidak (tombol Lepaskan terkunci).
 *   2. Lepaskan keduanya: kartu yang salah jatuh di tiap rak; penanda
 *      kembar/tidak kembar; kartu pembeda bergetar dan bergaris tebal.
 *   3. Ganti kalimat kanan (B → B2), lepaskan lagi: kembar.
 * onDicoba sesudah pasangan kedua dilepas.
 */
export interface TeksDuaRak {
  readonly label: string
  readonly tebakTanya: string
  readonly opsiTebakan: readonly { readonly id: string; readonly teks: string }[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly tepat: string
  readonly meleset: string
  readonly pemicu: string
  readonly kalimatA: string
  readonly kalimatB: string
  readonly kalimatB2: string
  readonly papanA: string
  readonly papanB: string
  readonly lepaskan: string
  readonly ganti: string
  readonly kembar: string
  readonly tidakKembar: string
  readonly diSiniBeda: string
  readonly ariaLepas: string
  readonly ariaBeda: string
  readonly dan: string
}

type Fase = 'tebak' | 'siap' | 'lepas1' | 'ganti' | 'lepas2'

export function PeragaDuaRak({
  teks,
  lang,
  formula,
  onDicoba,
}: {
  readonly teks: TeksDuaRak
  readonly lang: Lang
  readonly formula: { readonly A: Formula; readonly B: Formula; readonly B2: Formula }
  readonly onDicoba?: () => void
}) {
  const tokoh = useMemo(() => ['raka', 'tika'] as const, [])
  const ruang = useMemo(() => ruangPulau(tokoh), [tokoh])
  const dunia = ruang.semua()
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [fase, setFase] = useState<Fase>('tebak')
  const [jatuh, setJatuh] = useState(false)
  const [denyut, setDenyut] = useState(0)

  const kanan = fase === 'ganti' || fase === 'lepas2' ? formula.B2 : formula.B
  const dilepas = fase === 'lepas1' || fase === 'lepas2'

  // kartu sempat terlihat berdiri dulu, lalu jatuh (L4)
  useEffect(() => {
    if (!dilepas) {
      setJatuh(false)
      return
    }
    const id = window.setTimeout(() => {
      setJatuh(true)
      setDenyut((d) => d + 1)
    }, bolehGerak() ? 250 : 0)
    return () => window.clearTimeout(id)
  }, [dilepas, fase])

  useEffect(() => {
    if (fase === 'lepas2' && jatuh) onDicoba?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- sekali
  }, [fase, jatuh])

  const beda = (v: Valuasi) => nilai(formula.A, v) !== nilai(kanan, v)
  const kembar = dunia.every((v) => !beda(v))
  const keadaan = (f: Formula) => (v: Valuasi): KeadaanKartuKecil => (jatuh && !nilai(f, v) ? 'jatuh' : 'berdiri')
  const sisa = (f: Formula) => dunia.filter((v) => nilai(f, v)).length
  const pembeda = dunia.filter(beda)

  const ringkas = jatuh
    ? isi(teks.ariaLepas, { kiri: sisa(formula.A), kanan: sisa(kanan), status: kembar ? teks.kembar : teks.tidakKembar }) +
      (pembeda.length ? ' ' + isi(teks.ariaBeda, { kartu: pembeda.map((v) => tulisDunia(lang, tokoh, v)).join(` ${teks.dan} `) }) : '')
    : ''

  const papan = (judul: string, kalimat: string, ganti = false) => (
    <div className={`rounded-lg border-2 border-slate-700 bg-slate-800 px-2 py-1.5 text-slate-50 transition-colors duration-300 motion-reduce:transition-none dark:border-slate-500 ${ganti ? 'ring-2 ring-amber-400' : ''}`}>
      <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-300">{judul}</p>
      <p className="text-sm leading-snug">“{kalimat}”</p>
    </div>
  )

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.tebakTanya}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={(x) => (setTebakan(x), setFase('siap'))} />}
      kontrol={
        <div className="flex flex-wrap gap-2">
          {(fase === 'tebak' || fase === 'siap' || fase === 'ganti') && (
            <button type="button" data-aksi="lepaskan" disabled={fase === 'tebak'} onClick={() => setFase(fase === 'ganti' ? 'lepas2' : 'lepas1')} className={TOMBOL}>
              {teks.lepaskan}
            </button>
          )}
          {fase === 'lepas1' && jatuh && (
            <button type="button" data-aksi="ganti" onClick={() => setFase('ganti')} className={TOMBOL_SEKUNDER}>
              {teks.ganti}
            </button>
          )}
        </div>
      }
      hasil={
        <>
          <p className="sr-only" data-aria-ringkas>
            {ringkas}
          </p>
          {tebakan && fase !== 'tebak' && fase !== 'siap' && (
            <HasilTebakan tepat={tebakan === 'tidak'} judul={tebakan === 'tidak' ? teks.tepat : teks.meleset}>
              {teks.umpanBalikTebakan[tebakan] ?? ''}
            </HasilTebakan>
          )}
        </>
      }
    >
      <div data-peraga="dua-rak" data-fase={fase} className="space-y-2">
        <p className="text-xs text-slate-600 dark:text-slate-400">{teks.pemicu}</p>
        <div className="grid grid-cols-2 gap-2">
          <div data-rak="kiri" data-sisa={jatuh ? sisa(formula.A) : 4} className="space-y-2">
            {papan(teks.papanA, teks.kalimatA)}
            <RakKecil dunia={dunia} tokoh={tokoh} lang={lang} kunci={ruang.kunci} keadaan={keadaan(formula.A)} pembeda={(v) => jatuh && beda(v)} denyut={denyut} />
          </div>
          <div data-rak="kanan" data-sisa={jatuh ? sisa(kanan) : 4} className="space-y-2">
            {papan(teks.papanB, fase === 'ganti' || fase === 'lepas2' ? teks.kalimatB2 : teks.kalimatB, fase === 'ganti')}
            <RakKecil dunia={dunia} tokoh={tokoh} lang={lang} kunci={ruang.kunci} keadaan={keadaan(kanan)} pembeda={(v) => jatuh && beda(v)} denyut={denyut} />
          </div>
        </div>
        {jatuh && (
          <div data-kembar={kembar ? 'ya' : 'tidak'} className="flex flex-wrap items-center justify-center gap-2 text-center">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold ${
                kembar ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-100' : 'bg-violet-100 text-violet-900 dark:bg-violet-900/40 dark:text-violet-100'
              }`}
            >
              <span aria-hidden="true">{kembar ? '=' : '≠'}</span>
              {kembar ? teks.kembar : teks.tidakKembar}
            </span>
            {!kembar && <span className="text-xs font-medium text-violet-800 dark:text-violet-200">{teks.diSiniBeda}</span>}
          </div>
        )}
      </div>
    </PanggungPeraga>
  )
}
