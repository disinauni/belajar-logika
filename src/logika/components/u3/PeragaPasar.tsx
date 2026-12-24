import { useMemo, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../../inti/components/TebakPilihan.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { ruangKasus, type DuniaLapis, type Penempatan } from '../../lib/ruang-dunia.js'
import { entriKasus } from '../../lib/teka-teki/index.js'
import { infoTokoh, namaTokoh } from '../../lib/tokoh.js'
import { isi, TEKS_UMUM } from '../bersama/teks.js'
import { Tokoh } from '../bersama/Tokoh.js'
import { kunciSel, type IsiSel } from './kisi-bantu.js'
import { KisiSilang } from './KisiSilang.js'
import { hidupKasus, type KunciLepas } from './pelaku-bantu.js'
import { RakBerlapis } from './RakBerlapis.js'
import { TEKS_U3 } from './teks-u3.js'

/**
 * Peraga #21 "Kasus Pasar Malam" (proyek unit), 05 #21: kisi utama +
 * rak berlapis 6 kartu kisi mini × 8 strip topi = 48 dunia (`ruangKasus`).
 * Tombol pelepas urutan bebas. Kisi utama boleh dicatat sendiri selama
 * menyaring (tidak dinilai); saat tinggal satu dunia, kisi utama diisi
 * dunia itu, caping terpasang, dan kebohongan Ilham dibalik menjadi petunjuk.
 */
export interface TeksPeragaPasar {
  readonly label: string
  readonly pemicu: string
  readonly tanya: string
  readonly opsiTebakan: readonly { readonly id: string; readonly teks: string }[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly jawab: string
  readonly ucapan: Readonly<Record<string, string>>
  readonly labelBenda: Readonly<Record<string, string>>
  readonly papanAturan: string
  readonly lepasAturan: string
  readonly lepasUcapan: string
  readonly kartuMustahil: string
  readonly ariaAturan: string
  readonly ariaUcapan: string
  readonly catatan: string
  readonly bohong: string
  readonly jadi: string
  readonly tepat: string
  readonly meleset: string
}

function KisiMini({ orang, benda, w, label }: { readonly orang: readonly string[]; readonly benda: readonly string[]; readonly w: Penempatan; readonly label: string }) {
  return (
    <span role="img" aria-label={label} className="mx-auto grid w-fit gap-px" style={{ gridTemplateColumns: `repeat(${benda.length}, 0.5rem)` }}>
      {orang.flatMap((o) => benda.map((b) => <span key={`${o}${b}`} className={`h-2 w-2 rounded-[1px] ${w[o] === b ? 'bg-slate-800 dark:bg-slate-100' : 'border border-slate-300 dark:border-slate-600'}`} />))}
    </span>
  )
}

export function PeragaPasar({ teks, lang, onDicoba }: { readonly teks: TeksPeragaPasar; readonly lang: Lang; readonly onDicoba: () => void }) {
  const T = TEKS_U3[lang]
  const TU = TEKS_UMUM[lang]
  const k = useMemo(() => entriKasus('u3.pasar-malam').kasus, [])
  const kisi = k.kisi ?? { orang: [], benda: [] }
  const tokoh = k.tokoh ?? []
  const label = (b: string) => teks.labelBenda[b] ?? b
  const semua = useMemo(() => ruangKasus(k).semua() as DuniaLapis<Penempatan>[], [k])
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [dilepas, setDilepas] = useState<readonly KunciLepas[]>([])
  const [catatan, setCatatan] = useState<Readonly<Record<string, IsiSel>>>({})
  const [pesan, setPesan] = useState('')
  const hidup = useMemo(() => hidupKasus(k, dilepas), [k, dilepas])
  const sisa = hidup.filter(Boolean).length
  const akhir = sisa === 1 ? semua[hidup.indexOf(true)] : undefined
  const fase = tebakan === null ? 'tebak' : akhir ? 'selesai' : 'main'
  const pembual = akhir ? tokoh.find((x) => !akhir.topi[x]) : undefined
  const ucapanPembual = pembual ? k.ucapan.find((u) => u.tokoh === pembual) : undefined

  const susunan: Penempatan[] = []
  for (const w of semua) if (!susunan.some((s) => kisi.orang.every((o) => s[o] === w.fakta[o]))) susunan.push(w.fakta)
  const kolom = susunan.map((s) => {
    const idx = semua.flatMap((w, i) => (kisi.orang.every((o) => w.fakta[o] === s[o]) ? [i] : []))
    const id = kisi.orang.map((o) => s[o]).join('-')
    const teksLabel = kisi.orang.map((o) => `${namaTokoh(o)}: ${label(s[o] ?? '')}`).join(', ')
    return { id, judul: <KisiMini orang={kisi.orang} benda={kisi.benda} w={s} label={teksLabel} />, topi: idx.map((i) => (semua[i] as DuniaLapis<Penempatan>).topi), hidup: idx.map((i) => hidup[i] ?? false) }
  })

  const isiAkhir: Record<string, IsiSel> = akhir ? Object.fromEntries(kisi.orang.flatMap((o) => kisi.benda.map((b) => [kunciSel(o, b), akhir.fakta[o] === b ? 'centang' : 'silang']))) : {}

  const lepas = (d: KunciLepas) => {
    if (dilepas.length === 0) onDicoba()
    const baru = [...dilepas, d]
    setDilepas(baru)
    const n = hidupKasus(k, baru).filter(Boolean).length
    setPesan(d === 'aturan' ? isi(teks.ariaAturan, { n }) : isi(teks.ariaUcapan, { nama: namaTokoh(k.ucapan[d]?.tokoh ?? ''), n }))
  }

  const tombol = (d: KunciLepas, l: string) => (
    <button
      key={String(d)}
      type="button"
      data-lepas={String(d)}
      data-dilepas={dilepas.includes(d) ? 'ya' : 'tidak'}
      disabled={tebakan === null || dilepas.includes(d)}
      onClick={() => lepas(d)}
      className="inline-flex min-h-11 items-center rounded-lg border-2 border-indigo-400 bg-white px-3 text-sm font-semibold text-indigo-900 hover:bg-indigo-50 disabled:border-slate-300 disabled:text-slate-500 dark:border-indigo-500 dark:bg-slate-900 dark:text-indigo-100 dark:disabled:border-slate-700 dark:disabled:text-slate-500"
    >
      {dilepas.includes(d) ? '✓ ' : ''}
      {l}
    </button>
  )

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
        tebakan !== null ? (
          <div className="flex flex-wrap gap-1.5">
            {tombol('aturan', teks.lepasAturan)}
            {k.ucapan.map((u, i) => tombol(i, isi(teks.lepasUcapan, { nama: namaTokoh(u.tokoh) })))}
          </div>
        ) : undefined
      }
      hasil={
        akhir && tebakan !== null ? (
          <HasilTebakan tepat={tebakan === teks.jawab} judul={tebakan === teks.jawab ? teks.tepat : teks.meleset}>
            {teks.umpanBalikTebakan[tebakan] ?? ''}
          </HasilTebakan>
        ) : undefined
      }
    >
      <div data-peraga="pasar-malam" data-fase={fase} data-sisa={sisa} className="space-y-3">
        <ul className="grid gap-1.5">
          {k.ucapan.map((u) => {
            const info = infoTokoh(u.tokoh)
            const bohong = akhir && pembual === u.tokoh
            return (
              <li key={u.tokoh} className="flex items-center gap-2">
                <Tokoh ukuran="kecil" id={u.tokoh} nama={info.nama} topi={akhir ? (akhir.topi[u.tokoh] ?? null) : null} warnaBaju={info.warnaBaju} labelAria="" huruf={{ jujur: TU.hurufJujur, pembual: TU.hurufPembual }} />
                <span className="min-w-0 text-sm text-slate-900 dark:text-slate-100">
                  <span className="font-semibold">{info.nama}:</span> <span className={bohong ? 'line-through decoration-rose-500/70' : ''}>“{teks.ucapan[u.tokoh] ?? ''}”</span>
                  {akhir && <span className="ml-1 font-bold">✓</span>}
                  {bohong && <span data-bohong className="block text-xs italic text-rose-800 dark:text-rose-300">{teks.bohong}</span>}
                </span>
              </li>
            )
          })}
        </ul>
        <p className="rounded-lg border-2 border-amber-500 bg-amber-50 px-3 py-1.5 text-center text-sm font-bold text-amber-900 dark:border-amber-400 dark:bg-amber-950/40 dark:text-amber-100">{teks.papanAturan}</p>
        {!akhir && <p className="text-xs text-slate-600 dark:text-slate-400">{teks.catatan}</p>}
        <KisiSilang
          orang={kisi.orang}
          benda={kisi.benda}
          label={label}
          isiSel={akhir ? isiAkhir : catatan}
          lang={lang}
          nonaktif={!!akhir}
          onKetuk={(o, b) => {
            const kk = kunciSel(o, b)
            const s0 = catatan[kk] ?? 'kosong'
            setCatatan({ ...catatan, [kk]: s0 === 'kosong' ? 'centang' : s0 === 'centang' ? 'silang' : 'kosong' })
          }}
        />
        {akhir && ucapanPembual && <p data-jadi className="rounded-lg bg-sky-50 px-3 py-2 text-sm font-medium text-sky-900 dark:bg-sky-950/40 dark:text-sky-100">{teks.jadi}</p>}
        {tebakan !== null && (
          <>
            <p data-penghitung className="text-sm font-medium text-slate-800 dark:text-slate-200">
              {isi(T.dunia, { n: sisa })}
            </p>
            <RakBerlapis kolom={kolom} tokoh={tokoh} lang={lang} labelMustahil={teks.kartuMustahil} />
          </>
        )}
        <p className="sr-only" aria-live="polite">
          {pesan}
        </p>
      </div>
    </PanggungPeraga>
  )
}
