import { useEffect, useMemo, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { duniaLolos, type StatusTekaTeki, type TekaTeki, type Ucapan } from '../../lib/pulau.js'
import { cariTekaTeki } from '../../lib/teka-teki/index.js'
import { infoTokoh } from '../../lib/tokoh.js'
import { TOMBOL, TOMBOL_SEKUNDER } from '../bersama/gaya.js'
import { bolehGerak } from '../bersama/gerak.js'
import { isi, TEKS_UMUM, teksUcapan } from '../bersama/teks.js'
import { Tokoh } from '../bersama/Tokoh.js'
import { PilihanTebak } from './PilihanTebak.js'
import { RakPulau } from './RakPulau.js'

/**
 * L-08 Tiga Keranjang (#6) di atas mesin urut-tetap tanpa tebakan per
 * ucapan. Tahap 1 lingkar tiga (tebak keranjang, lalu ucapan dilepas
 * ±400 ms per ucapan dan rak kosong meluncur ke keranjang nol). Tahap 2
 * Wayan datang (lingkar empat, 16 kartu mini). Tahap 3: tiga kalimat
 * tambahan Lusi dicoba satu per satu, dengan penghitung sebelum/sesudah.
 * Keranjang = banyak dunia yang lolos (0 / 1 / ≥2), dihitung mesin.
 *
 * Lusi punya DUA ucapan di tahap 3, jadi ucapan ditangani per indeks,
 * bukan per tokoh.
 */
export type Keranjang = 'nol' | 'satu' | 'banyak'
export const keranjangDari = (n: number): Keranjang => (n === 0 ? 'nol' : n === 1 ? 'satu' : 'banyak')
export const keranjangStatus = (s: StatusTekaTeki): Keranjang => (s === 'tunggal' ? 'satu' : s)
export const TAMBAHAN = { nanda: 'u1.lingkar-empat-nanda', wayan: 'u1.lingkar-empat-wayan', beda: 'u1.lingkar-empat-beda' } as const
export type IdTambahan = keyof typeof TAMBAHAN
const URUT_TAMBAHAN: readonly IdTambahan[] = ['nanda', 'wayan', 'beda']
const IKON: Readonly<Record<Keranjang, string>> = { nol: '∅', satu: '★', banyak: '≋' }
const JEDA = 400

export interface TeksTigaKeranjang {
  readonly label: string
  readonly keranjang: Readonly<Record<Keranjang, string>>
  readonly opsiTebakan: readonly { readonly id: string; readonly teks: string }[]
  readonly pemicu: string
  readonly umpanBalikTebakan: Readonly<Record<Keranjang, string>>
  readonly datangkanWayan: string
  readonly tahapDua: string
  readonly pemicuDua: string
  readonly umpanBalikDua: Readonly<Record<Keranjang, string>>
  readonly tepat: string
  readonly meleset: string
  readonly lanjutTambahan: string
  readonly tahapTiga: string
  readonly tambahan: Readonly<Record<IdTambahan, string>>
  readonly hapus: string
  readonly penghitung: string
  readonly ringkasTambahan: string
  readonly tersisa: string
  readonly rakKosong: string
  readonly isiKeranjang: string
  readonly dicoba: string
  readonly ariaSemua: string
  readonly ariaTambah: string
}

type Fase = 'tebak' | 'lepas' | 'hasil'

export function TigaKeranjang({ teks, lang, onLengkap }: { readonly teks: TeksTigaKeranjang; readonly lang: Lang; readonly onLengkap?: () => void }) {
  const T = TEKS_UMUM[lang]
  const tiga = useMemo(() => cariTekaTeki('u1.lingkar-tiga'), [])
  const empat = useMemo(() => cariTekaTeki('u1.lingkar-empat'), [])
  const [tahap, setTahap] = useState<1 | 2 | 3>(1)
  const [fase, setFase] = useState<Fase>('tebak')
  const [tebakan, setTebakan] = useState<Keranjang | null>(null)
  const [n, setN] = useState(0)
  const [tambahan, setTambahan] = useState<IdTambahan | null>(null)
  const [dicoba, setDicoba] = useState<ReadonlySet<IdTambahan>>(new Set())
  const [pesan, setPesan] = useState('')

  const t: TekaTeki = tahap === 1 ? tiga : tahap === 2 || !tambahan ? empat : cariTekaTeki(TAMBAHAN[tambahan])
  const aktif: readonly Ucapan[] = tahap === 3 ? t.ucapan : t.ucapan.slice(0, n)
  const sisa = duniaLolos(t, aktif).length
  const selesaiLepas = tahap === 3 || fase === 'hasil'
  const tujuan = selesaiLepas ? keranjangDari(sisa) : null

  // pelepasan otomatis tahap 1–2; reduced-motion: keadaan akhir langsung
  useEffect(() => {
    if (fase !== 'lepas') return
    const k = t.ucapan.length
    const akhir = () => {
      setFase('hasil')
      const m = duniaLolos(t).length
      setPesan(isi(teks.ariaSemua, { n: m, keranjang: teks.keranjang[keranjangDari(m)] }))
    }
    if (!bolehGerak()) {
      setN(k)
      akhir()
      return
    }
    const ids = Array.from({ length: k }, (_, i) => window.setTimeout(() => setN(i + 1), JEDA * (i + 1)))
    ids.push(window.setTimeout(akhir, JEDA * (k + 1) + 300))
    return () => ids.forEach((id) => window.clearTimeout(id))
  }, [fase, tahap]) // eslint-disable-line react-hooks/exhaustive-deps

  const lengkap = URUT_TAMBAHAN.every((x) => dicoba.has(x))
  useEffect(() => {
    if (lengkap) onLengkap?.()
  }, [lengkap]) // eslint-disable-line react-hooks/exhaustive-deps

  const tebak = (k: Keranjang) => {
    setTebakan(k)
    setN(0)
    setFase('lepas')
  }
  const pilihTambahan = (x: IdTambahan) => {
    setTambahan(x)
    setDicoba((d) => new Set([...d, x]))
    const m = duniaLolos(cariTekaTeki(TAMBAHAN[x])).length
    setPesan(isi(teks.ariaTambah, { kalimat: teks.tambahan[x], sebelum: 2, sesudah: m }))
  }

  const umpanBalik = tahap === 1 ? teks.umpanBalikTebakan : teks.umpanBalikDua
  const sebelumTambah = duniaLolos(empat).length

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={tahap === 1 ? teks.pemicu : tahap === 2 ? `${teks.tahapDua} ${teks.pemicuDua}` : teks.tahapTiga}
      tebakan={
        tahap < 3 ? (
          <PilihanTebak<Keranjang>
            key={tahap}
            opsi={teks.opsiTebakan as readonly { readonly id: Keranjang; readonly teks: string }[]}
            nilai={tebakan}
            onPilih={tebak}
            label={T.tebakanmu}
          />
        ) : undefined
      }
      kontrol={
        tahap === 3 ? (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {URUT_TAMBAHAN.map((x) => (
                <button
                  key={x}
                  type="button"
                  data-tambahan={x}
                  data-dicoba={dicoba.has(x) ? 'true' : 'false'}
                  aria-pressed={tambahan === x}
                  onClick={() => pilihTambahan(x)}
                  className={`${tambahan === x ? TOMBOL : TOMBOL_SEKUNDER} text-left`}
                >
                  “{teks.tambahan[x]}”{dicoba.has(x) && <span className="ml-1 text-xs font-normal opacity-80">✓ {teks.dicoba}</span>}
                </button>
              ))}
            </div>
            {tambahan && (
              <button type="button" data-aksi="hapus-tambahan" onClick={() => setTambahan(null)} className={TOMBOL_SEKUNDER}>
                {teks.hapus}
              </button>
            )}
            {lengkap && (
              <p data-ringkas-tambahan className="text-sm font-medium text-slate-900 dark:text-slate-100">
                {teks.ringkasTambahan}
              </p>
            )}
          </div>
        ) : undefined
      }
      hasil={
        tahap < 3 && fase === 'hasil' && tebakan ? (
          <div className="space-y-3">
            <HasilTebakan tepat={tebakan === tujuan} judul={tebakan === tujuan ? teks.tepat : teks.meleset}>
              {umpanBalik[tebakan]}
            </HasilTebakan>
            <button
              type="button"
              data-aksi={tahap === 1 ? 'tahap-dua' : 'tahap-tiga'}
              onClick={() => {
                setTebakan(null)
                setFase('tebak')
                setN(0)
                setPesan('')
                setTahap(tahap === 1 ? 2 : 3)
              }}
              className={TOMBOL}
            >
              {tahap === 1 ? teks.datangkanWayan : teks.lanjutTambahan}
            </button>
          </div>
        ) : undefined
      }
    >
      <div data-tiga-keranjang data-tahap={tahap} data-fase={fase} className="space-y-3">
        <ol className="grid gap-1.5 min-[480px]:grid-cols-2">
          {t.ucapan.map((u, i) => {
            const info = infoTokoh(u.tokoh)
            const ekstra = tahap === 3 && i >= empat.ucapan.length
            const kalimat = ekstra && tambahan ? teks.tambahan[tambahan] : teksUcapan(t, u.tokoh, lang)
            const sudah = i < aktif.length
            return (
              <li
                key={`${t.id}-${i}`}
                data-ucapan={u.tokoh}
                data-dilepas={sudah ? '' : undefined}
                data-ekstra={ekstra ? '' : undefined}
                className={`flex items-center gap-2 rounded-xl border-2 px-2 py-1 text-sm transition-colors duration-300 motion-reduce:transition-none ${
                  ekstra
                    ? 'border-amber-400 bg-amber-50 text-slate-800 dark:border-amber-700 dark:bg-amber-950/30 dark:text-slate-200'
                    : sudah
                      ? 'border-emerald-300 bg-emerald-50/60 text-slate-700 dark:border-emerald-800 dark:bg-emerald-900/10 dark:text-slate-300'
                      : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                <Tokoh id={u.tokoh} ukuran="kecil" nama={info.nama} topi={null} warnaBaju={info.warnaBaju} labelAria="" huruf={{ jujur: T.hurufJujur, pembual: T.hurufPembual }} />
                <span className="min-w-0 flex-1">
                  <strong className="font-semibold">{info.nama}:</strong> “{kalimat}”
                </span>
                {ekstra && <span aria-hidden="true">＋</span>}
              </li>
            )
          })}
        </ol>

        <div className="flex items-baseline justify-center gap-2">
          {tahap === 3 ? (
            <span data-penghitung-tambahan className="text-base font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
              {isi(teks.penghitung, { sebelum: sebelumTambah, sesudah: sisa })}
            </span>
          ) : (
            <>
              <span data-tersisa={sisa} className="text-3xl font-bold tabular-nums text-indigo-700 dark:text-indigo-300">
                {sisa}
              </span>
              <span className="text-sm text-slate-600 dark:text-slate-400">{teks.tersisa}</span>
            </>
          )}
        </div>

        <RakPulau t={t} aktif={aktif} lang={lang} />

        <div className="grid grid-cols-3 gap-1.5" role="list">
          {(['nol', 'satu', 'banyak'] as const).map((k) => {
            const terisi = tujuan === k
            return (
              <div
                key={k}
                role="listitem"
                data-keranjang={k}
                data-terisi={terisi ? 'true' : 'false'}
                className={`flex min-h-24 flex-col items-center justify-start gap-1 rounded-b-2xl border-2 border-t-4 px-1 py-1.5 text-center transition-colors duration-300 motion-reduce:transition-none ${
                  terisi
                    ? 'border-indigo-500 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-950/50'
                    : 'border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-900'
                }`}
              >
                <span aria-hidden="true" className="text-xl leading-none text-slate-700 dark:text-slate-200">
                  {IKON[k]}
                </span>
                <span className="text-xs font-semibold leading-tight text-slate-800 dark:text-slate-100">{teks.keranjang[k]}</span>
                {terisi && (
                  <span
                    data-isi-keranjang
                    className="mt-auto rounded-md bg-white px-1.5 py-0.5 text-xs font-bold text-indigo-800 shadow-sm transition duration-300 starting:-translate-y-6 starting:opacity-0 motion-reduce:transition-none dark:bg-slate-800 dark:text-indigo-200"
                  >
                    {sisa === 0 ? teks.rakKosong : isi(teks.isiKeranjang, { n: sisa })}
                  </span>
                )}
              </div>
            )
          })}
        </div>
        <p className="sr-only" aria-live="polite">
          {pesan}
        </p>
      </div>
    </PanggungPeraga>
  )
}
