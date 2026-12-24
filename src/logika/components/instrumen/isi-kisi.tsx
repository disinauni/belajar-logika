import { useMemo, useState } from 'react'
import { memenuhi } from '../../lib/kisi.js'
import { periksaIsiKisi } from '../../lib/periksa/isi-kisi.js'
import { entriKisi } from '../../lib/teka-teki/index.js'
import { TOMBOL, TOMBOL_SEKUNDER } from '../bersama/gaya.js'
import { KotakHasil } from '../bersama/instrumen/Percobaan.js'
import type { PropsInstrumen } from '../bersama/instrumen/tipe.js'
import { isi, TEKS_UMUM } from '../bersama/teks.js'
import { BangkuDeret } from '../u3/BangkuDeret.js'
import { KartuPetunjuk } from '../u3/KartuPetunjuk.js'
import { kunciSel, type IsiSel, type SusunanSebagian } from '../u3/kisi-bantu.js'
import { KisiSilang } from '../u3/KisiSilang.js'
import { MejaAngkringan } from '../u3/MejaAngkringan.js'
import { namaP, TEKS_U3 } from '../u3/teks-u3.js'

/**
 * `isi-kisi` (02 §D.1, milik Unit 3): susun pasangan satu-satu, lalu
 * Periksa. Tiga tampilan (`mode`): 'meja' (L-13, letakkan benda di depan
 * orang), 'kisi' (L-14, ✓/✗; bawaan), 'bangku' (L-15, dudukkan orang).
 *
 * Tidak ada umpan balik selama menyusun (02 §D.2). Sesudah Periksa,
 * mesin menilai (`periksaIsiKisi`) dan umpan balik dibangkitkan dari
 * susunan pelajar: petunjuk pertama yang dilanggar. Karena kisi
 * terdaftar bertanda tunggal (tes registri), susunan lengkap tanpa
 * petunjuk dilanggar pasti benar.
 */
type Hasil = { readonly benar: boolean; readonly pesan: string; readonly langgar: readonly number[] }

export default function IsiKisiInstrumen({ t, lang, onSelesai }: PropsInstrumen<'isi-kisi'>) {
  const T = TEKS_U3[lang]
  const k = useMemo(() => entriKisi(t.kisi).kisi, [t.kisi])
  const label = (b: string) => t.labelBenda?.[b] ?? b
  const mode = t.mode ?? 'kisi'
  const [susunan, setSusunan] = useState<SusunanSebagian>({})
  const [hasil, setHasil] = useState<Hasil | null>(null)
  const [percobaan, setPercobaan] = useState(0)
  const selesai = hasil?.benar === true
  const [tanda, setTanda] = useState<Readonly<Record<string, IsiSel>>>({})
  const [alat, setAlat] = useState<'tinta' | 'pensil'>('tinta')
  const lengkap = k.orang.every((o) => susunan[o] !== undefined)

  const ketukSel = (o: string, b: string) => {
    const kk = kunciSel(o, b)
    const s = tanda[kk] ?? 'kosong'
    const baru: IsiSel =
      alat === 'tinta'
        ? s === 'centang'
          ? 'silang'
          : s === 'silang'
            ? 'kosong'
            : 'centang'
        : s === 'pensil-centang'
          ? 'pensil-silang'
          : s === 'pensil-silang'
            ? 'kosong'
            : 'pensil-centang'
    setTanda({ ...tanda, [kk]: baru })
    setHasil(null)
  }

  const periksaKisi = (): boolean => {
    const centang = (o: string) => k.benda.filter((b) => tanda[kunciSel(o, b)] === 'centang')
    if (k.orang.some((o) => centang(o).length !== 1)) {
      const adaPensil = Object.values(tanda).some((x) => x === 'pensil-centang')
      setHasil({ benar: false, pesan: adaPensil ? T.pensilTakDinilai : T.barisPerluSatu, langgar: [] })
      return false
    }
    const ganda = k.benda.find((b) => k.orang.filter((o) => tanda[kunciSel(o, b)] === 'centang').length > 1)
    if (ganda) {
      setHasil({ benar: false, pesan: isi(T.kolomGanda, { b: label(ganda) }), langgar: [] })
      return false
    }
    return true
  }

  const periksa = () => {
    if (mode === 'kisi') {
      if (!periksaKisi()) return
      const s: Record<string, string> = Object.fromEntries(k.orang.map((o) => [o, k.benda.find((b) => tanda[kunciSel(o, b)] === 'centang') as string]))
      nilai(s)
      return
    }
    if (!lengkap) {
      setHasil({ benar: false, pesan: mode === 'bangku' ? T.belumLengkapBangku : T.belumLengkapMeja, langgar: [] })
      return
    }
    nilai(susunan as Readonly<Record<string, string>>)
  }

  const nilai = (w: Readonly<Record<string, string>>) => {
    const h = periksaIsiKisi(k, w)
    const langgar = k.petunjuk.flatMap((p, i) => (memenuhi(w, p, k) ? [] : [i]))
    setPercobaan((p) => p + 1)
    setHasil({ benar: h.benar, pesan: h.benar ? T.benarKisi : isi(T.salahPetunjuk, { p: namaP(langgar[0] ?? 0) }), langgar })
    if (h.benar) onSelesai()
  }

  return (
    <div data-instrumen="isi-kisi" data-mode={mode} data-selesai={selesai ? 'ya' : 'tidak'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{t.prompt}</p>
      {t.teksPetunjuk && (
        <div className="mb-3 grid gap-1.5">
          {t.teksPetunjuk.map((p, i) => (
            <KartuPetunjuk key={i} indeks={i} teks={p} status={hasil && !hasil.benar && hasil.langgar[0] === i ? 'dilanggar' : 'biasa'} lang={lang} />
          ))}
        </div>
      )}
      {mode === 'meja' && (
        <>
          <p className="mb-2 text-xs text-slate-600 dark:text-slate-400">{T.pilihBenda}</p>
          <MejaAngkringan
            orang={k.orang}
            benda={k.benda}
            label={label}
            susunan={susunan}
            lang={lang}
            nonaktif={selesai}
            onUbah={(s) => {
              setSusunan(s)
              setHasil(null)
            }}
          />
        </>
      )}
      {mode === 'bangku' && (
        <>
          <p className="mb-2 text-xs text-slate-600 dark:text-slate-400">{T.pilihOrang}</p>
          <BangkuDeret
            orang={k.orang}
            kursi={k.benda}
            susunan={susunan}
            lang={lang}
            nonaktif={selesai}
            onUbah={(s) => {
              setSusunan(s)
              setHasil(null)
            }}
          />
        </>
      )}
      {mode === 'kisi' && (
        <>
          <p className="mb-2 text-xs text-slate-600 dark:text-slate-400">
            {T.alatKisi} {t.pensil ? T.alatPensil : ''}
          </p>
          {t.pensil && !selesai && (
            <div className="mb-2 flex flex-wrap items-center gap-2" role="group" aria-label={`${T.tinta} / ${T.pensil}`}>
              {(['tinta', 'pensil'] as const).map((x) => (
                <button
                  key={x}
                  type="button"
                  data-alat={x}
                  aria-pressed={alat === x}
                  onClick={() => setAlat(x)}
                  className={`inline-flex min-h-11 items-center rounded-lg border-2 px-3 text-sm font-semibold ${
                    alat === x ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300 bg-white text-slate-700 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'
                  } ${x === 'pensil' ? 'border-dashed' : ''}`}
                >
                  {x === 'pensil' ? `✎ ${T.pensil}` : T.tinta}
                </button>
              ))}
              <button
                type="button"
                data-aksi="hapus-pensil"
                onClick={() => {
                  setTanda(Object.fromEntries(Object.entries(tanda).filter(([, v]) => !v.startsWith('pensil'))))
                  setHasil(null)
                }}
                className={TOMBOL_SEKUNDER}
              >
                {T.hapusPensil}
              </button>
            </div>
          )}
          <KisiSilang orang={k.orang} benda={k.benda} label={label} isiSel={tanda} lang={lang} onKetuk={ketukSel} nonaktif={selesai} />
        </>
      )}
      {!selesai && (
        <div className="mt-3">
          <button type="button" data-aksi="periksa" onClick={periksa} className={TOMBOL}>
            {TEKS_UMUM[lang].periksa}
          </button>
        </div>
      )}
      {hasil && (hasil.benar || hasil.langgar.length > 0) && <KotakHasil benar={hasil.benar} pesan={hasil.pesan} percobaan={percobaan} petunjuk={t.petunjuk} lang={lang} />}
      {hasil && !hasil.benar && hasil.langgar.length === 0 && (
        <p role="alert" className="mt-2 text-sm text-amber-800 dark:text-amber-200">
          {hasil.pesan}
        </p>
      )}
    </div>
  )
}
