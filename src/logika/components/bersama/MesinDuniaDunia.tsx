import { useEffect, useMemo, useRef, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import type { Valuasi } from '../../lib/formula.js'
import { duniaLolos, ucapanCocok, type TekaTeki, type Ucapan } from '../../lib/pulau.js'
import { ruangPulau } from '../../lib/ruang-dunia.js'
import { infoTokoh, namaTokoh } from '../../lib/tokoh.js'
import { TOMBOL, TOMBOL_SEKUNDER } from './gaya.js'
import { bolehGerak, letup } from './gerak.js'
import { IsiKartuPulau, labelKartuPulau } from './KartuPulau.js'
import { PilihBilangan } from './PilihBilangan.js'
import { RakDunia, type KeadaanKartu, type TampilanRak } from './RakDunia.js'
import { isi, TEKS_UMUM, teksUcapan, tulisDunia, type ParafrasaUcapan } from './teks.js'
import { Tokoh } from './Tokoh.js'

/**
 * Mesin Dunia-dunia (L-03), generalisasi P4 prototipe. Satu kartu = satu
 * dunia; setiap ucapan yang dilepas adalah penyaring.
 *
 * Mode:
 *   'urut-tetap' (#5)  ucapan dilepas berurutan; memilih tebakan sekaligus melepas
 *   'pilih-urut' (#7)  pelajar memilih ucapan siapa yang dilepas berikutnya
 *   'bungkam'    (#32) semua ucapan aktif; ketuk ucapan untuk membungkam, kartu kembali
 *   'sakelar'    (#33) sama, dengan sakelar per ucapan dan penghitung
 * `ganti` (opsional, mode urut) menambah momen "ganti satu kalimat" sesudah
 * semua ucapan dilepas: tebak dulu, lalu semua ucapan diputar ulang.
 * Tampilan kartu otomatis menurut banyak dunia (L-10).
 */
export type ModeMesin = 'urut-tetap' | 'pilih-urut' | 'bungkam' | 'sakelar'

export interface MesinDuniaDuniaProps {
  readonly tekaTeki: TekaTeki
  readonly lang: Lang
  readonly mode?: ModeMesin
  /** Mode urut: tebak banyak sisa sebelum setiap pelepasan (default true). */
  readonly tebak?: boolean
  readonly ganti?: { readonly tekaTeki: TekaTeki; readonly tokoh: string }
  readonly ucapan?: ParafrasaUcapan
  readonly tampilan?: TampilanRak
  /** Mode urut: dipanggil sesudah tahap terakhir. */
  readonly onSelesai?: () => void
  /** Setiap kali ucapan aktif berubah. */
  readonly onUbah?: (aktif: readonly string[], sisa: number) => void
}

type Fase = 'jalan' | 'selesai' | 'tebak-ganti' | 'putar-ulang' | 'akhir'

const JEDA_PUTAR = 1100

export function MesinDuniaDunia({ tekaTeki, lang, mode = 'urut-tetap', tebak = true, ganti, ucapan, tampilan = 'otomatis', onSelesai, onUbah }: MesinDuniaDuniaProps) {
  const T = TEKS_UMUM[lang]
  const urut = mode === 'urut-tetap' || mode === 'pilih-urut'
  const [fase, setFase] = useState<Fase>('jalan')
  const [aktif, setAktif] = useState<readonly string[]>(() => (urut ? [] : tekaTeki.ucapan.map((u) => u.tokoh)))
  const [dipilih, setDipilih] = useState<string | null>(null)
  const [hasil, setHasil] = useState<{ tebakan: number; nyata: number; tokoh: string } | null>(null)
  const [tebakGanti, setTebakGanti] = useState<number | null>(null)
  const pencacahRef = useRef<HTMLSpanElement>(null)

  const t = fase === 'putar-ulang' || fase === 'akhir' || fase === 'tebak-ganti' ? (ganti?.tekaTeki ?? tekaTeki) : tekaTeki
  const ruang = useMemo(() => ruangPulau(t.tokoh), [t])
  const ucapanAktif = (xs: readonly string[]): Ucapan[] => xs.map((x) => t.ucapan.find((u) => u.tokoh === x)).filter((u): u is Ucapan => u !== undefined)
  const lolos = (v: Valuasi) => ucapanAktif(aktif).every((u) => ucapanCocok(u, v))
  const sisa = ruang.semua().filter(lolos).length

  useEffect(() => letup(pencacahRef.current), [sisa])
  useEffect(() => onUbah?.(aktif, sisa), [aktif]) // eslint-disable-line react-hooks/exhaustive-deps

  const belum = t.ucapan.filter((u) => !aktif.includes(u.tokoh))
  const berikut = mode === 'pilih-urut' ? (dipilih ? t.ucapan.find((u) => u.tokoh === dipilih) : undefined) : belum[0]

  const lepas = (tebakan: number | null) => {
    if (!berikut) return
    const baru = [...aktif, berikut.tokoh]
    const nyata = duniaLolos(t, ucapanAktif(baru)).length
    setAktif(baru)
    setDipilih(null)
    setHasil(tebakan === null ? null : { tebakan, nyata, tokoh: berikut.tokoh })
    if (baru.length === t.ucapan.length) setFase('selesai')
  }

  // tahap terakhir mode urut: tanpa `ganti`, selesai begitu semua ucapan dilepas
  useEffect(() => {
    if ((fase === 'selesai' && !ganti) || fase === 'akhir') onSelesai?.()
  }, [fase]) // eslint-disable-line react-hooks/exhaustive-deps

  // putar ulang otomatis sesudah "ganti kalimat"; reduced-motion: keadaan akhir langsung
  useEffect(() => {
    if (fase !== 'putar-ulang' || !ganti) return
    const semua = ganti.tekaTeki.ucapan.map((u) => u.tokoh)
    if (!bolehGerak()) {
      setAktif(semua)
      setFase('akhir')
      return
    }
    const ids = semua.map((_, k) => window.setTimeout(() => setAktif(semua.slice(0, k + 1)), JEDA_PUTAR * (k + 1)))
    ids.push(window.setTimeout(() => setFase('akhir'), JEDA_PUTAR * (semua.length + 1)))
    return () => ids.forEach((id) => window.clearTimeout(id))
  }, [fase, ganti])

  const toggle = (x: string) => setAktif((a) => (a.includes(x) ? a.filter((y) => y !== x) : t.ucapan.map((u) => u.tokoh).filter((y) => y === x || a.includes(y))))

  const solusi = duniaLolos(t, ucapanAktif(aktif))
  const akhirTeks = (n: number) =>
    n === 1 && solusi[0] ? isi(T.akhirSatu, { solusi: tulisDunia(lang, t.tokoh, solusi[0]) }) : n === 0 ? T.akhirNol : isi(T.akhirBanyak, { n })
  const tampakFinal = fase === 'selesai' || fase === 'akhir' || (!urut && sisa === 1)
  const keadaan = (v: Valuasi): KeadaanKartu => (!lolos(v) ? 'jatuh' : tampakFinal && sisa === 1 ? 'nyala' : 'berdiri')

  const baris = t.ucapan.map((u) => {
    const sudah = aktif.includes(u.tokoh)
    const giliran = urut && fase === 'jalan' && (mode === 'pilih-urut' ? dipilih === u.tokoh : berikut?.tokoh === u.tokoh)
    const info = infoTokoh(u.tokoh)
    const kalimat = teksUcapan(t, u.tokoh, lang, ucapan)
    const isiBaris = (
      <>
        <Tokoh ukuran="kecil" nama={info.nama} topi={null} warnaBaju={info.warnaBaju} labelAria="" huruf={{ jujur: T.hurufJujur, pembual: T.hurufPembual }} />
        <span className={`min-w-0 flex-1 text-left ${!urut && !sudah ? 'line-through opacity-60' : ''}`}>
          <strong className="font-semibold">{info.nama}:</strong> “{kalimat}”
        </span>
        {urut && sudah && <span aria-hidden="true">▼</span>}
        {mode === 'sakelar' && (
          <span aria-hidden="true" className={`relative h-6 w-11 shrink-0 rounded-full transition-colors motion-reduce:transition-none ${sudah ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-slate-600'}`}>
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform motion-reduce:transition-none ${sudah ? 'left-[22px]' : 'left-0.5'}`} />
          </span>
        )}
      </>
    )
    const kelas = `flex w-full items-center gap-2 rounded-xl border-2 px-2 py-1.5 text-sm transition-all duration-500 motion-reduce:transition-none ${
      urut && sudah
        ? 'border-emerald-300 bg-emerald-50/60 text-slate-700 dark:border-emerald-800 dark:bg-emerald-900/10 dark:text-slate-300'
        : giliran
          ? 'border-indigo-500 bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white'
          : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
    }`
    const dapatDiketuk = !urut || (mode === 'pilih-urut' && fase === 'jalan' && !sudah)
    return (
      <li key={u.tokoh} data-ucapan={u.tokoh} data-dilepas={urut && sudah ? '' : undefined} data-aktif={sudah ? 'ya' : 'tidak'}>
        {dapatDiketuk ? (
          <button
            type="button"
            {...(mode === 'sakelar' ? { role: 'switch', 'aria-checked': sudah } : { 'aria-pressed': mode === 'pilih-urut' ? dipilih === u.tokoh : !sudah })}
            aria-label={`${info.nama}: ${kalimat}`}
            onClick={() => (mode === 'pilih-urut' ? setDipilih(u.tokoh) : toggle(u.tokoh))}
            className={`${kelas} min-h-11 hover:border-indigo-400`}
          >
            {isiBaris}
          </button>
        ) : (
          <div className={kelas}>{isiBaris}</div>
        )}
      </li>
    )
  })

  return (
    <div data-mesin-dunia={mode} data-fase={fase} className="space-y-3">
      {!urut && <p className="text-sm text-slate-600 dark:text-slate-400">{T.bungkamUcapan}</p>}
      <ol className="space-y-2" data-ucapan-list>
        {baris}
      </ol>
      <div className="flex items-baseline justify-center gap-2" aria-live="polite">
        <span ref={pencacahRef} data-tersisa={sisa} className="inline-block text-3xl font-bold tabular-nums text-indigo-700 dark:text-indigo-300">
          {sisa}
        </span>
        <span className="text-sm text-slate-600 dark:text-slate-400">{T.duniaTersisa}</span>
      </div>
      <RakDunia
        dunia={ruang.semua()}
        kunci={ruang.kunci}
        keadaan={keadaan}
        tampilan={tampilan}
        isiKartu={(v, ukuran) => <IsiKartuPulau tokoh={t.tokoh} v={v} ukuran={ukuran} lang={lang} />}
        labelKartu={(v) => labelKartuPulau(lang, t.tokoh, v, keadaan(v))}
        labelTumpukan={(n, total) => isi(T.tumpukan, { n, total })}
      />

      {urut && (
        <div className="space-y-3">
          {hasil && fase !== 'akhir' && fase !== 'tebak-ganti' && fase !== 'putar-ulang' && (
            <HasilTebakan tepat={hasil.tebakan === hasil.nyata} judul={isi(hasil.tebakan === hasil.nyata ? T.tepatTebak : T.melesetTebak, { n: hasil.nyata })}>
              {isi(T.alasanJatuh, { nama: namaTokoh(hasil.tokoh) })}
            </HasilTebakan>
          )}
          {fase === 'jalan' && mode === 'pilih-urut' && !dipilih && <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{T.pilihUcapan}</p>}
          {fase === 'jalan' && berikut && (
            <div data-langkah={aktif.length}>
              {tebak ? (
                <>
                  <p className="mb-2 text-sm font-medium text-slate-800 dark:text-slate-200">{isi(T.tebakSisa, { nama: namaTokoh(berikut.tokoh) })}</p>
                  <PilihBilangan key={aktif.length} opsi={Array.from({ length: sisa + 1 }, (_, n) => n)} onPilih={lepas} lang={lang} />
                </>
              ) : (
                <button type="button" data-aksi="lepas" onClick={() => lepas(null)} className={TOMBOL}>
                  {isi(T.lepaskan, { nama: namaTokoh(berikut.tokoh) })}
                </button>
              )}
            </div>
          )}
          {fase === 'selesai' && (
            <div className="space-y-3">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100" data-akhir={solusi.length}>
                {akhirTeks(solusi.length)}
              </p>
              {ganti && (
                <button
                  type="button"
                  data-aksi="ganti"
                  onClick={() => {
                    setHasil(null)
                    setAktif([])
                    setFase('tebak-ganti')
                  }}
                  className={TOMBOL_SEKUNDER}
                >
                  {isi(T.ganti, { nama: namaTokoh(ganti.tokoh) })}
                </button>
              )}
            </div>
          )}
          {fase === 'tebak-ganti' && ganti && (
            <div data-tebak-ganti>
              <p className="mb-2 text-sm font-medium text-slate-800 dark:text-slate-200">
                {isi(T.tebakGanti, { nama: namaTokoh(ganti.tokoh), kalimat: teksUcapan(ganti.tekaTeki, ganti.tokoh, lang, ucapan) })}
              </p>
              <PilihBilangan
                opsi={Array.from({ length: ruang.semua().length + 1 }, (_, n) => n)}
                onPilih={(n) => {
                  setTebakGanti(n)
                  setFase('putar-ulang')
                }}
                lang={lang}
              />
            </div>
          )}
          {fase === 'akhir' && ganti && (
            <div data-akhir-ganti>
              <HasilTebakan tepat={tebakGanti === solusi.length} judul={isi(tebakGanti === solusi.length ? T.tepatTebak : T.melesetTebak, { n: solusi.length })}>
                {akhirTeks(solusi.length)}
              </HasilTebakan>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
