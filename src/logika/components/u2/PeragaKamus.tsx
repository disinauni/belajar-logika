import { useEffect, useMemo, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../../inti/components/TebakPilihan.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { kunciDunia, semuaValuasi } from '../../lib/dunia.js'
import { nilai, type Formula, type Valuasi } from '../../lib/formula.js'
import { kalimat as tulisKalimat, kalimatUbin, labelUbin, U, type HasilBaca, type KonteksKalimat, type Ubin } from '../../lib/kalimat.js'
import { normalKode } from '../../lib/periksa/pilih-dunia.js'
import { TOMBOL } from '../bersama/gaya.js'
import { IsiKartuPulau, labelKartuPulau } from '../bersama/KartuPulau.js'
import { PenyusunKalimat } from '../bersama/PenyusunKalimat.js'
import { RakDunia, type KeadaanKartu } from '../bersama/RakDunia.js'
import { isi } from '../bersama/teks.js'
import { LiveRingkas } from './LiveRingkas.js'

/**
 * Peraga #14 "Penyusun Kalimat" (L-18 mode kata + L-10). Rak empat dunia
 * Raka–Tika, tiga kartu ditandai sasaran (bingkai putus-putus + ◎ +
 * tulisan, sasaran tidak rahasia). Palet tahap 1 terbatas (nama, jujur,
 * pembual, dan, tidak, kurung); ubin lain tampil terkunci (🔒). Setiap
 * kalimat lengkap langsung menyalakan kartunya; "Kena!" bila sama
 * dengan sasaran (himpunan kartu, jadi setiap kalimat setara diterima).
 * Tahap 2 membuka "atau" + "paling sedikit satu" dan meminta kalimat
 * lain (harus memakai salah satunya), lalu kedua kalimat berdampingan.
 */
export interface TeksPeragaKamus {
  readonly label: string
  readonly pemicu: string
  readonly opsiTebakan: readonly { readonly id: string; readonly teks: string }[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly tepat: string
  readonly meleset: string
  readonly tebakDulu: string
  readonly petunjukTidak: string
  readonly labelSasaran: string
  readonly judulRak: string
  readonly terkunci: string
  readonly belumLengkap: string
  readonly kena: string
  readonly menyalaN: string
  readonly liveKalimat: string
  readonly liveKena: string
  readonly liveBelumKena: string
  readonly lanjut: string
  readonly tahap2: string
  readonly tahap2Sama: string
  readonly berdampingan: string
  readonly kalimat1: string
  readonly kalimat2: string
}

const TOKOH = ['raka', 'tika'] as const
const SASARAN = ['JP', 'PJ', 'PP'].map(normalKode)
const PALET1: readonly Ubin[] = [U.nama('raka'), U.nama('tika'), U.jujur, U.pembual, U.dan, U.tidak, U.buka, U.tutup]
const BUKA2: readonly Ubin[] = [U.atau, U.ada]
const KUNCI_LAIN: readonly Ubin[] = [U.atau, U.ada, U.sejenis, U.beda, U.kalau, U.maka, U.semua, U.tepatSatu]

const pakai = (u: readonly Ubin[], k: Ubin['k']) => u.some((x) => x.k === k)

export function PeragaKamus({ teks, lang, onDicoba }: { readonly teks: TeksPeragaKamus; readonly lang: Lang; readonly onDicoba?: () => void }) {
  const ctx: KonteksKalimat = useMemo(() => ({ tokoh: TOKOH }), [])
  const dunia = useMemo(() => semuaValuasi(TOKOH), [])
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [tahap, setTahap] = useState<1 | 2>(1)
  const [formula, setFormula] = useState<Formula | null>(null)
  const [untai, setUntai] = useState<readonly Ubin[]>([])
  const [dipasang, setDipasang] = useState(false)
  const [kalimat1, setKalimat1] = useState<readonly Ubin[] | null>(null)
  const [kalimat2, setKalimat2] = useState<readonly Ubin[] | null>(null)
  const [live, setLive] = useState('')
  const terkunci = tebakan === null

  useEffect(() => {
    if (dipasang) onDicoba?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- sekali
  }, [dipasang])

  const menyala = formula ? dunia.filter((v) => nilai(formula, v)).map((v) => kunciDunia(v, TOKOH)) : []
  const kena = formula !== null && menyala.length === SASARAN.length && SASARAN.every((k) => menyala.includes(k))
  const tahap2Baru = tahap === 2 && (pakai(untai, 'atau') || pakai(untai, 'ada'))

  const ubah = (u: readonly Ubin[], h: HasilBaca) => {
    setUntai(u)
    if (u.length > 0) setDipasang(true)
    const f = h.ok ? h.formula : null
    setFormula(f)
    if (!f) return
    const n = dunia.filter((v) => nilai(f, v)).length
    const ks = dunia.filter((v) => nilai(f, v)).map((v) => kunciDunia(v, TOKOH))
    const k = ks.length === SASARAN.length && SASARAN.every((x) => ks.includes(x))
    setLive(isi(teks.liveKalimat, { kalimat: kalimatUbin(u, ctx, lang) ?? tulisKalimat(f, ctx, lang), n, kena: k ? teks.liveKena : teks.liveBelumKena }))
    if (k && tahap === 1 && !kalimat1) setKalimat1(u)
    if (k && tahap === 2 && (pakai(u, 'atau') || pakai(u, 'ada'))) setKalimat2(u)
  }

  const palet = tahap === 1 ? PALET1 : [...PALET1, ...BUKA2]
  const terkunciList = KUNCI_LAIN.filter((u) => !palet.some((p) => p.k === u.k))
  const keadaan = (v: Valuasi): KeadaanKartu => (formula && nilai(formula, v) ? 'nyala' : 'redup')
  const lengkap = kalimat1 !== null && kalimat2 !== null

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      hasil={
        kalimat1 && tebakan !== null ? (
          <div className="space-y-3">
            <HasilTebakan tepat={tebakan === 'bisa'} judul={tebakan === 'bisa' ? teks.tepat : teks.meleset}>
              {teks.umpanBalikTebakan[tebakan] ?? ''}
            </HasilTebakan>
            {tahap === 1 && (
              <button type="button" data-aksi="tahap2" onClick={() => setTahap(2)} className={TOMBOL}>
                {teks.lanjut}
              </button>
            )}
            {lengkap && kalimat1 && kalimat2 && (
              <div data-berdampingan className="space-y-2 rounded-lg border-2 border-indigo-400 bg-indigo-50 p-3 text-sm dark:border-indigo-500 dark:bg-indigo-950">
                <div className="grid gap-2 sm:grid-cols-2">
                  <p>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-indigo-800 dark:text-indigo-200">{teks.kalimat1}</span>
                    <span className="text-slate-900 dark:text-white">“{kalimatUbin(kalimat1, ctx, lang)}”</span>
                  </p>
                  <p>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-indigo-800 dark:text-indigo-200">{teks.kalimat2}</span>
                    <span className="text-slate-900 dark:text-white">“{kalimatUbin(kalimat2, ctx, lang)}”</span>
                  </p>
                </div>
                <p className="font-semibold text-indigo-900 dark:text-indigo-100">{teks.berdampingan}</p>
              </div>
            )}
          </div>
        ) : undefined
      }
    >
      <div
        data-peraga-kamus
        data-sasaran="JP,PJ,PP"
        data-tahap={tahap}
        data-kena={kena && (tahap === 1 || tahap2Baru) ? 'true' : 'false'}
        data-lengkap={lengkap ? 'ya' : 'tidak'}
        className="space-y-3"
      >
        <div>
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">{teks.judulRak}</p>
          <RakDunia
            dunia={dunia}
            kunci={(v) => kunciDunia(v, TOKOH)}
            keadaan={keadaan}
            tampilan="penuh"
            isiKartu={(v, uk) => {
              const s = SASARAN.includes(kunciDunia(v, TOKOH))
              return (
                <span className={`flex flex-col items-center rounded-md px-1 ${s ? 'outline-dashed outline-2 outline-offset-2 outline-indigo-500' : ''}`} {...(s ? { 'data-kartu-sasaran': '' } : {})}>
                  <IsiKartuPulau tokoh={TOKOH} v={v} ukuran={uk} lang={lang} />
                  <span className="h-4 text-[10px] font-bold uppercase leading-4 text-indigo-800 dark:text-indigo-200">{s ? `◎ ${teks.labelSasaran}` : ''}</span>
                </span>
              )
            }}
            labelKartu={(v) => labelKartuPulau(lang, TOKOH, v, keadaan(v)) + (SASARAN.includes(kunciDunia(v, TOKOH)) ? ` ${teks.labelSasaran}.` : '')}
          />
          <p className="mt-1 min-h-5 text-sm font-semibold text-slate-900 dark:text-white" data-status-kena>
            {formula ? (
              <>
                {isi(teks.menyalaN, { n: menyala.length })} {kena && (tahap === 1 || tahap2Baru) && <span className="text-emerald-700 dark:text-emerald-300">✓ {teks.kena}</span>}
                {kena && tahap === 2 && !tahap2Baru && <span className="block text-xs font-normal text-amber-800 dark:text-amber-200">{teks.tahap2Sama}</span>}
              </>
            ) : untai.length > 0 ? (
              <span className="font-normal text-slate-600 dark:text-slate-400">{teks.belumLengkap}</span>
            ) : null}
          </p>
        </div>
        {terkunci && <p className="text-xs text-slate-600 dark:text-slate-400">{teks.tebakDulu}</p>}
        {tahap === 2 && <p className="text-sm font-medium text-slate-900 dark:text-white">{teks.tahap2}</p>}
        <PenyusunKalimat key={tahap} palet={palet} ctx={ctx} lang={lang} nonaktif={terkunci} onUbah={ubah} />
        <p className="text-xs text-slate-600 dark:text-slate-400">{teks.petunjukTidak}</p>
        {terkunciList.length > 0 && (
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">{teks.terkunci}</p>
            <div className="flex flex-wrap gap-1.5">
              {terkunciList.map((u) => (
                <span
                  key={u.k}
                  data-ubin={u.k}
                  data-terkunci="ya"
                  aria-disabled="true"
                  className="inline-flex min-h-11 items-center gap-1 rounded-lg border-2 border-dashed border-slate-300 bg-slate-100 px-2.5 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
                >
                  <span aria-hidden="true">🔒</span> {labelUbin(u, lang)}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
      <LiveRingkas teks={live} />
    </PanggungPeraga>
  )
}
