import { useEffect, useMemo, useState } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { nilai, type Formula, type Valuasi } from '../../lib/formula.js'
import { kalimat } from '../../lib/kalimat.js'
import { laciKeping, type Laci } from '../../lib/periksa/tandai-pasti.js'
import { selesaikan, type TekaTeki } from '../../lib/pulau.js'
import { ruangPulau } from '../../lib/ruang-dunia.js'
import { TOMBOL } from './gaya.js'
import { IsiKartuPulau, labelKartuPulau } from './KartuPulau.js'
import { RakDunia, type KeadaanKartu } from './RakDunia.js'
import { isi, TEKS_UMUM } from './teks.js'

/**
 * Tiga laci pasti / mungkin / mustahil (#26), dipakai peraga #26 dan
 * instrumen `tandai-pasti` (keputusan pemimpin 05 butir 4).
 *
 *   mode 'langsung' (peraga, L12): keping yang cocok masuk dan terkunci,
 *      yang tidak cocok memantul dengan "benar di n dari m kartu".
 *      Kartu berdiri menyala/meredup saat keping dipilih.
 *   mode 'periksa' (latihan, 02 §D.2): tanpa umpan balik sampai Periksa;
 *      nyala kartu (mode bantu) hanya sesudah 3 kali meleset.
 *
 * Laci benar dihitung `laciKeping()` saat dinilai, tidak ada di DOM.
 * Urutan keping diacak sekali per muat (03 L6).
 */
export interface TigaLaciProps {
  readonly tekaTeki: TekaTeki
  readonly keping: readonly Formula[]
  readonly lang: Lang
  readonly mode: 'langsung' | 'periksa'
  /** Teks keping per indeks (parafrasa konten); bawaan: kalimat render tanpa pengucap. */
  readonly labelKeping?: readonly string[]
  /** Pertama kali keping ditaruh (onDicoba peraga). */
  readonly onDicoba?: () => void
  /** Semua keping di laci yang benar. */
  readonly onSelesai?: () => void
  readonly petunjuk?: string | undefined
}

const LACI: readonly Laci[] = ['pasti', 'mungkin', 'mustahil']

function acak(n: number): number[] {
  const xs = Array.from({ length: n }, (_, i) => i)
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[xs[i], xs[j]] = [xs[j] as number, xs[i] as number]
  }
  return xs
}

export function TigaLaci({ tekaTeki, keping, lang, mode, labelKeping, onDicoba, onSelesai, petunjuk }: TigaLaciProps) {
  const T = TEKS_UMUM[lang]
  const ruang = useMemo(() => ruangPulau(tekaTeki.tokoh), [tekaTeki])
  const sisa = useMemo(() => selesaikan(tekaTeki).solusi, [tekaTeki])
  const kunciSisa = useMemo(() => new Set(sisa.map(ruang.kunci)), [sisa, ruang])
  // Urutan tetap saat render pertama (sama di server dan browser, supaya
  // hidrasi Astro tidak gagal), baru diacak sesudah terpasang.
  const [urut, setUrut] = useState<readonly number[]>(() => keping.map((_, i) => i))
  useEffect(() => setUrut(acak(keping.length)), [keping.length])
  const [dipilih, setDipilih] = useState<number | null>(null)
  const [isiLaci, setIsiLaci] = useState<readonly (Laci | null)[]>(() => keping.map(() => null))
  const [pesan, setPesan] = useState<{ teks: string; benar: boolean } | null>(null)
  const [meleset, setMeleset] = useState(0)
  const [selesai, setSelesai] = useState(false)

  const label = (i: number) => labelKeping?.[i] ?? kalimat(keping[i] as Formula, { tokoh: tekaTeki.tokoh }, lang).replace(/\.$/, '')
  const benarDi = (i: number) => sisa.filter((v) => nilai(keping[i] as Formula, v)).length
  const bantu = mode === 'langsung' || meleset >= 3
  const sorot = dipilih !== null && bantu ? (keping[dipilih] as Formula) : null

  const keadaan = (v: Valuasi): KeadaanKartu => {
    if (!kunciSisa.has(ruang.kunci(v))) return 'jatuh'
    if (!sorot) return 'berdiri'
    return nilai(sorot, v) ? 'nyala' : 'redup'
  }

  const taruh = (laci: Laci) => {
    if (dipilih === null || selesai) return
    const i = dipilih
    if (isiLaci.every((x) => x === null)) onDicoba?.()
    if (mode === 'langsung') {
      const n = benarDi(i)
      if (laciKeping(tekaTeki, keping[i] as Formula) !== laci) {
        setPesan({ teks: isi(T.kepingDi, { n, m: sisa.length }), benar: false })
        return
      }
      const baru = isiLaci.map((x, j) => (j === i ? laci : x))
      setIsiLaci(baru)
      setDipilih(null)
      setPesan({ teks: isi(T.masukLaci, { keping: label(i), n, m: sisa.length, laci: T[laci] }), benar: true })
      if (baru.every((x) => x !== null)) {
        setSelesai(true)
        onSelesai?.()
      }
      return
    }
    setIsiLaci((s) => s.map((x, j) => (j === i ? laci : x)))
    setDipilih(null)
    setPesan(null)
  }

  const periksa = () => {
    const salah = keping.map((f, i) => ({ i, laci: laciKeping(tekaTeki, f) })).filter(({ i, laci }) => isiLaci[i] !== laci)
    if (salah.length === 0) {
      setSelesai(true)
      setPesan({ teks: T.benarLaci, benar: true })
      onSelesai?.()
      return
    }
    setMeleset((m) => m + 1)
    const s = salah[0] as { i: number; laci: Laci }
    setPesan({ teks: isi(T.salahLaci, { keping: label(s.i), n: benarDi(s.i), m: sisa.length, laci: T[s.laci] }), benar: false })
  }

  const tombolKeping = (i: number) => (
    <button
      key={i}
      type="button"
      data-keping={i}
      data-laci={isiLaci[i] ?? 'belum'}
      aria-pressed={dipilih === i}
      disabled={selesai || (mode === 'langsung' && isiLaci[i] !== null)}
      onClick={() => {
        setDipilih(i)
        if (mode === 'langsung') setPesan(null)
      }}
      className={`inline-flex min-h-11 items-center rounded-lg border-2 px-3 text-sm font-medium transition active:scale-95 motion-reduce:transition-none ${
        dipilih === i
          ? 'border-indigo-500 bg-indigo-50 text-indigo-900 dark:bg-indigo-950 dark:text-indigo-100'
          : 'border-slate-300 bg-white text-slate-800 hover:border-indigo-400 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100'
      } disabled:cursor-default`}
    >
      {label(i)}
    </button>
  )

  return (
    <div data-tiga-laci={mode} data-selesai={selesai ? 'ya' : 'tidak'} className="space-y-3">
      <RakDunia
        dunia={ruang.semua()}
        kunci={ruang.kunci}
        keadaan={keadaan}
        isiKartu={(v, ukuran) => <IsiKartuPulau tokoh={tekaTeki.tokoh} v={v} ukuran={ukuran} lang={lang} />}
        labelKartu={(v) => labelKartuPulau(lang, tekaTeki.tokoh, v, keadaan(v))}
      />
      <p className="text-xs text-slate-600 dark:text-slate-400">{T.pilihKeping}</p>
      <div data-keping-bebas className="flex min-h-11 flex-wrap gap-1.5">
        {urut.filter((i) => isiLaci[i] === null || dipilih === i).map(tombolKeping)}
      </div>
      <div className="grid grid-cols-1 gap-2 min-[400px]:grid-cols-3">
        {LACI.map((l) => (
          <div key={l} data-laci-kotak={l} className="rounded-xl border-2 border-dashed border-slate-300 p-2 dark:border-slate-600">
            <button
              type="button"
              data-taruh={l}
              disabled={dipilih === null || selesai}
              onClick={() => taruh(l)}
              className="mb-1 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-slate-100 text-sm font-bold uppercase tracking-wide text-slate-700 hover:bg-indigo-100 disabled:opacity-60 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-indigo-900"
            >
              {T[l]}
            </button>
            <div className="flex flex-wrap gap-1">{urut.filter((i) => isiLaci[i] === l && dipilih !== i).map(tombolKeping)}</div>
          </div>
        ))}
      </div>
      {mode === 'periksa' && !selesai && (
        <button type="button" data-aksi="periksa" onClick={periksa} disabled={isiLaci.some((x) => x === null)} className={TOMBOL}>
          {T.periksa}
        </button>
      )}
      {pesan && (
        <div aria-live="polite" data-hasil={pesan.benar ? 'benar' : 'belum'} className={`rounded px-3 py-2 text-sm ${pesan.benar ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200' : 'bg-amber-50 text-amber-900 dark:bg-amber-900/20 dark:text-amber-200'}`}>
          {pesan.teks}
          {!pesan.benar && mode === 'periksa' && meleset >= 3 && petunjuk && <span className="mt-1 block font-medium">{petunjuk}</span>}
        </div>
      )}
    </div>
  )
}
