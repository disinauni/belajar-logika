import { useEffect, useMemo, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../../inti/components/TebakPilihan.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import type { Valuasi } from '../../lib/formula.js'
import { duniaLolos, ucapanCocok } from '../../lib/pulau.js'
import { ruangPulau } from '../../lib/ruang-dunia.js'
import { cariTekaTeki } from '../../lib/teka-teki/index.js'
import { TOMBOL } from '../bersama/gaya.js'
import { IsiKartuPulau, labelKartuPulau } from '../bersama/KartuPulau.js'
import { PapanPulau } from '../bersama/PapanPulau.js'
import { RakDunia, type KeadaanKartu } from '../bersama/RakDunia.js'
import { isi, tulisDunia, type ParafrasaUcapan } from '../bersama/teks.js'
import { LiveRingkas } from './LiveRingkas.js'

/**
 * Peraga #11 "Rak Dunia" untuk "sejenis". Tahap 1 `u2.gilang-kirana-1`
 * (hanya Gilang bicara): tebak apa yang pasti, lalu lepaskan ucapannya;
 * 2 kartu jatuh dan kolom Kirana pada kartu tersisa ditandai seragam J
 * (huruf + bingkai, bukan warna saja). Setiap kartu bisa diketuk untuk
 * alasannya. Tahap 2 `u2.gilang-kirana`: gelembung Kirana muncul,
 * lepaskan → 1 kartu. Semua keadaan dihitung dari registri.
 */
export interface TeksPeragaSejenis {
  readonly label: string
  readonly pemicu: string
  readonly opsiTebakan: readonly { readonly id: string; readonly teks: string }[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly tepat: string
  readonly meleset: string
  readonly pengingat: string
  readonly tebakDulu: string
  readonly lepasGilang: string
  readonly lepasKirana: string
  readonly ketukKartu: string
  readonly alasan: Readonly<Record<string, string>>
  readonly kolomKirana: string
  readonly liveGilang: string
  readonly tahap2: string
  readonly liveKirana: string
  readonly sisaSatu: string
}

export function PeragaSejenis({ teks, ucapan, lang, onDicoba, onLengkap }: { readonly teks: TeksPeragaSejenis; readonly ucapan?: ParafrasaUcapan; readonly lang: Lang; readonly onDicoba?: () => void; readonly onLengkap?: () => void }) {
  const t1 = useMemo(() => cariTekaTeki('u2.gilang-kirana-1'), [])
  const t2 = useMemo(() => cariTekaTeki('u2.gilang-kirana'), [])
  const ruang = useMemo(() => ruangPulau(t1.tokoh), [t1])
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [tahap, setTahap] = useState<0 | 1 | 2>(0)
  const [dipilih, setDipilih] = useState<string | null>(null)
  const [live, setLive] = useState('')
  const terkunci = tebakan === null

  const sisa1 = useMemo(() => duniaLolos(t1), [t1])
  const sisa2 = useMemo(() => duniaLolos(t2), [t2])
  // tokoh yang topinya seragam di semua kartu tersisa tahap 1 (kunci tebakan dihitung mesin)
  const pasti = t1.tokoh.filter((x) => sisa1.every((v) => v[x] === sisa1[0]?.[x]))
  const kiranaJ = pasti.length === 1 && pasti[0] === 'kirana' && sisa1[0]?.kirana === true
  const tebakanTepat = tebakan === 'kirana' && kiranaJ

  useEffect(() => {
    if (tahap >= 1) onDicoba?.()
    if (tahap === 2) onLengkap?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- per tahap
  }, [tahap])

  const aktif = tahap === 2 ? t2 : t1
  const lolos = (v: Valuasi) => aktif.ucapan.every((u) => ucapanCocok(u, v))
  const keadaan = (v: Valuasi): KeadaanKartu => (tahap === 0 ? 'berdiri' : !lolos(v) ? 'jatuh' : tahap === 2 ? 'nyala' : 'berdiri')
  const lepasGilang = () => {
    setTahap(1)
    setLive(teks.liveGilang)
  }
  const lepasKirana = () => {
    setTahap(2)
    setDipilih(null)
    const s = sisa2[0]
    setLive(isi(teks.liveKirana, { solusi: s ? tulisDunia(lang, t2.tokoh, s) : '' }))
  }
  const pilihKartu = (k: string) => {
    setDipilih(k)
    const a = teks.alasan[k]
    if (a) setLive(a)
  }

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={
        <div className="space-y-2">
          {tahap === 0 && <p className="text-xs text-slate-600 dark:text-slate-400">{teks.tebakDulu}</p>}
          {tahap === 0 && (
            <button type="button" data-aksi="lepas-gilang" onClick={lepasGilang} disabled={terkunci} className={TOMBOL}>
              {teks.lepasGilang}
            </button>
          )}
          {tahap === 1 && <p className="text-xs text-slate-600 dark:text-slate-400">{teks.ketukKartu}</p>}
        </div>
      }
      hasil={
        tahap >= 1 && tebakan !== null ? (
          <div className="space-y-3">
            <HasilTebakan tepat={tebakanTepat} judul={tebakanTepat ? teks.tepat : teks.meleset}>
              {teks.umpanBalikTebakan[tebakan] ?? ''}
            </HasilTebakan>
            {tahap === 1 && (
              <div data-tahap2 className="space-y-2">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{teks.tahap2}</p>
                <button type="button" data-aksi="lepas-kirana" onClick={lepasKirana} className={TOMBOL}>
                  {teks.lepasKirana}
                </button>
              </div>
            )}
            {tahap === 2 && sisa2[0] && (
              <p data-sisa-satu className="text-sm font-medium text-slate-900 dark:text-slate-100">
                {isi(teks.sisaSatu, { solusi: tulisDunia(lang, t2.tokoh, sisa2[0]) })}
              </p>
            )}
          </div>
        ) : undefined
      }
    >
      <div data-peraga-sejenis data-tahap={tahap} className="space-y-3">
        <div className="mx-auto max-w-xs">
          <PapanPulau tekaTeki={tahap === 2 ? t2 : t1} lang={lang} topi={{ gilang: null, kirana: null }} periksaLangsung={false} denyut={0} {...(ucapan ? { ucapan } : {})} />
        </div>
        <p className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300">{teks.pengingat}</p>
        <RakDunia
          dunia={ruang.semua()}
          kunci={ruang.kunci}
          keadaan={keadaan}
          tampilan="penuh"
          isiKartu={(v, uk) => {
            const seragam = tahap === 1 && lolos(v)
            return (
              <span className="flex flex-col items-center gap-0.5">
                <IsiKartuPulau tokoh={t1.tokoh} v={v} ukuran={uk} lang={lang} />
                {seragam && (
                  <span data-kolom="kirana" data-seragam="J" className="rounded border-2 border-emerald-600 px-1 text-[11px] font-extrabold leading-4 text-emerald-800 dark:border-emerald-400 dark:text-emerald-200">
                    Kirana: J
                  </span>
                )}
              </span>
            )
          }}
          labelKartu={(v) => labelKartuPulau(lang, t1.tokoh, v, keadaan(v))}
          {...(tahap === 1 ? { pilih: { terpilih: new Set(dipilih ? [dipilih] : []), onPilih: pilihKartu } } : {})}
        />
        {tahap === 1 && (
          <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-200" data-kolom-ringkas>
            {teks.kolomKirana}
          </p>
        )}
        {tahap === 1 && dipilih && (
          <p data-alasan-tampil={dipilih} className="rounded-lg bg-white p-2 text-sm text-slate-800 ring-1 ring-slate-200 dark:bg-slate-950 dark:text-slate-200 dark:ring-slate-800">
            {teks.alasan[dipilih]}
          </p>
        )}
      </div>
      <LiveRingkas teks={live} />
    </PanggungPeraga>
  )
}
