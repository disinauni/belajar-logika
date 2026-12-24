import { useEffect, useMemo, useRef, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../../inti/components/TebakPilihan.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { andaikan, langkahLangsung, type Domain, type Kisi, type Langkah } from '../../lib/kisi.js'
import { entriKisi } from '../../lib/teka-teki/index.js'
import { namaTokoh } from '../../lib/tokoh.js'
import { TOMBOL_SEKUNDER } from '../bersama/gaya.js'
import { getar } from '../bersama/gerak.js'
import { isi } from '../bersama/teks.js'
import { KartuPetunjuk } from './KartuPetunjuk.js'
import { kunciSel, langkahTambahan, lengkapiSilang, type IsiSel } from './kisi-bantu.js'
import { KisiSilang } from './KisiSilang.js'
import { namaP, teksLangkah, TEKS_U3 } from './teks-u3.js'
import { useAntrian } from './useAntrian.js'

/**
 * Peraga #18 "Pensil Andaikan" (L-14 + pensil), 05 #18. Tahap 1: keempat
 * petunjuk dilepas, langkah langsung `kisi.ts` berjalan sampai macet.
 * Tahap 2: pensil ✓ di satu sel terbuka, rantai `andaikan` diputar 400 ms
 * per langkah dengan tanda pensil, dipotong pada baris pertama yang
 * kehabisan pilihan (runtuh). Runtuh → pensil dihapus, sel itu ✗ tinta,
 * langkah langsung lanjut. Bertahan → pensil dihapus, saran coba sisi lain.
 */
export interface TeksPeragaLayangan {
  readonly label: string
  readonly pemicu: string
  readonly tanya: string
  readonly opsiTebakan: readonly { readonly id: string; readonly teks: string }[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly jawab: string
  readonly petunjuk: readonly string[]
  readonly labelBenda: Readonly<Record<string, string>>
  readonly tombolPensil: string
  readonly pilihSel: string
  readonly macet: string
  readonly runtuh: string
  readonly bertahan: string
  readonly macetLagi: string
  readonly andaikan: string
  readonly pastiBukan: string
  readonly ariaLepas: string
  readonly tepat: string
  readonly meleset: string
  readonly akhir: string
}

type Aksi =
  | { readonly jenis: 'tanda'; readonly l: Langkah; readonly pensil: boolean }
  | { readonly jenis: 'runtuh'; readonly orang: string; readonly sel: readonly [string, string] }
  | { readonly jenis: 'bertahan' | 'macetLagi' }
  | { readonly jenis: 'akhir' }

/** Rantai andaian, dipotong tepat saat baris pertama kosong. */
export function rantaiAndaian(k: Kisi, domain: Domain, o: string, b: string): { langkah: Langkah[]; hasil: 'runtuh' | 'bertahan' | 'macet'; runtuh?: string } {
  const awal: Domain = { ...domain, [o]: [b] }
  const h = andaikan(k, { orang: o, benda: b }, domain)
  const semua = lengkapiSilang(k, awal, h.langkah)
  const d: Record<string, Set<string>> = Object.fromEntries(k.orang.map((x) => [x, new Set(awal[x] ?? [])]))
  const keluar: Langkah[] = []
  for (const l of semua) {
    keluar.push(l)
    if (l.aksi === 'silang') d[l.orang]?.delete(l.benda)
    else d[l.orang] = new Set([l.benda])
    if (d[l.orang]?.size === 0) return { langkah: keluar, hasil: 'runtuh', runtuh: l.orang }
  }
  return { langkah: keluar, hasil: h.keadaan === 'selesai' ? 'bertahan' : h.keadaan === 'runtuh' ? 'runtuh' : 'macet' }
}

export function PeragaLayangan({ teks, lang, onDicoba }: { readonly teks: TeksPeragaLayangan; readonly lang: Lang; readonly onDicoba: () => void }) {
  const T = TEKS_U3[lang]
  const k = useMemo(() => entriKisi('u3.layangan').kisi, [])
  const label = (b: string) => teks.labelBenda[b] ?? b
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [dilepas, setDilepas] = useState<readonly number[]>([])
  const [domain, setDomain] = useState<Domain | undefined>(undefined)
  const [isiSel, setIsiSel] = useState<Readonly<Record<string, IsiSel>>>({})
  const [jejak, setJejak] = useState<readonly { teks: string; pensil: boolean }[]>([])
  const [pensilSiaga, setPensilSiaga] = useState(false)
  const [pensilJalan, setPensilJalan] = useState(false)
  const [banner, setBanner] = useState<{ jenis: 'macet' | 'runtuh' | 'bertahan' | 'macetLagi'; teks: string } | null>(null)
  const [hasilPensil, setHasilPensil] = useState<'runtuh' | 'bertahan' | 'macet' | null>(null)
  const [runtuhBaris, setRuntuhBaris] = useState<string | null>(null)
  const [pesan, setPesan] = useState('')
  const domainRef = useRef<Domain | undefined>(undefined)
  domainRef.current = domain
  const isiRef = useRef<Readonly<Record<string, IsiSel>>>({})
  const tombolPensil = useRef<HTMLButtonElement>(null)

  const hapusPensil = () => setIsiSel((s) => Object.fromEntries(Object.entries(s).filter(([, v]) => !v.startsWith('pensil'))))

  const a = useAntrian<Aksi>(400, (x) => {
    if (x.jenis === 'tanda') {
      const v: IsiSel = x.pensil ? (x.l.aksi === 'silang' ? 'pensil-silang' : 'pensil-centang') : x.l.aksi
      setIsiSel((s) => ({ ...s, [kunciSel(x.l.orang, x.l.benda)]: v }))
      setJejak((j) => [...j, { teks: teksLangkah(lang, x.l, label), pensil: x.pensil }])
    } else if (x.jenis === 'runtuh') {
      const [o, b] = x.sel
      setRuntuhBaris(x.orang)
      setBanner({ jenis: 'runtuh', teks: isi(teks.runtuh, { nama: namaTokoh(x.orang) }) })
      setHasilPensil('runtuh')
      setPensilJalan(false)
      // pensil dihapus, sel andaian menjadi ✗ tinta, langkah langsung lanjut
      const d0 = domainRef.current ?? {}
      const d1: Domain = { ...d0, [o]: (d0[o] ?? []).filter((y) => y !== b) }
      const h = langkahLangsung(k, d1)
      setDomain(h.domain)
      window.setTimeout(() => setRuntuhBaris(null), 1600)
      hapusPensil()
      setIsiSel((s) => ({ ...s, [kunciSel(o, b)]: 'silang' }))
      setJejak((j) => [...j, { teks: `${namaTokoh(o)}: ${isi(teks.pastiBukan, { benda: label(b) })}`, pensil: false }])
      // sel yang sudah tersirat oleh domain (mis. baris andaian tinggal satu sejak awal) tetap dicatat sebagai langkah
      const dasar = { ...isiRef.current, [kunciSel(o, b)]: 'silang' as IsiSel }
      const awal: Langkah[] = (d1[o] ?? []).length === 1 ? [{ sebab: { jenis: 'baris', orang: o }, aksi: 'centang', orang: o, benda: (d1[o] ?? [])[0] as string }] : []
      const urut = [...awal, ...lengkapiSilang(k, d1, h.langkah)]
      const tercatat = new Map<string, IsiSel>(Object.entries(dasar).filter(([, v]) => v === 'silang' || v === 'centang'))
      for (const l of urut) tercatat.set(kunciSel(l.orang, l.benda), l.aksi)
      const sisa: Langkah[] = k.orang.flatMap((x) =>
        k.benda.flatMap((y): Langkah[] => {
          const ada = (h.domain[x] ?? []).includes(y)
          const v = tercatat.get(kunciSel(x, y))
          if (!ada && v !== 'silang') return [{ sebab: { jenis: 'baris', orang: x }, aksi: 'silang', orang: x, benda: y }]
          if (ada && (h.domain[x] ?? []).length === 1 && v !== 'centang') return [{ sebab: { jenis: 'baris', orang: x }, aksi: 'centang', orang: x, benda: y }]
          return []
        }),
      )
      a.tambah([...[...urut, ...sisa].map((l): Aksi => ({ jenis: 'tanda', l, pensil: false })), { jenis: 'akhir' }])
      onDicoba()
    } else if (x.jenis === 'bertahan' || x.jenis === 'macetLagi') {
      setBanner({ jenis: x.jenis, teks: x.jenis === 'bertahan' ? teks.bertahan : teks.macetLagi })
      setHasilPensil(x.jenis === 'bertahan' ? 'bertahan' : 'macet')
      setPensilJalan(false)
      hapusPensil()
      onDicoba()
    }
  })

  isiRef.current = isiSel
  const total = k.orang.length * k.benda.length
  const tinta = Object.values(isiSel).filter((v) => v === 'silang' || v === 'centang').length
  const semuaDilepas = dilepas.length === k.petunjuk.length
  const penuh = tinta === total && !a.sibuk
  const macet = semuaDilepas && !a.sibuk && !penuh && !pensilJalan
  const fase = tebakan === null ? 'tebak' : penuh ? 'selesai' : pensilJalan ? 'pensil' : macet ? 'macet' : 'langsung'
  const ayuKuning = isiSel[kunciSel('ayu', 'kuning')] === 'silang'

  useEffect(() => {
    if (macet && hasilPensil === null) {
      setBanner({ jenis: 'macet', teks: teks.macet })
      getar(tombolPensil.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [macet])

  const lepas = (i: number) => {
    const h = langkahTambahan(k, dilepas, i, domain)
    setDilepas([...dilepas, i])
    setDomain(h.domain)
    a.tambah(h.langkah.map((l): Aksi => ({ jenis: 'tanda', l, pensil: false })))
    setPesan(`${isi(teks.ariaLepas, { p: namaP(i) })} ${h.langkah.map((l) => teksLangkah(lang, l, label)).join(' ')}`)
  }

  const terbuka = (o: string, b: string) => macet && (domain?.[o] ?? []).length > 1 && (domain?.[o] ?? []).includes(b) && (isiSel[kunciSel(o, b)] ?? 'kosong') === 'kosong'

  const pasangPensil = (o: string, b: string) => {
    if (!pensilSiaga || !terbuka(o, b) || !domain) return
    setPensilSiaga(false)
    setPensilJalan(true)
    setBanner(null)
    setHasilPensil(null)
    const r = rantaiAndaian(k, domain, o, b)
    const sebarisLain = (domain[o] ?? []).filter((y) => y !== b)
    setIsiSel((s) => ({ ...s, [kunciSel(o, b)]: 'pensil-centang', ...Object.fromEntries(sebarisLain.map((y) => [kunciSel(o, y), 'pensil-silang' as IsiSel])) }))
    setJejak((j) => [...j, { teks: isi(teks.andaikan, { nama: namaTokoh(o), benda: label(b) }), pensil: true }])
    const akhir: Aksi = r.hasil === 'runtuh' ? { jenis: 'runtuh', orang: r.runtuh ?? o, sel: [o, b] } : r.hasil === 'bertahan' ? { jenis: 'bertahan' } : { jenis: 'macetLagi' }
    a.tambah([...r.langkah.map((l): Aksi => ({ jenis: 'tanda', l, pensil: true })), akhir])
    const kalimat = r.langkah.map((l) => teksLangkah(lang, l, label)).join(' ')
    setPesan(`${isi(teks.andaikan, { nama: namaTokoh(o), benda: label(b) })} ${kalimat} ${r.hasil === 'runtuh' ? isi(teks.runtuh, { nama: namaTokoh(r.runtuh ?? o) }) : r.hasil === 'bertahan' ? teks.bertahan : teks.macetLagi}`)
  }

  const status = (i: number) => (dilepas.includes(i) ? 'dilepas' : tebakan === null || a.sibuk ? 'biasa' : 'siap')
  const warnaBanner =
    banner?.jenis === 'runtuh'
      ? 'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-500 dark:bg-rose-950/40 dark:text-rose-100'
      : banner?.jenis === 'bertahan'
        ? 'border-sky-400 bg-sky-50 text-sky-900 dark:border-sky-500 dark:bg-sky-950/40 dark:text-sky-100'
        : 'border-orange-400 bg-orange-50 text-orange-900 dark:border-orange-500 dark:bg-orange-950/40 dark:text-orange-100'

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={
        <div data-tebakan-peraga>
          <p className="mb-2 text-sm text-slate-800 dark:text-slate-200">{teks.tanya}</p>
          <TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />
        </div>
      }
      kontrol={
        <div className="flex flex-wrap gap-2">
          <button
            ref={tombolPensil}
            type="button"
            data-aksi="pensil"
            aria-pressed={pensilSiaga}
            disabled={!macet}
            onClick={() => setPensilSiaga((x) => !x)}
            className={`inline-flex min-h-11 items-center gap-1 rounded-lg border-2 border-dashed px-4 text-sm font-semibold transition motion-reduce:transition-none disabled:opacity-40 ${
              pensilSiaga ? 'border-violet-600 bg-violet-600 text-white' : 'border-violet-500 bg-white text-violet-800 dark:bg-slate-900 dark:text-violet-200'
            }`}
          >
            ✎ {teks.tombolPensil}
          </button>
          {a.manual && a.sibuk && (
            <button type="button" data-aksi="langkah" onClick={a.berikut} className={TOMBOL_SEKUNDER}>
              {T.langkahBerikut}
            </button>
          )}
        </div>
      }
      hasil={
        tebakan !== null && ayuKuning ? (
          <div className="space-y-2">
            <HasilTebakan tepat={tebakan === teks.jawab} judul={tebakan === teks.jawab ? teks.tepat : teks.meleset}>
              {teks.umpanBalikTebakan[tebakan] ?? ''}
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
      <div data-peraga="kisi-andaikan" data-fase={fase} data-hasil-pensil={hasilPensil ?? undefined} data-tinta={tinta} data-sibuk={a.sibuk ? "ya" : "tidak"} className="space-y-3">
        {banner && (
          <p data-banner={banner.jenis} className={`rounded-lg border-l-4 px-3 py-2 text-sm font-medium ${warnaBanner}`}>
            {banner.teks}
          </p>
        )}
        {pensilSiaga && <p className="text-xs font-medium text-violet-800 dark:text-violet-200">{teks.pilihSel}</p>}
        <KisiSilang
          orang={k.orang}
          benda={k.benda}
          label={label}
          isiSel={isiSel}
          lang={lang}
          {...(pensilSiaga ? { onKetuk: pasangPensil } : {})}
          sorotBaris={banner?.jenis === 'bertahan' ? 'ayu' : null}
          runtuhBaris={runtuhBaris}
        />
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
                <li key={i} data-pensil={j.pensil ? 'ya' : undefined} className={j.pensil ? 'italic text-violet-800 dark:text-violet-300' : ''}>
                  {j.pensil ? '✎ ' : ''}
                  {j.teks}
                </li>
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
