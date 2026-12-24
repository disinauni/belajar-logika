import { useEffect, useMemo, useRef, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { TebakPilihan } from '../../../inti/components/TebakPilihan.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import type { Valuasi } from '../../lib/formula.js'
import { duniaLolos } from '../../lib/pulau.js'
import { cariTekaTeki } from '../../lib/teka-teki/index.js'
import { namaTokoh } from '../../lib/tokoh.js'
import { PapanPulau } from '../bersama/PapanPulau.js'
import { isi, type ParafrasaUcapan } from '../bersama/teks.js'
import { KeranjangVonis } from './KeranjangVonis.js'
import { Panggung, PAPAN_RAPAT } from './Panggung.js'
import { RakPulau } from './RakPulau.js'
import { labelVonis, vonisDari } from './teks.js'

/**
 * L-21 BengkelTekaTeki mode `bungkam` (#32, 06 #32) atas pulau
 * Cici–Dodi–Euis dari #5 (`u1.cici-dodi-euis-mustahil`, panggilan balik).
 * Awal: 8 kartu jatuh, keranjang mustahil. Tebakan dikunci dulu, lalu
 * gelembung pilihan dibungkam otomatis (`tidak-ada` → Cici sebagai
 * pengungkapan). Sesudahnya gelembung bisa diketuk; paling banyak satu
 * dibungkam sekaligus. Saat Dodi dibungkam, garis tabrakan Cici–Euis
 * muncul dan tetap tampil samar. onDicoba: ketiganya pernah dibungkam.
 */
type IdTebak = 'cici' | 'dodi' | 'euis' | 'tidak-ada'
export const PULAU_BUNGKAM = 'u1.cici-dodi-euis-mustahil'

export interface TeksBengkelBungkam {
  readonly label: string
  readonly pemicu: string
  readonly opsiTebakan: readonly { readonly id: string; readonly teks: string }[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly tepat: string
  readonly meleset: string
  readonly bungkam: string
  readonly suarakan: string
  readonly dibungkam: string
  readonly tabrakan: string
  readonly ketuk: string
  readonly aria: string
  readonly ariaSuara: string
}

export function BengkelBungkam({ teks, ucapan, lang, onDicoba }: { readonly teks: TeksBengkelBungkam; readonly ucapan?: ParafrasaUcapan; readonly lang: Lang; readonly onDicoba?: () => void }) {
  const t = useMemo(() => cariTekaTeki(PULAU_BUNGKAM), [])
  const [tebak, setTebak] = useState<IdTebak | null>(null)
  const [diam, setDiam] = useState<string | null>(null)
  const [pernah, setPernah] = useState<readonly string[]>([])
  const [tabrakan, setTabrakan] = useState(false)
  const sudah = useRef(false)

  const bungkam = (x: string | null) => {
    setDiam(x)
    if (x) setPernah((p) => (p.includes(x) ? p : [...p, x]))
    if (x === 'dodi') setTabrakan(true)
  }
  useEffect(() => {
    if (pernah.length === t.tokoh.length && !sudah.current) {
      sudah.current = true
      onDicoba?.()
    }
  }, [pernah, t.tokoh.length, onDicoba])

  const aktif = useMemo(() => (diam ? { ...t, id: `${t.id}#tanpa-${diam}`, ucapan: t.ucapan.filter((u) => u.tokoh !== diam) } : t), [t, diam])
  const lolos = useMemo(() => duniaLolos(aktif), [aktif])
  const kunciLolos = new Set(lolos.map((v) => t.tokoh.map((x) => (v[x] ? 'T' : 'F')).join('')))
  const bertahan = (v: Valuasi) => kunciLolos.has(t.tokoh.map((x) => (v[x] ? 'T' : 'F')).join(''))
  const n = lolos.length
  const keranjang = labelVonis(lang, vonisDari(n))

  return (
    <div data-peraga="bengkel" data-mode="bungkam" data-dibungkam={diam ?? ''}>
      <Panggung
        label={teks.label}
        pemicu={teks.pemicu}
        tebakan={
          <TebakPilihan<IdTebak>
            opsi={teks.opsiTebakan as readonly { id: IdTebak; teks: string }[]}
            nilai={tebak}
            onPilih={(x) => {
              setTebak(x)
              bungkam(x === 'tidak-ada' ? 'cici' : x)
            }}
          />
        }
        hasil={
          tebak ? (
            <HasilTebakan tepat={tebak === 'cici'} judul={tebak === 'cici' ? teks.tepat : teks.meleset}>
              {teks.umpanBalikTebakan[tebak]}
            </HasilTebakan>
          ) : undefined
        }
      >
        <div className="space-y-3">
          {tebak && <p className="text-sm text-slate-700 dark:text-slate-300">{teks.ketuk}</p>}
          <div className="relative">
            {tabrakan && (
              <div
                data-tabrakan="cici-euis"
                data-kuat={diam === 'dodi' ? 'ya' : 'tidak'}
                className={`mx-[16%] mb-1 flex flex-col items-center transition-opacity duration-500 motion-reduce:transition-none ${diam === 'dodi' ? 'opacity-100' : 'opacity-45'}`}
              >
                <span className="text-xs font-semibold text-red-700 dark:text-red-300">⚡ {teks.tabrakan}</span>
                <span aria-hidden="true" className="mt-0.5 block h-2.5 w-full rounded-t border-x-2 border-t-2 border-dashed border-red-500 dark:border-red-400" />
              </div>
            )}
            <div className={PAPAN_RAPAT}>
              <PapanPulau
                tekaTeki={t}
                lang={lang}
                topi={Object.fromEntries(t.tokoh.map((x) => [x, null]))}
                periksaLangsung={false}
                denyut={0}
                {...(ucapan ? { ucapan } : {})}
                {...(diam ? { bungkam: new Set([diam]) } : {})}
                {...(tebak ? { onKetukGelembung: (x: string) => bungkam(diam === x ? null : x) } : {})}
              />
            </div>
          </div>
          <KeranjangVonis n={n} lang={lang} />
          <RakPulau tokoh={t.tokoh} bertahan={bertahan} lang={lang} nyala />
          <p className="sr-only" aria-live="polite">
            {tebak ? (diam ? isi(teks.aria, { nama: namaTokoh(diam), n, keranjang }) : isi(teks.ariaSuara, { n, keranjang })) : ''}
          </p>
        </div>
      </Panggung>
    </div>
  )
}
