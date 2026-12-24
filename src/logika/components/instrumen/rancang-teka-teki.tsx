import { useEffect, useState } from 'react'
import { periksaRancang } from '../../lib/periksa/rancang-teka-teki.js'
import { KotakHasil } from '../bersama/instrumen/Percobaan.js'
import type { PropsInstrumen } from '../bersama/instrumen/tipe.js'
import { isi } from '../bersama/teks.js'
import { daftarNama, Pembuat, type HasilPeriksaPembuat } from '../u5/Pembuat.js'
import { rancanganKosong } from '../u5/pembuat.js'
import { TEKS_U5 } from '../u5/teks.js'

/**
 * `rancang-teka-teki` (#34 L3): Pembuat mulai kosong (3 warga pertama
 * dari `tokoh` diam, sisanya palet). Gerbang + lencana "Tepat satu" =
 * `periksaRancang(syarat)` (tunggal dan ≥ minTokoh). Lencana "Rapi"
 * bonus, tidak menggerbangi. Lencana disimpan di localStorage
 * `logika:lencana:JPNN` (dari id latihan), tanpa URL/tombol bagikan
 * (keputusan pemimpin). Petunjuk bergilir sesudah 3 kali nol/banyak
 * berturut-turut (02 §D.2).
 */
interface Lencana {
  readonly tepatSatu: boolean
  readonly rapi: boolean
}
export const kunciLencana = (id: string): string => `logika:lencana:${(id.split('-')[0] ?? id).toUpperCase()}`
const bacaLencana = (k: string): Lencana => {
  try {
    const j = JSON.parse(window.localStorage.getItem(k) ?? '{}') as Partial<Lencana>
    return { tepatSatu: j.tepatSatu === true, rapi: j.rapi === true }
  } catch {
    return { tepatSatu: false, rapi: false }
  }
}

export default function RancangTekaTekiInstrumen({ t, lang, onSelesai }: PropsInstrumen<'rancang-teka-teki'>) {
  const T = TEKS_U5[lang]
  const kunci = kunciLencana(t.id)
  const [lencana, setLencana] = useState<Lencana>({ tepatSatu: false, rapi: false })
  const [hasil, setHasil] = useState<{ benar: boolean; pesan: string } | null>(null)
  const [percobaan, setPercobaan] = useState(0)
  const [gagalBeruntun, setGagalBeruntun] = useState(0)
  const [petunjukKe, setPetunjukKe] = useState(0)
  useEffect(() => setLencana(bacaLencana(kunci)), [kunci])

  const onPeriksa = (h: HasilPeriksaPembuat) => {
    const r = periksaRancang({ minTokoh: t.syarat.minTokoh }, h.t)
    setPercobaan((p) => p + 1)
    const st = h.v.status
    if (st !== 'tunggal') {
      const g = gagalBeruntun + 1
      setGagalBeruntun(g)
      if (g >= 3 && g % 3 === 0) setPetunjukKe((k) => k + 1)
      setHasil({ benar: false, pesan: st === 'nol' ? T.rNol : isi(T.rBanyak, { n: h.v.banyak }) })
      return
    }
    setGagalBeruntun(0)
    if (!r.cukupTokoh) {
      setHasil({ benar: false, pesan: T.rKurangWarga })
      return
    }
    const baru = { tepatSatu: true, rapi: lencana.rapi || h.v.rapi }
    setLencana(baru)
    try {
      window.localStorage.setItem(kunci, JSON.stringify(baru))
    } catch {
      /* penyimpanan tidak tersedia: lencana tetap tampil di sesi ini */
    }
    setHasil({ benar: true, pesan: h.v.rapi ? T.rRapi : isi(T.rBelumRapi, { daftar: daftarNama(h.berlebih, lang) }) })
    if (r.lulus) onSelesai()
  }
  const petunjuk = petunjukKe > 0 ? (petunjukKe % 2 === 1 ? T.rPetunjuk1 : T.rPetunjuk2) : null

  return (
    <div data-instrumen="rancang-teka-teki" className="space-y-3">
      <p className="text-sm text-slate-700 dark:text-slate-300">{t.prompt}</p>
      <Pembuat
        lang={lang}
        palet={t.tokoh}
        awal={rancanganKosong(t.tokoh.slice(0, 3))}
        idTekaTeki={`latihan.${t.id}`}
        onPeriksa={onPeriksa}
        kotakHasil={() =>
          hasil ? (
            <div className="space-y-2">
              <KotakHasil benar={hasil.benar} pesan={hasil.pesan} percobaan={percobaan} lang={lang} />
              {petunjuk && !hasil.benar && (
                <p data-petunjuk-rancang role="note" className="rounded border border-indigo-200 bg-indigo-50 px-3 py-2 text-sm text-indigo-900 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-100">
                  <span className="font-semibold">{T.petunjukLabel}: </span>
                  {petunjuk}
                </p>
              )}
            </div>
          ) : null
        }
      />
      <div data-lencana={[lencana.tepatSatu ? 'tepat-satu' : '', lencana.rapi ? 'rapi' : ''].filter(Boolean).join(',')} className="flex flex-wrap items-center gap-2 text-sm">
        <span className="font-semibold text-slate-700 dark:text-slate-300">{T.lencana}:</span>
        {(
          [
            ['tepatSatu', T.lencanaTepat],
            ['rapi', T.lencanaRapi],
          ] as const
        ).map(([k, label]) => (
          <span
            key={k}
            className={`rounded-full border-2 px-2.5 py-0.5 text-xs font-semibold ${
              lencana[k] ? 'border-amber-500 bg-amber-100 text-amber-900 dark:border-amber-400 dark:bg-amber-900/40 dark:text-amber-100' : 'border-dashed border-slate-300 text-slate-500 dark:border-slate-600 dark:text-slate-400'
            }`}
          >
            {lencana[k] ? '★' : '☆'} {label}
          </span>
        ))}
      </div>
    </div>
  )
}
