import { useEffect, useMemo, useRef, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../../inti/components/TebakPilihan.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import type { Valuasi } from '../../lib/formula.js'
import { duniaLolos, ucapanCocok } from '../../lib/pulau.js'
import { ruangPulau } from '../../lib/ruang-dunia.js'
import { cariTekaTeki } from '../../lib/teka-teki/index.js'
import { TOMBOL, TOMBOL_SEKUNDER } from '../bersama/gaya.js'
import { getar, letup } from '../bersama/gerak.js'
import { IsiKartuPulau, labelKartuPulau } from '../bersama/KartuPulau.js'
import { PapanPulau } from '../bersama/PapanPulau.js'
import { RakDunia, type KeadaanKartu } from '../bersama/RakDunia.js'
import { isi, tulisDunia, type ParafrasaUcapan } from '../bersama/teks.js'
import { idNampan, KASIR, kasirTerima, NAMPAN, type IdNampan, type Kasir } from './data.js'
import { LiveRingkas } from './LiveRingkas.js'

/**
 * Peraga #10 L-11 "Kantin Atau". Menu "Paket A: teh atau kopi", nampan
 * dua tempat gelas, Kasir Ketat dan Kasir Longgar (tanpa keterangan cara
 * baca). Tebak nampan yang membuat mereka berbeda, lalu isi nampan dan
 * serahkan; kasir mengangguk (✓) atau menggeleng (✗), tabel 4 × 2 terisi.
 * Putusan dihitung `kasirTerima` (formula), bukan ditulis.
 *
 * Sesudah nampan teh-dan-kopi diserahkan ke kedua kasir (jawaban tebakan
 * terlihat): hasil tebakan, sisipan "Iya", dan tahap pulau Fikri–Hesti
 * dengan sakelar cara baca. onDicoba saat itu.
 */
export interface TeksKantin {
  readonly label: string
  readonly pemicu: string
  readonly opsiTebakan: readonly { readonly id: string; readonly teks: string }[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly tepat: string
  readonly meleset: string
  readonly menu: string
  readonly tebakDulu: string
  readonly petunjukMain: string
  readonly teh: string
  readonly kopi: string
  readonly nampan: string
  readonly nampanIsi: Readonly<Record<IdNampan, string>>
  readonly kasir: Readonly<Record<Kasir, string>>
  readonly serahkan: string
  readonly angguk: string
  readonly geleng: string
  readonly terima: string
  readonly tolak: string
  readonly judulTabel: string
  readonly belumDicoba: string
  readonly livePutusan: string
  readonly sisipan: string
  readonly sisipanKet: string
  readonly pulauJudul: string
  readonly bacaSeperti: string
  readonly lepaskan: string
  readonly duaDunia: string
  readonly satuDunia: string
  readonly liveLepas: string
  readonly kesepakatan: string
}

function Gelas({ jenis, ada }: { readonly jenis: 'teh' | 'kopi'; readonly ada: boolean }) {
  const isi = jenis === 'teh' ? '#d97706' : '#4b2e1a'
  return (
    <svg viewBox="0 0 40 44" className="h-11 w-10" aria-hidden="true">
      {ada ? (
        <>
          <path d="M8 10 H32 L29 40 H11 Z" fill="#f8fafc" stroke="#64748b" strokeWidth="2" />
          <path d="M9.5 18 H30.5 L29 40 H11 Z" fill={isi} />
          <path d="M16 6 Q14 3 16 0 M24 6 Q22 3 24 0" stroke="#94a3b8" strokeWidth="1.5" fill="none" />
        </>
      ) : (
        <ellipse cx="20" cy="38" rx="12" ry="3" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="3 3" />
      )}
    </svg>
  )
}

function WajahKasir({ putusan }: { readonly putusan: boolean | null }) {
  return (
    <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
      <circle cx="24" cy="24" r="18" fill="#f2c79b" stroke="#64748b" strokeWidth="1.5" />
      <path d="M8 18 Q24 0 40 18 Z" fill="#334155" />
      <circle cx="18" cy="24" r="2" fill="#334155" />
      <circle cx="30" cy="24" r="2" fill="#334155" />
      {putusan === null ? (
        <path d="M18 33 H30" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
      ) : putusan ? (
        <path d="M17 31 Q24 37 31 31" stroke="#334155" strokeWidth="2" fill="none" strokeLinecap="round" />
      ) : (
        <path d="M17 35 Q24 29 31 35" stroke="#334155" strokeWidth="2" fill="none" strokeLinecap="round" />
      )}
    </svg>
  )
}

export function KantinAtau({ teks, ucapan, lang, onDicoba }: { readonly teks: TeksKantin; readonly ucapan?: ParafrasaUcapan; readonly lang: Lang; readonly onDicoba?: () => void }) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [teh, setTeh] = useState(false)
  const [kopi, setKopi] = useState(false)
  const [putusan, setPutusan] = useState<Readonly<Record<string, boolean>>>({})
  const [terakhir, setTerakhir] = useState<{ kasir: Kasir; nampan: IdNampan; n: number } | null>(null)
  const [bacaan, setBacaan] = useState<Kasir>('longgar')
  const [dilepas, setDilepas] = useState<Kasir | null>(null)
  const [bacaanDicoba, setBacaanDicoba] = useState<ReadonlySet<Kasir>>(new Set())
  const [live, setLive] = useState('')
  const refKasir = useRef<Record<string, HTMLButtonElement | null>>({})
  const terkunci = tebakan === null
  const nampan = idNampan(teh, kopi)

  const beda = NAMPAN.filter((n) => kasirTerima('ketat', n) !== kasirTerima('longgar', n))
  const terungkap = beda.every((n) => KASIR.every((k) => `${n}-${k}` in putusan))
  const tebakanTepat = tebakan !== null && beda.length === 1 && beda[0] === tebakan

  useEffect(() => {
    if (terungkap) onDicoba?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- sekali
  }, [terungkap])

  useEffect(() => {
    if (!terakhir) return
    const el = refKasir.current[terakhir.kasir] ?? null
    if (putusan[`${terakhir.nampan}-${terakhir.kasir}`]) letup(el)
    else getar(el)
  }, [terakhir]) // eslint-disable-line react-hooks/exhaustive-deps

  const serahkan = (k: Kasir) => {
    const ok = kasirTerima(k, nampan)
    setPutusan((p) => ({ ...p, [`${nampan}-${k}`]: ok }))
    setTerakhir((t) => ({ kasir: k, nampan, n: (t?.n ?? 0) + 1 }))
    setLive(isi(teks.livePutusan, { nampan: teks.nampanIsi[nampan], kasir: teks.kasir[k], aksi: ok ? teks.angguk : teks.geleng }))
  }

  // tahap pulau
  const t = useMemo(() => cariTekaTeki('u2.fikri-hesti'), [])
  const tKetat = useMemo(() => cariTekaTeki('u2.fikri-hesti-ketat'), [])
  const ruang = useMemo(() => ruangPulau(t.tokoh), [t])
  const aktif = dilepas === 'ketat' ? tKetat : t
  const lolos = (v: Valuasi) => aktif.ucapan.every((u) => ucapanCocok(u, v))
  const sisa = dilepas ? duniaLolos(aktif) : []
  const keadaan = (v: Valuasi): KeadaanKartu => (!dilepas ? 'berdiri' : lolos(v) ? (sisa.length === 1 ? 'nyala' : 'berdiri') : 'jatuh')
  const lepas = () => {
    setDilepas(bacaan)
    setBacaanDicoba((s) => new Set([...s, bacaan]))
    setLive(isi(teks.liveLepas, { kasir: teks.kasir[bacaan], n: duniaLolos(bacaan === 'ketat' ? tKetat : t).length }))
  }
  const pilihBacaan = (k: Kasir) => {
    setBacaan(k)
    setDilepas(null)
  }
  const kesepakatan = bacaanDicoba.size === KASIR.length
  const lengkap = Object.keys(putusan).length === NAMPAN.length * KASIR.length && kesepakatan

  const tombolGelas = (jenis: 'teh' | 'kopi') => {
    const ada = jenis === 'teh' ? teh : kopi
    return (
      <button
        type="button"
        data-gelas={jenis}
        aria-pressed={ada}
        disabled={terkunci}
        onClick={() => (jenis === 'teh' ? setTeh(!teh) : setKopi(!kopi))}
        className={`${TOMBOL_SEKUNDER} gap-1 ${ada ? 'ring-2 ring-indigo-500' : ''}`}
      >
        <span aria-hidden="true">{ada ? '✓' : '+'}</span> {jenis === 'teh' ? teks.teh : teks.kopi}
      </button>
    )
  }

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      hasil={
        terungkap && tebakan !== null ? (
          <div className="space-y-3">
            <HasilTebakan tepat={tebakanTepat} judul={tebakanTepat ? teks.tepat : teks.meleset}>
              {teks.umpanBalikTebakan[tebakan] ?? ''}
            </HasilTebakan>
            <div data-sisipan className="rounded-lg bg-white p-3 text-sm ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-slate-800">
              <p className="font-semibold text-slate-900 dark:text-white">{teks.sisipan}</p>
              <p className="mt-1 text-slate-700 dark:text-slate-300">{teks.sisipanKet}</p>
            </div>
            <div data-tahap-pulau className="space-y-3 rounded-lg bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-slate-800">
              <p className="text-sm font-medium text-slate-900 dark:text-white">{teks.pulauJudul}</p>
              <div className="mx-auto max-w-xs">
                <PapanPulau tekaTeki={t} lang={lang} topi={{ fikri: null, hesti: null }} periksaLangsung={false} denyut={0} {...(ucapan ? { ucapan } : {})} />
              </div>
              <div role="group" aria-label={teks.bacaSeperti} className="flex flex-wrap items-center gap-2">
                <span className="text-sm text-slate-700 dark:text-slate-300">{teks.bacaSeperti}</span>
                {(['longgar', 'ketat'] as const).map((k) => (
                  <button key={k} type="button" data-bacaan={k} aria-pressed={bacaan === k} onClick={() => pilihBacaan(k)} className={`${TOMBOL_SEKUNDER} ${bacaan === k ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950' : ''}`}>
                    {bacaan === k && <span aria-hidden="true">● </span>}
                    {teks.kasir[k]}
                  </button>
                ))}
              </div>
              <button type="button" data-aksi="lepas" onClick={lepas} disabled={dilepas === bacaan} className={TOMBOL}>
                {teks.lepaskan}
              </button>
              <RakDunia
                dunia={ruang.semua()}
                kunci={ruang.kunci}
                keadaan={keadaan}
                tampilan="penuh"
                isiKartu={(v, u) => <IsiKartuPulau tokoh={t.tokoh} v={v} ukuran={u} lang={lang} />}
                labelKartu={(v) => labelKartuPulau(lang, t.tokoh, v, keadaan(v))}
              />
              {dilepas && (
                <p data-sisa={sisa.length} data-dibaca={dilepas} className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  {sisa.length === 1 && sisa[0] ? isi(teks.satuDunia, { solusi: tulisDunia(lang, t.tokoh, sisa[0]) }) : teks.duaDunia}
                </p>
              )}
              {kesepakatan && (
                <p data-kesepakatan="tampil" className="rounded-lg border-2 border-indigo-400 bg-indigo-50 px-3 py-2 text-sm font-semibold text-indigo-900 dark:border-indigo-500 dark:bg-indigo-950 dark:text-indigo-100">
                  {teks.kesepakatan}
                </p>
              )}
            </div>
          </div>
        ) : undefined
      }
    >
      <div data-kantin-atau data-nampan={nampan} data-lengkap={lengkap ? 'ya' : 'tidak'} className="space-y-3">
        <p className="mx-auto w-fit rounded-md border-2 border-slate-700 bg-slate-800 px-3 py-1.5 text-center font-mono text-sm font-bold text-amber-200 dark:border-slate-500">{teks.menu}</p>
        <p className="text-xs text-slate-600 dark:text-slate-400">{terkunci ? teks.tebakDulu : teks.petunjukMain}</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="flex items-end gap-1 rounded-xl border-2 border-amber-700/60 bg-amber-100/60 px-3 py-1 dark:bg-amber-900/20" aria-label={`${teks.nampan}: ${teks.nampanIsi[nampan]}`} role="img">
            <Gelas jenis="teh" ada={teh} />
            <Gelas jenis="kopi" ada={kopi} />
          </div>
          <div className="flex gap-2">
            {tombolGelas('teh')}
            {tombolGelas('kopi')}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {KASIR.map((k) => {
            const p = putusan[`${nampan}-${k}`]
            const sudah = p !== undefined && terakhir !== null
            return (
              <button
                key={k}
                ref={(el) => {
                  refKasir.current[k] = el
                }}
                type="button"
                data-kasir={k}
                data-putusan={sudah ? (p ? 'terima' : 'tolak') : undefined}
                disabled={terkunci}
                onClick={() => serahkan(k)}
                aria-label={isi(teks.serahkan, { kasir: teks.kasir[k] })}
                className="flex min-h-11 flex-col items-center gap-1 rounded-xl border-2 border-slate-300 bg-white p-2 text-sm transition hover:border-indigo-400 active:scale-95 disabled:opacity-40 motion-reduce:transition-none dark:border-slate-600 dark:bg-slate-900"
              >
                <WajahKasir putusan={sudah ? p : null} />
                <span className="font-semibold text-slate-900 dark:text-white">{teks.kasir[k]}</span>
                <span className={`min-h-5 text-xs font-bold ${sudah ? (p ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300') : 'text-slate-500'}`}>
                  {sudah ? `${p ? '✓' : '✗'} ${p ? teks.angguk : teks.geleng}` : ''}
                </span>
              </button>
            )
          })}
        </div>
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">{teks.judulTabel}</p>
          <table className="w-full table-fixed border-collapse text-xs" data-tabel-kasir>
            <thead>
              <tr>
                <th className="w-1/3 p-1 text-left font-medium text-slate-600 dark:text-slate-400">{teks.nampan}</th>
                {KASIR.map((k) => (
                  <th key={k} className="p-1 font-medium text-slate-600 dark:text-slate-400">
                    {teks.kasir[k]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {NAMPAN.map((n) => (
                <tr key={n} className={n === nampan ? 'bg-indigo-50 dark:bg-indigo-950/50' : ''}>
                  <td className="border-t border-slate-200 p-1 text-slate-800 dark:border-slate-700 dark:text-slate-200">{teks.nampanIsi[n]}</td>
                  {KASIR.map((k) => {
                    const p = putusan[`${n}-${k}`]
                    return (
                      <td key={k} data-sel={`${n}-${k}`} className="border-t border-slate-200 p-1 text-center font-bold dark:border-slate-700">
                        {p === undefined ? <span className="font-normal text-slate-400" aria-label={teks.belumDicoba}>·</span> : p ? <span className="text-emerald-700 dark:text-emerald-300">✓ <span className="sr-only">{teks.terima}</span></span> : <span className="text-red-700 dark:text-red-300">✗ <span className="sr-only">{teks.tolak}</span></span>}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <LiveRingkas teks={live} />
    </PanggungPeraga>
  )
}
