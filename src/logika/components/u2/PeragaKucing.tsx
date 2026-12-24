import { useEffect, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import { TebakAngka } from '../../../inti/components/TebakAngka.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { infoTokoh } from '../../lib/tokoh.js'
import { TOMBOL_SEKUNDER } from '../bersama/gaya.js'
import { Gelembung } from '../bersama/Gelembung.js'
import { isi, TEKS_UMUM } from '../bersama/teks.js'
import { Tokoh } from '../bersama/Tokoh.js'
import { BarisanBenda, type Benda, type KeadaanBenda } from './BarisanBenda.js'
import { KUCING, kucingMungkin, WARNA_DIMAS, WARNA_LAWAN } from './data.js'
import { LiveRingkas } from './LiveRingkas.js'
import { SaklarTidak } from './SaklarTidak.js'

/**
 * Peraga #8 "Barisan Kucing" (L-09). Dimas (Pembual, caping P terpasang)
 * berkata "Kucingku hitam." Tebak dulu banyak kucing yang mungkin;
 * sesudah dikunci, saklar TIDAK membalik sorotan (7 menyala, hitam
 * padam) dan tombol "lawan kata" hanya menyalakan yang putih. Tahap 2:
 * di pulau yang pilihannya dua, "tidak jujur" jatuh tepat di "pembual".
 *
 * onDicoba saat saklar TIDAK pertama ditekan (04 #8 Selesai). Sebelum
 * tebakan dikunci tidak ada kucing yang menyala (03 L6).
 */
export interface TeksPeragaKucing {
  readonly label: string
  readonly pemicu: string
  readonly opsiAngka: readonly number[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly tepat: string
  readonly meleset: string
  readonly ucapanDimas: string
  readonly tebakDulu: string
  readonly saklarKata: string
  readonly saklarKet: string
  readonly lawanKata: string
  readonly labelLawan: string
  readonly labelKalimat: string
  readonly labelTidak: string
  readonly warna: Readonly<Record<string, string>>
  readonly labelKucing: string
  readonly menyala: string
  readonly redup: string
  readonly liveKalimat: string
  readonly liveTidak: string
  readonly liveLawan: string
  readonly tahap2Judul: string
  readonly tahap2Kalimat: string
  readonly tahap2Ket: string
  readonly jujur: string
  readonly pembual: string
  readonly tahap2Hasil: string
  readonly liveT2Jujur: string
  readonly liveT2Pembual: string
}

type Sorot = 'kalimat' | 'tidak' | 'lawan'

export function PeragaKucing({ teks, lang, onDicoba }: { readonly teks: TeksPeragaKucing; readonly lang: Lang; readonly onDicoba?: () => void }) {
  const T = TEKS_UMUM[lang]
  const dimas = infoTokoh('dimas')
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [sorot, setSorot] = useState<Sorot>('kalimat')
  const [sudahTidak, setSudahTidak] = useState(false)
  const [sudahLawan, setSudahLawan] = useState(false)
  const [saklar2, setSaklar2] = useState(false)
  const [sudahT2, setSudahT2] = useState(false)
  const [live, setLive] = useState('')
  const benar = kucingMungkin().length
  const terkunci = tebakan === null

  useEffect(() => {
    if (sudahTidak) onDicoba?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- sekali saat saklar pertama
  }, [sudahTidak])

  const keadaan = (b: Benda): KeadaanBenda => {
    if (terkunci) return 'redup'
    if (sorot === 'kalimat') return b.warna === WARNA_DIMAS ? 'nyala' : 'redup'
    if (sorot === 'tidak') return b.warna !== WARNA_DIMAS ? 'nyala' : 'redup'
    return b.warna === WARNA_LAWAN ? 'nyala' : 'redup'
  }

  const ubahTidak = (nyala: boolean) => {
    setSorot(nyala ? 'tidak' : 'kalimat')
    setSudahTidak(true)
    setLive(nyala ? isi(teks.liveTidak, { n: benar }) : teks.liveKalimat)
  }
  const tekanLawan = () => {
    const baru: Sorot = sorot === 'lawan' ? 'kalimat' : 'lawan'
    setSorot(baru)
    setSudahLawan(true)
    setLive(baru === 'lawan' ? teks.liveLawan : teks.liveKalimat)
  }
  const ubahT2 = (nyala: boolean) => {
    setSaklar2(nyala)
    setSudahT2(true)
    setLive(nyala ? teks.liveT2Pembual : teks.liveT2Jujur)
  }

  const lengkap = sudahTidak && sudahLawan && sudahT2
  const tahap2 = sudahTidak && sudahLawan
  const keterangan = terkunci ? null : sorot === 'kalimat' ? teks.labelKalimat : sorot === 'tidak' ? teks.labelTidak : teks.labelLawan
  const petak = (jenis: 'jujur' | 'pembual') => {
    const nyala = (jenis === 'pembual') === saklar2
    return (
      <div
        data-petak={jenis}
        data-menyala={nyala ? 'true' : 'false'}
        className={`flex min-h-14 flex-1 flex-col items-center justify-center rounded-lg border-2 px-2 py-1 text-center text-sm font-semibold transition-all duration-500 motion-reduce:transition-none ${
          nyala
            ? 'border-amber-500 bg-amber-50 text-slate-900 shadow-[0_0_14px_rgba(245,158,11,0.5)] dark:border-amber-400 dark:bg-amber-900/30 dark:text-white'
            : 'border-dashed border-slate-300 text-slate-500 opacity-50 dark:border-slate-700 dark:text-slate-400'
        }`}
      >
        <span aria-hidden="true" className="text-lg leading-none">
          {jenis === 'jujur' ? T.hurufJujur : T.hurufPembual}
        </span>
        {jenis === 'jujur' ? teks.jujur : teks.pembual}
        {nyala && <span aria-hidden="true"> ✦</span>}
      </div>
    )
  }

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakAngka opsi={teks.opsiAngka} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
      kontrol={
        <div className="space-y-2">
          {terkunci && <p className="text-xs text-slate-600 dark:text-slate-400">{teks.tebakDulu}</p>}
          <div className="flex flex-wrap items-center gap-2">
            <SaklarTidak
              nyala={sorot === 'tidak'}
              onUbah={ubahTidak}
              kata={teks.saklarKata}
              keterangan={teks.saklarKet}
              nonaktif={terkunci}
              dataAttr={{ 'data-saklar-tidak': sorot === 'tidak' ? 'nyala' : 'mati' }}
            />
            <button type="button" data-lawan-kata={sorot === 'lawan' ? 'nyala' : 'mati'} aria-pressed={sorot === 'lawan'} disabled={terkunci} onClick={tekanLawan} className={TOMBOL_SEKUNDER}>
              {teks.lawanKata}
            </button>
          </div>
        </div>
      }
      hasil={
        sudahTidak && tebakan !== null ? (
          <div className="space-y-3">
            <HasilTebakan tepat={tebakan === benar} judul={isi(tebakan === benar ? teks.tepat : teks.meleset, { n: benar })}>
              {teks.umpanBalikTebakan[String(tebakan)] ?? ''}
            </HasilTebakan>
            {tahap2 && (
              <div data-tahap2 className="space-y-3 rounded-lg bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-slate-800">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{teks.tahap2Judul}</p>
                <p className="text-sm text-slate-800 dark:text-slate-200">
                  {saklar2 ? (
                    <>
                      <span className="font-bold">{teks.saklarKata}</span> (“{teks.tahap2Kalimat}”)
                    </>
                  ) : (
                    <>“{teks.tahap2Kalimat}”</>
                  )}
                </p>
                <div className="flex gap-2">
                  {petak('jujur')}
                  {petak('pembual')}
                </div>
                <SaklarTidak nyala={saklar2} onUbah={ubahT2} kata={teks.saklarKata} keterangan={teks.tahap2Ket} dataAttr={{ 'data-tahap2-saklar': saklar2 ? 'nyala' : 'mati' }} />
                {sudahT2 && <p className="text-sm text-slate-700 dark:text-slate-300">{teks.tahap2Hasil}</p>}
              </div>
            )}
          </div>
        ) : undefined
      }
    >
      <div data-barisan-kucing data-lengkap={lengkap ? 'ya' : 'tidak'} className="space-y-3">
        <div className="flex items-end gap-2">
          <Tokoh
            id="dimas"
            nama={dimas.nama}
            topi={false}
            warnaBaju={dimas.warnaBaju}
            labelAria={isi(T.labelTokoh, { nama: dimas.nama, jenis: T.pembual })}
            huruf={{ jujur: T.hurufJujur, pembual: T.hurufPembual }}
          />
          <div className="mb-10 min-w-0 flex-1">
            <Gelembung teks={teks.ucapanDimas} status="netral" denyut={0} labelStatus={dimas.nama} />
          </div>
        </div>
        <BarisanBenda
          benda={KUCING}
          bentuk="kucing"
          labelWarna={teks.warna}
          keadaan={keadaan}
          labelBenda={(b, k) => isi(teks.labelKucing, { warna: teks.warna[b.warna] ?? b.warna, keadaan: k === 'nyala' ? teks.menyala : teks.redup })}
        />
        {keterangan && (
          <p data-keterangan={sorot} className="min-h-10 text-center text-sm font-medium text-slate-800 dark:text-slate-200">
            {keterangan}
          </p>
        )}
      </div>
      <LiveRingkas teks={live} />
    </PanggungPeraga>
  )
}
