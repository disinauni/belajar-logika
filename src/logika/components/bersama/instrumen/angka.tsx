import { useId, useState } from 'react'
import { bacaBilangan, periksaAngka, umpanBalikAngka } from '../../../lib/periksa/angka.js'
import { TOMBOL } from '../gaya.js'
import { TEKS_UMUM } from '../teks.js'
import { KotakHasil } from './Percobaan.js'
import type { PropsInstrumen } from './tipe.js'

/**
 * `angka`: isian bilangan bulat tanpa satuan, dinilai persis
 * (`periksaAngka`). Jawaban salah tertentu bisa punya umpan balik sendiri
 * (`umpanBalik`, #29), sisanya `umpanBalikLain` atau teks bawaan.
 */
export default function AngkaInstrumen({ t, lang, onSelesai }: PropsInstrumen<'angka'>) {
  const T = TEKS_UMUM[lang]
  const id = useId()
  const [nilai, setNilai] = useState('')
  const [hasil, setHasil] = useState<{ valid: boolean; benar: boolean; pesan: string } | null>(null)
  const [percobaan, setPercobaan] = useState(0)
  const selesai = hasil?.benar === true

  const periksa = () => {
    const h = periksaAngka(t.kunci, nilai)
    const n = bacaBilangan(nilai)
    const pesan = h.benar ? T.benarAngka : n === null ? T.bukanBilangan : umpanBalikAngka(n, t.umpanBalik, t.umpanBalikLain, T.salahAngka)
    setHasil({ ...h, pesan })
    if (!h.valid) return
    setPercobaan((p) => p + 1)
    if (h.benar) onSelesai()
  }

  return (
    <div data-instrumen="angka" data-selesai={selesai ? 'ya' : 'tidak'}>
      <label htmlFor={id} className="mb-2 block text-sm text-slate-700 dark:text-slate-300">
        {t.prompt}
      </label>
      <form
        className="flex flex-wrap items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          if (!selesai) periksa()
        }}
      >
        <input
          id={id}
          data-isian-angka
          inputMode="numeric"
          autoComplete="off"
          value={nilai}
          disabled={selesai}
          onChange={(e) => {
            setNilai(e.target.value)
            setHasil(null)
          }}
          placeholder={T.isianAngka}
          className="h-11 w-32 rounded-lg border-2 border-slate-300 bg-white px-3 text-base tabular-nums text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
        />
        {t.akhiran && <span className="text-sm text-slate-700 dark:text-slate-300">{t.akhiran}</span>}
        {!selesai && (
          <button type="submit" data-aksi="periksa" disabled={nilai.trim() === ''} className={TOMBOL}>
            {T.periksa}
          </button>
        )}
      </form>
      {hasil && !hasil.valid && (
        <p role="alert" className="mt-2 text-sm text-amber-800 dark:text-amber-200">
          {hasil.pesan}
        </p>
      )}
      {hasil?.valid && <KotakHasil benar={hasil.benar} pesan={hasil.pesan} percobaan={percobaan} petunjuk={t.petunjuk} lang={lang} />}
    </div>
  )
}
