import { useState } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { infoTokoh } from '../../lib/tokoh.js'
import { TOMBOL } from '../bersama/gaya.js'
import { Gelembung } from '../bersama/Gelembung.js'
import { KotakHasil } from '../bersama/instrumen/Percobaan.js'
import { isi, TEKS_UMUM } from '../bersama/teks.js'
import { Tokoh } from '../bersama/Tokoh.js'
import { BarisanBenda } from './BarisanBenda.js'
import { KAUS, periksaKaus, type HasilKaus } from './data.js'

/**
 * #8 L1 "Lemari Wati" (L-09 mode latihan, `khusus`). Ketuk kaus yang
 * mungkin milik Wati, lalu Periksa. Tanpa umpan balik sebelum Periksa
 * (03 L12); kunci dihitung `periksaKaus` saat diperiksa, tidak di DOM.
 */
export interface TeksKausWati {
  readonly prompt: string
  readonly ucapan: string
  readonly belumPilih: string
  readonly warna: Readonly<Record<string, string>>
  readonly labelKaus: string
  readonly dipilih: string
  readonly pesanBenar: string
  readonly adaBiru: string
  readonly kurang: string
}

export function KausWati({ teks, lang, onSelesai }: { readonly teks: TeksKausWati; readonly lang: Lang; readonly onSelesai: () => void }) {
  const T = TEKS_UMUM[lang]
  const wati = infoTokoh('wati')
  const [terpilih, setTerpilih] = useState<ReadonlySet<string>>(new Set())
  const [hasil, setHasil] = useState<HasilKaus | null>(null)
  const [percobaan, setPercobaan] = useState(0)
  const selesai = hasil?.benar === true

  const ketuk = (id: string) => {
    setHasil(null)
    setTerpilih((s) => {
      const b = new Set(s)
      if (b.has(id)) b.delete(id)
      else b.add(id)
      return b
    })
  }
  const periksa = () => {
    const h = periksaKaus(terpilih)
    setPercobaan((p) => p + 1)
    setHasil(h)
    if (h.benar) onSelesai()
  }
  const pesan = !hasil ? '' : hasil.benar ? teks.pesanBenar : hasil.alasan === 'ada-biru' ? teks.adaBiru : teks.kurang

  return (
    <div data-instrumen="kaus-wati" data-selesai={selesai ? 'ya' : 'tidak'} className="space-y-3">
      <p className="text-sm text-slate-700 dark:text-slate-300">{teks.prompt}</p>
      <div className="flex items-end gap-2">
        <Tokoh id="wati" nama={wati.nama} topi={false} warnaBaju={wati.warnaBaju} labelAria={isi(T.labelTokoh, { nama: wati.nama, jenis: T.pembual })} huruf={{ jujur: T.hurufJujur, pembual: T.hurufPembual }} />
        <div className="mb-10 min-w-0 flex-1">
          <Gelembung teks={teks.ucapan} status="netral" denyut={0} labelStatus={wati.nama} />
        </div>
      </div>
      <BarisanBenda
        benda={KAUS}
        bentuk="kaus"
        labelWarna={teks.warna}
        labelBenda={(b, k) => isi(teks.labelKaus, { warna: teks.warna[b.warna] ?? b.warna }) + (k === 'dipilih' ? `, ${teks.dipilih}` : '')}
        pilih={{ terpilih, onPilih: ketuk, nonaktif: selesai }}
        dataAttr={{ 'data-lemari-wati': '' }}
      />
      {!selesai && (
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" data-aksi="periksa" onClick={periksa} disabled={terpilih.size === 0} className={TOMBOL}>
            {T.periksa}
          </button>
          {terpilih.size === 0 && <span className="text-xs text-slate-600 dark:text-slate-400">{teks.belumPilih}</span>}
        </div>
      )}
      {hasil && <KotakHasil benar={hasil.benar} pesan={pesan} percobaan={percobaan} lang={lang} />}
    </div>
  )
}
