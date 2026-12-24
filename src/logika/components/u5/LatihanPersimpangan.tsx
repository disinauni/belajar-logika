import { useState } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { setara } from '../../lib/dunia.js'
import type { Formula } from '../../lib/formula.js'
import type { HasilBaca, KonteksKalimat } from '../../lib/kalimat.js'
import { konteksKosakata, kosakata } from '../../lib/kosakata.js'
import { periksaSusunKalimat } from '../../lib/periksa/susun-kalimat.js'
import { TOMBOL } from '../bersama/gaya.js'
import { KotakHasil } from '../bersama/instrumen/Percobaan.js'
import { PenyusunKalimat } from '../bersama/PenyusunKalimat.js'
import { isi, TEKS_UMUM } from '../bersama/teks.js'
import { DuniaSimpang, type TeksDuniaSimpang } from './DuniaSimpang.js'
import { isiDunia, J, kategori, RUANG_PERSIMPANGAN } from './persimpangan.js'

/**
 * Tahap khusus #30 L1/L2: rancang pertanyaan dari ubin `u5-persimpangan`,
 * lalu Periksa. Penilaian eksak `periksaSusunKalimat` (sasaran
 * `jawabYaJika`); sesudah Periksa keempat dunia mini diisi seperti di
 * peraga, dan umpan balik mengikuti kategori 06 #30 (kebalikan / tetap /
 * sebagian {k} dari 4). Tanpa umpan balik sebelum Periksa (02 §D.2).
 */
export interface TeksTahapSimpang {
  readonly prompt: string
  readonly sasaran: Formula
  readonly pesanBenar: string
  readonly kebalikan: string
  readonly tetap: string
  readonly sebagian: string
  readonly samaPeraga: string
  readonly petunjuk: string
  readonly tepatLabel: string
}

export function LatihanPersimpangan({
  id,
  teks,
  teksDunia,
  label,
  lang,
  onSelesai,
}: {
  readonly id: string
  readonly teks: TeksTahapSimpang
  readonly teksDunia: TeksDuniaSimpang
  readonly label: { readonly sesuai: string; readonly tidak: string }
  readonly lang: Lang
  readonly onSelesai: () => void
}) {
  const T = TEKS_UMUM[lang]
  const kos = kosakata('u5-persimpangan')
  const ctx: KonteksKalimat = konteksKosakata(kos, { tokoh: [] })
  const keterangan = Object.fromEntries(Object.entries(kos.keterangan ?? {}).map(([k, v]) => [k, v ? v[lang] : '']))
  const [formula, setFormula] = useState<Formula | null>(null)
  const [diperiksa, setDiperiksa] = useState<Formula | null>(null)
  const [hasil, setHasil] = useState<{ benar: boolean; pesan: string } | null>(null)
  const [percobaan, setPercobaan] = useState(0)
  const selesai = hasil?.benar === true

  const ubah = (_: unknown, h: HasilBaca) => {
    setFormula(h.ok ? h.formula : null)
    setHasil(null)
    setDiperiksa(null)
  }
  const periksa = () => {
    if (!formula) return
    const h = periksaSusunKalimat({ jawabYaJika: { sasaran: teks.sasaran, penjawab: 'jujur', ruang: RUANG_PERSIMPANGAN } }, formula)
    const kat = kategori(formula, teks.sasaran)
    setPercobaan((p) => p + 1)
    setDiperiksa(formula)
    if (h.benar) {
      setHasil({ benar: true, pesan: teks.pesanBenar })
      onSelesai()
      return
    }
    const pesan = setara(formula, J).setara ? teks.samaPeraga : kat.kategori === 'tetap' ? teks.tetap : kat.kategori === 'kebalikan' ? teks.kebalikan : isi(teks.sebagian, { k: kat.k })
    setHasil({ benar: false, pesan })
  }
  const dunia = diperiksa ? isiDunia(diperiksa, teks.sasaran) : null

  return (
    <div data-instrumen="persimpangan" data-tahap-khusus={id} data-selesai={selesai ? 'ya' : 'tidak'} className="space-y-3">
      <p className="text-sm text-slate-700 dark:text-slate-300">{teks.prompt}</p>
      <PenyusunKalimat palet={kos.ubin} ctx={ctx} lang={lang} onUbah={ubah} nonaktif={selesai} bentuk="pertanyaan" maks={7} keterangan={keterangan} />
      {!selesai && (
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" data-aksi="periksa" onClick={periksa} disabled={!formula} className={TOMBOL}>
            {T.periksa}
          </button>
          {!formula && <span className="text-xs text-slate-600 dark:text-slate-400">{T.lengkapiKalimat}</span>}
        </div>
      )}
      {dunia && (
        <div className="space-y-1">
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">{teks.tepatLabel}</p>
          <DuniaSimpang teks={teksDunia} hasil={dunia} kunciUlang={String(percobaan)} lang={lang} labelTepat={{ ya: label.sesuai, tidak: label.tidak }} />
        </div>
      )}
      {hasil && <KotakHasil benar={hasil.benar} pesan={hasil.pesan} percobaan={percobaan} petunjuk={teks.petunjuk} lang={lang} />}
    </div>
  )
}
