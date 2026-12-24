import { useEffect, useMemo, useRef, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { TebakPilihan } from '../../../inti/components/TebakPilihan.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { vonis } from '../../lib/bengkel.js'
import { jejakSaring } from '../../lib/pulau.js'
import { cariTekaTeki } from '../../lib/teka-teki/index.js'
import { namaTokoh } from '../../lib/tokoh.js'
import { PapanPulau } from '../bersama/PapanPulau.js'
import { isi, type ParafrasaUcapan } from '../bersama/teks.js'
import { KeranjangVonis } from './KeranjangVonis.js'
import { Panggung } from './Panggung.js'
import { Pembuat, type HasilPeriksaPembuat } from './Pembuat.js'
import type { Rancangan } from './pembuat.js'
import type { Bentuk } from './ruang-warga.js'
import { TEKS_U5 } from './teks.js'

/**
 * Peraga #34 (06 #34): Pembuat Teka-teki atas `u5.awal-pembuat` (Arini
 * "Elang jujur", Elang "Arini jujur", Gusti diam; palet Mutia, Oskar,
 * Salma). Periksa pertama menahan hasil sampai tebakan vonis dikunci;
 * kunci tebakan dihitung mesin saat itu. Panel Ani–Budi (#1, panggilan
 * balik `u1.ani-budi`) muncul saat vonis pertama kali tepat satu atau
 * sesudah Periksa ketiga. onDicoba: Periksa pertama selesai.
 */
type IdVonis = 'mustahil' | 'bocor' | 'tepat-satu'
const KE_ID = { nol: 'mustahil', banyak: 'bocor', tunggal: 'tepat-satu' } as const

export const PALET_PEMBUAT = ['arini', 'elang', 'gusti', 'mutia', 'oskar', 'salma'] as const
/** u5.awal-pembuat sebagai rancangan bentuk + slot (diuji setara dengan registri). */
export const AWAL_PEMBUAT: Rancangan = {
  tokoh: ['arini', 'elang', 'gusti'],
  ucapan: {
    arini: { b: 'satu', l1: { x: 'elang', jujur: true } } satisfies Bentuk,
    elang: { b: 'satu', l1: { x: 'arini', jujur: true } } satisfies Bentuk,
    gusti: null,
  },
}

export interface TeksPeragaPembuat {
  readonly label: string
  readonly pemicu: string
  readonly sentuhan: string
  readonly pemicuTebakan: string
  readonly opsiTebakan: readonly { readonly id: string; readonly teks: string }[]
  readonly cocok: string
  readonly tunggalBocor: string
  readonly tunggalMustahil: string
  readonly hatiHati: string
  readonly nolBanyak: string
  readonly tepat: string
  readonly meleset: string
  readonly judulPanel: string
  readonly jejakPanel: string
  readonly panelRapi: string
  readonly panelBelumRapi: string
  readonly panelBelumTunggal: string
}

export function teksTebakanVonis(teks: TeksPeragaPembuat, tebak: IdVonis, h: HasilPeriksaPembuat, lang: Lang): string {
  const benar = KE_ID[h.v.status]
  const n = h.v.banyak
  if (tebak === benar) return isi(teks.cocok, { vonis: TEKS_U5[lang][h.v.status === 'nol' ? 'mustahil' : h.v.status === 'banyak' ? 'bocor' : 'tepatSatu'] })
  if (tebak === 'tepat-satu') return h.v.status === 'banyak' ? isi(teks.tunggalBocor, { n }) : teks.tunggalMustahil
  if (benar === 'tepat-satu') return teks.hatiHati
  return isi(teks.nolBanyak, { n })
}

export function PeragaPembuat({ teks, ucapanAniBudi, lang, onDicoba }: { readonly teks: TeksPeragaPembuat; readonly ucapanAniBudi: ParafrasaUcapan; readonly lang: Lang; readonly onDicoba?: () => void }) {
  const U = TEKS_U5[lang]
  const aniBudi = useMemo(() => cariTekaTeki('u1.ani-budi'), [])
  const vAni = useMemo(() => vonis(aniBudi), [aniBudi])
  const [tahan, setTahan] = useState(false)
  const [hasil, setHasil] = useState<HasilPeriksaPembuat | null>(null)
  const [tebak, setTebak] = useState<IdVonis | null>(null)
  const [hasilTebak, setHasilTebak] = useState<HasilPeriksaPembuat | null>(null)
  const [panel, setPanel] = useState<'rapi' | 'belum-rapi' | 'belum-tunggal' | null>(null)
  const pernahTunggal = useRef(false)
  const sudah = useRef(false)

  const onPeriksa = (h: HasilPeriksaPembuat, ke: number) => {
    setHasil(h)
    if (ke === 1) {
      setTahan(true)
      return
    }
    nilaiPanel(h, ke)
  }
  const nilaiPanel = (h: HasilPeriksaPembuat, ke: number) => {
    if (h.v.status === 'tunggal' && !pernahTunggal.current) {
      pernahTunggal.current = true
      setPanel(h.v.rapi ? 'rapi' : 'belum-rapi')
    } else if (h.v.status === 'tunggal' && panel !== null) setPanel(h.v.rapi ? 'rapi' : 'belum-rapi')
    else if (ke >= 3 && panel === null) setPanel('belum-tunggal')
  }
  const kunciTebakan = (x: IdVonis) => {
    setTebak(x)
    setHasilTebak(hasil)
    setTahan(false)
    if (hasil) nilaiPanel(hasil, 1)
  }
  useEffect(() => {
    if (tebak && !sudah.current) {
      sudah.current = true
      onDicoba?.()
    }
  }, [tebak, onDicoba])

  const teksPanel = panel === 'rapi' ? teks.panelRapi : panel === 'belum-rapi' ? teks.panelBelumRapi : teks.panelBelumTunggal

  return (
    <div data-peraga="pembuat">
      <Panggung label={teks.label} pemicu={teks.pemicu}>
        <div className="space-y-3">
          <p className="text-sm text-slate-700 dark:text-slate-300">{teks.sentuhan}</p>
          <div className={panel ? 'grid gap-3 lg:grid-cols-[1fr_16rem]' : ''}>
            <Pembuat
              lang={lang}
              palet={PALET_PEMBUAT}
              awal={AWAL_PEMBUAT}
              idTekaTeki="u5.pembuat"
              tahan={tahan}
              onPeriksa={onPeriksa}
              sisipan={
                <>
                  {tahan && (
                    <div data-tebak-vonis className="space-y-2 rounded-lg border-2 border-indigo-300 p-3 dark:border-indigo-700">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">{teks.pemicuTebakan}</p>
                      <TebakPilihan<IdVonis> opsi={teks.opsiTebakan as readonly { id: IdVonis; teks: string }[]} nilai={tebak} onPilih={kunciTebakan} />
                    </div>
                  )}
                  {tebak && hasilTebak && (
                    <HasilTebakan tepat={tebak === KE_ID[hasilTebak.v.status]} judul={tebak === KE_ID[hasilTebak.v.status] ? teks.tepat : teks.meleset}>
                      {teksTebakanVonis(teks, tebak, hasilTebak, lang)}
                    </HasilTebakan>
                  )}
                </>
              }
            />
            {panel && (
              <aside
                data-panel="ani-budi"
                data-vonis={vAni.status}
                data-rapi={vAni.rapi ? 'ya' : 'tidak'}
                className="space-y-2 rounded-xl border-2 border-emerald-300 bg-emerald-50/60 p-3 transition duration-500 starting:translate-y-2 starting:opacity-0 motion-reduce:transition-none dark:border-emerald-800 dark:bg-emerald-950/30"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800 dark:text-emerald-200">{teks.judulPanel}</p>
                <PapanPulau tekaTeki={aniBudi} lang={lang} topi={{ ani: null, budi: null }} periksaLangsung={false} denyut={0} ucapan={ucapanAniBudi} />
                <p className="font-mono text-sm font-semibold text-slate-900 dark:text-white">{isi(teks.jejakPanel, { jejak: jejakSaring(aniBudi).join(' → ') })}</p>
                <KeranjangVonis n={vAni.banyak} lang={lang} />
                <ul className="flex flex-wrap gap-1.5 text-xs">
                  {aniBudi.ucapan.map((u, i) => (
                    <li key={u.tokoh} className="rounded-full border-2 border-emerald-600 px-2 py-0.5 font-semibold text-emerald-800 dark:border-emerald-400 dark:text-emerald-200">
                      ● {namaTokoh(u.tokoh)}: {(vAni.perlu[i] ?? 0) > 1 ? U.perlu : U.berlebih}
                    </li>
                  ))}
                </ul>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{vAni.rapi ? U.rapiYa : ''}</p>
                <p data-teks-panel={panel} className="text-sm text-slate-700 dark:text-slate-300">
                  {teksPanel}
                </p>
              </aside>
            )}
          </div>
        </div>
      </Panggung>
    </div>
  )
}
