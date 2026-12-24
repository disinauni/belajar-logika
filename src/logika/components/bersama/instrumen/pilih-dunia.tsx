import { useMemo, useState } from 'react'
import type { Lang } from '../../../../inti/lib/bahasa.js'
import type { Valuasi } from '../../../lib/formula.js'
import { normalKode, periksaPilihDunia, valuasiDariKunci, type HasilPilihDunia } from '../../../lib/periksa/pilih-dunia.js'
import { ruangValuasi } from '../../../lib/ruang-dunia.js'
import { adaTokoh, namaTokoh } from '../../../lib/tokoh.js'
import { TOMBOL } from '../gaya.js'
import { IsiKartuPulau } from '../KartuPulau.js'
import { RakDunia, type UkuranKartu } from '../RakDunia.js'
import { isi, jenisTopi, TEKS_UMUM } from '../teks.js'
import { KotakHasil } from './Percobaan.js'
import type { PropsInstrumen } from './tipe.js'

/**
 * `pilih-dunia`: ketuk kartu (atau baris, atau sel kisi pasangan kursi)
 * yang memenuhi syarat, lalu Periksa. Semua pilihan adalah tombol ≥44 px.
 * Sasaran dihitung saat Periksa (`periksaPilihDunia`), tidak pernah
 * disimpan di DOM.
 */
function IsiKartuAtom({ atom, v, ukuran, lang, label }: { atom: readonly string[]; v: Valuasi; ukuran: UkuranKartu; lang: Lang; label?: Readonly<Record<string, string>> | undefined }) {
  if (atom.every(adaTokoh)) return <IsiKartuPulau tokoh={atom} v={v} ukuran={ukuran} lang={lang} />
  return (
    <span className="flex flex-col text-left text-xs leading-tight text-slate-800 dark:text-slate-200">
      {atom.map((a) => (
        <span key={a}>
          {label?.[a] ?? (adaTokoh(a) ? namaTokoh(a) : a)} <strong aria-hidden="true">{v[a] ? '✓' : '✗'}</strong>
        </span>
      ))}
    </span>
  )
}

function KisiPasangan({
  n,
  orang,
  terpilih,
  onPilih,
  nonaktif,
}: {
  n: number
  orang: readonly [string, string]
  terpilih: ReadonlySet<string>
  onPilih: (k: string) => void
  nonaktif: boolean
}) {
  const kursi = Array.from({ length: n }, (_, i) => i + 1)
  const [x, y] = orang
  return (
    <div data-rak-dunia="pasangan-kursi" className="max-w-full overflow-hidden">
      <p className="mb-1 text-xs text-slate-600 dark:text-slate-400">
        ↓ {namaTokoh(x)} · → {namaTokoh(y)}
      </p>
      <div role="group" className="grid gap-1" style={{ gridTemplateColumns: `1.5rem repeat(${n}, minmax(0, 2.75rem))` }}>
        <span />
        {kursi.map((b) => (
          <span key={b} className="text-center text-xs font-semibold text-slate-600 dark:text-slate-400">
            {b}
          </span>
        ))}
        {kursi.flatMap((a) => [
          <span key={`l${a}`} className="self-center text-center text-xs font-semibold text-slate-600 dark:text-slate-400">
            {a}
          </span>,
          ...kursi.map((b) => {
            const k = `${a}-${b}`
            if (a === b) return <span key={k} aria-hidden="true" className="h-11 rounded bg-slate-100 dark:bg-slate-800" />
            const dipilih = terpilih.has(k)
            return (
              <button
                key={k}
                type="button"
                data-kartu={k}
                aria-pressed={dipilih}
                aria-label={`${namaTokoh(x)} ${a}, ${namaTokoh(y)} ${b}`}
                disabled={nonaktif}
                onClick={() => onPilih(k)}
                className={`h-11 rounded border-2 text-xs font-bold transition motion-reduce:transition-none ${
                  dipilih ? 'border-indigo-500 bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-100' : 'border-slate-300 bg-white hover:border-indigo-400 dark:border-slate-600 dark:bg-slate-900'
                }`}
              >
                {dipilih ? '●' : ''}
              </button>
            )
          }),
        ])}
      </div>
    </div>
  )
}

export default function PilihDuniaInstrumen({ t, lang, onSelesai }: PropsInstrumen<'pilih-dunia'>) {
  const T = TEKS_UMUM[lang]
  const r = t.ruang
  const atom = 'atom' in r ? r.atom : null
  const ruang = useMemo(() => (atom ? ruangValuasi(atom) : null), [atom])
  const [terpilih, setTerpilih] = useState<ReadonlySet<string>>(new Set())
  const [hasil, setHasil] = useState<HasilPilihDunia | null>(null)
  const [percobaan, setPercobaan] = useState(0)
  const selesai = hasil?.benar === true

  const ketuk = (k: string) => {
    setHasil(null)
    setTerpilih((s) => {
      const b = new Set(s)
      if (b.has(k)) b.delete(k)
      else b.add(k)
      return b
    })
  }
  const periksa = () => {
    const h = periksaPilihDunia(
      { ruang: r, ...(t.formula ? { formula: t.formula } : {}), ...(t.syarat ? { syarat: t.syarat } : {}), ...(t.petunjukKisi ? { petunjukKisi: t.petunjukKisi } : {}) },
      terpilih,
    )
    setPercobaan((p) => p + 1)
    setHasil(h)
    if (h.benar) onSelesai()
  }
  const sebut = (v: Valuasi) =>
    (atom ?? []).map((a) => (adaTokoh(a) ? `${namaTokoh(a)} ${jenisTopi(lang, v[a])}` : `${t.labelAtom?.[a] ?? a} ${v[a] ? '✓' : '✗'}`)).join(T.pemisah)

  const pesan = (h: HasilPilihDunia): string => {
    if (h.benar) return T.benarPilih
    const kunci = h.salahPilih ? h.contohSalah : h.contohTerlewat
    const khusus = t.umpanBalikKartu ? Object.entries(t.umpanBalikKartu).find(([k]) => atom !== null && normalKode(k) === kunci)?.[1] : undefined
    const teks = khusus ?? (h.salahPilih ? t.umpanBalik?.salahPilih : t.umpanBalik?.terlewat) ?? T.salahPilih
    if (atom && kunci) return isi(teks, { kartu: sebut(valuasiDariKunci(kunci, atom)) })
    const [a, b] = (kunci ?? '').split('-').map(Number)
    return isi(teks, { kartu: kunci ?? '', ...(a !== undefined && b !== undefined ? { a, b, d: Math.abs(a - b) } : {}) })
  }

  return (
    <div data-instrumen="pilih-dunia" data-selesai={selesai ? 'ya' : 'tidak'}>
      <p className="mb-1 text-sm text-slate-700 dark:text-slate-300">{t.prompt}</p>
      <p className="mb-3 text-xs text-slate-600 dark:text-slate-400">{T.pilihKartu}</p>
      {'pasanganKursi' in r ? (
        <KisiPasangan n={r.pasanganKursi} orang={r.orang} terpilih={terpilih} onPilih={ketuk} nonaktif={selesai} />
      ) : ruang && atom && r.tampil === 'baris' ? (
        <div role="group" className="space-y-1.5" data-rak-dunia="baris">
          {ruang.semua().map((v) => {
            const k = ruang.kunci(v)
            const dipilih = terpilih.has(k)
            return (
              <button
                key={k}
                type="button"
                data-kartu={k}
                aria-pressed={dipilih}
                disabled={selesai}
                onClick={() => ketuk(k)}
                className={`flex min-h-11 w-full items-center gap-3 rounded-lg border-2 px-3 text-left text-sm transition motion-reduce:transition-none ${
                  dipilih ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950' : 'border-slate-300 bg-white hover:border-indigo-400 dark:border-slate-600 dark:bg-slate-900'
                }`}
              >
                <span className="flex-1 text-slate-800 dark:text-slate-200">{sebut(v)}</span>
                <span aria-hidden="true" className="font-bold text-indigo-700 dark:text-indigo-300">
                  {dipilih ? '●' : '○'}
                </span>
              </button>
            )
          })}
        </div>
      ) : ruang && atom ? (
        <RakDunia
          dunia={ruang.semua()}
          kunci={ruang.kunci}
          keadaan={() => 'berdiri'}
          tampilan={ruang.semua().length <= 8 ? 'penuh' : 'mini'}
          isiKartu={(v, ukuran) => <IsiKartuAtom atom={atom} v={v} ukuran={ukuran} lang={lang} label={t.labelAtom} />}
          labelKartu={(v) => isi(T.labelKartu, { isi: sebut(v), status: terpilih.has(ruang.kunci(v)) ? T.dipilih : T.berdiri })}
          pilih={{ terpilih, onPilih: ketuk, nonaktif: selesai }}
        />
      ) : null}
      {!selesai && (
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button type="button" data-aksi="periksa" onClick={periksa} disabled={terpilih.size === 0} className={TOMBOL}>
            {T.periksa}
          </button>
          {terpilih.size === 0 && <span className="text-xs text-slate-600 dark:text-slate-400">{T.belumDipilih}</span>}
        </div>
      )}
      {hasil && <KotakHasil benar={hasil.benar} pesan={pesan(hasil)} percobaan={percobaan} petunjuk={t.petunjuk} lang={lang} />}
    </div>
  )
}
