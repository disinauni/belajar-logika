import { useEffect, useMemo, useRef, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { Saklar } from '../../../inti/components/Saklar.js'
import { TebakPilihan } from '../../../inti/components/TebakPilihan.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import type { Valuasi } from '../../lib/formula.js'
import { kalimat } from '../../lib/kalimat.js'
import { duniaLolos, type TekaTeki } from '../../lib/pulau.js'
import { cariTekaTeki } from '../../lib/teka-teki/index.js'
import { TOMBOL } from '../bersama/gaya.js'
import { PapanPulau } from '../bersama/PapanPulau.js'
import { isi, type ParafrasaUcapan } from '../bersama/teks.js'
import { KeranjangVonis } from './KeranjangVonis.js'
import { Panggung, PAPAN_RAPAT } from './Panggung.js'
import { RakPulau } from './RakPulau.js'
import { labelVonis, vonisDari } from './teks.js'

/**
 * L-21 BengkelTekaTeki mode `tambal` (#31, 06 #31). Hana–Ivan bocor (2 dari
 * 4, boleh tampil: keadaan soal, bukan jawaban). "Datangkan Joko" →
 * setiap kartu membelah (8, 4 bertahan). Tebakan A–D dikunci, lalu kartu
 * pilihan diserahkan otomatis ke Joko dan rak menyaring. Keempat calon
 * bisa dicoba bebas (mengganti = kembalikan dulu, lalu saring lagi).
 * Sesudah keempatnya dicoba: sakelar "Matikan ucapan Hana" (aktif hanya
 * saat C terpasang). onDicoba: keempat calon pernah diserahkan.
 */
type Huruf = 'a' | 'b' | 'c' | 'd'
const HURUF: readonly Huruf[] = ['a', 'b', 'c', 'd']

export interface TeksBengkelTambal {
  readonly label: string
  readonly pemicu: string
  readonly datangkan: string
  readonly opsiTebakan: readonly { readonly id: string; readonly teks: string }[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly tepat: string
  readonly meleset: string
  readonly calon: string
  readonly serahkan: string
  readonly aria: string
  readonly matikanHana: string
  readonly hanaMati: string
  readonly coba: string
}

export function BengkelTambal({ teks, ucapan, lang, onDicoba }: { readonly teks: TeksBengkelTambal; readonly ucapan?: ParafrasaUcapan; readonly lang: Lang; readonly onDicoba?: () => void }) {
  const awal = useMemo(() => cariTekaTeki('u5.hana-ivan'), [])
  const denganJoko = useMemo(() => cariTekaTeki('u5.hana-ivan-joko'), [])
  const calon = useMemo(() => Object.fromEntries(HURUF.map((h) => [h, cariTekaTeki(`u5.hana-ivan-joko-${h}`)])) as Record<Huruf, TekaTeki>, [])
  const [datang, setDatang] = useState(false)
  const [tebak, setTebak] = useState<Huruf | null>(null)
  const [pasang, setPasang] = useState<Huruf | null>(null)
  const [dicoba, setDicoba] = useState<readonly Huruf[]>([])
  const [hanaMati, setHanaMati] = useState(false)
  const [denyut, setDenyut] = useState(0)
  const sudah = useRef(false)

  const serahkan = (h: Huruf) => {
    setPasang(h)
    setHanaMati(false)
    setDenyut((d) => d + 1)
    setDicoba((d) => (d.includes(h) ? d : [...d, h]))
  }

  useEffect(() => {
    if (dicoba.length === HURUF.length && !sudah.current) {
      sudah.current = true
      onDicoba?.()
    }
  }, [dicoba, onDicoba])

  const aktif: TekaTeki = !datang ? awal : pasang ? calon[pasang] : denganJoko
  const diperiksa: TekaTeki = hanaMati ? { ...aktif, id: `${aktif.id}#tanpa-hana`, ucapan: aktif.ucapan.filter((u) => u.tokoh !== 'hana') } : aktif
  const lolos = useMemo(() => duniaLolos(diperiksa), [diperiksa])
  const kunciLolos = new Set(lolos.map((v) => aktif.tokoh.map((x) => (v[x] ? 'T' : 'F')).join('')))
  const bertahan = (v: Valuasi) => kunciLolos.has(aktif.tokoh.map((x) => (v[x] ? 'T' : 'F')).join(''))
  const kalimatCalon = (h: Huruf) => {
    const u = calon[h].ucapan.find((x) => x.tokoh === 'joko')
    return u ? kalimat(u.isi, { tokoh: calon[h].tokoh, pengucap: 'joko' }, lang) : ''
  }
  const semuaDicoba = dicoba.length === HURUF.length

  return (
    <div data-peraga="bengkel" data-mode="tambal">
      <Panggung
        label={teks.label}
        pemicu={teks.pemicu}
        tebakan={
          datang ? (
            <TebakPilihan<Huruf>
              opsi={teks.opsiTebakan as readonly { id: Huruf; teks: string }[]}
              nilai={tebak}
              onPilih={(h) => {
                setTebak(h)
                serahkan(h)
              }}
            />
          ) : undefined
        }
        kontrol={
          !datang ? (
            <button type="button" data-aksi="datangkan" onClick={() => setDatang(true)} className={TOMBOL}>
              {teks.datangkan}
            </button>
          ) : undefined
        }
        hasil={
          tebak ? (
            <HasilTebakan tepat={tebak === 'c'} judul={tebak === 'c' ? teks.tepat : teks.meleset}>
              {teks.umpanBalikTebakan[tebak]}
            </HasilTebakan>
          ) : undefined
        }
      >
        <div className="space-y-3">
          <div className={PAPAN_RAPAT}>
            <PapanPulau
              tekaTeki={aktif}
              lang={lang}
              topi={Object.fromEntries(aktif.tokoh.map((x) => [x, null]))}
              periksaLangsung={false}
              denyut={denyut}
              {...(ucapan ? { ucapan } : {})}
              {...(hanaMati ? { bungkam: new Set(['hana']) } : {})}
            />
          </div>
          <KeranjangVonis n={lolos.length} lang={lang} />
          <div key={datang ? 'tiga' : 'dua'} className="origin-top transition duration-500 starting:scale-y-50 starting:opacity-0 motion-reduce:transition-none">
            <RakPulau tokoh={aktif.tokoh} bertahan={bertahan} lang={lang} nyala />
          </div>
          <p className="sr-only" aria-live="polite">
            {pasang ? isi(teks.aria, { kalimat: kalimatCalon(pasang), n: lolos.length, keranjang: labelVonis(lang, vonisDari(lolos.length)) }) : ''}
          </p>
          {datang && (
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">{teks.calon}</p>
              {tebak && !semuaDicoba && <p className="text-sm text-slate-700 dark:text-slate-300">{teks.coba}</p>}
              <div className="grid gap-1.5 sm:grid-cols-2">
                {HURUF.map((h) => (
                  <button
                    key={h}
                    type="button"
                    data-calon={h}
                    data-dicoba={dicoba.includes(h) ? 'ya' : 'belum'}
                    aria-pressed={pasang === h}
                    aria-label={`${isi(teks.serahkan, { huruf: h.toUpperCase() })}: ${kalimatCalon(h)}`}
                    disabled={tebak === null}
                    onClick={() => serahkan(h)}
                    className={`flex min-h-11 items-center gap-2 rounded-xl border-2 px-3 py-2 text-left text-sm transition motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-60 ${
                      pasang === h ? 'border-indigo-600 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-950' : 'border-slate-300 bg-white hover:border-indigo-400 dark:border-slate-600 dark:bg-slate-900'
                    }`}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">{h.toUpperCase()}</span>
                    <span className="flex-1 text-slate-900 dark:text-slate-100">“{kalimatCalon(h)}”</span>
                    {dicoba.includes(h) && <span aria-hidden="true" className="text-xs text-slate-500 dark:text-slate-400">✓</span>}
                  </button>
                ))}
              </div>
            </div>
          )}
          {semuaDicoba && (
            <div data-tahap2 className="space-y-2">
              <Saklar nyala={hanaMati} onUbah={setHanaMati} label={teks.matikanHana} nonaktif={pasang !== 'c'} />
              {hanaMati && pasang === 'c' && (
                <p data-hana-mati className="rounded border border-indigo-200 bg-indigo-50 px-3 py-2 text-sm text-indigo-900 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-100">
                  {teks.hanaMati}
                </p>
              )}
            </div>
          )}
        </div>
      </Panggung>
    </div>
  )
}
