import { useMemo, useState, type ReactNode } from 'react'
import { Saklar } from '../../../inti/components/Saklar.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { vonis as hitungVonis, type Peringatan, type Vonis } from '../../lib/bengkel.js'
import type { Valuasi } from '../../lib/formula.js'
import { hurufAwal, tulisSimbol } from '../../lib/kalimat.js'
import { duniaLolos, selesaikan, type TekaTeki } from '../../lib/pulau.js'
import { namaTokoh } from '../../lib/tokoh.js'
import { TOMBOL, TOMBOL_SEKUNDER } from '../bersama/gaya.js'
import { PapanPulau } from '../bersama/PapanPulau.js'
import { isi, TEKS_UMUM, tulisDunia } from '../bersama/teks.js'
import { KeranjangVonis } from './KeranjangVonis.js'
import { PAPAN_RAPAT } from './Panggung.js'
import { keluarkanWarga, keTekaTeki, MAKS_WARGA, MIN_WARGA, pasangUcapan, peringatanWarga, tambahWarga, type Rancangan } from './pembuat.js'
import { PenyusunWarga } from './PenyusunWarga.js'
import { RakPulau } from './RakPulau.js'
import { TEKS_U5 } from './teks.js'

/**
 * Pembuat Teka-teki (L-21 mode `pembuat`, #34 peraga dan L3). Rak
 * tertutup sampai Periksa pertama (dan selama `tahan`, mis. menunggu
 * tebakan vonis); sesudahnya rak hidup: setiap perubahan langsung
 * menyaring ulang. Label perlu/berlebih dan rapi hanya diperbarui saat
 * Periksa ditekan. Peringatan per ucapan tampil langsung, tidak
 * menghalangi. Semua penilaian dari mesin (`bengkel.vonis`).
 */
export interface HasilPeriksaPembuat {
  readonly t: TekaTeki
  readonly v: Vonis
  /** tokoh yang ucapannya berlebih (urut papan) */
  readonly berlebih: readonly string[]
}

export const hasilPembuat = (t: TekaTeki): HasilPeriksaPembuat => {
  const v = hitungVonis(t)
  return { t, v, berlebih: v.status === 'tunggal' ? t.ucapan.flatMap((u, i) => ((v.perlu[i] ?? 0) <= 1 ? [u.tokoh] : [])) : [] }
}

export const daftarNama = (xs: readonly string[], lang: Lang): string =>
  xs.length <= 1 ? xs.map(namaTokoh).join('') : `${xs.slice(0, -1).map(namaTokoh).join(', ')} ${TEKS_U5[lang].dan} ${namaTokoh(xs[xs.length - 1] as string)}`

export function teksVonis(h: HasilPeriksaPembuat, lang: Lang): { vonis: string; rapi: string } {
  const T = TEKS_U5[lang]
  const sol = selesaikan(h.t).solusi
  const vonis = h.v.status === 'nol' ? T.vonisNol : h.v.status === 'banyak' ? isi(T.vonisBanyak, { n: h.v.banyak }) : isi(T.vonisTunggal, { solusi: sol[0] ? tulisDunia(lang, h.t.tokoh, sol[0]) : '' })
  const rapi = h.v.status !== 'tunggal' ? '' : h.v.rapi ? T.rapiYa : isi(T.rapiTidak, { daftar: daftarNama(h.berlebih, lang) })
  return { vonis, rapi }
}

const TEKS_PERINGATAN: Record<Peringatan, 'pMustahil' | 'pTakMenyaring' | 'pSelaluBenar' | 'pSelaluSalah'> = {
  mustahil: 'pMustahil',
  'tak-menyaring': 'pTakMenyaring',
  'isi-selalu-benar': 'pSelaluBenar',
  'isi-selalu-salah': 'pSelaluSalah',
}

export interface PembuatProps {
  readonly lang: Lang
  readonly palet: readonly string[]
  readonly awal: Rancangan
  readonly idTekaTeki: string
  /** selama true, hasil Periksa belum diungkap (rak tetap tertutup) */
  readonly tahan?: boolean
  readonly onPeriksa?: (h: HasilPeriksaPembuat, ke: number) => void
  readonly onUbah?: (t: TekaTeki) => void
  /** ganti kotak hasil bawaan (vonis + rapi) */
  readonly kotakHasil?: (h: HasilPeriksaPembuat) => ReactNode
  /** disisipkan tepat di bawah tombol Periksa (mis. tebakan vonis) */
  readonly sisipan?: ReactNode
}

export function Pembuat({ lang, palet, awal, idTekaTeki, tahan = false, onPeriksa, onUbah, kotakHasil, sisipan }: PembuatProps) {
  const T = TEKS_U5[lang]
  const [r, setR] = useState<Rancangan>(awal)
  const [buka, setBuka] = useState<string | null>(null)
  const [simbol, setSimbol] = useState(false)
  const [pesan, setPesan] = useState<string | null>(null)
  const [hasil, setHasil] = useState<HasilPeriksaPembuat | null>(null)
  const [ke, setKe] = useState(0)
  /** rancangan berubah sesudah Periksa: label dan kotak hasil disembunyikan sampai Periksa lagi */
  const [basi, setBasi] = useState(false)
  const t = useMemo(() => keTekaTeki(r, idTekaTeki), [r, idTekaTeki])
  const terbuka = hasil !== null && !tahan
  const lolos = useMemo(() => (terbuka ? duniaLolos(t) : []), [t, terbuka])
  const kunciLolos = new Set(lolos.map((v) => t.tokoh.map((x) => (v[x] ? 'T' : 'F')).join('')))
  const bertahan = (v: Valuasi) => kunciLolos.has(t.tokoh.map((x) => (v[x] ? 'T' : 'F')).join(''))

  const ubah = (baru: Rancangan, catatan: string | null = null) => {
    setR(baru)
    setPesan(catatan)
    setBasi(true)
    onUbah?.(keTekaTeki(baru, idTekaTeki))
  }
  const periksa = () => {
    const h = hasilPembuat(t)
    setHasil(h)
    setBasi(false)
    setKe((k) => k + 1)
    setBuka(null)
    onPeriksa?.(h, ke + 1)
  }
  const keperluan = (x: string): 'perlu' | 'berlebih' | null => {
    if (!terbuka || basi || !hasil || hasil.v.status !== 'tunggal') return null
    const i = hasil.t.ucapan.findIndex((u) => u.tokoh === x)
    if (i < 0) return null
    return hasil.berlebih.includes(x) ? 'berlebih' : 'perlu'
  }
  const parafrasaSimbol = simbol ? Object.fromEntries(t.ucapan.map((u) => [u.tokoh, tulisSimbol(u.isi)])) : undefined
  const sisaPalet = palet.filter((x) => !r.tokoh.includes(x))
  const penuh = r.tokoh.length >= MAKS_WARGA
  const tv = hasil && terbuka && !basi ? teksVonis(hasil, lang) : null

  return (
    <div data-pembuat data-rak={terbuka ? 'terbuka' : 'tertutup'} data-tokoh-ids={r.tokoh.join(',')} className="space-y-3">
      <div className="flex flex-wrap items-center gap-1.5">
        {sisaPalet.map((x) => (
          <button key={x} type="button" data-tambah={x} disabled={penuh} onClick={() => ubah(tambahWarga(r, x))} className={TOMBOL_SEKUNDER}>
            {isi(T.tambahWarga, { nama: namaTokoh(x) })}
          </button>
        ))}
        {penuh && <span className="text-xs text-slate-600 dark:text-slate-400">{T.maksWarga}</span>}
      </div>
      <div className={PAPAN_RAPAT}>
        <PapanPulau tekaTeki={t} lang={lang} topi={Object.fromEntries(t.tokoh.map((x) => [x, null]))} periksaLangsung={false} denyut={0} {...(parafrasaSimbol ? { ucapan: parafrasaSimbol } : {})} />
      </div>
      <div className="[&_label]:min-h-11">
        <Saklar nyala={simbol} onUbah={setSimbol} label={T.simbol} />
      </div>
      {simbol && (
        <p data-legenda className="font-mono text-xs text-slate-700 dark:text-slate-300">
          {t.tokoh.map((x) => isi(T.legenda, { huruf: hurufAwal(x), nama: namaTokoh(x) })).join(' · ')}
        </p>
      )}
      {pesan && (
        <p data-pemberitahuan role="status" className="rounded border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-100">
          {pesan}
        </p>
      )}
      <ul className="space-y-1.5">
        {r.tokoh.map((x) => {
          const s = r.ucapan[x] ?? null
          const p = peringatanWarga(r, x)
          const kep = keperluan(x)
          return (
            <li
              key={x}
              data-warga-pembuat={x}
              data-ucapan-bentuk={s ? s.b : 'diam'}
              {...(p.length ? { 'data-peringatan': p.join(',') } : {})}
              {...(kep ? { 'data-keperluan': kep } : {})}
              className="space-y-1 rounded-lg border border-slate-200 p-2 dark:border-slate-700"
            >
              <div className="flex flex-wrap items-center gap-1.5">
                <button type="button" data-ubah={x} aria-expanded={buka === x} onClick={() => setBuka(buka === x ? null : x)} className={TOMBOL_SEKUNDER}>
                  ✎ {isi(T.ubahKalimat, { nama: namaTokoh(x) })}
                </button>
                <button
                  type="button"
                  data-keluarkan={x}
                  aria-label={isi(T.keluarkan, { nama: namaTokoh(x) })}
                  title={r.tokoh.length <= MIN_WARGA ? T.minWarga : undefined}
                  disabled={r.tokoh.length <= MIN_WARGA}
                  onClick={() => {
                    const k = keluarkanWarga(r, x)
                    if (buka === x) setBuka(null)
                    ubah(k.r, k.dihapus.length ? k.dihapus.map((y) => isi(T.dihapus, { pengucap: namaTokoh(y), nama: namaTokoh(x) })).join(' ') : null)
                  }}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border-2 border-slate-300 text-lg font-bold text-slate-700 hover:border-red-400 disabled:opacity-40 dark:border-slate-600 dark:text-slate-200"
                >
                  ×
                </button>
                {kep && (
                  <span className={`rounded-full border-2 px-2 py-0.5 text-xs font-semibold ${kep === 'perlu' ? 'border-emerald-600 text-emerald-800 dark:border-emerald-400 dark:text-emerald-200' : 'border-dashed border-amber-600 text-amber-800 dark:border-amber-400 dark:text-amber-200'}`}>
                    {kep === 'perlu' ? `● ${T.perlu}` : `○ ${T.berlebih}`}
                  </span>
                )}
              </div>
              {p.map((k) => (
                <p key={k} className="text-xs text-amber-800 dark:text-amber-200">
                  <span aria-hidden="true">⚠ </span>
                  {T[TEKS_PERINGATAN[k]]}
                </p>
              ))}
              {buka === x && (
                <PenyusunWarga
                  key={`${x}-${r.tokoh.join('-')}`}
                  tokoh={r.tokoh}
                  pengucap={x}
                  lang={lang}
                  {...(s ? { awal: s } : {})}
                  onPasang={(b) => {
                    ubah(pasangUcapan(r, x, b))
                    setBuka(null)
                  }}
                  onDiam={() => {
                    ubah(pasangUcapan(r, x, null))
                    setBuka(null)
                  }}
                  onBatal={() => setBuka(null)}
                />
              )}
            </li>
          )
        })}
      </ul>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" data-aksi="periksa-pembuat" onClick={periksa} disabled={tahan && hasil !== null} className={TOMBOL}>
          {TEKS_UMUM[lang].periksa}
        </button>
      </div>
      {sisipan}
      <KeranjangVonis n={terbuka ? lolos.length : null} lang={lang} />
      <RakPulau tokoh={t.tokoh} bertahan={bertahan} lang={lang} tertutup={!terbuka} nyala />
      {hasil && terbuka && tv && (kotakHasil ? kotakHasil(hasil) : (
        <div data-hasil-pembuat data-vonis={hasil.v.status} {...(hasil.v.status === 'tunggal' ? { 'data-rapi': hasil.v.rapi ? 'ya' : 'tidak' } : {})} className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-sm text-indigo-950 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-50">
          <p className="font-semibold">{tv.vonis}</p>
          {tv.rapi && <p>{tv.rapi}</p>}
        </div>
      ))}
      <p className="sr-only" aria-live="polite">
        {tv ? `${tv.vonis} ${tv.rapi}` : ''}
      </p>
    </div>
  )
}
