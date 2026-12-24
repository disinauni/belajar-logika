import { useEffect, useMemo, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../../inti/components/TebakPilihan.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { langkahLangsung, memenuhi } from '../../lib/kisi.js'
import { ruangKisi } from '../../lib/kisi.js'
import type { Penempatan } from '../../lib/ruang-dunia.js'
import { entriKisi } from '../../lib/teka-teki/index.js'
import { namaTokoh } from '../../lib/tokoh.js'
import { TOMBOL } from '../bersama/gaya.js'
import { bolehGerak } from '../bersama/gerak.js'
import { RakDunia, type KeadaanKartu } from '../bersama/RakDunia.js'
import { isi } from '../bersama/teks.js'
import { IkonBenda } from './gambar.js'
import { KartuPetunjuk } from './KartuPetunjuk.js'
import { petunjukDilanggar, type SusunanSebagian } from './kisi-bantu.js'
import { MejaAngkringan } from './MejaAngkringan.js'
import { namaP, teksSebab } from './teks-u3.js'

/**
 * Peraga #15 "Meja Angkringan" (L-13 + rak kartu mini L-10), 05 #15.
 *
 *   tebak  → tebakan Zahra dikunci dulu; gelas terkunci.
 *   main   → pindahkan gelas; petunjuk yang dilanggar menyala (L12,
 *            umpan balik langsung disengaja di peraga). onDicoba saat
 *            ketiga gelas pertama kali lengkap.
 *   semua  → enam kartu susunan; Lepaskan P1/P2 menjatuhkan kartu.
 *   selesai→ gelas meluncur ulang dalam urutan deduksi langkah langsung.
 */
export interface TeksPeragaAngkringan {
  readonly label: string
  readonly pemicu: string
  readonly tanya: string
  readonly opsiTebakan: readonly { readonly id: string; readonly teks: string }[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly jawab: string
  readonly petunjuk: readonly string[]
  readonly labelBenda: Readonly<Record<string, string>>
  readonly penghitung: string
  readonly lolos: string
  readonly dilanggar: string
  readonly tombolLihat: string
  readonly judulRak: string
  readonly sisa: string
  readonly ariaLepas: string
  readonly tepat: string
  readonly meleset: string
  readonly akhir: string
}

type Fase = 'tebak' | 'main' | 'semua' | 'selesai'

export function PeragaAngkringan({ teks, lang, onDicoba }: { readonly teks: TeksPeragaAngkringan; readonly lang: Lang; readonly onDicoba: () => void }) {
  const k = useMemo(() => entriKisi('u3.angkringan').kisi, [])
  const ruang = useMemo(() => ruangKisi(k), [k])
  const semua = useMemo(() => ruang.semua(), [ruang])
  const label = (b: string) => teks.labelBenda[b] ?? b
  const [fase, setFase] = useState<Fase>('tebak')
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [susunan, setSusunan] = useState<SusunanSebagian>({})
  const [dicoba, setDicoba] = useState<ReadonlySet<string>>(new Set())
  const [ketemu, setKetemu] = useState(false)
  const [dilepas, setDilepas] = useState<readonly number[]>([])
  const [replay, setReplay] = useState(0)
  const [pesan, setPesan] = useState('')

  const langkah = useMemo(() => langkahLangsung(k).langkah.filter((l) => l.aksi === 'centang'), [k])
  const lengkap = k.orang.every((o) => susunan[o] !== undefined)
  const langgar = fase === 'tebak' ? [] : petunjukDilanggar(k, susunan)
  const lolosSemua = (w: Penempatan) => dilepas.every((i) => memenuhi(w, k.petunjuk[i] as (typeof k.petunjuk)[number], k))
  const sisa = semua.filter(lolosSemua).length

  const ubah = (s: SusunanSebagian, aksi: string) => {
    setSusunan(s)
    const lgr = petunjukDilanggar(k, s)
    const penuh = k.orang.every((o) => s[o] !== undefined)
    if (penuh) {
      const kunci = k.orang.map((o) => s[o]).join('|')
      setDicoba((d) => (d.has(kunci) ? d : new Set([...d, kunci])))
      if (lgr.length === 0) setKetemu(true)
    }
    setPesan(`${aksi} ${lgr.length ? lgr.map((i) => isi(teks.dilanggar, { p: namaP(i) })).join(' ') : penuh ? teks.lolos : ''}`.trim())
  }

  // onDicoba: ketiga gelas pertama kali lengkap
  useEffect(() => {
    if (dicoba.size === 1) onDicoba()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- cukup sekali
  }, [dicoba.size === 1])

  const lepas = (i: number) => {
    const baru = [...dilepas, i]
    setDilepas(baru)
    const n = semua.filter((w) => baru.every((j) => memenuhi(w, k.petunjuk[j] as (typeof k.petunjuk)[number], k))).length
    setPesan(isi(teks.ariaLepas, { p: namaP(i), n, m: semua.length }))
    if (n === 1) {
      setSusunan({})
      setReplay(0)
      setFase('selesai')
    }
  }

  // replay deduksi: satu langkah per 400 ms (reduced-motion: langsung semua)
  useEffect(() => {
    if (fase !== 'selesai' || replay >= langkah.length) return
    const id = window.setTimeout(() => setReplay(bolehGerak() ? replay + 1 : langkah.length), bolehGerak() ? 600 : 0)
    return () => window.clearTimeout(id)
  }, [fase, replay, langkah.length])
  const susunanReplay: SusunanSebagian = Object.fromEntries(langkah.slice(0, replay).map((l) => [l.orang, l.benda]))
  const sebabReplay = Object.fromEntries(langkah.slice(0, replay).map((l) => [l.orang, teksSebab(lang, l.sebab, label)]))
  const replaySelesai = fase === 'selesai' && replay >= langkah.length

  const keadaan = (w: Penempatan): KeadaanKartu => (lolosSemua(w) ? (sisa === 1 ? 'nyala' : 'berdiri') : 'jatuh')

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={
        <div data-tebakan-peraga>
          <p className="mb-2 text-sm text-slate-800 dark:text-slate-200">{teks.tanya}</p>
          <TebakPilihan
            opsi={teks.opsiTebakan}
            nilai={tebakan}
            onPilih={(x) => {
              setTebakan(x)
              setFase('main')
            }}
          />
        </div>
      }
      kontrol={
        fase === 'main' && ketemu ? (
          <button type="button" data-aksi="lihat-semua" onClick={() => setFase('semua')} className={TOMBOL}>
            {teks.tombolLihat}
          </button>
        ) : undefined
      }
      hasil={
        fase === 'semua' || fase === 'selesai' ? (
          <div className="space-y-3">
            <div data-rak-susunan data-sisa={sisa}>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">{teks.judulRak}</p>
              <p className="mb-2 text-sm text-slate-700 dark:text-slate-300" data-penghitung-sisa>
                {isi(teks.sisa, { n: sisa, m: semua.length })}
              </p>
              <RakDunia
                dunia={semua}
                kunci={ruang.kunci}
                keadaan={keadaan}
                tampilan="penuh"
                isiKartu={(w) => (
                  <span className="flex gap-0.5">
                    {k.orang.map((o) => (
                      <IkonBenda key={o} id={w[o] as string} ukuran={20} />
                    ))}
                  </span>
                )}
                labelKartu={(w) => `${k.orang.map((o) => `${namaTokoh(o)} ${label(w[o] as string)}`).join(', ')}. ${keadaan(w) === 'jatuh' ? '✗' : '✓'}`}
              />
              <div className="mt-2 grid gap-1.5">
                {k.petunjuk.map((_, i) => (
                  <KartuPetunjuk key={i} indeks={i} teks={teks.petunjuk[i] ?? ''} status={dilepas.includes(i) ? 'dilepas' : 'siap'} lang={lang} onKetuk={() => lepas(i)} nonaktif={fase !== 'semua'} />
                ))}
              </div>
            </div>
            {replaySelesai && tebakan && (
              <HasilTebakan tepat={tebakan === teks.jawab} judul={tebakan === teks.jawab ? teks.tepat : teks.meleset}>
                {(teks.umpanBalikTebakan[tebakan] ?? '') + ' ' + teks.akhir}
              </HasilTebakan>
            )}
          </div>
        ) : undefined
      }
    >
      <div data-peraga="meja-angkringan" data-fase={fase} data-susunan-dicoba={dicoba.size} className="space-y-2">
        <MejaAngkringan
          orang={k.orang}
          benda={k.benda}
          label={label}
          susunan={fase === 'selesai' ? susunanReplay : susunan}
          lang={lang}
          nonaktif={fase !== 'main'}
          {...(fase === 'selesai' ? { sebab: sebabReplay } : { onUbah: ubah })}
        />
        {fase !== 'semua' && fase !== 'selesai' && (
          <>
            <div className="grid gap-1.5">
              {k.petunjuk.map((_, i) => (
                <KartuPetunjuk key={i} indeks={i} teks={teks.petunjuk[i] ?? ''} status={langgar.includes(i) ? 'dilanggar' : 'biasa'} lang={lang} />
              ))}
            </div>
            {fase === 'main' && (
              <p className="text-xs text-slate-600 dark:text-slate-400" data-penghitung>
                {isi(teks.penghitung, { n: dicoba.size, m: semua.length })}
                {lengkap && langgar.length === 0 && <span className="ml-1 font-semibold text-emerald-700 dark:text-emerald-300">· {teks.lolos}</span>}
              </p>
            )}
          </>
        )}
        <p className="sr-only" aria-live="polite">
          {pesan}
        </p>
      </div>
    </PanggungPeraga>
  )
}
