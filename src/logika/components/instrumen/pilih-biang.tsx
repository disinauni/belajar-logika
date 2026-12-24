import { useMemo, useState } from 'react'
import { kalimat } from '../../lib/kalimat.js'
import { cariTekaTeki } from '../../lib/teka-teki/index.js'
import { namaTokoh } from '../../lib/tokoh.js'
import { TOMBOL } from '../bersama/gaya.js'
import { KotakHasil } from '../bersama/instrumen/Percobaan.js'
import type { PropsInstrumen } from '../bersama/instrumen/tipe.js'
import { PapanPulau } from '../bersama/PapanPulau.js'
import { isi, TEKS_UMUM } from '../bersama/teks.js'
import { nilaiPilihBiang, tanpaUcapan } from '../u5/biang.js'
import { PAPAN_RAPAT } from '../u5/Panggung.js'
import { TEKS_U5 } from '../u5/teks.js'

/**
 * `pilih-biang` (#32 L1–L2 mode `biang`, #33 L1/L3 mode `berlebih`):
 * pelajar menandai ucapan, lalu Periksa. Tanpa umpan balik sebelum
 * Periksa (02 §D.2). Sesudah Periksa pertama, setiap ucapan diberi angka
 * dunia bila ucapan itu dihapus sendirian, supaya pelajar bisa memeriksa
 * alasan mesin. Tombol himpunan kosong hanya ada bila `kosong` diisi.
 * Penilaian: `periksaPilihBiang` (fondasi) lewat `nilaiPilihBiang`.
 */
export default function PilihBiangInstrumen({ t, lang, onSelesai }: PropsInstrumen<'pilih-biang'>) {
  const T = TEKS_UMUM[lang]
  const U = TEKS_U5[lang]
  const tk = useMemo(() => cariTekaTeki(t.tekaTeki), [t.tekaTeki])
  const [pilihan, setPilihan] = useState<ReadonlySet<number>>(new Set())
  const [kosong, setKosong] = useState(false)
  const [hasil, setHasil] = useState<{ benar: boolean; pesan: string } | null>(null)
  const [percobaan, setPercobaan] = useState(0)
  const selesai = hasil?.benar === true
  const angka = percobaan > 0

  const tandai = (i: number) => {
    const p = new Set(pilihan)
    if (p.has(i)) p.delete(i)
    else p.add(i)
    setPilihan(p)
    setKosong(false)
    setHasil(null)
  }
  const pilihKosong = () => {
    setKosong((k) => !k)
    setPilihan(new Set())
    setHasil(null)
  }
  const periksa = () => {
    const h = nilaiPilihBiang(tk, t.mode, pilihan, kosong, t, lang)
    setPercobaan((p) => p + 1)
    setHasil(h)
    if (h.benar) onSelesai()
  }
  const siap = kosong || pilihan.size > 0

  return (
    <div data-instrumen="pilih-biang" data-mode={t.mode} data-selesai={selesai ? 'ya' : 'tidak'} className="space-y-3">
      <p className="text-sm text-slate-700 dark:text-slate-300">{t.prompt}</p>
      <div className={PAPAN_RAPAT}>
        <PapanPulau tekaTeki={tk} lang={lang} topi={Object.fromEntries(tk.tokoh.map((x) => [x, null]))} periksaLangsung={false} denyut={0} />
      </div>
      <ul className="space-y-1.5">
        {tk.ucapan.map((u, i) => {
          const nama = namaTokoh(u.tokoh)
          const teks = kalimat(u.isi, { tokoh: tk.tokoh, pengucap: u.tokoh }, lang)
          const on = pilihan.has(i)
          return (
            <li key={u.tokoh}>
              <button
                type="button"
                data-pilih-ucapan={u.tokoh}
                aria-pressed={on}
                aria-label={isi(U.labelPilihUcapan, { nama, kalimat: teks })}
                disabled={selesai}
                onClick={() => tandai(i)}
                className={`flex min-h-11 w-full flex-wrap items-center gap-x-2 gap-y-0.5 rounded-xl border-2 px-3 py-2 text-left text-sm transition motion-reduce:transition-none disabled:cursor-default ${
                  on ? 'border-indigo-600 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-950' : 'border-slate-300 bg-white hover:border-indigo-400 dark:border-slate-600 dark:bg-slate-900'
                }`}
              >
                <span aria-hidden="true" className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 text-xs font-bold ${on ? 'border-indigo-600 bg-indigo-600 text-white dark:border-indigo-400 dark:bg-indigo-500' : 'border-slate-400 dark:border-slate-500'}`}>
                  {on ? '✓' : ''}
                </span>
                <span className="font-semibold text-slate-900 dark:text-white">{nama}:</span>
                <span className="flex-1 text-slate-800 dark:text-slate-200">“{teks}”</span>
                {angka && (
                  <span data-angka={tanpaUcapan(tk, i)} className="w-full pl-7 text-xs text-slate-600 dark:text-slate-400">
                    {isi(t.mode === 'biang' ? U.angkaBungkam : U.angkaMati, { n: tanpaUcapan(tk, i) })}
                  </span>
                )}
              </button>
            </li>
          )
        })}
      </ul>
      {t.kosong && (
        <button
          type="button"
          data-aksi="kosong"
          aria-pressed={kosong}
          disabled={selesai}
          onClick={pilihKosong}
          className={`min-h-11 rounded-xl border-2 px-3 text-sm font-semibold transition motion-reduce:transition-none ${
            kosong ? 'border-indigo-600 bg-indigo-600 text-white dark:border-indigo-400 dark:bg-indigo-500' : 'border-slate-300 bg-white text-slate-800 hover:border-indigo-400 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100'
          }`}
        >
          {t.kosong}
        </button>
      )}
      {!selesai && (
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" data-aksi="periksa" onClick={periksa} disabled={!siap} className={TOMBOL}>
            {T.periksa}
          </button>
          {!siap && <span className="text-xs text-slate-600 dark:text-slate-400">{U.tandaiDulu}</span>}
        </div>
      )}
      {hasil && <KotakHasil benar={hasil.benar} pesan={hasil.pesan} percobaan={percobaan} petunjuk={t.petunjuk} lang={lang} />}
    </div>
  )
}
