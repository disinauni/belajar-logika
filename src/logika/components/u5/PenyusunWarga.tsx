import { useState } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { kalimat } from '../../lib/kalimat.js'
import { namaTokoh } from '../../lib/tokoh.js'
import { TOMBOL, TOMBOL_SEKUNDER } from '../bersama/gaya.js'
import { isi } from '../bersama/teks.js'
import { WARNA_TOPI } from '../bersama/Tokoh.js'
import { alasanTakSah, bentukAwal, keFormula, SEMUA_NAMA_BENTUK, type Bentuk, type Literal, type NamaBentuk } from './ruang-warga.js'
import { TEKS_U5 } from './teks.js'

/**
 * Penyusun Warga (L-18 versi bengkel, 06 §0.2): baris 1 pilih bentuk
 * (8 tombol ≥44 px), baris 2 slot berupa tombol warga + sakelar jenis
 * J/P, pratinjau kalimat ID/EN di gelembung, lalu Pasang / Diam / Batal.
 * Ruang tertutup dan bisa dihitung persis (44/104/190 kalimat).
 * Setiap perubahan dikirim lewat `onUbah` (bengkel hidup #34).
 */
export interface PenyusunWargaProps {
  readonly tokoh: readonly string[]
  readonly pengucap: string
  readonly lang: Lang
  readonly onPasang: (s: Bentuk) => void
  readonly onDiam?: () => void
  readonly onBatal?: () => void
  readonly awal?: Bentuk
  readonly nonaktif?: boolean
  /** label tombol pasang (bawaan "Pasang") */
  readonly labelPasang?: string
}

const LABEL_BENTUK: Record<NamaBentuk, keyof (typeof TEKS_U5)['id']> = {
  satu: 'bentukSatu',
  dan: 'bentukDan',
  atau: 'bentukAtau',
  kalau: 'bentukKalau',
  sejenis: 'bentukSejenis',
  beda: 'bentukBeda',
  tepat1j: 'bentukTepat1j',
  tepat1p: 'bentukTepat1p',
}

const kelasPil = (aktif: boolean) =>
  `inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-lg border-2 px-2.5 text-sm font-semibold transition active:scale-95 disabled:opacity-40 motion-reduce:transition-none ${
    aktif
      ? 'border-indigo-600 bg-indigo-600 text-white dark:border-indigo-400 dark:bg-indigo-500'
      : 'border-slate-300 bg-white text-slate-800 hover:border-indigo-400 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100'
  }`

export function PenyusunWarga({ tokoh, pengucap, lang, onPasang, onDiam, onBatal, awal, nonaktif = false, labelPasang }: PenyusunWargaProps) {
  const T = TEKS_U5[lang]
  const [s, setS] = useState<Bentuk | null>(awal ?? null)
  const ctx = { tokoh, pengucap }
  const nama = (x: string) => (x === pengucap ? T.aku : namaTokoh(x))
  const alasan = s ? alasanTakSah(s, tokoh) : null
  const pratinjau = s && !alasan ? kalimat(keFormula(s, tokoh), ctx, lang) : null

  const tombolWarga = (pilih: string, onPilih: (x: string) => void, kunci: string) => (
    <div className="flex flex-wrap gap-1.5" role="group" aria-label={T.pilihWarga}>
      {tokoh.map((x) => (
        <button key={x} type="button" data-slot={kunci} data-warga={x} aria-pressed={pilih === x} disabled={nonaktif} onClick={() => onPilih(x)} className={kelasPil(pilih === x)}>
          {nama(x)}
        </button>
      ))}
    </div>
  )
  const tombolJenis = (l: Literal, onJenis: (j: boolean) => void, kunci: string) => (
    <div className="flex gap-1.5" role="group">
      {[true, false].map((j) => (
        <button
          key={String(j)}
          type="button"
          data-slot={kunci}
          data-jenis={j ? 'J' : 'P'}
          aria-pressed={l.jujur === j}
          aria-label={isi(T.labelJenis, { nama: nama(l.x), jenis: j ? (lang === 'en' ? 'Truth-teller' : 'jujur') : lang === 'en' ? 'Liar' : 'pembual' })}
          disabled={nonaktif}
          onClick={() => onJenis(j)}
          className={kelasPil(l.jujur === j)}
        >
          <span aria-hidden="true" className={`inline-block h-3 w-3 ${j ? 'rounded-t-full' : 'rounded-sm -skew-x-12'}`} style={{ background: j ? WARNA_TOPI.jujur : WARNA_TOPI.pembual }} />
          {j ? T.jenisJ : T.jenisP}
        </button>
      ))}
    </div>
  )
  const slotLiteral = (l: Literal, ubah: (l: Literal) => void, n: number) => (
    <fieldset className="space-y-1.5 rounded-lg border border-slate-200 p-2 dark:border-slate-700">
      <legend className="px-1 text-xs font-semibold text-slate-600 dark:text-slate-400">{isi(T.labelSlot, { n })}</legend>
      {tombolWarga(l.x, (x) => ubah({ ...l, x }), `l${n}`)}
      {tombolJenis(l, (jujur) => ubah({ ...l, jujur }), `l${n}`)}
    </fieldset>
  )

  return (
    <div data-penyusun-warga data-pengucap={pengucap} className="space-y-2">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">{T.pilihBentuk}</p>
      <div className="flex flex-wrap gap-1.5">
        {SEMUA_NAMA_BENTUK.filter((b) => (b === 'sejenis' || b === 'beda' || b === 'tepat1j' || b === 'tepat1p' ? tokoh.length >= 2 : true)).map((b) => (
          <button key={b} type="button" data-bentuk={b} aria-pressed={s?.b === b} disabled={nonaktif} onClick={() => setS(bentukAwal(b, tokoh, pengucap))} className={kelasPil(s?.b === b)}>
            {T[LABEL_BENTUK[b]]}
          </button>
        ))}
      </div>
      {s && (s.b === 'satu' || s.b === 'dan' || s.b === 'atau' || s.b === 'kalau') && (
        <div className="grid gap-2 sm:grid-cols-2">
          {slotLiteral(s.l1, (l1) => setS({ ...s, l1 }), 1)}
          {s.b !== 'satu' && slotLiteral(s.l2, (l2) => setS({ ...s, l2 }), 2)}
        </div>
      )}
      {s && (s.b === 'sejenis' || s.b === 'beda') && (
        <div className="grid gap-2 sm:grid-cols-2">
          <fieldset className="space-y-1.5 rounded-lg border border-slate-200 p-2 dark:border-slate-700">
            <legend className="px-1 text-xs font-semibold text-slate-600 dark:text-slate-400">{isi(T.labelSlot, { n: 1 })}</legend>
            {tombolWarga(s.x, (x) => setS({ ...s, x }), 'x')}
          </fieldset>
          <fieldset className="space-y-1.5 rounded-lg border border-slate-200 p-2 dark:border-slate-700">
            <legend className="px-1 text-xs font-semibold text-slate-600 dark:text-slate-400">{isi(T.labelSlot, { n: 2 })}</legend>
            {tombolWarga(s.y, (y) => setS({ ...s, y }), 'y')}
          </fieldset>
        </div>
      )}
      <p data-pratinjau={pratinjau ? 'lengkap' : 'belum'} aria-live="polite" className="min-h-11 rounded-2xl border-2 border-dashed border-indigo-300 bg-indigo-50/60 px-3 py-2 text-sm text-slate-900 dark:border-indigo-700 dark:bg-indigo-950/40 dark:text-slate-100">
        {pratinjau ? `“${pratinjau}”` : alasan === 'sama' ? T.kalimatSama : alasan === 'warga-sama' ? T.wargaSama : T.belumAda}
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" data-aksi="pasang" disabled={nonaktif || !s || alasan !== null} onClick={() => s && onPasang(s)} className={TOMBOL}>
          {labelPasang ?? T.pasang}
        </button>
        {onDiam && (
          <button type="button" data-aksi="diam" disabled={nonaktif} onClick={onDiam} className={TOMBOL_SEKUNDER}>
            {T.diam}
          </button>
        )}
        {onBatal && (
          <button type="button" data-aksi="batal" disabled={nonaktif} onClick={onBatal} className={TOMBOL_SEKUNDER}>
            {T.batal}
          </button>
        )}
      </div>
    </div>
  )
}
