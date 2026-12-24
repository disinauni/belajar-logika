import { useEffect, useMemo, useRef, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { Saklar } from '../../../inti/components/Saklar.js'
import { TebakPilihan } from '../../../inti/components/TebakPilihan.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import type { Valuasi } from '../../lib/formula.js'
import { duniaLolos, jejakSaring, type TekaTeki } from '../../lib/pulau.js'
import { cariTekaTeki } from '../../lib/teka-teki/index.js'
import { namaTokoh } from '../../lib/tokoh.js'
import { TOMBOL_SEKUNDER } from '../bersama/gaya.js'
import { bolehGerak } from '../bersama/gerak.js'
import { PapanPulau } from '../bersama/PapanPulau.js'
import { isi, type ParafrasaUcapan } from '../bersama/teks.js'
import { KeranjangVonis } from './KeranjangVonis.js'
import { Panggung, PAPAN_RAPAT } from './Panggung.js'
import { RakPulau } from './RakPulau.js'
import { TEKS_U5 } from './teks.js'

/**
 * L-21 BengkelTekaTeki mode `sakelar` (#33, 06 #33) atas Kevin–Laras–Mona.
 * Jawaban boleh tampil (yang ditanyakan keperluan ucapan, bukan topi).
 * Sakelar terkunci sampai tebakan; lalu pemeriksaan otomatis mematikan
 * setiap ucapan bergiliran (±800 ms per langkah, bisa dilewati, seketika
 * bila gerak dikurangi) dan memberi label perlu/berlebih. Sesudahnya
 * sakelar bebas (boleh beberapa sekaligus). Tahap urutan memutar ulang
 * penyaringan dari 8 kartu: Kevin dulu 8→4→2→1, Laras dulu 8→2→2→1.
 * onDicoba: tebakan, pemeriksaan otomatis, dan satu geseran sendiri.
 */
type IdTebak = 'kevin' | 'mona' | 'dua-duanya' | 'tidak-satu-pun'
type Urutan = 'kevin' | 'laras'
export const PULAU_SAKELAR = 'u5.kevin-laras-mona'
const URUTAN: Record<Urutan, readonly string[]> = { kevin: ['kevin', 'laras', 'mona'], laras: ['laras', 'kevin', 'mona'] }

export interface TeksBengkelSakelar {
  readonly label: string
  readonly pemicu: string
  readonly opsiTebakan: readonly { readonly id: string; readonly teks: string }[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly tepat: string
  readonly meleset: string
  readonly saklar: string
  readonly memeriksa: string
  readonly lewati: string
  readonly bebas: string
  readonly aria: string
  readonly ariaBebas: string
  readonly judulUrutan: string
  readonly urutanKevin: string
  readonly urutanLaras: string
  readonly jejak: string
  readonly urutanSelesai: string
}

export const urutkan = (t: TekaTeki, urutan: readonly string[]): TekaTeki => ({
  ...t,
  id: `${t.id}#urut-${urutan.join('-')}`,
  ucapan: urutan.flatMap((x) => t.ucapan.filter((u) => u.tokoh === x)),
})

export function BengkelSakelar({ teks, ucapan, lang, onDicoba }: { readonly teks: TeksBengkelSakelar; readonly ucapan?: ParafrasaUcapan; readonly lang: Lang; readonly onDicoba?: () => void }) {
  const U = TEKS_U5[lang]
  const t = useMemo(() => cariTekaTeki(PULAU_SAKELAR), [])
  const [tebak, setTebak] = useState<IdTebak | null>(null)
  const [mati, setMati] = useState<ReadonlySet<string>>(new Set())
  const [keperluan, setKeperluan] = useState<Readonly<Record<string, 'perlu' | 'berlebih'>>>({})
  const [langkah, setLangkah] = useState<number | null>(null)
  const [digeser, setDigeser] = useState(false)
  const [putar, setPutar] = useState<{ urutan: Urutan; k: number } | null>(null)
  const [diputar, setDiputar] = useState<readonly Urutan[]>([])
  const [ariaPesan, setAriaPesan] = useState('')
  const sudah = useRef(false)
  const n = t.ucapan.length
  const otomatisSelesai = langkah === null && Object.keys(keperluan).length === n

  const lolosTanpa = (hapus: ReadonlySet<string>) => duniaLolos({ ...t, id: `${t.id}#tanpa-${[...hapus].sort().join('-')}`, ucapan: t.ucapan.filter((u) => !hapus.has(u.tokoh)) })
  const hasilSatu = (x: string) => {
    const m = lolosTanpa(new Set([x])).length
    return { m, kep: m === 1 ? ('berlebih' as const) : ('perlu' as const) }
  }
  const semuaKeperluan = () => Object.fromEntries(t.ucapan.map((u) => [u.tokoh, hasilSatu(u.tokoh).kep]))

  // pemeriksaan otomatis: langkah genap = matikan ucapan ke-(langkah/2), ganjil = label + nyalakan lagi
  useEffect(() => {
    if (langkah === null) return
    if (langkah >= 2 * n) {
      setMati(new Set())
      setLangkah(null)
      return
    }
    const i = Math.floor(langkah / 2)
    const x = t.ucapan[i]?.tokoh ?? ''
    if (langkah % 2 === 0) {
      setMati(new Set([x]))
      const { m, kep } = hasilSatu(x)
      setAriaPesan(isi(teks.aria, { nama: namaTokoh(x), n: m, keperluan: kep === 'perlu' ? U.perlu : U.berlebih }))
    } else {
      setKeperluan((k) => ({ ...k, [x]: hasilSatu(x).kep }))
      setMati(new Set())
    }
    const id = window.setTimeout(() => setLangkah((l) => (l === null ? null : l + 1)), 800)
    return () => window.clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [langkah])

  useEffect(() => {
    if (otomatisSelesai && digeser && !sudah.current) {
      sudah.current = true
      onDicoba?.()
    }
  }, [otomatisSelesai, digeser, onDicoba])

  useEffect(() => {
    if (!putar) return
    if (putar.k >= n) {
      setDiputar((d) => (d.includes(putar.urutan) ? d : [...d, putar.urutan]))
      return
    }
    const id = window.setTimeout(() => setPutar((p) => (p ? { ...p, k: p.k + 1 } : p)), 500)
    return () => window.clearTimeout(id)
  }, [putar, n])

  const lewati = () => {
    setKeperluan(semuaKeperluan())
    setMati(new Set())
    setLangkah(null)
  }
  const mulai = (x: IdTebak) => {
    setTebak(x)
    if (bolehGerak()) setLangkah(0)
    else lewati()
  }
  const geser = (x: string, nyala: boolean) => {
    const m = new Set(mati)
    if (nyala) m.delete(x)
    else m.add(x)
    setMati(m)
    setDigeser(true)
    setPutar(null)
    setAriaPesan(isi(teks.ariaBebas, { n: lolosTanpa(m).length }))
  }
  const mainkan = (u: Urutan) => {
    setMati(new Set())
    setPutar({ urutan: u, k: bolehGerak() ? 0 : n })
  }

  const lolos = useMemo(() => {
    if (putar) {
      const tu = urutkan(t, URUTAN[putar.urutan])
      return duniaLolos(tu, tu.ucapan.slice(0, putar.k))
    }
    return lolosTanpa(mati)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [putar, mati, t])
  const kunciLolos = new Set(lolos.map((v) => t.tokoh.map((x) => (v[x] ? 'T' : 'F')).join('')))
  const bertahan = (v: Valuasi) => kunciLolos.has(t.tokoh.map((x) => (v[x] ? 'T' : 'F')).join(''))
  const jejakPutar = putar ? jejakSaring(urutkan(t, URUTAN[putar.urutan])).slice(0, putar.k + 1) : []
  const bungkamPapan = putar ? new Set(URUTAN[putar.urutan].slice(putar.k)) : mati

  return (
    <div data-peraga="bengkel" data-mode="sakelar" data-tahap={tebak === null ? 'tebak' : !otomatisSelesai ? 'periksa' : 'bebas'}>
      <Panggung
        label={teks.label}
        pemicu={teks.pemicu}
        tebakan={<TebakPilihan<IdTebak> opsi={teks.opsiTebakan as readonly { id: IdTebak; teks: string }[]} nilai={tebak} onPilih={mulai} />}
        hasil={
          tebak && otomatisSelesai ? (
            <HasilTebakan tepat={tebak === 'kevin'} judul={tebak === 'kevin' ? teks.tepat : teks.meleset}>
              {teks.umpanBalikTebakan[tebak]}
            </HasilTebakan>
          ) : undefined
        }
      >
        <div className="space-y-3">
          <div className={PAPAN_RAPAT}>
            <PapanPulau tekaTeki={t} lang={lang} topi={Object.fromEntries(t.tokoh.map((x) => [x, null]))} periksaLangsung={false} denyut={0} {...(ucapan ? { ucapan } : {})} bungkam={bungkamPapan} />
          </div>
          <ul className="space-y-1.5 [&_label]:min-h-11">
            {t.ucapan.map((u) => {
              const on = !mati.has(u.tokoh)
              const kep = keperluan[u.tokoh]
              return (
                <li key={u.tokoh} data-saklar-ucapan={u.tokoh} data-ucapan-status={on ? 'aktif' : 'mati'} {...(kep ? { 'data-keperluan': kep } : {})} className="flex flex-wrap items-center gap-2">
                  <Saklar nyala={on} onUbah={(v) => geser(u.tokoh, v)} label={isi(teks.saklar, { nama: namaTokoh(u.tokoh) })} nonaktif={!otomatisSelesai} />
                  {kep && (
                    <span
                      className={`rounded-full border-2 px-2 py-0.5 text-xs font-semibold ${
                        kep === 'perlu' ? 'border-emerald-600 text-emerald-800 dark:border-emerald-400 dark:text-emerald-200' : 'border-dashed border-amber-600 text-amber-800 dark:border-amber-400 dark:text-amber-200'
                      }`}
                    >
                      {kep === 'perlu' ? `● ${U.perlu}` : `○ ${U.berlebih}`}
                    </span>
                  )}
                </li>
              )
            })}
          </ul>
          {langkah !== null && (
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm text-slate-700 dark:text-slate-300">{teks.memeriksa}</p>
              <button type="button" data-aksi="lewati" onClick={lewati} className={TOMBOL_SEKUNDER}>
                {teks.lewati}
              </button>
            </div>
          )}
          {otomatisSelesai && <p className="text-sm text-slate-700 dark:text-slate-300">{teks.bebas}</p>}
          <KeranjangVonis n={lolos.length} lang={lang} />
          <RakPulau tokoh={t.tokoh} bertahan={bertahan} lang={lang} nyala />
          {otomatisSelesai && (
            <div data-tahap-urutan className="space-y-2 rounded-lg border border-slate-200 p-3 dark:border-slate-700">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">{teks.judulUrutan}</p>
              <div className="flex flex-wrap gap-2">
                {(['kevin', 'laras'] as const).map((u) => (
                  <button key={u} type="button" data-urutan={u} aria-pressed={putar?.urutan === u} onClick={() => mainkan(u)} className={TOMBOL_SEKUNDER}>
                    {u === 'kevin' ? teks.urutanKevin : teks.urutanLaras}
                  </button>
                ))}
              </div>
              {putar && (
                <p data-jejak={putar.k >= n ? jejakPutar.join(',') : ''} className="font-mono text-sm font-semibold text-slate-900 dark:text-white">
                  {isi(teks.jejak, { jejak: jejakPutar.join(' → ') })}
                </p>
              )}
              {diputar.length === 2 && (
                <p data-urutan-selesai className="rounded border border-indigo-200 bg-indigo-50 px-3 py-2 text-sm text-indigo-900 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-100">
                  {teks.urutanSelesai}
                </p>
              )}
            </div>
          )}
          <p className="sr-only" aria-live="polite">
            {ariaPesan}
          </p>
        </div>
      </Panggung>
    </div>
  )
}
