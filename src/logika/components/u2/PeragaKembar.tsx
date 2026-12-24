import { useEffect, useMemo, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import { TebakAngka } from '../../../inti/components/TebakAngka.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { nilai, type Formula, type Valuasi } from '../../lib/formula.js'
import { ruangPulau } from '../../lib/ruang-dunia.js'
import { cariTekaTeki } from '../../lib/teka-teki/index.js'
import { TOMBOL, TOMBOL_SEKUNDER } from '../bersama/gaya.js'
import { IsiKartuPulau, labelKartuPulau } from '../bersama/KartuPulau.js'
import { MesinDuniaDunia } from '../bersama/MesinDuniaDunia.js'
import { RakDunia, type KeadaanKartu } from '../bersama/RakDunia.js'
import { isi, type ParafrasaUcapan } from '../bersama/teks.js'
import { K1_TIDAK_SEMUA, K2_SEMUA_TIDAK } from './data.js'
import { LiveRingkas } from './LiveRingkas.js'

/**
 * Peraga #13 "Dua Kalimat Kembar". Rak 8 dunia Andre–Puspa–Rizal, dua
 * tebakan angka berurutan (k1 lalu k2), lalu tombol kalimat menyalakan
 * kartu tempat kalimatnya benar. "Tampilkan bedanya" menandai kartu yang
 * statusnya berbeda (ditandai teks + bingkai, bukan warna saja). Tahap 2:
 * Mesin Dunia-dunia `u2.andre-puspa-rizal` tanpa tebakan per langkah.
 * Semua angka dihitung dari formula.
 */
export interface TeksPeragaKembar {
  readonly label: string
  readonly catatan: string
  readonly pemicu: string
  readonly pemicu2: string
  readonly opsiAngka: readonly number[]
  readonly kalimat: { readonly k1: string; readonly k2: string }
  readonly umpanBalik1: Readonly<Record<string, string>>
  readonly umpanBalik2: Readonly<Record<string, string>>
  readonly tepat: string
  readonly meleset: string
  readonly tebakDulu: string
  readonly ketukKalimat: string
  readonly liveKalimat: string
  readonly tampilkanBeda: string
  readonly beda: string
  readonly tandaBeda: string
  readonly pulauJudul: string
  readonly sesudahAndre: string
}

type IdK = 'k1' | 'k2'
const RUMUS: Readonly<Record<IdK, Formula>> = { k1: K1_TIDAK_SEMUA, k2: K2_SEMUA_TIDAK }

export function PeragaKembar({ teks, ucapan, lang, onDicoba }: { readonly teks: TeksPeragaKembar; readonly ucapan?: ParafrasaUcapan; readonly lang: Lang; readonly onDicoba?: () => void }) {
  const t = useMemo(() => cariTekaTeki('u2.andre-puspa-rizal'), [])
  const ruang = useMemo(() => ruangPulau(t.tokoh), [t])
  const [t1, setT1] = useState<number | null>(null)
  const [t2, setT2] = useState<number | null>(null)
  const [aktif, setAktif] = useState<IdK | null>(null)
  const [dicoba, setDicoba] = useState<ReadonlySet<IdK>>(new Set())
  const [tampilBeda, setTampilBeda] = useState(false)
  const [andreDilepas, setAndreDilepas] = useState(false)
  const [live, setLive] = useState('')
  const terkunci = t1 === null || t2 === null
  const jumlah = (k: IdK) => ruang.semua().filter((v) => nilai(RUMUS[k], v)).length
  const n1 = jumlah('k1')
  const n2 = jumlah('k2')
  const berbeda = (v: Valuasi) => nilai(RUMUS.k1, v) !== nilai(RUMUS.k2, v)
  const nBeda = ruang.semua().filter(berbeda).length

  useEffect(() => {
    if (dicoba.has('k1')) onDicoba?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- sekali
  }, [dicoba.has('k1')])

  const ketuk = (k: IdK) => {
    setAktif(k)
    setTampilBeda(false)
    setDicoba((s) => new Set([...s, k]))
    setLive(isi(teks.liveKalimat, { kalimat: teks.kalimat[k], n: jumlah(k) }))
  }
  const beda = () => {
    setTampilBeda(true)
    setAktif(null)
    setLive(isi(teks.beda, { n: nBeda }))
  }

  const keadaan = (v: Valuasi): KeadaanKartu => (tampilBeda ? (berbeda(v) ? 'nyala' : 'redup') : aktif ? (nilai(RUMUS[aktif], v) ? 'nyala' : 'redup') : 'redup')
  const ub = (map: Readonly<Record<string, string>>, n: number) => map[String(n)] ?? map.lain ?? ''

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={
        <div className="space-y-3">
          <div data-tebak1>
            <TebakAngka opsi={teks.opsiAngka} nilai={t1} onPilih={setT1} lang={lang} />
          </div>
          {t1 !== null && (
            <div data-tebak2 className="space-y-2">
              <p className="text-base font-semibold text-slate-900 dark:text-white">{teks.pemicu2}</p>
              <TebakAngka opsi={teks.opsiAngka} nilai={t2} onPilih={setT2} lang={lang} />
            </div>
          )}
        </div>
      }
      kontrol={
        <div className="space-y-2">
          <p className="text-xs text-slate-600 dark:text-slate-400">{terkunci ? teks.tebakDulu : teks.ketukKalimat}</p>
          <div className="flex flex-wrap gap-2">
            {(['k1', 'k2'] as const).map((k) => (
              <button key={k} type="button" data-kalimat={k} data-aktif={aktif === k ? 'ya' : 'tidak'} aria-pressed={aktif === k} disabled={terkunci} onClick={() => ketuk(k)} className={`${TOMBOL_SEKUNDER} ${aktif === k ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950' : ''}`}>
                “{teks.kalimat[k]}”
              </button>
            ))}
          </div>
          {dicoba.size === 2 && (
            <button type="button" data-aksi="beda" onClick={beda} className={TOMBOL}>
              {teks.tampilkanBeda}
            </button>
          )}
        </div>
      }
      hasil={
        dicoba.size === 2 && t1 !== null && t2 !== null ? (
          <div className="space-y-3">
            <HasilTebakan tepat={t1 === n1} judul={`“${teks.kalimat.k1}” ${isi(t1 === n1 ? teks.tepat : teks.meleset, { n: n1 })}`}>
              {ub(teks.umpanBalik1, t1)}
            </HasilTebakan>
            <HasilTebakan tepat={t2 === n2} judul={`“${teks.kalimat.k2}” ${isi(t2 === n2 ? teks.tepat : teks.meleset, { n: n2 })}`}>
              {ub(teks.umpanBalik2, t2)}
            </HasilTebakan>
            {tampilBeda && (
              <div data-tahap-pulau className="space-y-2">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{teks.pulauJudul}</p>
                <MesinDuniaDunia
                  tekaTeki={t}
                  lang={lang}
                  tebak={false}
                  {...(ucapan ? { ucapan } : {})}
                  onUbah={(a) => {
                    if (a.includes('andre')) setAndreDilepas(true)
                  }}
                />
                {andreDilepas && (
                  <p data-sesudah-andre className="text-sm text-slate-700 dark:text-slate-300">
                    {teks.sesudahAndre}
                  </p>
                )}
              </div>
            )}
          </div>
        ) : undefined
      }
    >
      <div data-peraga-kembar className="space-y-2">
        <p className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300">{teks.catatan}</p>
        <RakDunia
          dunia={ruang.semua()}
          kunci={ruang.kunci}
          keadaan={keadaan}
          tampilan="penuh"
          isiKartu={(v, u) => (
            <span className="flex flex-col items-center" {...(tampilBeda && berbeda(v) ? { 'data-beda': 'ya' } : {})} {...(keadaan(v) === 'nyala' ? { 'data-menyala': 'ya' } : {})}>
              <IsiKartuPulau tokoh={t.tokoh} v={v} ukuran={u} lang={lang} />
              {tampilBeda && berbeda(v) && <span className="text-[10px] font-bold uppercase leading-3 text-amber-800 dark:text-amber-200">≠ {teks.tandaBeda}</span>}
            </span>
          )}
          labelKartu={(v) => labelKartuPulau(lang, t.tokoh, v, keadaan(v)) + (tampilBeda && berbeda(v) ? ` ${teks.tandaBeda}.` : '')}
        />
        {tampilBeda && (
          <p data-beda-ringkas className="text-sm font-semibold text-slate-900 dark:text-white">
            {isi(teks.beda, { n: nBeda })}
          </p>
        )}
      </div>
      <LiveRingkas teks={live} />
    </PanggungPeraga>
  )
}
