import { useEffect, useMemo, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import { TebakAngka } from '../../../inti/components/TebakAngka.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import type { Domain, Langkah } from '../../lib/kisi.js'
import { entriKisi } from '../../lib/teka-teki/index.js'
import { TOMBOL_SEKUNDER } from '../bersama/gaya.js'
import { isi } from '../bersama/teks.js'
import { KartuPetunjuk } from './KartuPetunjuk.js'
import { kunciSel, langkahTambahan, sisaSusunan, type IsiSel } from './kisi-bantu.js'
import { KisiSilang } from './KisiSilang.js'
import { namaP, TEKS_U3, teksLangkah } from './teks-u3.js'
import { useAntrian } from './useAntrian.js'

/**
 * Peraga #16 "Kisi Warung" (L-14), 05 #16. Sesudah tebakan, hanya P2 dan
 * P3 aktif. Setiap petunjuk yang diketuk melepas langkah langsung
 * tambahannya (`kisi.ts`, bukan ditulis tangan): silang mendarat satu per
 * satu (300 ms), baris/kolom yang tinggal satu berpendar dan dicentang.
 * Sesudah rantai P2+P3 selesai (7 sel), hasil tebakan tampil, onDicoba
 * dipanggil, dan P1/P4 aktif. Lengkap = keenam belas sel terisi.
 */
export interface TeksPeragaKisiWarung {
  readonly label: string
  readonly pemicu: string
  readonly tanya: string
  readonly opsiAngka: readonly number[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly jawab: number
  readonly petunjuk: readonly string[]
  readonly labelBenda: Readonly<Record<string, string>>
  readonly penghitung: string
  readonly terisi: string
  readonly ariaLepas: string
  readonly tepat: string
  readonly meleset: string
  readonly akhir: string
}

const AWAL = [1, 2]

export function PeragaKisiWarung({ teks, lang, onDicoba }: { readonly teks: TeksPeragaKisiWarung; readonly lang: Lang; readonly onDicoba: () => void }) {
  const T = TEKS_U3[lang]
  const k = useMemo(() => entriKisi('u3.warung').kisi, [])
  const label = (b: string) => teks.labelBenda[b] ?? b
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [dilepas, setDilepas] = useState<readonly number[]>([])
  const [domain, setDomain] = useState<Domain | undefined>(undefined)
  const [isiSel, setIsiSel] = useState<Readonly<Record<string, IsiSel>>>({})
  const [jejak, setJejak] = useState<readonly string[]>([])
  const [sorot, setSorot] = useState<{ baris?: string; kolom?: string }>({})
  const [pesan, setPesan] = useState('')
  const a = useAntrian<Langkah>(300, (l) => {
    setIsiSel((s) => ({ ...s, [kunciSel(l.orang, l.benda)]: l.aksi }))
    setJejak((j) => [...j, teksLangkah(lang, l, label)])
    setSorot(l.aksi === 'centang' ? (l.sebab.jenis === 'kolom' ? { kolom: l.benda } : { baris: l.orang }) : {})
  })

  const terisi = Object.values(isiSel).filter((x) => x !== 'kosong').length
  const total = k.orang.length * k.benda.length
  const awalSelesai = AWAL.every((i) => dilepas.includes(i)) && !a.sibuk
  const penuh = terisi === total && !a.sibuk
  const fase = tebakan === null ? 'tebak' : penuh ? 'selesai' : awalSelesai ? 'lanjut' : 'awal'

  useEffect(() => {
    if (!a.sibuk) setSorot({})
  }, [a.sibuk])
  useEffect(() => {
    if (awalSelesai) onDicoba()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- cukup sekali
  }, [awalSelesai])

  const lepas = (i: number) => {
    const h = langkahTambahan(k, dilepas, i, domain)
    setDilepas([...dilepas, i])
    setDomain(h.domain)
    a.tambah(h.langkah)
    setPesan(`${isi(teks.ariaLepas, { p: namaP(i) })} ${h.langkah.map((l) => teksLangkah(lang, l, label)).join(' ')}`)
  }

  const status = (i: number) => (dilepas.includes(i) ? 'dilepas' : tebakan === null || a.sibuk ? 'biasa' : AWAL.includes(i) || awalSelesai ? 'siap' : 'nanti')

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
      kontrol={
        a.manual && a.sibuk ? (
          <button type="button" data-aksi="langkah" onClick={a.berikut} className={TOMBOL_SEKUNDER}>
            {T.langkahBerikut}
          </button>
        ) : undefined
      }
      hasil={
        awalSelesai && tebakan !== null ? (
          <div className="space-y-2">
            <HasilTebakan tepat={tebakan === teks.jawab} judul={tebakan === teks.jawab ? teks.tepat : teks.meleset}>
              {teks.umpanBalikTebakan[String(tebakan)] ?? ''}
            </HasilTebakan>
            {penuh && (
              <p data-akhir className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-900 dark:bg-emerald-900/20 dark:text-emerald-100">
                {teks.akhir}
              </p>
            )}
          </div>
        ) : undefined
      }
    >
      <div data-peraga="kisi-silang" data-fase={fase} data-terisi={terisi} data-sisa={sisaSusunan(k, dilepas).length} className="space-y-3">
        <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-slate-700 dark:text-slate-300">
          <span data-penghitung>{isi(teks.penghitung, { n: sisaSusunan(k, dilepas).length })}</span>
          <span>{isi(teks.terisi, { n: terisi })}</span>
        </div>
        <KisiSilang orang={k.orang} benda={k.benda} label={label} isiSel={isiSel} lang={lang} sorotBaris={sorot.baris ?? null} sorotKolom={sorot.kolom ?? null} />
        <div className="grid gap-1.5">
          {k.petunjuk.map((_, i) => (
            <KartuPetunjuk key={i} indeks={i} teks={teks.petunjuk[i] ?? ''} status={status(i)} lang={lang} onKetuk={() => lepas(i)} />
          ))}
        </div>
        {jejak.length > 0 && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">{T.jejak}</p>
            <ol data-jejak className="mt-1 list-decimal space-y-0.5 pl-5 text-xs text-slate-700 dark:text-slate-300">
              {jejak.map((j, i) => (
                <li key={i}>{j}</li>
              ))}
            </ol>
          </div>
        )}
        <p className="sr-only" aria-live="polite">
          {pesan}
        </p>
      </div>
    </PanggungPeraga>
  )
}
