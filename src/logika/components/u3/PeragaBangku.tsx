import { useEffect, useMemo, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import { TebakAngka } from '../../../inti/components/TebakAngka.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { entriKisi } from '../../lib/teka-teki/index.js'
import { namaTokoh } from '../../lib/tokoh.js'
import { isi } from '../bersama/teks.js'
import { BangkuDeret } from './BangkuDeret.js'
import { KartuPetunjuk } from './KartuPetunjuk.js'
import { sisaSusunan, type SusunanSebagian } from './kisi-bantu.js'
import { namaP } from './teks-u3.js'

/**
 * Peraga #17 "Bangku Berderet" (L-15 + panel pasangan), 05 #17. Panel
 * pasangan menampilkan pasangan (kursi Mei, kursi Bayu) yang cocok dengan
 * semua petunjuk yang sudah dilepas (dihitung dari ruang permutasi, bukan
 * ditulis tangan). Saat P1 (Mei–Yasmin) diketuk, panel beralih ke pasangan
 * Mei–Yasmin selama 1,5 detik. Orang hanya duduk bila kursinya sudah pasti
 * di semua susunan yang tersisa.
 */
export interface TeksPeragaBangku {
  readonly label: string
  readonly pemicu: string
  readonly tanya: string
  readonly opsiAngka: readonly number[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly jawab: number
  readonly petunjuk: readonly string[]
  readonly judulPanel: string
  readonly penghitung: string
  readonly ariaLepas: string
  readonly dan: string
  readonly tepat: string
  readonly meleset: string
}

const PANEL: readonly [string, string] = ['mei', 'bayu']
const PANEL_P1: readonly [string, string] = ['mei', 'yasmin']

export function PeragaBangku({ teks, lang, onDicoba }: { readonly teks: TeksPeragaBangku; readonly lang: Lang; readonly onDicoba: () => void }) {
  const k = useMemo(() => entriKisi('u3.bangku').kisi, [])
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [dilepas, setDilepas] = useState<readonly number[]>([])
  const [panel, setPanel] = useState<readonly [string, string]>(PANEL)
  const [pesan, setPesan] = useState('')
  const sisa = useMemo(() => sisaSusunan(k, dilepas), [k, dilepas])
  const kursi = k.benda
  const hidup = (x: string, y: string, a: string, b: string) => sisa.some((w) => w[x] === a && w[y] === b)
  const duduk: SusunanSebagian = Object.fromEntries(k.orang.flatMap((o) => (sisa.length > 0 && sisa.every((w) => w[o] === sisa[0]?.[o]) ? [[o, sisa[0]?.[o]]] : [])))
  const pasanganHidup = (pn: readonly [string, string]) => kursi.flatMap((a) => kursi.filter((b) => b !== a && hidup(pn[0], pn[1], a, b)).map((b) => `${a}-${b}`))
  const fase = tebakan === null ? 'tebak' : dilepas.length === k.petunjuk.length ? 'selesai' : 'main'

  useEffect(() => {
    if (panel === PANEL) return
    const id = window.setTimeout(() => setPanel(PANEL), 1500)
    return () => window.clearTimeout(id)
  }, [panel])

  const lepas = (i: number) => {
    const baru = [...dilepas, i]
    setDilepas(baru)
    if (dilepas.length === 0) onDicoba()
    const p = k.petunjuk[i]
    const pn = p && p.jenis === 'tidakBersebelahan' ? PANEL_P1 : PANEL
    setPanel(pn)
    const s = sisaSusunan(k, baru)
    const pas = kursi.flatMap((a) => kursi.filter((b) => b !== a && s.some((w) => w[pn[0]] === a && w[pn[1]] === b)).map((b) => `${a} ${teks.dan} ${b}`))
    setPesan(isi(teks.ariaLepas, { p: namaP(i), a: namaTokoh(pn[0]), b: namaTokoh(pn[1]), daftar: pas.join(', '), n: s.length }))
  }

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={
        <div data-tebakan-peraga>
          <p className="mb-2 text-sm text-slate-800 dark:text-slate-200">{teks.tanya}</p>
          <TebakAngka opsi={teks.opsiAngka} nilai={tebakan} onPilih={setTebakan} lang={lang} />
        </div>
      }
      hasil={
        tebakan !== null && dilepas.includes(2) ? (
          <HasilTebakan tepat={tebakan === teks.jawab} judul={tebakan === teks.jawab ? teks.tepat : teks.meleset}>
            {teks.umpanBalikTebakan[String(tebakan)] ?? ''}
          </HasilTebakan>
        ) : undefined
      }
    >
      <div data-peraga="bangku-deret" data-fase={fase} data-sisa={sisa.length} className="space-y-3">
        <BangkuDeret orang={k.orang} kursi={kursi} susunan={duduk} lang={lang} />
        <div className="flex flex-wrap items-start gap-3">
          <div data-panel-pasangan={panel.join('-')}>
            <p className="mb-1 text-xs font-semibold text-slate-700 dark:text-slate-300">{isi(teks.judulPanel, { a: namaTokoh(panel[0]), b: namaTokoh(panel[1]) })}</p>
            <div className="grid gap-0.5" style={{ gridTemplateColumns: `1.25rem repeat(${kursi.length}, 1.75rem)` }} role="img" aria-label={pasanganHidup(panel).join(', ')}>
              <span className="text-[10px] text-slate-500">↓→</span>
              {kursi.map((b) => (
                <span key={b} className="text-center text-[10px] font-semibold text-slate-600 dark:text-slate-400">
                  {b}
                </span>
              ))}
              {kursi.flatMap((a) => [
                <span key={`l${a}`} className="self-center text-center text-[10px] font-semibold text-slate-600 dark:text-slate-400">
                  {a}
                </span>,
                ...kursi.map((b) => {
                  if (a === b) return <span key={`${a}-${b}`} className="h-7 rounded bg-slate-200 dark:bg-slate-800" />
                  const h = hidup(panel[0], panel[1], a, b)
                  return (
                    <span
                      key={`${a}-${b}`}
                      data-pasangan={`${a}-${b}`}
                      data-hidup={h ? 'ya' : 'tidak'}
                      className={`flex h-7 items-center justify-center rounded border text-xs font-bold transition-all duration-500 motion-reduce:transition-none ${
                        h ? 'border-amber-500 bg-amber-100 text-amber-900 dark:border-amber-400 dark:bg-amber-900/40 dark:text-amber-100' : 'scale-75 border-dashed border-slate-300 text-slate-400 opacity-40 dark:border-slate-700'
                      }`}
                    >
                      {h ? '●' : '·'}
                    </span>
                  )
                }),
              ])}
            </div>
          </div>
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200" data-penghitung>
            {isi(teks.penghitung, { n: sisa.length })}
          </p>
        </div>
        <div className="grid gap-1.5">
          {k.petunjuk.map((_, i) => (
            <KartuPetunjuk key={i} indeks={i} teks={teks.petunjuk[i] ?? ''} status={dilepas.includes(i) ? 'dilepas' : tebakan === null ? 'biasa' : 'siap'} lang={lang} onKetuk={() => lepas(i)} />
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {pesan}
        </p>
      </div>
    </PanggungPeraga>
  )
}
