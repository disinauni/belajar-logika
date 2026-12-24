import { useEffect, useRef, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { TebakPilihan } from '../../../inti/components/TebakPilihan.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { isi } from '../bersama/teks.js'
import { Tokoh } from '../bersama/Tokoh.js'
import { DuniaSimpang, type TeksDuniaSimpang } from './DuniaSimpang.js'
import { Panggung } from './Panggung.js'
import { isiDunia, PERTANYAAN_PERAGA, type IdPertanyaan } from './persimpangan.js'

/**
 * L-20 Persimpangan (#30, 06 #30). Tebakan dikunci dulu; lalu q1
 * ditanyakan otomatis dan keempat dunia mini terisi. q2–q4 aktif
 * berurutan. Mesin: isi = nilai(Q, w), "ya" ⇔ syss(jujur, Q), ✓ ⇔
 * (ya ⇔ kiri). onDicoba: keempat kartu sudah ditanyakan.
 */
export interface TeksPersimpangan extends TeksDuniaSimpang {
  readonly label: string
  readonly pemicu: string
  readonly opsiTebakan: readonly { readonly id: string; readonly teks: string }[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly tepat: string
  readonly meleset: string
  readonly jenisTakDiketahui: string
  readonly warga: string
  readonly jalanKiri: string
  readonly jalanKanan: string
  readonly desaAtauHutan: string
  readonly aturanPakai: string
  readonly menunjukDesa: string
  readonly menunjukHutan: string
  readonly pertanyaan: Readonly<Record<IdPertanyaan, string>>
  readonly keteranganSejenis: string
  readonly tanya: string
  readonly kembarQ3: string
  readonly hasilSebagian: string
  readonly hasilSemua: string
  readonly hasilTetap: string
  readonly aria: string
}

type IdTebak = 'bisa' | 'selalu-balik' | 'tergantung'
const URUT: readonly IdPertanyaan[] = ['q1', 'q2', 'q3', 'q4']

export function Gambarsimpang({ teks }: { readonly teks: Pick<TeksPersimpangan, 'jalanKiri' | 'jalanKanan' | 'desaAtauHutan' | 'warga' | 'jenisTakDiketahui'> }) {
  return (
    <div className="flex items-end justify-center gap-2">
      <svg viewBox="0 0 220 110" className="h-auto w-full max-w-[15rem]" role="img" aria-label={`${teks.jalanKiri}, ${teks.jalanKanan}: ${teks.desaAtauHutan}`}>
        <path d="M110 110 L110 70 L30 18 M110 70 L190 18" stroke="#a8a29e" strokeWidth="16" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M110 108 L110 72 L32 20 M110 72 L188 20" stroke="#e7e5e4" strokeWidth="2" strokeDasharray="6 6" fill="none" />
        <rect x="104" y="40" width="4" height="34" fill="#78350f" />
        <rect x="86" y="34" width="40" height="12" rx="2" fill="#fde68a" stroke="#78350f" />
        {[30, 190].map((x) => (
          <g key={x}>
            <circle cx={x} cy="14" r="11" fill="#e0e7ff" stroke="#6366f1" />
            <text x={x} y="19" textAnchor="middle" fontSize="14" fontWeight="700" fill="#4338ca" fontFamily="system-ui, sans-serif">
              ?
            </text>
          </g>
        ))}
      </svg>
      <Tokoh nama={teks.warga} topi={null} warnaBaju="#64748b" labelAria={`${teks.warga}: ${teks.jenisTakDiketahui}`} huruf={{ jujur: '?', pembual: '?' }} />
    </div>
  )
}

export function Persimpangan({ teks, lang, onDicoba }: { readonly teks: TeksPersimpangan; readonly lang: Lang; readonly onDicoba?: () => void }) {
  const [tebak, setTebak] = useState<IdTebak | null>(null)
  const [ditanya, setDitanya] = useState<readonly IdPertanyaan[]>([])
  const [tampil, setTampil] = useState<IdPertanyaan | null>(null)
  const dicoba = useRef(false)

  const tanya = (q: IdPertanyaan) => {
    setDitanya((d) => (d.includes(q) ? d : [...d, q]))
    setTampil(q)
  }

  useEffect(() => {
    if (ditanya.length === URUT.length && !dicoba.current) {
      dicoba.current = true
      onDicoba?.()
    }
  }, [ditanya, onDicoba])

  const tahap = tebak === null ? 'tebak' : ditanya.length < URUT.length ? 'tanya' : 'selesai'
  const hasil = tampil ? isiDunia(PERTANYAAN_PERAGA[tampil]) : null
  const k = hasil ? hasil.filter((h) => h.tepat).length : 0
  const tetap = hasil ? hasil.every((h) => h.ya === hasil[0]?.ya) : false
  const teksHasil = !hasil ? '' : tetap ? teks.hasilTetap : k === 4 ? teks.hasilSemua : isi(teks.hasilSebagian, { k })
  const jawab = (i: number) => (hasil?.[i]?.ya ? teks.ya : teks.tidak)

  return (
    <div data-peraga="persimpangan" data-tahap={tahap}>
      <Panggung
        label={teks.label}
        pemicu={teks.pemicu}
        tebakan={
          <TebakPilihan<IdTebak>
            opsi={teks.opsiTebakan as readonly { id: IdTebak; teks: string }[]}
            nilai={tebak}
            onPilih={(x) => {
              setTebak(x)
              tanya('q1')
            }}
          />
        }
        hasil={
          tebak && ditanya.includes('q1') ? (
            <HasilTebakan tepat={tebak === 'tergantung'} judul={tebak === 'tergantung' ? teks.tepat : teks.meleset}>
              {teks.umpanBalikTebakan[tebak]}
            </HasilTebakan>
          ) : undefined
        }
      >
        <div className="space-y-3">
          <Gambarsimpang teks={teks} />
          <p className="text-xs text-slate-700 dark:text-slate-300">{teks.aturanPakai}</p>
          <DuniaSimpang
            teks={teks}
            hasil={hasil}
            kunciUlang={tampil ?? 'kosong'}
            lang={lang}
            tetap={tetap}
            dobel={tampil === 'q4'}
            labelTepat={{ ya: teks.menunjukDesa, tidak: teks.menunjukHutan }}
          />
          {hasil && (
            <p data-hasil-pertanyaan={tampil} className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              {teksHasil}
              {tampil === 'q4' && <span data-kembar="q3" className="rounded-full border-2 border-indigo-400 px-2 text-xs text-indigo-700 dark:text-indigo-300">{teks.kembarQ3}</span>}
            </p>
          )}
          <p className="sr-only" aria-live="polite">
            {hasil ? isi(teks.aria, { j1: jawab(0), j2: jawab(1), j3: jawab(2), j4: jawab(3), hasil: teksHasil }) : ''}
          </p>
          <ol className="space-y-1.5">
            {URUT.map((q, i) => {
              const sudah = ditanya.includes(q)
              const aktif = tebak !== null && (sudah || i === ditanya.length)
              return (
                <li key={q}>
                  <button
                    type="button"
                    data-pertanyaan={q}
                    data-ditanya={sudah ? 'ya' : 'belum'}
                    aria-pressed={tampil === q}
                    disabled={!aktif}
                    onClick={() => tanya(q)}
                    className={`flex min-h-11 w-full items-start gap-2 rounded-lg border-2 px-3 py-2 text-left text-sm transition motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-45 ${
                      tampil === q ? 'border-indigo-500 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-950' : 'border-slate-300 bg-white hover:border-indigo-400 dark:border-slate-600 dark:bg-slate-900'
                    }`}
                  >
                    <span className="font-bold text-indigo-700 dark:text-indigo-300">{i + 1}.</span>
                    <span className="flex-1 text-slate-900 dark:text-slate-100">
                      {teks.pertanyaan[q]}
                      {q === 'q3' && <span className="block text-xs text-slate-600 dark:text-slate-400">{teks.keteranganSejenis}</span>}
                    </span>
                    {!sudah && aktif && <span className="shrink-0 rounded bg-indigo-600 px-2 py-0.5 text-xs font-semibold text-white">{teks.tanya}</span>}
                    {sudah && <span aria-hidden="true" className="shrink-0 text-emerald-700 dark:text-emerald-300">✓</span>}
                  </button>
                </li>
              )
            })}
          </ol>
        </div>
      </Panggung>
    </div>
  )
}
