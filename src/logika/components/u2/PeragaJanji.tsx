import { useEffect, useMemo, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../../inti/components/TebakPilihan.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import type { Valuasi } from '../../lib/formula.js'
import { duniaLolos, ucapanCocok } from '../../lib/pulau.js'
import { ruangPulau } from '../../lib/ruang-dunia.js'
import { cariTekaTeki } from '../../lib/teka-teki/index.js'
import { namaTokoh } from '../../lib/tokoh.js'
import { TOMBOL } from '../bersama/gaya.js'
import { IsiKartuPulau, labelKartuPulau } from '../bersama/KartuPulau.js'
import { PapanPulau } from '../bersama/PapanPulau.js'
import { RakDunia, type KeadaanKartu } from '../bersama/RakDunia.js'
import { isi, tulisDunia, type ParafrasaUcapan } from '../bersama/teks.js'
import { HARI_PAYUNG, janjiDitepati } from './data.js'
import { JanjiPayung, type TeksJanjiPayung } from './JanjiPayung.js'
import { LiveRingkas } from './LiveRingkas.js'

/**
 * Peraga #12: tahap 1 empat kartu hari Bu Ratna (L-12), tahap 2 janji
 * naga (stempel INGKAR memantul di hari mana pun), tahap 3 pulau
 * `u2.lutfi-yudi` (4 → 1). onDicoba saat kartu hari pertama dibuka.
 * Kunci tebakan dihitung dari stempel (hari yang `janjiDitepati` = false
 * hanya hujan-tanpa-payung), bukan ditulis.
 */
export interface TeksPeragaJanji extends TeksJanjiPayung {
  readonly label: string
  readonly pemicu: string
  readonly opsiTebakan: readonly { readonly id: string; readonly teks: string }[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly tepat: string
  readonly meleset: string
  readonly janji: string
  readonly janjiNaga: string
  readonly tebakDulu: string
  readonly ketukHari: string
  readonly liveHari: string
  readonly putusanIngkar: string
  readonly putusanTepati: string
  readonly nagaJudul: string
  readonly nagaPetunjuk: string
  readonly nagaPantul: string
  readonly pulauJudul: string
  readonly lepasLutfi: string
  readonly sisaPulau: string
  readonly alasanPulau: string
  readonly livePulau: string
}

export function PeragaJanji({ teks, ucapan, lang, onDicoba }: { readonly teks: TeksPeragaJanji; readonly ucapan?: ParafrasaUcapan; readonly lang: Lang; readonly onDicoba?: () => void }) {
  const nama = namaTokoh('bu-ratna')
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [terbuka, setTerbuka] = useState<ReadonlySet<string>>(new Set())
  const [nagaDicoba, setNagaDicoba] = useState(false)
  const [dilepas, setDilepas] = useState(false)
  const [live, setLive] = useState('')
  const terkunci = tebakan === null
  const semuaTerbuka = terbuka.size === HARI_PAYUNG.length

  // kunci tebakan dari mesin: ingkar hanya di hari syarat ∧ ¬akibat
  const ingkar = HARI_PAYUNG.filter((h) => !janjiDitepati(h))
  const kunciTebakan = ingkar.length === 1 && ingkar[0]?.syarat === true && ingkar[0]?.akibat === false ? 'hujan-tanpa' : null
  const tebakanTepat = tebakan !== null && tebakan === kunciTebakan

  useEffect(() => {
    if (terbuka.size > 0) onDicoba?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- sekali
  }, [terbuka.size > 0])

  const buka = (id: string) => {
    const h = HARI_PAYUNG.find((x) => x.id === id)
    if (!h || terbuka.has(id)) return
    setTerbuka((s) => new Set([...s, id]))
    setLive(
      isi(teks.liveHari, {
        hari: teks.hari[id] ?? id,
        cuaca: h.syarat ? teks.hujan : teks.cerah,
        nama,
        payung: h.akibat ? teks.denganPayung : teks.tanpaPayung,
        putusan: janjiDitepati(h) ? teks.putusanTepati : teks.putusanIngkar,
      }),
    )
  }
  const cap = () => {
    setNagaDicoba(true)
    setLive(teks.nagaPantul)
  }

  const t = useMemo(() => cariTekaTeki('u2.lutfi-yudi'), [])
  const ruang = useMemo(() => ruangPulau(t.tokoh), [t])
  const sisa = useMemo(() => duniaLolos(t), [t])
  const keadaan = (v: Valuasi): KeadaanKartu => (!dilepas ? 'berdiri' : t.ucapan.every((u) => ucapanCocok(u, v)) ? 'nyala' : 'jatuh')
  const lepas = () => {
    setDilepas(true)
    setLive(isi(teks.livePulau, { solusi: sisa[0] ? tulisDunia(lang, t.tokoh, sisa[0]) : '' }))
  }
  const lengkap = semuaTerbuka && nagaDicoba && dilepas

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakPilihan opsi={teks.opsiTebakan} nilai={tebakan} onPilih={setTebakan} />}
      kontrol={<p className="text-xs text-slate-600 dark:text-slate-400">{terkunci ? teks.tebakDulu : teks.ketukHari}</p>}
      hasil={
        semuaTerbuka && tebakan !== null ? (
          <div className="space-y-3">
            <HasilTebakan tepat={tebakanTepat} judul={tebakanTepat ? teks.tepat : teks.meleset}>
              {teks.umpanBalikTebakan[tebakan] ?? ''}
            </HasilTebakan>
            <div data-tahap-naga className="space-y-2 rounded-lg bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-slate-800">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{teks.nagaJudul}</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">{teks.nagaPetunjuk}</p>
              <JanjiPayung nama={nama} janji={teks.janjiNaga} hari={HARI_PAYUNG} terbuka={new Set()} teks={teks} mode="cap" onKetuk={cap} />
              {nagaDicoba && (
                <p data-naga-dicoba className="rounded-lg border-2 border-indigo-400 bg-indigo-50 px-3 py-2 text-sm font-semibold text-indigo-900 dark:border-indigo-500 dark:bg-indigo-950 dark:text-indigo-100">
                  {teks.nagaPantul}
                </p>
              )}
            </div>
            {nagaDicoba && (
              <div data-tahap-pulau className="space-y-3 rounded-lg bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-slate-800">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{teks.pulauJudul}</p>
                <div className="mx-auto max-w-xs">
                  <PapanPulau tekaTeki={t} lang={lang} topi={{ lutfi: null, yudi: null }} periksaLangsung={false} denyut={0} {...(ucapan ? { ucapan } : {})} />
                </div>
                {!dilepas && (
                  <button type="button" data-aksi="lepas-lutfi" onClick={lepas} className={TOMBOL}>
                    {teks.lepasLutfi}
                  </button>
                )}
                <RakDunia
                  dunia={ruang.semua()}
                  kunci={ruang.kunci}
                  keadaan={keadaan}
                  tampilan="penuh"
                  isiKartu={(v, u) => <IsiKartuPulau tokoh={t.tokoh} v={v} ukuran={u} lang={lang} />}
                  labelKartu={(v) => labelKartuPulau(lang, t.tokoh, v, keadaan(v))}
                />
                {dilepas && sisa[0] && (
                  <div data-sisa-satu className="space-y-1 text-sm text-slate-900 dark:text-slate-100">
                    <p className="font-medium">{isi(teks.sisaPulau, { solusi: tulisDunia(lang, t.tokoh, sisa[0]) })}</p>
                    <p className="text-slate-700 dark:text-slate-300">{teks.alasanPulau}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : undefined
      }
    >
      <div data-peraga-janji data-lengkap={lengkap ? 'ya' : 'tidak'}>
        <JanjiPayung nama={nama} janji={teks.janji} hari={HARI_PAYUNG} terbuka={terbuka} teks={teks} nonaktif={terkunci} onKetuk={buka} />
      </div>
      <LiveRingkas teks={live} />
    </PanggungPeraga>
  )
}
