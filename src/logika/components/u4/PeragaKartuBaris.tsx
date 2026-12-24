import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../../inti/components/TebakPilihan.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import type { Valuasi } from '../../lib/formula.js'
import { ucapanCocok } from '../../lib/pulau.js'
import { ruangPulau } from '../../lib/ruang-dunia.js'
import { cariTekaTeki } from '../../lib/teka-teki/index.js'
import { namaTokoh } from '../../lib/tokoh.js'
import { TOMBOL } from '../bersama/gaya.js'
import { bolehGerak } from '../bersama/gerak.js'
import { IsiKartuPulau } from '../bersama/KartuPulau.js'
import { PapanPulau } from '../bersama/PapanPulau.js'
import { isi, tulisDunia, type ParafrasaUcapan } from '../bersama/teks.js'
import type { Topi } from '../bersama/Tokoh.js'
import { TabelDunia, type KolomTabel } from './TabelDunia.js'

/**
 * Peraga #22 "Kartu Menjadi Baris" (05 #22): L-03 → L-17.
 *
 *   1. Tebak dulu baris yang bertahan (tombol Susun terkunci).
 *   2. Susun: delapan kartu meluncur (FLIP, ≤1 detik, jeda 60 ms) menjadi
 *      delapan baris tabel. Nomor kartu menjadi nomor baris.
 *   3. Ketuk kepala kolom ucapan: kolom terisi ✓/✗ dari atas ke bawah
 *      (80 ms per baris); baris ber-✗ meredup (jatuh, L4).
 *   4. Sesudah tiga kolom: kolom "bertahan?" terisi sendiri, baris 4
 *      disorot, caping papan terpasang, banner nama (L1) muncul.
 * onDicoba dipanggil di langkah 4 (prosa sesudah peraga menyebut nama
 * yang baru muncul di banner).
 */
export interface TeksKartuBaris {
  readonly label: string
  readonly tebakTanya: string
  readonly opsiTebakan: readonly { readonly id: string; readonly teks: string }[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly tepat: string
  readonly meleset: string
  readonly dariLima: string
  readonly pemicu: string
  readonly tombolSusun: string
  readonly ketukKolom: string
  readonly kolomUcapan: string
  readonly kolomBertahan: string
  readonly bertahan: string
  readonly jatuh: string
  readonly labelTabel: string
  readonly labelKartu: string
  readonly ariaBaris: string
  readonly ariaKolom: string
  readonly ariaSelesai: string
  readonly namaBanner: string
  readonly badanBanner: string
  readonly dan: string
}

type Fase = 'tebak' | 'kartu' | 'baris' | 'kolom' | 'selesai'

const JEDA_BARIS = 80
const JEDA_KARTU = 60

/** "3, 4, 5 dan 6" */
const daftar = (xs: readonly number[], dan: string): string => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} ${dan} ${xs[xs.length - 1]}`)

export function PeragaKartuBaris({ teks, ucapan, lang, onDicoba }: { readonly teks: TeksKartuBaris; readonly ucapan?: ParafrasaUcapan; readonly lang: Lang; readonly onDicoba?: () => void }) {
  const t = useMemo(() => cariTekaTeki('u1.cici-dodi-euis'), [])
  const ruang = useMemo(() => ruangPulau(t.tokoh), [t])
  const dunia = useMemo(() => ruang.semua(), [ruang])
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [fase, setFase] = useState<Fase>('tebak')
  const [terisi, setTerisi] = useState<readonly string[]>([])
  const [selesai, setSelesai] = useState(false)
  const [aria, setAria] = useState('')

  const kartuRef = useRef(new Map<string, HTMLElement>())
  const barisRef = useRef(new Map<string, HTMLElement>())
  const posLama = useRef<Map<string, DOMRect> | null>(null)

  const susun = () => {
    const m = new Map<string, DOMRect>()
    for (const [k, el] of kartuRef.current) m.set(k, el.getBoundingClientRect())
    posLama.current = m
    setFase('baris')
    setAria(teks.ariaBaris)
  }

  // FLIP: setiap baris mulai dari posisi kartunya, lalu meluncur ke tempatnya
  useLayoutEffect(() => {
    const lama = posLama.current
    if (fase !== 'baris' || !lama) return
    posLama.current = null
    if (!bolehGerak()) return
    dunia.forEach((v, i) => {
      const k = ruang.kunci(v)
      const el = barisRef.current.get(k)
      const a = lama.get(k)
      if (!el || !a || typeof el.animate !== 'function') return
      const b = el.getBoundingClientRect()
      el.animate(
        [
          { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px)`, opacity: 0.6 },
          { transform: 'translate(0, 0)', opacity: 1 },
        ],
        { duration: 520, delay: i * JEDA_KARTU, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' },
      )
    })
  }, [fase, dunia, ruang])

  const cocok = (tokoh: string, v: Valuasi) => {
    const u = t.ucapan.find((x) => x.tokoh === tokoh)
    return u ? ucapanCocok(u, v) : true
  }

  const isiKolom = (tokoh: string) => {
    if (terisi.includes(tokoh)) return
    const baru = [...terisi, tokoh]
    setTerisi(baru)
    setFase('kolom')
    const baris = dunia.flatMap((v, i) => (cocok(tokoh, v) ? [i + 1] : []))
    setAria(isi(teks.ariaKolom, { nama: namaTokoh(tokoh), baris: daftar(baris, teks.dan) }))
  }

  const semuaTerisi = terisi.length === t.ucapan.length
  const bertahan = (v: Valuasi) => t.ucapan.every((u) => ucapanCocok(u, v))
  const iSolusi = dunia.findIndex(bertahan)

  // kolom "bertahan?" terisi sendiri sesudah kolom terakhir selesai bergerak
  useEffect(() => {
    if (!semuaTerisi || selesai) return
    const id = window.setTimeout(
      () => {
        setSelesai(true)
        setFase('selesai')
        const v = dunia[iSolusi]
        setAria(isi(teks.ariaSelesai, { baris: iSolusi + 1, dunia: v ? tulisDunia(lang, t.tokoh, v) : '' }))
      },
      bolehGerak() ? dunia.length * JEDA_BARIS + 450 : 0,
    )
    return () => window.clearTimeout(id)
  }, [semuaTerisi, selesai, dunia, iSolusi, teks, lang, t])

  useEffect(() => {
    if (selesai) onDicoba?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- cukup sekali
  }, [selesai])

  const solusi = dunia[iSolusi]
  const topi: Record<string, Topi> = Object.fromEntries(t.tokoh.map((x) => [x, selesai && solusi ? (solusi[x] ?? null) : null]))

  const kolom: KolomTabel[] = [
    ...t.ucapan.map(
      (u): KolomTabel => ({
        id: u.tokoh,
        judul: (
          <span className="flex flex-col items-center gap-0.5">
            <svg aria-hidden="true" viewBox="0 0 20 16" className="h-3 w-4">
              <path d="M2 2h16v9H8l-4 3v-3H2z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
            <span>{isi(teks.kolomUcapan, { nama: namaTokoh(u.tokoh) })}</span>
          </span>
        ),
        labelJudul: isi(teks.kolomUcapan, { nama: namaTokoh(u.tokoh) }),
        sel: (v) => ({ ya: ucapanCocok(u, v) }),
        terisi: terisi.includes(u.tokoh),
        onKetuk: () => isiKolom(u.tokoh),
      }),
    ),
    {
      id: 'bertahan',
      judul: teks.kolomBertahan,
      labelJudul: teks.kolomBertahan,
      sel: (v) => ({ ya: bertahan(v) }),
      terisi: selesai,
      labelYa: teks.bertahan,
      labelTidak: teks.jatuh,
      tebal: true,
    },
  ]

  const redup = (v: Valuasi) => terisi.some((x) => !cocok(x, v))

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.tebakTanya}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={(x) => (setTebakan(x), setFase('kartu'))} />}
      kontrol={
        fase === 'tebak' || fase === 'kartu' ? (
          <button type="button" data-aksi="susun" onClick={susun} disabled={fase === 'tebak'} className={TOMBOL}>
            {teks.tombolSusun}
          </button>
        ) : !semuaTerisi ? (
          <p className="text-sm text-slate-700 dark:text-slate-300">{teks.ketukKolom}</p>
        ) : undefined
      }
      hasil={
        <>
          <p className="sr-only" data-aria-ringkas>
            {aria}
          </p>
          {selesai && tebakan && (
            <div className="space-y-3">
              <div data-banner-nama className="rounded-lg border-2 border-indigo-300 bg-white px-3 py-2 dark:border-indigo-700 dark:bg-slate-900">
                <p className="font-semibold text-indigo-900 dark:text-indigo-100">{teks.namaBanner}</p>
                <p className="text-sm text-slate-700 dark:text-slate-300">{teks.badanBanner}</p>
              </div>
              <HasilTebakan tepat={tebakan === String(iSolusi + 1)} judul={tebakan === String(iSolusi + 1) ? teks.tepat : teks.meleset}>
                {teks.umpanBalikTebakan[tebakan] ?? ''}
              </HasilTebakan>
            </div>
          )}
        </>
      }
    >
      <div data-peraga="kartu-jadi-baris" data-fase={fase} className="space-y-3">
        <div>
          <PapanPulau tekaTeki={t} lang={lang} topi={topi} periksaLangsung={selesai} denyut={selesai ? 1 : 0} {...(ucapan ? { ucapan } : {})} />
          <p className="mt-1 text-center text-xs text-slate-500 dark:text-slate-400">{teks.dariLima}</p>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-400">{teks.pemicu}</p>
        {fase === 'tebak' || fase === 'kartu' ? (
          <div className="grid grid-cols-2 gap-1.5" role="list">
            {dunia.map((v, i) => {
              const k = ruang.kunci(v)
              return (
                <div
                  key={k}
                  role="listitem"
                  ref={(el) => {
                    if (el) kartuRef.current.set(k, el)
                    else kartuRef.current.delete(k)
                  }}
                  data-baris={i + 1}
                  data-dunia={k}
                  aria-label={isi(teks.labelKartu, { n: i + 1, isi: tulisDunia(lang, t.tokoh, v) })}
                  className="relative flex justify-center rounded-lg border-2 border-slate-300 bg-white px-1 pb-1 pt-3 dark:border-slate-600 dark:bg-slate-900"
                >
                  <span aria-hidden="true" className="absolute left-1.5 top-0.5 text-[10px] font-bold tabular-nums text-slate-500 dark:text-slate-400">
                    {i + 1}
                  </span>
                  <IsiKartuPulau tokoh={t.tokoh} v={v} ukuran="penuh" lang={lang} />
                </div>
              )
            })}
          </div>
        ) : (
          <TabelDunia
            dunia={dunia}
            atom={t.tokoh}
            lang={lang}
            kolom={kolom}
            kunci={ruang.kunci}
            label={teks.labelTabel}
            jeda={JEDA_BARIS}
            keadaanBaris={(v) => (selesai && bertahan(v) ? 'sorot' : redup(v) ? 'redup' : 'biasa')}
            dataBaris={(v) => (selesai ? { 'data-bertahan': bertahan(v) ? 'ya' : 'tidak' } : {})}
            refBaris={(k, el) => {
              if (el) barisRef.current.set(k, el)
              else barisRef.current.delete(k)
            }}
          />
        )}
      </div>
    </PanggungPeraga>
  )
}
