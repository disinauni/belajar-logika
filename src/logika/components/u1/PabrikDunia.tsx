import { useEffect, useRef, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { kunciDunia, semuaValuasi } from '../../lib/dunia.js'
import type { Valuasi } from '../../lib/formula.js'
import { normalKode, valuasiDariKunci } from '../../lib/periksa/pilih-dunia.js'
import { infoTokoh, namaTokoh } from '../../lib/tokoh.js'
import { TOMBOL, TOMBOL_SEKUNDER } from '../bersama/gaya.js'
import { getar } from '../bersama/gerak.js'
import { IsiKartuPulau, labelKartuPulau } from '../bersama/KartuPulau.js'
import { PilihBilangan } from '../bersama/PilihBilangan.js'
import { isi, TEKS_UMUM, tulisDunia } from '../bersama/teks.js'
import { Tokoh } from '../bersama/Tokoh.js'
import { PilihanTebak } from './PilihanTebak.js'

/**
 * L-07 Pabrik Dunia (#4). Setiap warga yang datang membelah SETIAP kartu
 * dunia jadi dua (salinan Jujur di kiri, Pembual di kanan, di tempat
 * kartu asal), jadi kartu otomatis tersusun dalam urutan baku
 * `semuaValuasi` (warga pertama berganti paling lambat). Tebakan
 * dikunci saat Nur menunggu. Tahap 2: daftar tangan Yanti disusun ulang
 * ke delapan slot urutan pabrik; kartu ganda bergetar, slot hilang
 * kosong bergaris putus. Selisih daftar dihitung, tidak ditulis.
 */
export const WARGA_PABRIK = ['kartika', 'lukas', 'made', 'nur'] as const
/** Daftar tangan Yanti untuk Kartika, Lukas, Made (04 #4, urutan tulisan). */
export const DAFTAR_YANTI = ['JJJ', 'PPP', 'JPJ', 'PJJ', 'JJP', 'PJP', 'JPJ', 'PPJ'] as const
export const OPSI_TEBAK_NUR = [4, 8, 12, 16] as const

/** Isi setiap slot urutan baku: berapa kali kartunya ada di daftar. */
export function isiSlot(tokoh: readonly string[], daftar: readonly string[]): { kunci: string; kali: number }[] {
  const n = new Map<string, number>()
  for (const k of daftar.map(normalKode)) n.set(k, (n.get(k) ?? 0) + 1)
  return semuaValuasi(tokoh).map((v) => {
    const kunci = kunciDunia(v, tokoh)
    return { kunci, kali: n.get(kunci) ?? 0 }
  })
}

/** Kode J/P (naskah) dari kunci T/F. */
const kodeJP = (k: string) => k.replace(/T/g, 'J').replace(/F/g, 'P')

export interface TeksPabrikDunia {
  readonly label: string
  readonly pemicu: string
  readonly kosong: string
  readonly penghitung: string
  readonly dermaga: string
  readonly datangkan: string
  readonly tebakNur: string
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly tepat: string
  readonly meleset: string
  readonly tebakDulu: string
  readonly ariaDatang: string
  readonly tahapYanti: string
  readonly judulDaftar: string
  readonly tanyaLengkap: string
  readonly jawabLengkap: string
  readonly jawabHilang: string
  readonly susunUlang: string
  readonly hasilSusun: string
  readonly urutanBaku: string
  readonly ganda: string
  readonly hilang: string
  readonly ariaSusun: string
}

/** Kartu "tulisan tangan" (kertas krem, sedikit miring). */
export function KartuTangan({ tokoh, v, lang, miring }: { readonly tokoh: readonly string[]; readonly v: Valuasi; readonly lang: Lang; readonly miring: number }) {
  return (
    <div
      role="img"
      aria-label={labelKartuPulau(lang, tokoh, v, 'berdiri')}
      data-kartu-tangan={kodeJP(kunciDunia(v, tokoh))}
      style={{ transform: `rotate(${miring}deg)` }}
      className="flex items-center justify-center rounded-md border-2 border-dashed border-amber-400 bg-amber-50 px-0.5 py-1 dark:border-amber-700 dark:bg-amber-950/40"
    >
      <IsiKartuPulau tokoh={tokoh} v={v} ukuran="penuh" lang={lang} />
    </div>
  )
}

export interface PabrikDuniaProps {
  readonly teks: TeksPabrikDunia
  readonly lang: Lang
  readonly onLengkap?: () => void
}

export function PabrikDunia({ teks, lang, onLengkap }: PabrikDuniaProps) {
  const T = TEKS_UMUM[lang]
  const [datang, setDatang] = useState(0)
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [jawabYanti, setJawabYanti] = useState<'lengkap' | 'hilang' | null>(null)
  const [tersusun, setTersusun] = useState(false)
  const [pesan, setPesan] = useState('')
  const gandaRef = useRef<HTMLDivElement>(null)

  const tokoh = WARGA_PABRIK.slice(0, datang)
  const kartu = semuaValuasi(tokoh)
  const nurMenunggu = datang === 3 && tebakan === null
  const tokohYanti = WARGA_PABRIK.slice(0, 3)
  const slot = isiSlot(tokohYanti, DAFTAR_YANTI)

  useEffect(() => {
    if (tersusun) {
      onLengkap?.()
      getar(gandaRef.current)
    }
  }, [tersusun]) // eslint-disable-line react-hooks/exhaustive-deps

  const datangkan = () => {
    if (datang >= WARGA_PABRIK.length || nurMenunggu) return
    const nama = namaTokoh(WARGA_PABRIK[datang] as string)
    setDatang(datang + 1)
    setPesan(isi(teks.ariaDatang, { nama, n: 2 ** (datang + 1) }))
  }

  const susun = () => {
    setTersusun(true)
    const hilang = slot.filter((s) => s.kali === 0).map((s) => tulisDunia(lang, tokohYanti, valuasiDariKunci(s.kunci, tokohYanti)))
    setPesan(isi(teks.ariaSusun, { kartu: hilang.join('; ') }))
  }

  const ukuran = kartu.length > 8 ? 'mini' : 'penuh'
  const kolom = ukuran === 'penuh' ? 'grid-cols-2 min-[400px]:grid-cols-4' : 'grid-cols-4'

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      kontrol={
        datang < WARGA_PABRIK.length ? (
          <div className="space-y-3">
            {datang === 3 && (
              <div data-tebak-nur className="space-y-2">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{teks.tebakNur}</p>
                {tebakan === null ? (
                  <PilihBilangan opsi={OPSI_TEBAK_NUR} onPilih={setTebakan} lang={lang} />
                ) : (
                  <p data-tebakan={tebakan} className="text-sm text-slate-700 dark:text-slate-300">
                    {T.tebakanmu}:{' '}
                    <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-indigo-600 px-2 font-semibold text-white">{tebakan}</span>
                  </p>
                )}
              </div>
            )}
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" data-aksi="datangkan" onClick={datangkan} disabled={nurMenunggu} className={TOMBOL}>
                {teks.datangkan}
              </button>
              {nurMenunggu && <span className="text-xs text-slate-600 dark:text-slate-400">{teks.tebakDulu}</span>}
            </div>
          </div>
        ) : undefined
      }
      hasil={
        datang === 4 && tebakan !== null ? (
          <div className="space-y-4">
            <HasilTebakan tepat={tebakan === kartu.length} judul={tebakan === kartu.length ? teks.tepat : isi(teks.meleset, { n: kartu.length })}>
              {teks.umpanBalikTebakan[String(tebakan)]}
            </HasilTebakan>

            <div data-daftar-tangan className="space-y-3 rounded-lg bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-slate-800">
              <p className="text-sm font-medium text-slate-900 dark:text-white">{teks.tahapYanti}</p>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                {teks.judulDaftar} · {tokohYanti.map(namaTokoh).join(', ')}
              </p>
              {!tersusun ? (
                <>
                  <div className="grid grid-cols-2 gap-2 min-[400px]:grid-cols-4">
                    {DAFTAR_YANTI.map((k, i) => (
                      <KartuTangan key={i} tokoh={tokohYanti} v={valuasiDariKunci(k, tokohYanti)} lang={lang} miring={i % 2 ? 2 : -2} />
                    ))}
                  </div>
                  <p className="text-sm text-slate-800 dark:text-slate-200">{teks.tanyaLengkap}</p>
                  <PilihanTebak<'lengkap' | 'hilang'>
                    opsi={[
                      { id: 'lengkap', teks: teks.jawabLengkap },
                      { id: 'hilang', teks: teks.jawabHilang },
                    ]}
                    nilai={jawabYanti}
                    onPilih={setJawabYanti}
                    label={teks.tanyaLengkap}
                  />
                  {jawabYanti && (
                    <button type="button" data-aksi="susun-ulang" onClick={susun} className={TOMBOL_SEKUNDER}>
                      {teks.susunUlang}
                    </button>
                  )}
                </>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-2 min-[400px]:grid-cols-4">
                    {slot.map((s) => {
                      const v = valuasiDariKunci(s.kunci, tokohYanti)
                      const kode = kodeJP(s.kunci)
                      return (
                        <div
                          key={s.kunci}
                          data-slot={kode}
                          data-isi={s.kali === 0 ? 'kosong' : s.kali === 1 ? 'satu' : 'ganda'}
                          className="relative flex min-h-16 flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-300 p-1 transition duration-500 starting:translate-y-3 starting:opacity-0 motion-reduce:transition-none dark:border-slate-600"
                        >
                          {s.kali === 0 ? (
                            <>
                              <span aria-hidden="true" className="opacity-40">
                                <IsiKartuPulau tokoh={tokohYanti} v={v} ukuran="penuh" lang={lang} />
                              </span>
                              <span className="text-xs font-bold text-red-800 dark:text-red-300">✗ {teks.hilang}</span>
                            </>
                          ) : (
                            <div ref={s.kali > 1 ? gandaRef : undefined} className="flex flex-col items-center">
                              <div className="relative">
                                {s.kali > 1 && <div aria-hidden="true" className="absolute inset-0 translate-x-1.5 -translate-y-1.5 rounded-md border-2 border-dashed border-amber-400 bg-amber-100 dark:border-amber-700 dark:bg-amber-900/40" />}
                                <div className="relative">
                                  <KartuTangan tokoh={tokohYanti} v={v} lang={lang} miring={0} />
                                </div>
                              </div>
                              {s.kali > 1 && <span className="relative mt-1 block text-center text-xs font-bold text-amber-900 dark:text-amber-200">×{s.kali} {teks.ganda}</span>}
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                  <p data-hasil-susun className="text-sm font-medium text-slate-900 dark:text-white">
                    {teks.hasilSusun}
                  </p>
                  <p className="text-sm text-slate-700 dark:text-slate-300">{teks.urutanBaku}</p>
                </>
              )}
            </div>
          </div>
        ) : undefined
      }
    >
      <div data-pabrik-dunia data-warga-datang={datang} data-jumlah-kartu={kartu.length} className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-baseline gap-2" data-penghitung>
            <span className="text-3xl font-bold tabular-nums text-indigo-700 dark:text-indigo-300">{kartu.length}</span>
            <span className="text-sm text-slate-600 dark:text-slate-400">{teks.penghitung.replace('{n}', '').trim()}</span>
          </div>
          {datang < WARGA_PABRIK.length && (
            <div className="flex items-center gap-1 rounded-lg bg-sky-50 px-2 py-1 dark:bg-sky-950/40" data-dermaga>
              <span className="text-xs text-sky-900 dark:text-sky-200">{teks.dermaga}:</span>
              {WARGA_PABRIK.slice(datang).map((x) => {
                const info = infoTokoh(x)
                return (
                  <span key={x} className="flex flex-col items-center text-[10px] leading-none text-slate-700 dark:text-slate-300">
                    <Tokoh id={x} ukuran="kecil" nama={info.nama} topi={null} warnaBaju={info.warnaBaju} labelAria={info.nama} huruf={{ jujur: T.hurufJujur, pembual: T.hurufPembual }} />
                    {info.nama}
                  </span>
                )
              })}
            </div>
          )}
        </div>
        {datang === 0 ? (
          <div className="flex justify-center">
            <div data-kartu-dunia data-kunci="" className="flex h-16 w-28 flex-col items-center justify-center rounded-lg border-2 border-slate-300 bg-white text-center text-xs text-slate-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300">
              {teks.kosong}
            </div>
          </div>
        ) : (
          <div className={`grid gap-1.5 ${kolom}`}>
            {kartu.map((v) => {
              const k = kunciDunia(v, tokoh)
              return (
                <div
                  key={k}
                  role="img"
                  data-kartu-dunia
                  data-kunci={kodeJP(k)}
                  aria-label={labelKartuPulau(lang, tokoh, v, 'berdiri')}
                  className="flex min-w-0 origin-center flex-col items-center justify-center rounded-lg border-2 border-slate-300 bg-white px-0.5 py-1 transition duration-[400ms] ease-out starting:scale-x-0 starting:opacity-0 motion-reduce:transition-none dark:border-slate-600 dark:bg-slate-900"
                >
                  <IsiKartuPulau tokoh={tokoh} v={v} ukuran={ukuran} lang={lang} />
                </div>
              )
            })}
          </div>
        )}
        <p className="sr-only" aria-live="polite">
          {pesan}
        </p>
      </div>
    </PanggungPeraga>
  )
}
