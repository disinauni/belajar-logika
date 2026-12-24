import type { ReactNode } from 'react'

/**
 * Rak kartu dunia generik (L-10, 03 L4). Satu kartu = satu dunia, dalam
 * urutan baku ruangnya. Kartu tidak cocok JATUH (bergeser turun, miring,
 * meredup) tetapi tetap terlihat samar, supaya yang hilang bisa dihitung.
 *
 * Tampilan menurut banyak kartu (03 L8): ≤8 penuh, ≤16 mini, ≤48
 * kelompok berlabel (bila `kelompok` diberi), di atas itu tumpukan +
 * penghitung. Kartu hanya tampilan (boleh <44 px), KECUALI dalam mode
 * `pilih`: kartu menjadi tombol ≥44 px (03 L7).
 *
 * Tidak ada jawaban di DOM (03 L6): `data-kartu` memuat kunci dunia
 * (identitas, bukan solusi) dan `data-keadaan` hanya keadaan tampil.
 */
export type KeadaanKartu = 'berdiri' | 'jatuh' | 'nyala' | 'redup'
export type UkuranKartu = 'penuh' | 'mini'
export type TampilanRak = 'otomatis' | 'penuh' | 'mini' | 'kelompok' | 'tumpukan'

export interface RakDuniaProps<W> {
  readonly dunia: readonly W[]
  readonly kunci: (w: W) => string
  readonly keadaan: (w: W) => KeadaanKartu
  readonly isiKartu: (w: W, ukuran: UkuranKartu) => ReactNode
  /** Label aksesibel per kartu (sudah termasuk keadaannya). */
  readonly labelKartu: (w: W) => string
  readonly tampilan?: TampilanRak
  readonly kelompok?: (w: W) => { readonly kunci: string; readonly label: string }
  readonly pilih?: { readonly terpilih: ReadonlySet<string>; readonly onPilih: (kunci: string) => void; readonly nonaktif?: boolean }
  /** Teks penghitung untuk tampilan tumpukan. */
  readonly labelTumpukan?: (berdiri: number, total: number) => string
  readonly labelRak?: string
}

export function tampilanUntuk(n: number, adaKelompok: boolean): Exclude<TampilanRak, 'otomatis'> {
  if (n <= 8) return 'penuh'
  if (n <= 16) return 'mini'
  if (n <= 48 && adaKelompok) return 'kelompok'
  if (n <= 48) return 'mini'
  return 'tumpukan'
}

const gayaKeadaan = (k: KeadaanKartu, i: number): { className: string; style: { transitionDelay: string } } => ({
  className:
    k === 'jatuh'
      ? 'translate-y-2 rotate-6 border-dashed border-slate-300 opacity-30 dark:border-slate-700'
      : k === 'redup'
        ? 'border-slate-200 opacity-45 dark:border-slate-800'
        : k === 'nyala'
          ? 'border-amber-500 bg-amber-50 shadow-sm dark:border-amber-400 dark:bg-amber-900/25'
          : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900',
  style: { transitionDelay: k === 'jatuh' ? `${(i % 4) * 60}ms` : '0ms' },
})

export function RakDunia<W>({ dunia, kunci, keadaan, isiKartu, labelKartu, tampilan = 'otomatis', kelompok, pilih, labelTumpukan, labelRak }: RakDuniaProps<W>) {
  const t = tampilan === 'otomatis' ? tampilanUntuk(dunia.length, kelompok !== undefined) : tampilan
  const berdiri = dunia.filter((w) => keadaan(w) !== 'jatuh').length

  if (t === 'tumpukan')
    return (
      <div data-rak-dunia="tumpukan" data-berdiri={berdiri} className="flex items-center gap-4" aria-label={labelRak}>
        <div className="relative h-20 w-16 shrink-0" aria-hidden="true">
          {[3, 2, 1, 0].map((d) => (
            <div key={d} className="absolute inset-0 rounded-md border-2 border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900" style={{ transform: `translate(${d * 3}px, ${-d * 3}px)` }} />
          ))}
        </div>
        <p className="text-sm text-slate-700 dark:text-slate-300" aria-live="polite">
          <span className="block text-2xl font-bold tabular-nums text-indigo-700 dark:text-indigo-300">{berdiri.toLocaleString()}</span>
          {labelTumpukan?.(berdiri, dunia.length) ?? `${berdiri} / ${dunia.length}`}
        </p>
      </div>
    )

  const ukuran: UkuranKartu = t === 'penuh' ? 'penuh' : 'mini'
  const kartu = (w: W, i: number) => {
    const k = kunci(w)
    const kd = keadaan(w)
    const g = gayaKeadaan(kd, i)
    const dipilih = pilih?.terpilih.has(k) ?? false
    const kelas = `flex min-w-0 flex-col items-center justify-center rounded-lg border-2 px-0.5 py-1 transition-all duration-500 ease-in motion-reduce:transition-none ${g.className} ${
      dipilih ? 'ring-[3px] ring-indigo-500 ring-offset-1 dark:ring-offset-slate-950' : ''
    }`
    if (pilih)
      return (
        <button
          key={k}
          type="button"
          data-kartu={k}
          data-keadaan={kd}
          aria-pressed={dipilih}
          aria-label={labelKartu(w)}
          disabled={pilih.nonaktif}
          onClick={() => pilih.onPilih(k)}
          style={g.style}
          className={`${kelas} min-h-11 cursor-pointer hover:border-indigo-400 disabled:cursor-default`}
        >
          {isiKartu(w, ukuran)}
          {dipilih && (
            <span aria-hidden="true" className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
              ●
            </span>
          )}
        </button>
      )
    return (
      <div key={k} role="img" data-kartu={k} data-keadaan={kd} aria-label={labelKartu(w)} style={g.style} className={kelas}>
        {isiKartu(w, ukuran)}
      </div>
    )
  }

  const kolom = ukuran === 'penuh' ? 'grid-cols-2 min-[400px]:grid-cols-4' : 'grid-cols-4'

  if (t === 'kelompok' && kelompok) {
    const grup: { kunci: string; label: string; isi: { w: W; i: number }[] }[] = []
    dunia.forEach((w, i) => {
      const g = kelompok(w)
      const ada = grup.find((x) => x.kunci === g.kunci)
      if (ada) ada.isi.push({ w, i })
      else grup.push({ ...g, isi: [{ w, i }] })
    })
    return (
      <div data-rak-dunia="kelompok" data-berdiri={berdiri} className="space-y-2" aria-label={labelRak}>
        {grup.map((g) => (
          <div key={g.kunci} data-kelompok={g.kunci} className="rounded-lg border border-slate-200 p-1.5 dark:border-slate-800">
            <p className="mb-1 text-xs font-semibold text-slate-600 dark:text-slate-400">{g.label}</p>
            <div className="grid grid-cols-4 gap-1 min-[400px]:grid-cols-8">{g.isi.map(({ w, i }) => kartu(w, i))}</div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div data-rak-dunia={t} data-berdiri={berdiri} className={`grid gap-1.5 ${kolom}`} aria-label={labelRak}>
      {dunia.map((w, i) => kartu(w, i))}
    </div>
  )
}
