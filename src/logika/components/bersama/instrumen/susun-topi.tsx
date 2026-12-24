import { useMemo, useState } from 'react'
import { periksaSusunTopi } from '../../../lib/periksa/susun-topi.js'
import { cariTekaTeki } from '../../../lib/teka-teki/index.js'
import { namaTokoh } from '../../../lib/tokoh.js'
import { TOMBOL } from '../gaya.js'
import { PapanPulau, topiBerikut } from '../PapanPulau.js'
import { isi, TEKS_UMUM } from '../teks.js'
import type { Topi } from '../Tokoh.js'
import { KotakHasil } from './Percobaan.js'
import type { PropsInstrumen } from './tipe.js'

/**
 * `susun-topi` (L-04): ketuk caping tiap tokoh, lalu Periksa. Gelembung
 * TIDAK menyala sambil mengetuk (anti coba-coba, 02 §D.2); mesin baru
 * menilai saat Periksa, dan solusi tidak pernah ada di DOM sebelum itu.
 */
export default function SusunTopiInstrumen({ t, lang, onSelesai }: PropsInstrumen<'susun-topi'>) {
  const T = TEKS_UMUM[lang]
  const tt = useMemo(() => cariTekaTeki(t.tekaTeki), [t.tekaTeki])
  const [topi, setTopi] = useState<Record<string, Topi>>(() => Object.fromEntries(tt.tokoh.map((x) => [x, null])))
  const [hasil, setHasil] = useState<{ benar: boolean; gagal: readonly string[] } | null>(null)
  const [denyut, setDenyut] = useState(0)
  const [percobaan, setPercobaan] = useState(0)
  const lengkap = tt.tokoh.every((x) => topi[x] !== null)
  const selesai = hasil?.benar === true

  const ketuk = (id: string) => {
    if (selesai) return
    setTopi((s) => ({ ...s, [id]: topiBerikut(s[id] ?? null) }))
    setHasil(null)
  }

  const periksa = () => {
    const h = periksaSusunTopi(tt, topi)
    if (!h.lengkap) return
    setPercobaan((p) => p + 1)
    setDenyut((d) => d + 1)
    setHasil({ benar: h.benar, gagal: h.gagal })
    if (h.benar) onSelesai()
  }

  const pesan = !hasil
    ? ''
    : hasil.benar
      ? (t.pesanBenar ?? T.benarTopi)
      : hasil.gagal.length
        ? isi(T.salahTopi, { nama: hasil.gagal.map(namaTokoh).join(T.pemisah) })
        : T.salahTopiTanpaUcapan

  return (
    <div data-susun-topi={selesai ? 'benar' : 'belum'} data-instrumen="susun-topi">
      <p className="mb-3 text-sm text-slate-700 dark:text-slate-300">{t.prompt}</p>
      <div className="mx-auto max-w-sm">
        <PapanPulau
          tekaTeki={tt}
          lang={lang}
          topi={topi}
          {...(selesai ? {} : { onKetuk: ketuk })}
          periksaLangsung={selesai}
          denyut={denyut}
          {...(t.ucapan ? { ucapan: t.ucapan } : {})}
          {...(hasil && !hasil.benar ? { sorot: hasil.gagal } : {})}
        />
      </div>
      {!selesai && (
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button type="button" data-aksi="periksa" onClick={periksa} disabled={!lengkap} className={TOMBOL}>
            {T.periksa}
          </button>
          {!lengkap && <span className="text-xs text-slate-600 dark:text-slate-400">{T.lengkapiTopi}</span>}
        </div>
      )}
      {hasil && <KotakHasil benar={hasil.benar} pesan={pesan} percobaan={percobaan} petunjuk={t.petunjuk ?? T.petunjukAlat} lang={lang} />}
    </div>
  )
}
