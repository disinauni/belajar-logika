import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { selesaikan } from '../../lib/pulau.js'
import { cariTekaTeki } from '../../lib/teka-teki/index.js'
import { infoTokoh } from '../../lib/tokoh.js'
import { TOMBOL, TOMBOL_SEKUNDER } from '../bersama/gaya.js'
import { Gelembung } from '../bersama/Gelembung.js'
import { bolehGerak, letup } from '../bersama/gerak.js'
import { isi, jenisTopi, TEKS_UMUM } from '../bersama/teks.js'
import { Tokoh, type Topi } from '../bersama/Tokoh.js'
import { PilihanTebak } from './PilihanTebak.js'

/**
 * L-05 Hakim Pulau (#2). Kartu kalimat diserahkan ke warga; hakim
 * memasang topi (kalimat benar/salah yang nilainya diketahui), menolak
 * kartu (perintah, pertanyaan), menyimpannya di kotak "besok", atau
 * meminta kesepakatan ukuran (kalimat kabur).
 *
 * Topi TIDAK ditulis di sini: kalimat yang nilainya diketahui dinilai
 * mesin lewat teka-teki fakta registri (`u1.hakim-gita` = BENAR,
 * `u1.hakim-hendra` = SALAH). Status kartu dihitung saat diserahkan,
 * tidak disimpan di DOM sebelumnya (03 L6).
 *
 * Alur: tebak (kartu "Kucing bisa terbang") → serahkan → rak lima kartu
 * terbuka (tebakan mini tak dinilai per kartu) → "Sepakati ukuran" dan
 * "Buka kotak besok". `onLengkap` sesudah keenam kartu dinilai.
 */
export type IdKartu = 'k1' | 'k2' | 'k3' | 'k4' | 'k5' | 'k6'
type Mini = 'jujur' | 'pembual' | 'bukan'
type TebakanHakim = 'jujur' | 'pembual' | 'tolak'
type StatusKartu = 'baru' | 'dipasang' | 'ditolak' | 'tertunda' | 'kabur'
type Lampu = 'padam' | 'betul' | 'salah' | 'tolak' | 'besok' | 'kabur'

/** Jenis kartu menurut hakim. `tekaTeki` = teka-teki fakta yang dinilai mesin begitu nilainya diketahui. */
export const KARTU_HAKIM: Readonly<Record<IdKartu, { readonly tokoh: 'gita' | 'hendra'; readonly jenis: 'nilai' | 'bukan' | 'besok' | 'kabur'; readonly tekaTeki?: string }>> = {
  k1: { tokoh: 'gita', jenis: 'nilai', tekaTeki: 'u1.hakim-gita' },
  k2: { tokoh: 'hendra', jenis: 'nilai', tekaTeki: 'u1.hakim-hendra' },
  k3: { tokoh: 'gita', jenis: 'bukan' },
  k4: { tokoh: 'hendra', jenis: 'bukan' },
  k5: { tokoh: 'gita', jenis: 'besok', tekaTeki: 'u1.hakim-gita' },
  k6: { tokoh: 'hendra', jenis: 'kabur', tekaTeki: 'u1.hakim-hendra' },
}

/** Urutan rak sesudah tebakan (04 #2: tidak mengikuti jenis kartu). */
export const URUTAN_RAK: readonly IdKartu[] = ['k5', 'k1', 'k4', 'k6', 'k3']

/** Topi pengucap menurut mesin untuk kartu yang nilainya sudah diketahui. */
export function topiDariMesin(id: IdKartu): boolean {
  const k = KARTU_HAKIM[id]
  if (!k.tekaTeki) throw new Error(`${id} tidak punya nilai`)
  const h = selesaikan(cariTekaTeki(k.tekaTeki))
  const v = h.solusi[0]
  if (h.status !== 'tunggal' || !v) throw new Error(`${k.tekaTeki} bukan tunggal`)
  return v[k.tokoh] === true
}

export interface TeksHakimPulau {
  readonly label: string
  readonly pemicu: string
  readonly opsiTebakan: readonly { readonly id: string; readonly teks: string }[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly tepat: string
  readonly meleset: string
  readonly tebakDulu: string
  readonly serahkan: string
  readonly kartu: Readonly<Record<IdKartu, string>>
  readonly lampu: Readonly<Record<Lampu, string>>
  readonly judulRak: string
  readonly oleh: string
  readonly tebakMini: string
  readonly opsiMini: Readonly<Record<Mini, string>>
  readonly tebakanMiniTepat: string
  readonly tebakanMiniBeda: string
  readonly tumpukanTolak: string
  readonly kotakBesok: string
  readonly isiKotak: string
  readonly bukaKotak: string
  readonly hujan: string
  readonly sepakati: string
  readonly kesepakatan: string
  readonly tinggiHendra: string
  readonly sisaKartu: string
  readonly selesai: string
  readonly aria: Readonly<Record<'betul' | 'salah' | 'tolak' | 'besok' | 'kabur' | 'sepakat' | 'buka', string>>
}

const WARNA_LAMPU: Readonly<Record<Lampu, string>> = {
  padam: '#cbd5e1',
  betul: '#16a34a',
  salah: '#dc2626',
  tolak: '#64748b',
  besok: '#d97706',
  kabur: '#94a3b8',
}
const IKON_LAMPU: Readonly<Record<Lampu, string>> = { padam: '', betul: '✓', salah: '✗', tolak: '⊘', besok: '?', kabur: '~' }

function LampuHakim({ keadaan, label, kedip }: { readonly keadaan: Lampu; readonly label: string; readonly kedip: number }) {
  const ref = useRef<SVGSVGElement>(null)
  useEffect(() => {
    if (kedip === 0 || !bolehGerak() || !ref.current) return
    // dua kedip dalam 800 ms (2,5 Hz, di bawah batas 3 Hz, 03 L9)
    ref.current.animate([{ opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], { duration: 400, iterations: 2 })
  }, [kedip])
  return (
    <div className="flex flex-col items-center" data-lampu={keadaan}>
      <svg ref={ref} viewBox="0 0 40 40" width="34" height="34" aria-hidden="true">
        <circle cx="20" cy="18" r="13" fill={WARNA_LAMPU[keadaan]} stroke="#0f172a" strokeOpacity="0.25" strokeWidth="1.5" />
        <rect x="14" y="31" width="12" height="6" rx="2" fill="#64748b" />
        <text x="20" y="23.5" textAnchor="middle" fontSize="15" fontWeight="700" fill="white" fontFamily="system-ui, sans-serif">
          {IKON_LAMPU[keadaan]}
        </text>
      </svg>
      <span className="mt-0.5 min-h-8 max-w-[9.5rem] text-center text-xs leading-tight text-slate-700 dark:text-slate-300">{label}</span>
    </div>
  )
}

function KotakBesok({ terbuka, n, teks, hujanKe }: { readonly terbuka: boolean; readonly n: number; readonly teks: TeksHakimPulau; readonly hujanKe: number }) {
  const ref = useRef<SVGGElement>(null)
  useEffect(() => {
    if (hujanKe === 0 || !bolehGerak() || !ref.current) return
    ref.current.animate([{ transform: 'translateY(-10px)', opacity: 0 }, { opacity: 1 }, { transform: 'translateY(8px)', opacity: 0 }], { duration: 900, easing: 'ease-in' })
  }, [hujanKe])
  return (
    <div data-kotak-besok={terbuka ? 'terbuka' : 'tertutup'} className="flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-2 py-1 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-100">
      <svg viewBox="0 0 40 36" width="34" height="30" aria-hidden="true" className="shrink-0 overflow-visible">
        <g ref={ref} stroke="#0284c7" strokeWidth="2" strokeLinecap="round" opacity={terbuka ? 1 : 0}>
          <line x1="10" y1="0" x2="8" y2="6" />
          <line x1="20" y1="-2" x2="18" y2="4" />
          <line x1="30" y1="0" x2="28" y2="6" />
        </g>
        <rect x="4" y="14" width="32" height="20" rx="3" fill="#fbbf24" stroke="#92400e" strokeWidth="1.5" />
        {terbuka ? <path d="M4 14 L12 6 L40 6 L36 14 Z" fill="#fcd34d" stroke="#92400e" strokeWidth="1.5" /> : <rect x="2" y="10" width="36" height="6" rx="2" fill="#f59e0b" stroke="#92400e" strokeWidth="1.5" />}
        {!terbuka && <circle cx="20" cy="24" r="3.5" fill="#b91c1c" />}
      </svg>
      <span className="leading-tight">
        <span className="block font-semibold">{teks.kotakBesok}</span>
        {terbuka ? teks.hujan : isi(teks.isiKotak, { n })}
      </span>
    </div>
  )
}

export interface HakimPulauProps {
  readonly teks: TeksHakimPulau
  readonly lang: Lang
  readonly onLengkap?: () => void
}

export function HakimPulau({ teks, lang, onLengkap }: HakimPulauProps) {
  const T = TEKS_UMUM[lang]
  const [tebakan, setTebakan] = useState<TebakanHakim | null>(null)
  const [status, setStatus] = useState<Record<IdKartu, StatusKartu>>({ k1: 'baru', k2: 'baru', k3: 'baru', k4: 'baru', k5: 'baru', k6: 'baru' })
  const [topi, setTopi] = useState<Record<'gita' | 'hendra', Topi>>({ gita: null, hendra: null })
  const [lampu, setLampu] = useState<Record<'gita' | 'hendra', Lampu>>({ gita: 'padam', hendra: 'padam' })
  const [kedip, setKedip] = useState<Record<'gita' | 'hendra', number>>({ gita: 0, hendra: 0 })
  const [gelembung, setGelembung] = useState<Record<'gita' | 'hendra', IdKartu | null>>({ gita: null, hendra: null })
  const [dipilih, setDipilih] = useState<IdKartu | null>(null)
  const [mini, setMini] = useState<Partial<Record<IdKartu, Mini>>>({})
  const [sepakat, setSepakat] = useState(false)
  const [kotakBuka, setKotakBuka] = useState(false)
  const [hujanKe, setHujanKe] = useState(0)
  const [pesan, setPesan] = useState('')
  const kartuRef = useRef<HTMLDivElement>(null)
  const hendraRef = useRef<HTMLDivElement>(null)
  const sibuk = useRef(false)

  const topiMesin = useMemo(() => ({ k1: topiDariMesin('k1'), k2: topiDariMesin('k2'), k5: topiDariMesin('k5'), k6: topiDariMesin('k6') }), [])

  const diserahkan = (id: IdKartu) => status[id] !== 'baru'
  const semuaDiserahkan = (Object.keys(status) as IdKartu[]).every(diserahkan)
  const lengkap = semuaDiserahkan && sepakat && kotakBuka
  const fase = status.k2 === 'baru' ? 'tebak' : lengkap ? 'selesai' : 'jelajah'

  useEffect(() => {
    if (lengkap) onLengkap?.()
  }, [lengkap]) // eslint-disable-line react-hooks/exhaustive-deps

  const pasangTopi = (x: 'gita' | 'hendra', jujur: boolean) => {
    setTopi((s) => ({ ...s, [x]: jujur }))
    setLampu((s) => ({ ...s, [x]: jujur ? 'betul' : 'salah' }))
  }

  /** Hakim memutus kartu `id`; status dihitung SEKARANG, bukan disimpan sebelumnya. */
  const putuskan = (id: IdKartu) => {
    const k = KARTU_HAKIM[id]
    const kalimat = teks.kartu[id]
    const nama = infoTokoh(k.tokoh).nama
    if (k.jenis === 'nilai') {
      const j = topiMesin[id as 'k1' | 'k2']
      pasangTopi(k.tokoh, j)
      setGelembung((s) => ({ ...s, [k.tokoh]: id }))
      setStatus((s) => ({ ...s, [id]: 'dipasang' }))
      setPesan(isi(j ? teks.aria.betul : teks.aria.salah, { kalimat, nama }))
    } else if (k.jenis === 'bukan') {
      setLampu((s) => ({ ...s, [k.tokoh]: 'tolak' }))
      setKedip((s) => ({ ...s, [k.tokoh]: s[k.tokoh] + 1 }))
      setStatus((s) => ({ ...s, [id]: 'ditolak' }))
      setPesan(isi(teks.aria.tolak, { kalimat }))
    } else if (k.jenis === 'besok') {
      setLampu((s) => ({ ...s, [k.tokoh]: 'besok' }))
      setStatus((s) => ({ ...s, [id]: 'tertunda' }))
      setPesan(isi(teks.aria.besok, { kalimat }))
    } else {
      setLampu((s) => ({ ...s, [k.tokoh]: 'kabur' }))
      setKedip((s) => ({ ...s, [k.tokoh]: s[k.tokoh] + 1 }))
      setGelembung((s) => ({ ...s, [k.tokoh]: id }))
      setStatus((s) => ({ ...s, [id]: 'kabur' }))
      setPesan(isi(teks.aria.kabur, { kalimat }))
    }
  }

  /** Kartu "terbang" ke pengucap (≤300 ms), lalu hakim memutus. */
  const serahkan = (id: IdKartu) => {
    if (sibuk.current || diserahkan(id)) return
    const el = kartuRef.current
    const selesai = () => {
      sibuk.current = false
      setDipilih(null)
      putuskan(id)
    }
    if (el && bolehGerak() && typeof el.animate === 'function') {
      sibuk.current = true
      const a = el.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-48px) scale(0.6)', opacity: 0 }], { duration: 300, easing: 'ease-in' })
      a.onfinish = selesai
      a.oncancel = selesai
    } else selesai()
  }

  const sepakati = () => {
    setSepakat(true)
    pasangTopi('hendra', topiMesin.k6)
    setStatus((s) => ({ ...s, k6: 'dipasang' }))
    setPesan(isi(teks.aria.sepakat, { kalimat: teks.kartu.k6 }))
    letup(hendraRef.current)
  }

  const bukaKotak = () => {
    setKotakBuka(true)
    setHujanKe((h) => h + 1)
    pasangTopi('gita', topiMesin.k5)
    setGelembung((s) => ({ ...s, gita: 'k5' }))
    setStatus((s) => ({ ...s, k5: 'dipasang' }))
    setPesan(isi(teks.aria.buka, { kalimat: teks.kartu.k5 }))
  }

  /** Tanda tebakan mini sesudah kartu dinilai: ✓ cocok, jingga beda, kosong bila belum terputus. */
  const nilaiMini = (id: IdKartu): 'tepat' | 'beda' | null => {
    const m = mini[id]
    const s = status[id]
    if (!m || s === 'baru' || s === 'tertunda' || s === 'kabur') return null
    const k = KARTU_HAKIM[id]
    const benar: Mini = k.jenis === 'bukan' ? 'bukan' : topi[k.tokoh] ? 'jujur' : 'pembual'
    return m === benar ? 'tepat' : 'beda'
  }

  const tokohPanggung = (x: 'gita' | 'hendra') => {
    const info = infoTokoh(x)
    const g = gelembung[x]
    const statusG = g === null ? 'netral' : status[g] === 'dipasang' ? 'cocok' : 'netral'
    return (
      <div key={x} ref={x === 'hendra' ? hendraRef : undefined} className="flex min-w-0 flex-1 flex-col items-center gap-2">
        <LampuHakim keadaan={lampu[x]} label={teks.lampu[lampu[x]]} kedip={kedip[x]} />
        {g ? (
          <Gelembung teks={teks.kartu[g]} status={statusG} denyut={0} labelStatus={statusG === 'cocok' ? T.cocok : T.belumBisa} />
        ) : (
          <div className="h-9" aria-hidden="true" />
        )}
        <Tokoh id={x} nama={info.nama} topi={topi[x]} warnaBaju={info.warnaBaju} labelAria={isi(T.labelTokoh, { nama: info.nama, jenis: jenisTopi(lang, topi[x]) })} huruf={{ jujur: T.hurufJujur, pembual: T.hurufPembual }} />
        {x === 'gita' && (status.k5 !== 'baru' || kotakBuka) && <KotakBesok terbuka={kotakBuka} n={status.k5 === 'tertunda' ? 1 : 0} teks={teks} hujanKe={hujanKe} />}
        {x === 'hendra' && sepakat && (
          <div data-penggaris className="flex items-center gap-1.5 rounded-lg border border-slate-300 px-2 py-1 text-xs text-slate-800 dark:border-slate-600 dark:text-slate-200">
            <svg viewBox="0 0 12 40" width="10" height="34" aria-hidden="true">
              <rect x="1" y="1" width="10" height="38" rx="1" fill="#fde68a" stroke="#92400e" />
              {[8, 14, 20, 26, 32].map((y) => (
                <line key={y} x1="1" y1={y} x2="6" y2={y} stroke="#92400e" />
              ))}
            </svg>
            {teks.tinggiHendra}
          </div>
        )}
      </div>
    )
  }

  const wajah = (x: 'gita' | 'hendra') => {
    const info = infoTokoh(x)
    return <Tokoh ukuran="kecil" nama={info.nama} topi={null} warnaBaju={info.warnaBaju} labelAria="" huruf={{ jujur: T.hurufJujur, pembual: T.hurufPembual }} />
  }

  const kartuBesar = (id: IdKartu, anak?: ReactNode) => {
    const k = KARTU_HAKIM[id]
    return (
      <div ref={kartuRef} data-kartu-kalimat={id} data-status={status[id]} className="rounded-xl border-2 border-slate-400 bg-amber-50 p-3 shadow-sm dark:border-slate-500 dark:bg-slate-800">
        <div className="flex items-center gap-2">
          {wajah(k.tokoh)}
          <span className="text-xs text-slate-600 dark:text-slate-400">{isi(teks.oleh, { nama: infoTokoh(k.tokoh).nama })}</span>
        </div>
        <p className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">“{teks.kartu[id]}”</p>
        {anak}
      </div>
    )
  }

  const ditolak = (Object.keys(status) as IdKartu[]).filter((id) => status[id] === 'ditolak')
  const sisaRak = URUTAN_RAK.filter((id) => !diserahkan(id))

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={
        <PilihanTebak<TebakanHakim>
          opsi={teks.opsiTebakan as readonly { readonly id: TebakanHakim; readonly teks: string }[]}
          nilai={tebakan}
          onPilih={setTebakan}
          label={T.tebakanmu}
        />
      }
      kontrol={
        fase === 'tebak' ? (
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" data-aksi="serahkan" disabled={tebakan === null} onClick={() => serahkan('k2')} className={TOMBOL}>
              {teks.serahkan}
            </button>
            {tebakan === null && <span className="text-xs text-slate-600 dark:text-slate-400">{teks.tebakDulu}</span>}
          </div>
        ) : undefined
      }
      hasil={
        fase !== 'tebak' && tebakan ? (
          <div className="space-y-3">
            <HasilTebakan tepat={tebakan === 'pembual'} judul={tebakan === 'pembual' ? teks.tepat : teks.meleset}>
              {teks.umpanBalikTebakan[tebakan]}
            </HasilTebakan>
            {lengkap && (
              <p data-hakim-selesai className="text-sm font-medium text-slate-900 dark:text-slate-100">
                {teks.selesai}
              </p>
            )}
          </div>
        ) : undefined
      }
    >
      <div data-hakim-pulau data-fase={fase} data-sepakat={sepakat ? 'sudah' : 'belum'} className="space-y-4">
        <div className="flex items-start justify-around gap-2">{(['gita', 'hendra'] as const).map(tokohPanggung)}</div>
        <p className="sr-only" aria-live="polite">
          {pesan}
        </p>

        {fase === 'tebak' && (
          <>
            {kartuBesar('k2')}
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {URUTAN_RAK.map((id) => (
                <div key={id} className="h-10 w-8 rounded-md border-2 border-slate-300 bg-slate-200 dark:border-slate-600 dark:bg-slate-700" />
              ))}
            </div>
          </>
        )}

        {fase !== 'tebak' && (
          <div className="space-y-3">
            {sisaRak.length > 0 && (
              <>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{teks.judulRak}</p>
                {dipilih &&
                  kartuBesar(
                    dipilih,
                    <div className="mt-3 space-y-2">
                      <p className="text-xs text-slate-600 dark:text-slate-400">{teks.tebakMini}</p>
                      <div role="group" aria-label={teks.tebakMini} className="flex flex-wrap gap-1.5">
                        {(['jujur', 'pembual', 'bukan'] as const).map((m) => (
                          <button
                            key={m}
                            type="button"
                            data-tebak-mini={m}
                            aria-pressed={mini[dipilih] === m}
                            onClick={() => setMini((s) => ({ ...s, [dipilih]: m }))}
                            className={`min-h-11 rounded-full border-2 px-3 text-sm font-medium transition motion-reduce:transition-none ${
                              mini[dipilih] === m ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-indigo-300 bg-white text-indigo-800 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200'
                            }`}
                          >
                            {teks.opsiMini[m]}
                          </button>
                        ))}
                      </div>
                      <button type="button" data-aksi="serahkan" onClick={() => serahkan(dipilih)} className={TOMBOL}>
                        {teks.serahkan}
                      </button>
                    </div>,
                  )}
                <div className="grid grid-cols-1 gap-1.5 min-[480px]:grid-cols-2">
                  {sisaRak
                    .filter((id) => id !== dipilih)
                    .map((id) => (
                      <button
                        key={id}
                        type="button"
                        data-kartu-kalimat={id}
                        data-status="baru"
                        onClick={() => setDipilih(id)}
                        className="flex min-h-11 items-center gap-2 rounded-lg border-2 border-slate-300 bg-white px-2 py-1 text-left text-sm text-slate-800 transition hover:border-indigo-400 motion-reduce:transition-none dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
                      >
                        {wajah(KARTU_HAKIM[id].tokoh)}
                        <span>“{teks.kartu[id]}”</span>
                      </button>
                    ))}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">{isi(teks.sisaKartu, { n: sisaRak.length })}</p>
              </>
            )}

            {/* kartu yang sudah dinilai: tanda tebakan mini (✓ cocok / jingga beda), tanpa teks tambahan */}
            <ul className="flex flex-wrap gap-1.5">
              {(['k2', ...URUTAN_RAK] as const)
                .filter((id) => diserahkan(id) && status[id] !== 'ditolak')
                .map((id) => {
                  const n = nilaiMini(id)
                  return (
                    <li
                      key={id}
                      data-kartu-kalimat={id}
                      data-status={status[id]}
                      className={`rounded-md border px-2 py-1 text-xs ${
                        n === 'beda'
                          ? 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-900/20 dark:text-amber-100'
                          : 'border-slate-300 bg-slate-50 text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      “{teks.kartu[id]}” {n === 'tepat' && <span aria-label={teks.tebakanMiniTepat}>✓</span>}
                      {n === 'beda' && <span aria-label={teks.tebakanMiniBeda}>•</span>}
                    </li>
                  )
                })}
            </ul>

            {ditolak.length > 0 && (
              <div data-tumpukan-tolak className="rounded-lg border border-dashed border-slate-300 p-2 dark:border-slate-600">
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">{teks.tumpukanTolak}</p>
                <ul className="mt-1 flex flex-wrap gap-1.5">
                  {ditolak.map((id) => {
                    const n = nilaiMini(id)
                    return (
                      <li
                        key={id}
                        data-kartu-kalimat={id}
                        data-status="ditolak"
                        className={`rotate-[-2deg] rounded-md border px-2 py-1 text-xs line-through ${
                          n === 'beda' ? 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-900/20 dark:text-amber-100' : 'border-slate-300 text-slate-500 dark:border-slate-600 dark:text-slate-400'
                        }`}
                      >
                        “{teks.kartu[id]}” {n === 'tepat' && <span aria-label={teks.tebakanMiniTepat}>✓</span>}
                        {n === 'beda' && <span aria-label={teks.tebakanMiniBeda}>•</span>}
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {status.k6 === 'kabur' && !sepakat && (
                <button type="button" data-aksi="sepakati" onClick={sepakati} className={TOMBOL_SEKUNDER}>
                  {teks.sepakati}
                </button>
              )}
              {semuaDiserahkan && !kotakBuka && (
                <button type="button" data-aksi="buka-kotak" onClick={bukaKotak} className={TOMBOL_SEKUNDER}>
                  {teks.bukaKotak}
                </button>
              )}
            </div>
            {sepakat && (
              <p data-kesepakatan className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-sm text-indigo-900 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-100">
                {teks.kesepakatan}
              </p>
            )}
          </div>
        )}
      </div>
    </PanggungPeraga>
  )
}
