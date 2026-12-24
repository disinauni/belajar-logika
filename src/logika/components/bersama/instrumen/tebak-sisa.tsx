import { useMemo, useState } from 'react'
import { HasilTebakan } from '../../../../inti/components/HasilTebakan.js'
import type { Valuasi } from '../../../lib/formula.js'
import { jejakUrutan } from '../../../lib/periksa/tebak-sisa.js'
import { ucapanCocok, type Ucapan } from '../../../lib/pulau.js'
import { ruangPulau } from '../../../lib/ruang-dunia.js'
import { cariTekaTeki } from '../../../lib/teka-teki/index.js'
import { infoTokoh, namaTokoh } from '../../../lib/tokoh.js'
import { TOMBOL_SEKUNDER } from '../gaya.js'
import { IsiKartuPulau, labelKartuPulau } from '../KartuPulau.js'
import { PilihBilangan } from '../PilihBilangan.js'
import { RakDunia, type KeadaanKartu } from '../RakDunia.js'
import { isi, TEKS_UMUM, teksUcapan } from '../teks.js'
import { KotakHasil } from './Percobaan.js'
import type { PropsInstrumen } from './tipe.js'

/**
 * `tebak-sisa` (#5, #7): sebelum setiap ucapan dilepas, tebak banyak
 * dunia yang akan tersisa (dinilai `jejakUrutan()`). Tebakan meleset
 * tetap memperlihatkan hasil dan putaran berlanjut (04 #5 L2); lulus bila
 * semua tebakan tepat dalam satu putaran, kalau tidak muncul tombol
 * "Ulangi dari 2ⁿ kartu". `urutan: 'pilih'` = pelajar memilih urutan.
 */
export default function TebakSisaInstrumen({ t, lang, onSelesai }: PropsInstrumen<'tebak-sisa'>) {
  const T = TEKS_UMUM[lang]
  const tt = useMemo(() => cariTekaTeki(t.tekaTeki), [t.tekaTeki])
  const ruang = useMemo(() => ruangPulau(tt.tokoh), [tt])
  const pilihSendiri = t.urutan === 'pilih'
  const urutTetap: readonly string[] = Array.isArray(t.urutan) ? t.urutan : tt.ucapan.map((u) => u.tokoh)
  const [dilepas, setDilepas] = useState<readonly string[]>([])
  const [dipilih, setDipilih] = useState<string | null>(null)
  const [hasil, setHasil] = useState<{ tepat: boolean; nyata: number; tokoh: string } | null>(null)
  const [meleset, setMeleset] = useState(0)
  const [putaran, setPutaran] = useState(1)
  const [lulus, setLulus] = useState(false)

  const ucapanDari = (x: string): Ucapan => {
    const u = tt.ucapan.find((v) => v.tokoh === x)
    if (!u) throw new Error(`${tt.id}: ${x} tidak berucap`)
    return u
  }
  const lolos = (v: Valuasi) => dilepas.every((x) => ucapanCocok(ucapanDari(x), v))
  const sisa = ruang.semua().filter(lolos).length
  const berikut = pilihSendiri ? dipilih : (urutTetap[dilepas.length] ?? null)
  const akhirPutaran = dilepas.length === urutTetap.length

  const tebak = (n: number) => {
    if (!berikut) return
    const urutan = [...dilepas, berikut]
    const nyata = jejakUrutan(tt, urutan)[urutan.length] as number
    const tepat = nyata === n
    const melesetBaru = meleset + (tepat ? 0 : 1)
    setHasil({ tepat, nyata, tokoh: berikut })
    setMeleset(melesetBaru)
    setDilepas(urutan)
    setDipilih(null)
    if (urutan.length === urutTetap.length && melesetBaru === 0) {
      setLulus(true)
      onSelesai()
    }
  }
  const ulangi = () => {
    setDilepas([])
    setDipilih(null)
    setHasil(null)
    setMeleset(0)
    setPutaran((p) => p + 1)
  }

  const keadaan = (v: Valuasi): KeadaanKartu => (lolos(v) ? 'berdiri' : 'jatuh')

  return (
    <div data-instrumen="tebak-sisa" data-selesai={lulus ? 'ya' : 'tidak'} data-putaran={putaran} className="space-y-3">
      <p className="text-sm text-slate-700 dark:text-slate-300">{t.prompt}</p>
      <ol className="space-y-2">
        {tt.ucapan.map((u) => {
          const sudah = dilepas.includes(u.tokoh)
          const info = infoTokoh(u.tokoh)
          const kelas = `flex w-full items-center gap-2 rounded-xl border-2 px-2 py-1.5 text-left text-sm ${
            sudah
              ? 'border-emerald-300 bg-emerald-50/60 text-slate-700 dark:border-emerald-800 dark:bg-emerald-900/10 dark:text-slate-300'
              : berikut === u.tokoh
                ? 'border-indigo-500 bg-white text-slate-900 dark:bg-slate-900 dark:text-white'
                : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
          }`
          const isiBaris = (
            <span>
              <strong>{info.nama}:</strong> “{teksUcapan(tt, u.tokoh, lang, t.ucapan)}” {sudah && <span aria-hidden="true">▼</span>}
            </span>
          )
          return (
            <li key={u.tokoh} data-ucapan={u.tokoh} data-dilepas={sudah ? '' : undefined}>
              {pilihSendiri && !sudah && !akhirPutaran ? (
                <button
                  type="button"
                  aria-pressed={dipilih === u.tokoh}
                  onClick={() => {
                    setDipilih(u.tokoh)
                    setHasil(null)
                  }}
                  className={`${kelas} min-h-11 hover:border-indigo-400`}
                >
                  {isiBaris}
                </button>
              ) : (
                <div className={kelas}>{isiBaris}</div>
              )}
            </li>
          )
        })}
      </ol>
      <div className="flex items-baseline justify-center gap-2" aria-live="polite">
        <span data-tersisa={sisa} className="text-3xl font-bold tabular-nums text-indigo-700 dark:text-indigo-300">
          {sisa}
        </span>
        <span className="text-sm text-slate-600 dark:text-slate-400">{T.duniaTersisa}</span>
      </div>
      <RakDunia
        dunia={ruang.semua()}
        kunci={ruang.kunci}
        keadaan={keadaan}
        isiKartu={(v, ukuran) => <IsiKartuPulau tokoh={tt.tokoh} v={v} ukuran={ukuran} lang={lang} />}
        labelKartu={(v) => labelKartuPulau(lang, tt.tokoh, v, keadaan(v))}
        labelTumpukan={(n, total) => isi(T.tumpukan, { n, total })}
      />
      {hasil && (
        <HasilTebakan tepat={hasil.tepat} judul={isi(hasil.tepat ? T.tepatTebak : T.melesetTebak, { n: hasil.nyata })}>
          {isi(T.alasanJatuh, { nama: namaTokoh(hasil.tokoh) })}
        </HasilTebakan>
      )}
      {!akhirPutaran && pilihSendiri && !dipilih && <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{T.pilihUcapan}</p>}
      {!akhirPutaran && berikut && (
        <div data-langkah={dilepas.length}>
          <p className="mb-2 text-sm font-medium text-slate-800 dark:text-slate-200">{isi(T.tebakSisa, { nama: namaTokoh(berikut) })}</p>
          <PilihBilangan key={`${putaran}-${dilepas.length}`} opsi={Array.from({ length: sisa + 1 }, (_, n) => n)} onPilih={tebak} lang={lang} />
        </div>
      )}
      {akhirPutaran && (
        <KotakHasil benar={lulus} pesan={lulus ? T.lulusSisa : T.belumLulusSisa} percobaan={putaran} petunjuk={t.petunjuk} lang={lang} />
      )}
      {akhirPutaran && !lulus && (
        <button type="button" data-aksi="ulangi" onClick={ulangi} className={TOMBOL_SEKUNDER}>
          {isi(T.ulangiDari, { n: ruang.semua().length })}
        </button>
      )}
    </div>
  )
}
