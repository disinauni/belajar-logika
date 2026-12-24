import { useMemo, useState } from 'react'
import type { Formula } from '../../../lib/formula.js'
import type { HasilBaca, KonteksKalimat } from '../../../lib/kalimat.js'
import { kosakata as ambilKosakata } from '../../../lib/kosakata.js'
import { periksaSusunKalimat } from '../../../lib/periksa/susun-kalimat.js'
import { cariTekaTeki } from '../../../lib/teka-teki/index.js'
import { TOMBOL } from '../gaya.js'
import { PapanPulau } from '../PapanPulau.js'
import { PenyusunKalimat } from '../PenyusunKalimat.js'
import { isi, TEKS_UMUM } from '../teks.js'
import { KotakHasil } from './Percobaan.js'
import type { PropsInstrumen } from './tipe.js'

/**
 * `susun-kalimat` (L-18): susun kalimat dari ubin, lalu Periksa. Mesin
 * menilai menurut `sasaran` (dunia / setara / tunggalUntuk / jawabYaJika).
 * Palet dari `ubin` atau kosakata terdaftar (`kosakata: 'u5-…'`).
 * Untuk `tunggalUntuk`, papan pulau ditampilkan; mode 'ganti' mencoret
 * ucapan lama tokoh itu (#32 L4).
 */
export default function SusunKalimatInstrumen({ t, lang, onSelesai }: PropsInstrumen<'susun-kalimat'>) {
  const T = TEKS_UMUM[lang]
  const kos = t.kosakata ? ambilKosakata(t.kosakata) : undefined
  const palet = t.ubin ?? kos?.ubin ?? []
  const atomLain = t.atomLain ?? kos?.atomLain
  const ctx: KonteksKalimat = { tokoh: t.tokoh, ...(t.pengucap ? { pengucap: t.pengucap } : {}), ...(atomLain ? { atomLain } : {}) }
  const keterangan = kos?.keterangan ? Object.fromEntries(Object.entries(kos.keterangan).map(([k, v]) => [k, v ? v[lang] : ''])) : undefined
  const papan = useMemo(() => ('tunggalUntuk' in t.sasaran ? cariTekaTeki(t.sasaran.tunggalUntuk.tekaTeki) : null), [t.sasaran])
  const ganti = 'tunggalUntuk' in t.sasaran && t.sasaran.tunggalUntuk.mode === 'ganti' ? t.sasaran.tunggalUntuk.tokoh : null

  const [formula, setFormula] = useState<Formula | null>(null)
  const [hasil, setHasil] = useState<{ benar: boolean; pesan: string } | null>(null)
  const [percobaan, setPercobaan] = useState(0)
  const selesai = hasil?.benar === true

  const ubah = (_: unknown, h: HasilBaca) => {
    setFormula(h.ok ? h.formula : null)
    setHasil(null)
  }
  const periksa = () => {
    if (!formula) return
    const h = periksaSusunKalimat(t.sasaran, formula, t.tokoh)
    setPercobaan((p) => p + 1)
    if (h.benar) {
      setHasil({ benar: true, pesan: T.benarKalimat })
      onSelesai()
      return
    }
    const bawaan = { 'dunia-beda': T.salahDunia, 'tidak-setara': T.salahSetara, 'tidak-tunggal': T.salahTunggal, 'jawaban-salah': T.salahJawab }[h.alasan]
    setHasil({ benar: false, pesan: isi(t.umpanBalik?.[h.alasan] ?? bawaan, { n: h.banyak ?? 0 }) })
  }

  return (
    <div data-instrumen="susun-kalimat" data-selesai={selesai ? 'ya' : 'tidak'} className="space-y-3">
      <p className="text-sm text-slate-700 dark:text-slate-300">{t.prompt}</p>
      {papan && (
        <div className="mx-auto max-w-sm">
          <PapanPulau
            tekaTeki={papan}
            lang={lang}
            topi={Object.fromEntries(papan.tokoh.map((x) => [x, null]))}
            periksaLangsung={false}
            denyut={0}
            {...(ganti ? { bungkam: new Set([ganti]) } : {})}
          />
          {ganti && <p className="mt-2 text-center text-xs text-slate-600 dark:text-slate-400">{T.kalimatLama}</p>}
        </div>
      )}
      <PenyusunKalimat
        palet={palet}
        ctx={ctx}
        lang={lang}
        onUbah={ubah}
        nonaktif={selesai}
        bentuk={'jawabYaJika' in t.sasaran ? 'pertanyaan' : 'pernyataan'}
        {...(keterangan ? { keterangan } : {})}
      />
      {!selesai && (
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" data-aksi="periksa" onClick={periksa} disabled={!formula} className={TOMBOL}>
            {T.periksa}
          </button>
          {!formula && <span className="text-xs text-slate-600 dark:text-slate-400">{T.lengkapiKalimat}</span>}
        </div>
      )}
      {hasil && <KotakHasil benar={hasil.benar} pesan={hasil.pesan} percobaan={percobaan} petunjuk={t.petunjuk} lang={lang} />}
    </div>
  )
}
