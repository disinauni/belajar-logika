import { useMemo, useState } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { atomDi, type Formula } from '../../lib/formula.js'
import { periksaSusunKalimat, tekaTekiDenganKalimat } from '../../lib/periksa/susun-kalimat.js'
import { duniaLolos, selesaikan } from '../../lib/pulau.js'
import { cariTekaTeki } from '../../lib/teka-teki/index.js'
import { namaTokoh } from '../../lib/tokoh.js'
import { KotakHasil } from '../bersama/instrumen/Percobaan.js'
import { PapanPulau } from '../bersama/PapanPulau.js'
import { isi, TEKS_UMUM, tulisDunia } from '../bersama/teks.js'
import { KeranjangVonis } from './KeranjangVonis.js'
import { PAPAN_RAPAT } from './Panggung.js'
import { PenyusunWarga } from './PenyusunWarga.js'
import { RakPulau } from './RakPulau.js'
import { keFormula, type Bentuk } from './ruang-warga.js'

/**
 * Tahap khusus tambal/ganti (#31 L1–L2, #32 L4): pelajar menyusun SATU
 * kalimat untuk `tokoh` dengan Penyusun Warga (ruang tertutup 06 §0.2),
 * lalu Periksa. Penilaian eksak `periksaSusunKalimat` sasaran
 * `tunggalUntuk` (mode tambah/ganti fondasi). Rak tertutup selama
 * menyusun dan terbuka sesudah Periksa. Umpan balik menurut vonis, dan
 * untuk vonis banyak menurut apakah kalimat menyebut pengucapnya
 * (hukum separuh #7). Petunjuk alat sesudah 3 kali meleset.
 */
export interface TeksTahapTambal {
  readonly prompt: string
  readonly tekaTeki: string
  readonly tokoh: string
  readonly mode: 'tambah' | 'ganti'
  readonly nol: string
  readonly banyakTanpa: string
  readonly banyakDengan: string
  readonly pesanBenar: string
  readonly petunjuk: string
}

export function LatihanTambal({ id, teks, lang, onSelesai }: { readonly id: string; readonly teks: TeksTahapTambal; readonly lang: Lang; readonly onSelesai: () => void }) {
  const T = TEKS_UMUM[lang]
  const t = useMemo(() => cariTekaTeki(teks.tekaTeki), [teks.tekaTeki])
  const tokoh = t.tokoh.includes(teks.tokoh) ? t.tokoh : [...t.tokoh, teks.tokoh]
  const sasaran = { tunggalUntuk: { tekaTeki: teks.tekaTeki, tokoh: teks.tokoh, mode: teks.mode } } as const
  const [kalimatBaru, setKalimatBaru] = useState<Formula | null>(null)
  const [hasil, setHasil] = useState<{ benar: boolean; pesan: string } | null>(null)
  const [percobaan, setPercobaan] = useState(0)
  const selesai = hasil?.benar === true

  // sebelum kalimat baru: dunia soal (tanpa ucapan tokoh yang diganti)
  const dasar = useMemo(() => ({ ...t, tokoh, ucapan: t.ucapan.filter((u) => u.tokoh !== teks.tokoh) }), [t, tokoh, teks.tokoh])
  const m = duniaLolos(dasar).length
  const papan = kalimatBaru ? tekaTekiDenganKalimat(sasaran.tunggalUntuk, kalimatBaru) : { ...t, tokoh }
  const lolos = kalimatBaru && hasil ? duniaLolos(papan) : null
  const kunciLolos = new Set((lolos ?? []).map((v) => tokoh.map((x) => (v[x] ? 'T' : 'F')).join('')))

  const pasang = (s: Bentuk) => {
    const f = keFormula(s, tokoh)
    const h = periksaSusunKalimat(sasaran, f)
    setKalimatBaru(f)
    setPercobaan((p) => p + 1)
    const baru = tekaTekiDenganKalimat(sasaran.tunggalUntuk, f)
    const sol = selesaikan(baru).solusi
    if (h.benar) {
      setHasil({ benar: true, pesan: isi(teks.pesanBenar, { solusi: sol[0] ? tulisDunia(lang, tokoh, sol[0]) : '' }) })
      onSelesai()
      return
    }
    const n = sol.length
    const sebut = atomDi(f).includes(teks.tokoh)
    setHasil({ benar: false, pesan: isi(n === 0 ? teks.nol : sebut ? teks.banyakDengan : teks.banyakTanpa, { n, m, nama: namaTokoh(teks.tokoh) }) })
  }

  return (
    <div data-instrumen="tambal" data-tahap-khusus={id} data-selesai={selesai ? 'ya' : 'tidak'} className="space-y-3">
      <p className="text-sm text-slate-700 dark:text-slate-300">{teks.prompt}</p>
      <div className={PAPAN_RAPAT}>
        <PapanPulau
          tekaTeki={papan}
          lang={lang}
          topi={Object.fromEntries(tokoh.map((x) => [x, null]))}
          periksaLangsung={false}
          denyut={percobaan}
          {...(teks.mode === 'ganti' && !kalimatBaru ? { bungkam: new Set([teks.tokoh]) } : {})}
        />
      </div>
      {teks.mode === 'ganti' && <p className="text-center text-xs text-slate-600 dark:text-slate-400">{T.kalimatLama}</p>}
      <PenyusunWarga tokoh={tokoh} pengucap={teks.tokoh} lang={lang} onPasang={pasang} nonaktif={selesai} labelPasang={T.periksa} />
      <KeranjangVonis n={lolos ? lolos.length : null} lang={lang} />
      <RakPulau tokoh={tokoh} bertahan={(v) => kunciLolos.has(tokoh.map((x) => (v[x] ? 'T' : 'F')).join(''))} lang={lang} tertutup={!lolos} nyala />
      {hasil && <KotakHasil benar={hasil.benar} pesan={hasil.pesan} percobaan={percobaan} petunjuk={teks.petunjuk} lang={lang} />}
    </div>
  )
}
