import { useEffect, useMemo, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import { TebakPilihan } from '../../../inti/components/TebakPilihan.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import type { Valuasi } from '../../lib/formula.js'
import { selesaikan, ucapanCocok } from '../../lib/pulau.js'
import { ruangPulau } from '../../lib/ruang-dunia.js'
import { cariTekaTeki } from '../../lib/teka-teki/index.js'
import { TOMBOL } from '../bersama/gaya.js'
import { bolehGerak } from '../bersama/gerak.js'
import { IsiKartuPulau, labelKartuPulau } from '../bersama/KartuPulau.js'
import { PapanPulau, topiBerikut } from '../bersama/PapanPulau.js'
import { RakDunia, type KeadaanKartu } from '../bersama/RakDunia.js'
import { isi, tulisDunia, type ParafrasaUcapan } from '../bersama/teks.js'
import type { Topi } from '../bersama/Tokoh.js'

/**
 * Peraga #1 "Pulau Jujur–Pembual" (P2 prototipe), di atas komponen bersama.
 *
 *   1. Ketuk topi Ani/Budi. Gelembung masih netral (tebak dulu, 03 P2):
 *      kalau langsung menyala, tebakan jadi coba-coba sampai hijau.
 *   2. Kunci tebakan → gelembung menyala, rak empat dunia tampil, yang
 *      tidak cocok jatuh. Sesudahnya topi bebas dijelajahi.
 *   3. Citra datang: "Aku pembual." Tebak dulu, lalu ketuk topinya:
 *      gelembung merah di kedua warna; topi berkedip tanpa henti.
 * onDicoba dipanggil sesudah langkah 3 selesai.
 */
export interface TeksPeragaPulau {
  readonly label: string
  readonly pemicu: string
  readonly tombolKunci: string
  readonly tepat: string
  readonly meleset: string
  readonly hasil: string
  readonly judulDunia: string
  readonly datangkan: string
  readonly citraTanya: string
  readonly opsiJujur: string
  readonly opsiPembual: string
  readonly opsiBukan: string
  readonly ketukCitra: string
  readonly citraJudul: string
  readonly citraBadan: string
  readonly citraTebakanBenar: string
  readonly citraTebakanMeleset: string
}

type Fase = 'main' | 'terkunci' | 'citra-tanya' | 'citra-ketuk' | 'citra-selesai'
type TebakCitra = 'jujur' | 'pembual' | 'bukan'

export interface PeragaPulauProps {
  readonly teks: TeksPeragaPulau
  readonly ucapan?: ParafrasaUcapan
  readonly lang: Lang
  readonly onDicoba?: () => void
}

export function PeragaPulau({ teks, ucapan, lang, onDicoba }: PeragaPulauProps) {
  const t = useMemo(() => cariTekaTeki('u1.ani-budi'), [])
  const citra = useMemo(() => cariTekaTeki('u1.citra'), [])
  const ruang = useMemo(() => ruangPulau(t.tokoh), [t])
  const [fase, setFase] = useState<Fase>('main')
  const [topi, setTopi] = useState<Record<string, Topi>>({ ani: null, budi: null })
  const [denyut, setDenyut] = useState(0)
  const [kunci, setKunci] = useState<Valuasi | null>(null)
  const [runtuh, setRuntuh] = useState(false)
  const [tebakCitra, setTebakCitra] = useState<TebakCitra | null>(null)
  const [topiCitra, setTopiCitra] = useState<Topi>(null)
  const [dicobaCitra, setDicobaCitra] = useState<readonly boolean[]>([])
  const [denyutCitra, setDenyutCitra] = useState(0)

  const solusi = useMemo(() => selesaikan(t).solusi, [t])
  const statusCitra = useMemo(() => selesaikan(citra).status, [citra])

  const ketuk = (id: string) => {
    setTopi((s) => ({ ...s, [id]: topiBerikut(s[id] ?? null) }))
    setDenyut((d) => d + 1)
  }

  const kunciTebakan = () => {
    setKunci({ ani: topi.ani === true, budi: topi.budi === true })
    setFase('terkunci')
  }

  // dunia yang tidak cocok baru jatuh sesudah kartunya sempat terlihat berdiri
  useEffect(() => {
    if (fase !== 'terkunci') return
    const id = window.setTimeout(() => setRuntuh(true), bolehGerak() ? 450 : 0)
    return () => window.clearTimeout(id)
  }, [fase])

  const ketukCitra = () => {
    if (fase !== 'citra-ketuk') return
    const baru = topiBerikut(topiCitra)
    setTopiCitra(baru)
    setDenyutCitra((d) => d + 1)
    const sudah = dicobaCitra.includes(baru) ? dicobaCitra : [...dicobaCitra, baru]
    setDicobaCitra(sudah)
    if (sudah.length === 2) setFase('citra-selesai')
  }

  // topi Citra berkedip terus (reduced-motion: tetap berganti, tanpa animasi putar)
  useEffect(() => {
    if (fase !== 'citra-selesai') return
    onDicoba?.()
    const id = window.setInterval(() => setTopiCitra((x) => !x), 750)
    return () => window.clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- onDicoba cukup sekali per fase
  }, [fase])

  const lengkap = t.tokoh.every((x) => topi[x] !== null)
  const cocok = (v: Valuasi) => t.ucapan.every((u) => ucapanCocok(u, v))
  const tebakanTepat = kunci !== null && cocok(kunci)
  const keadaan = (v: Valuasi): KeadaanKartu => (!runtuh ? 'berdiri' : cocok(v) ? 'nyala' : 'jatuh')

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      kontrol={
        fase === 'main' ? (
          <button type="button" data-aksi="kunci" onClick={kunciTebakan} disabled={!lengkap} className={TOMBOL}>
            {teks.tombolKunci}
          </button>
        ) : fase === 'terkunci' && runtuh ? (
          <button type="button" data-aksi="datangkan" onClick={() => setFase('citra-tanya')} className={TOMBOL}>
            {teks.datangkan}
          </button>
        ) : undefined
      }
      hasil={
        fase !== 'main' && kunci ? (
          <div className="space-y-3">
            <HasilTebakan tepat={tebakanTepat} judul={tebakanTepat ? teks.tepat : teks.meleset}>
              {isi(teks.hasil, { n: ruang.semua().length, solusi: solusi[0] ? tulisDunia(lang, t.tokoh, solusi[0]) : '' })}
            </HasilTebakan>
            <div data-dunia-grid>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">{teks.judulDunia}</p>
              <RakDunia
                dunia={ruang.semua()}
                kunci={ruang.kunci}
                keadaan={keadaan}
                tampilan="penuh"
                isiKartu={(v, ukuran) => <IsiKartuPulau tokoh={t.tokoh} v={v} ukuran={ukuran} lang={lang} />}
                labelKartu={(v) => labelKartuPulau(lang, t.tokoh, v, keadaan(v))}
              />
            </div>

            {(fase === 'citra-tanya' || fase === 'citra-ketuk' || fase === 'citra-selesai') && (
              <div data-citra className="rounded-lg bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-slate-800">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{teks.citraTanya}</p>
                <div className="mt-2">
                  <TebakPilihan<TebakCitra>
                    opsi={[
                      { id: 'jujur', teks: teks.opsiJujur },
                      { id: 'pembual', teks: teks.opsiPembual },
                      { id: 'bukan', teks: teks.opsiBukan },
                    ]}
                    nilai={tebakCitra}
                    onPilih={(x) => {
                      setTebakCitra(x)
                      setFase('citra-ketuk')
                    }}
                  />
                </div>
                {fase !== 'citra-tanya' && (
                  <>
                    {fase === 'citra-ketuk' && <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">{teks.ketukCitra}</p>}
                    <div className="mx-auto mt-3 max-w-40">
                      <PapanPulau
                        tekaTeki={citra}
                        lang={lang}
                        topi={{ citra: topiCitra }}
                        periksaLangsung
                        denyut={denyutCitra}
                        {...(ucapan ? { ucapan } : {})}
                        {...(fase === 'citra-ketuk' ? { onKetuk: ketukCitra } : {})}
                      />
                    </div>
                  </>
                )}
                {fase === 'citra-selesai' && (
                  <div className="mt-3" data-citra-selesai>
                    <HasilTebakan tepat={tebakCitra === 'bukan'} judul={statusCitra === 'nol' ? teks.citraJudul : ''}>
                      {(tebakCitra === 'bukan' ? teks.citraTebakanBenar : teks.citraTebakanMeleset) + ' ' + teks.citraBadan}
                    </HasilTebakan>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : undefined
      }
    >
      <PapanPulau tekaTeki={t} lang={lang} topi={topi} onKetuk={ketuk} periksaLangsung={fase !== 'main'} denyut={denyut} tampilkanSejenis {...(ucapan ? { ucapan } : {})} />
    </PanggungPeraga>
  )
}
