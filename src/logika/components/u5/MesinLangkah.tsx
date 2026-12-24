import { useEffect, useMemo, useRef, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { TebakPilihan } from '../../../inti/components/TebakPilihan.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import type { Valuasi } from '../../lib/formula.js'
import { ucapanCocok } from '../../lib/pulau.js'
import { ruangPulau } from '../../lib/ruang-dunia.js'
import { cariTekaTeki } from '../../lib/teka-teki/index.js'
import { TOMBOL, TOMBOL_SEKUNDER } from '../bersama/gaya.js'
import { bolehGerak } from '../bersama/gerak.js'
import { IsiKartuPulau, labelKartuPulau } from '../bersama/KartuPulau.js'
import { PapanPulau } from '../bersama/PapanPulau.js'
import { isi, tulisDunia, type ParafrasaUcapan } from '../bersama/teks.js'
import { WARNA_TOPI } from '../bersama/Tokoh.js'
import { banyakDunia, ribuan, waktuMesin } from './angka.js'
import { Panggung, PAPAN_RAPAT } from './Panggung.js'
import { andaikanRantai, WARGA_RANTAI } from './rantai.js'

/**
 * L-19 MesinLangkah (#29, 06 #29). Empat tahap:
 *   jalan  — kursor mencoba 8 kartu Badu–Dayu–Farhan dan memeriksa KETIGA
 *            gelembung di setiap kartu (±150 ms per gelembung; Langkah dan
 *            Jeda tersedia; reduced-motion: Jalankan langsung selesai).
 *   tebak  — berapa dunia untuk 20 warga? Penggeser tampil tapi terkunci.
 *   geser  — penggeser bergerak sendiri 3 → 20, lalu bebas 1–60 (BigInt).
 *   lomba  — (sesudah penggeser pernah ≥40) andaikan 40 langkah vs mesin
 *            2²⁰ kartu / 2²⁰ × 20 gelembung, dihitung dengan RUMUS (20 atom
 *            melewati BATAS_ATOM; dicocokkan pencacah bit di tes).
 * onDicoba: tebakan dikunci DAN lomba selesai.
 */
type Tahap = 'jalan' | 'tebak' | 'geser' | 'lomba' | 'selesai'
type IdTebak = 'empat-puluh' | 'empat-ratus' | 'sejuta' | 'semiliar'

export interface TeksMesinLangkah {
  readonly label: string
  readonly pemicu: string
  readonly jalankan: string
  readonly langkah: string
  readonly jeda: string
  readonly lanjut: string
  readonly kartuDicoba: string
  readonly gelembungDiperiksa: string
  readonly labelKartu: string
  readonly ariaJalan: string
  readonly pemicuTebak: string
  readonly opsiTebakan: readonly { readonly id: string; readonly teks: string }[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly tepat: string
  readonly meleset: string
  readonly labelPenggeser: string
  readonly panel: string
  readonly asumsi: string
  readonly ariaGeser: string
  readonly tumpukan: string
  readonly geserLagi: string
  readonly lomba: string
  readonly kalimatRantai: string
  readonly warga: string
  readonly sisiAndaikan: string
  readonly sisiMesin: string
  readonly andaikanJ: string
  readonly andaikanP: string
  readonly bertahan: string
  readonly runtuh: string
  readonly capingDipasang: string
  readonly akhirLomba: string
  readonly ariaLomba: string
}

const MS_GELEMBUNG = 150
const MS_CAPING = 80
/** Langkah lomba: 20 caping J, hasil, 20 caping P, hasil. */
const LANGKAH_LOMBA = 2 * WARGA_RANTAI + 2

export function MesinLangkah({ teks, ucapan, lang, onDicoba }: { readonly teks: TeksMesinLangkah; readonly ucapan?: ParafrasaUcapan; readonly lang: Lang; readonly onDicoba?: () => void }) {
  const t = useMemo(() => cariTekaTeki('u5.badu-dayu-farhan'), [])
  const dunia = useMemo(() => ruangPulau(t.tokoh).semua(), [t])
  const nU = t.ucapan.length
  const total = dunia.length * nU

  const [tahap, setTahap] = useState<Tahap>('jalan')
  const [g, setG] = useState(0)
  const [jalan, setJalan] = useState(false)
  const [tebak, setTebak] = useState<IdTebak | null>(null)
  const [warga, setWarga] = useState(3)
  const [geserBebas, setGeserBebas] = useState(false)
  const [maksWarga, setMaksWarga] = useState(3)
  const [s, setS] = useState(0)
  const [ariaGeser, setAriaGeser] = useState('')
  const dicobaRef = useRef(false)

  // tahap jalan: satu gelembung per ketukan waktu
  useEffect(() => {
    if (!jalan || g >= total) return
    const id = window.setTimeout(() => setG((x) => x + 1), MS_GELEMBUNG)
    return () => window.clearTimeout(id)
  }, [jalan, g, total])

  useEffect(() => {
    if (tahap === 'jalan' && g >= total) {
      setJalan(false)
      setTahap('tebak')
    }
  }, [g, total, tahap])

  // tahap geser: penggeser bergerak sendiri 3 → 20 (±800 ms)
  useEffect(() => {
    if (tahap !== 'geser' || geserBebas) return
    if (!bolehGerak()) {
      setWarga(20)
      setMaksWarga(20)
      setGeserBebas(true)
      return
    }
    if (warga >= 20) {
      setGeserBebas(true)
      return
    }
    const id = window.setTimeout(() => {
      setWarga((w) => w + 1)
      setMaksWarga((m) => Math.max(m, warga + 1))
    }, 47)
    return () => window.clearTimeout(id)
  }, [tahap, warga, geserBebas])

  // ringkasan penggeser untuk pembaca layar, diredam 500 ms
  useEffect(() => {
    if (!geserBebas) return
    const id = window.setTimeout(() => setAriaGeser(isi(teks.ariaGeser, { w: warga, dunia: ribuan(banyakDunia(warga), lang), waktu: waktuMesin(warga, lang) })), 500)
    return () => window.clearTimeout(id)
  }, [warga, geserBebas, teks.ariaGeser, lang])

  // tahap lomba
  useEffect(() => {
    if (tahap !== 'lomba' || s === 0 || s >= LANGKAH_LOMBA) return
    const id = window.setTimeout(() => setS((x) => x + 1), MS_CAPING)
    return () => window.clearTimeout(id)
  }, [tahap, s])

  useEffect(() => {
    if (tahap === 'lomba' && s >= LANGKAH_LOMBA) {
      setTahap('selesai')
      if (!dicobaRef.current) {
        dicobaRef.current = true
        onDicoba?.()
      }
    }
  }, [s, tahap, onDicoba])

  const jalankan = () => {
    if (!bolehGerak()) {
      setG(total)
      return
    }
    setJalan(true)
  }
  const mulaiLomba = () => {
    setTahap('lomba')
    setS(bolehGerak() ? 1 : LANGKAH_LOMBA)
  }

  const kartuKe = g === 0 ? -1 : Math.floor((g - 1) / nU)
  const kartuDicoba = Math.ceil(g / nU)
  const vKursor: Valuasi | null = kartuKe >= 0 && kartuKe < dunia.length ? (dunia[kartuKe] as Valuasi) : null
  const statusKartu = (k: number): 'belum' | 'bertahan' | 'jatuh' => {
    if (g < (k + 1) * nU) return 'belum'
    return t.ucapan.every((u) => ucapanCocok(u, dunia[k] as Valuasi)) ? 'bertahan' : 'jatuh'
  }
  const solusi = dunia.find((v) => t.ucapan.every((u) => ucapanCocok(u, v)))
  // sesudah kartu terakhir, papan menampilkan satu-satunya kartu yang bertahan
  const vPapan: Valuasi | null = g >= total ? (solusi ?? null) : vKursor

  const tebakanTepat = tebak === 'sejuta'
  const sesudahTebak = tahap !== 'jalan' && tahap !== 'tebak'

  // lomba: turunan langkah s
  const capJ = Math.min(s, WARGA_RANTAI)
  const hasilJ = s > WARGA_RANTAI
  const capP = Math.max(0, Math.min(s - WARGA_RANTAI - 1, WARGA_RANTAI))
  const hasilP = s >= LANGKAH_LOMBA
  const langkahAndaikan = capJ + capP
  const fraksi = Math.min(1, s / LANGKAH_LOMBA)
  const kartuMesin = Math.round(2 ** WARGA_RANTAI * fraksi)
  const andaiJ = useMemo(() => andaikanRantai(true), [])
  const andaiP = useMemo(() => andaikanRantai(false), [])
  const faseP = s > WARGA_RANTAI + 1
  const capTampil = faseP ? andaiP.topi.map((x, i) => (i < capP ? x : null)) : andaiJ.topi.map((x, i) => (i < capJ ? x : null))

  return (
    <div data-peraga="mesin-langkah" data-tahap={tahap}>
      <Panggung
        label={teks.label}
        pemicu={teks.pemicu}
        kontrol={
          tahap === 'jalan' ? (
            <div className="flex flex-wrap gap-2">
              {g === 0 && !jalan ? (
                <button type="button" data-aksi="jalankan" onClick={jalankan} className={TOMBOL}>
                  {teks.jalankan}
                </button>
              ) : (
                <button type="button" data-aksi="jeda" onClick={() => setJalan((x) => !x)} className={TOMBOL}>
                  {jalan ? teks.jeda : teks.lanjut}
                </button>
              )}
              <button type="button" data-aksi="langkah" disabled={jalan} onClick={() => setG((x) => Math.min(total, x + 1))} className={TOMBOL_SEKUNDER}>
                {teks.langkah}
              </button>
            </div>
          ) : undefined
        }
      >
        <div className="space-y-3">
          <div className={PAPAN_RAPAT}>
            <PapanPulau tekaTeki={t} lang={lang} topi={vPapan ?? { badu: null, dayu: null, farhan: null }} periksaLangsung={vPapan !== null} denyut={kartuKe} {...(ucapan ? { ucapan } : {})} />
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold tabular-nums text-slate-800 dark:text-slate-100">
            <span data-kartu-dicoba={kartuDicoba}>{isi(teks.kartuDicoba, { k: kartuDicoba, n: dunia.length })}</span>
            <span data-gelembung-diperiksa={g}>{isi(teks.gelembungDiperiksa, { g })}</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 min-[400px]:grid-cols-4">
            {dunia.map((v, k) => {
              const st = statusKartu(k)
              const aktif = k === kartuKe && g < total
              return (
                <div
                  key={k}
                  role="img"
                  data-kartu={ruangPulau(t.tokoh).kunci(v)}
                  data-status={st}
                  aria-label={`${isi(teks.labelKartu, { k: k + 1 })}. ${labelKartuPulau(lang, t.tokoh, v, st === 'jatuh' ? 'jatuh' : 'berdiri')}`}
                  className={`flex flex-col items-center gap-0.5 rounded-lg border-2 px-1 py-1 transition-all duration-300 motion-reduce:transition-none ${
                    st === 'jatuh'
                      ? 'translate-y-1.5 rotate-3 border-dashed border-slate-300 opacity-35 dark:border-slate-700'
                      : st === 'bertahan'
                        ? 'border-amber-500 bg-amber-50 dark:border-amber-400 dark:bg-amber-900/25'
                        : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900'
                  } ${aktif ? 'ring-[3px] ring-indigo-500 ring-offset-1 dark:ring-offset-slate-950' : ''}`}
                >
                  <IsiKartuPulau tokoh={t.tokoh} v={v} ukuran="penuh" lang={lang} />
                  <span className="flex gap-1 text-xs font-bold" aria-hidden="true">
                    {t.ucapan.map((u, j) => {
                      const sudah = g > k * nU + j
                      const c = sudah && ucapanCocok(u, v)
                      return (
                        <span key={j} className={`inline-flex h-4 w-4 items-center justify-center rounded-full border ${!sudah ? 'border-slate-300 text-slate-300 dark:border-slate-600 dark:text-slate-600' : c ? 'border-emerald-600 text-emerald-700 dark:border-emerald-400 dark:text-emerald-300' : 'border-red-600 text-red-700 dark:border-red-400 dark:text-red-300'}`}>
                          {!sudah ? '·' : c ? '✓' : '✗'}
                        </span>
                      )
                    })}
                  </span>
                </div>
              )
            })}
          </div>
          <p className="sr-only" aria-live="polite">
            {tahap !== 'jalan' && solusi ? isi(teks.ariaJalan, { solusi: tulisDunia(lang, t.tokoh, solusi) }) : ''}
          </p>
        </div>
      </Panggung>

      {tahap !== 'jalan' && (
        <div className="mt-4 space-y-3 rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-900 dark:bg-indigo-950/30">
          <p className="text-base font-medium leading-snug text-slate-900 dark:text-white">{teks.pemicuTebak}</p>
          <TebakPilihan<IdTebak> opsi={teks.opsiTebakan as readonly { id: IdTebak; teks: string }[]} nilai={tebak} onPilih={(x) => { setTebak(x); setTahap('geser') }} />

          <div className="rounded-lg bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-slate-800">
            <label className="block text-sm font-semibold text-slate-800 dark:text-slate-100">
              {teks.labelPenggeser}: <span className="tabular-nums">{warga}</span>
              <input
                type="range"
                min={1}
                max={60}
                step={1}
                value={warga}
                data-warga={warga}
                disabled={!geserBebas || tahap === 'lomba'}
                onChange={(e) => {
                  const w = Number(e.target.value)
                  setWarga(w)
                  setMaksWarga((m) => Math.max(m, w))
                }}
                className="mt-1 block h-11 w-full accent-indigo-600 disabled:opacity-50"
              />
            </label>
            {sesudahTebak && (
              <div data-panel data-dunia={banyakDunia(warga).toString()} className="mt-2 space-y-2">
                <VisualDunia w={warga} label={teks.tumpukan} lang={lang} />
                <p className="break-words text-sm font-semibold tabular-nums text-indigo-900 dark:text-indigo-100">
                  {isi(teks.panel, { w: warga, dunia: ribuan(banyakDunia(warga), lang), waktu: waktuMesin(warga, lang) })}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">{teks.asumsi}</p>
                <p className="sr-only" aria-live="polite">{ariaGeser}</p>
              </div>
            )}
          </div>

          {sesudahTebak && geserBebas && tebak && (
            <div aria-live="polite">
              <HasilTebakan tepat={tebakanTepat} judul={tebakanTepat ? teks.tepat : teks.meleset}>
                {teks.umpanBalikTebakan[tebak]}
              </HasilTebakan>
            </div>
          )}

          {tahap === 'geser' && geserBebas && (maksWarga >= 40 ? (
            <button type="button" data-aksi="lomba" onClick={mulaiLomba} className={TOMBOL}>
              {teks.lomba}
            </button>
          ) : (
            <p className="text-sm text-slate-700 dark:text-slate-300">{teks.geserLagi}</p>
          ))}

          {(tahap === 'lomba' || tahap === 'selesai') && (
            <div data-lomba={tahap === 'selesai' ? 'selesai' : 'jalan'} data-langkah-andaikan={langkahAndaikan} className="space-y-3 rounded-lg bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-slate-800">
              <p className="text-sm text-slate-800 dark:text-slate-200">{teks.kalimatRantai}</p>
              <div className="grid grid-cols-10 gap-1" aria-hidden="true">
                {capTampil.map((x, i) => (
                  <span key={i} className="flex flex-col items-center">
                    <span
                      className={`flex h-6 w-6 items-center justify-center text-[10px] font-bold text-white transition-colors duration-150 motion-reduce:transition-none ${x === null ? 'rounded-full border border-dashed border-slate-400 text-slate-500 dark:text-slate-400' : x ? 'rounded-t-full' : 'rounded-sm -skew-x-12'}`}
                      style={x === null ? undefined : { background: x ? WARNA_TOPI.jujur : WARNA_TOPI.pembual }}
                    >
                      {x === null ? '?' : x ? (lang === 'en' ? 'T' : 'J') : lang === 'en' ? 'L' : 'P'}
                    </span>
                    <span className="text-[9px] tabular-nums text-slate-500 dark:text-slate-400">{i + 1}</span>
                  </span>
                ))}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-200 p-2 text-sm dark:border-slate-700">
                  <p className="font-semibold text-slate-900 dark:text-white">{teks.sisiAndaikan}</p>
                  <p className="mt-1 text-slate-700 dark:text-slate-300">
                    {teks.andaikanJ}: {hasilJ ? <strong className="text-emerald-700 dark:text-emerald-300">✓ {teks.bertahan}</strong> : '…'}
                  </p>
                  <p className="text-slate-700 dark:text-slate-300">
                    {teks.andaikanP}: {hasilP ? <strong className="text-amber-700 dark:text-amber-300">✗ {teks.runtuh}</strong> : '…'}
                  </p>
                  <p className="mt-1 font-semibold tabular-nums text-slate-900 dark:text-white">{isi(teks.capingDipasang, { k: langkahAndaikan })}</p>
                </div>
                <div className="rounded-lg border border-slate-200 p-2 text-sm dark:border-slate-700">
                  <p className="font-semibold text-slate-900 dark:text-white">{teks.sisiMesin}</p>
                  <p className="mt-1 tabular-nums text-slate-700 dark:text-slate-300">{isi(teks.kartuDicoba, { k: ribuan(kartuMesin, lang), n: ribuan(2 ** WARGA_RANTAI, lang) })}</p>
                  <p className="tabular-nums text-slate-700 dark:text-slate-300">{isi(teks.gelembungDiperiksa, { g: ribuan(kartuMesin * WARGA_RANTAI, lang) })}</p>
                </div>
              </div>
              {tahap === 'selesai' && (
                <p data-akhir-lomba className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-900 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200">
                  {teks.akhirLomba}
                </p>
              )}
              <p className="sr-only" aria-live="polite">{tahap === 'selesai' ? teks.ariaLomba : ''}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

/** Rak sesuai 03 L8: ≤3 kartu penuh, 4 mini, 5 kelompok kecil, ≥6 tumpukan + penghitung. */
function VisualDunia({ w, label, lang }: { readonly w: number; readonly label: string; readonly lang: Lang }) {
  if (w <= 5) {
    const n = 2 ** w
    const ukuran = w <= 3 ? 'h-8 w-6' : w === 4 ? 'h-5 w-4' : 'h-4 w-3'
    return (
      <div className="flex flex-wrap gap-1" aria-hidden="true">
        {Array.from({ length: n }, (_, i) => (
          <span key={i} className={`${ukuran} rounded-sm border border-slate-400 bg-white dark:border-slate-500 dark:bg-slate-800`} />
        ))}
      </div>
    )
  }
  return (
    <div className="flex items-center gap-3" aria-hidden="true">
      <div className="relative h-12 w-10 shrink-0">
        {[3, 2, 1, 0].map((d) => (
          <div key={d} className="absolute inset-0 rounded-md border-2 border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900" style={{ transform: `translate(${d * 3}px, ${-d * 3}px)` }} />
        ))}
      </div>
      <span className="min-w-0 break-all text-lg font-bold tabular-nums text-indigo-700 dark:text-indigo-300">
        {ribuan(banyakDunia(w), lang)} <span className="text-xs font-normal text-slate-600 dark:text-slate-400">{label}</span>
      </span>
    </div>
  )
}
