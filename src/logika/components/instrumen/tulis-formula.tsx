import { useId, useRef, useState } from 'react'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { setara } from '../../lib/dunia.js'
import { nilai, tulis, type Formula, type Valuasi } from '../../lib/formula.js'
import type { InstrumenLogika } from '../../lib/instrumen.js'
import { PESAN_GALAT } from '../../lib/parser.js'
import { periksaTulisFormula, type HasilTulisFormula } from '../../lib/periksa/tulis-formula.js'
import { infoTokoh } from '../../lib/tokoh.js'
import { TOMBOL, TOMBOL_SEKUNDER } from '../bersama/gaya.js'
import { KotakHasil } from '../bersama/instrumen/Percobaan.js'
import type { PropsInstrumen } from '../bersama/instrumen/tipe.js'
import { isi, TEKS_UMUM } from '../bersama/teks.js'

/**
 * `tulis-formula` (05 #27 L1–L3, #28 L1): pelajar menulis rumus dengan
 * simbol ¬ ∧ ∨ → ↔. Papan tombol layar ≥44 px (bukan keyboard ponsel);
 * kotak teks juga menerima alias ASCII dan kata (`parser.ts`). Sesudah
 * Periksa, tafsiran mesin (`tulis()`) ditampilkan, lalu dinilai dengan
 * `setara` lewat `periksaTulisFormula`. Tidak setara → umpan balik khusus
 * (`t.umpanBalik`, dicocokkan dengan setara) atau baris penyangkal.
 * Kunci tidak ada di DOM.
 */
export type TulisFormulaT = Extract<InstrumenLogika, { readonly kind: 'tulis-formula' }>

const TEKS = {
  id: {
    label: 'Rumusmu',
    tafsiran: 'Mesin membaca rumusmu sebagai: {rumus}',
    benar: 'Tepat. Rumusmu setara dengan kalimatnya.',
    penyangkal: 'Rumusmu dan kalimatnya berbeda di dunia {dunia}: di sana kalimatnya {nilaiKalimat}, rumusmu {nilaiRumus}.',
    atomAsing: '“{atom}” bukan huruf yang dipakai di sini. Pakai {daftar}.',
    hapus: 'hapus satu',
    kosongkan: 'Kosongkan',
    papan: 'Papan simbol',
    nilaiBenar: 'benar',
    nilaiSalah: 'salah',
    atomBenar: '{a} benar',
    atomSalah: '{a} salah',
    jujur: 'Jujur',
    pembual: 'Pembual',
  },
  en: {
    label: 'Your formula',
    tafsiran: 'The engine reads your formula as: {rumus}',
    benar: 'Right. Your formula is equivalent to the sentence.',
    penyangkal: 'Your formula and the sentence differ in the world {dunia}: there the sentence is {nilaiKalimat}, your formula is {nilaiRumus}.',
    atomAsing: '“{atom}” is not a letter used here. Use {daftar}.',
    hapus: 'delete one',
    kosongkan: 'Clear',
    papan: 'Symbol keypad',
    nilaiBenar: 'true',
    nilaiSalah: 'false',
    atomBenar: '{a} true',
    atomSalah: '{a} false',
    jujur: 'a Truth-teller',
    pembual: 'a Liar',
  },
} as const

const NAMA_SIMBOL: Readonly<Record<Lang, Readonly<Record<string, string>>>> = {
  id: { '¬': 'tidak', '∧': 'dan', '∨': 'atau', '→': 'kalau maka', '↔': 'sejenis', '(': 'kurung buka', ')': 'kurung tutup' },
  en: { '¬': 'not', '∧': 'and', '∨': 'or', '→': 'if then', '↔': 'same kind', '(': 'open bracket', ')': 'close bracket' },
}

/** Dunia penyangkal sebagai teks: "Raka Jujur, Tika Pembual" bila atom punya tokoh, selain itu "R benar, T salah". */
export function tulisDuniaAtom(lang: Lang, atom: readonly string[], v: Valuasi, tokohAtom?: Readonly<Record<string, string>>): string {
  const X = TEKS[lang]
  return atom
    .map((a) => {
      const tk = tokohAtom?.[a]
      if (tk) return `${infoTokoh(tk).nama} ${v[a] ? X.jujur : X.pembual}`
      return isi(v[a] ? X.atomBenar : X.atomSalah, { a })
    })
    .join(', ')
}

/** Pesan untuk satu hasil pemeriksaan (murni, diuji tes unit). */
export function pesanTulisFormula(t: TulisFormulaT, h: HasilTulisFormula, lang: Lang): string {
  const X = TEKS[lang]
  if (h.benar) return X.benar
  if ('galat' in h) {
    if (h.galat.kode === 'atom-asing') return isi(X.atomAsing, { atom: h.galat.atom ?? '', daftar: t.atom.join(', ') })
    return PESAN_GALAT[lang][h.galat.kode]
  }
  // persis sama dulu (dua jawaban keliru bisa saling setara, mis. dibalik ≡ ditidakkan), lalu setara
  const persis = JSON.stringify(h.formula)
  const khusus = t.umpanBalik?.find((u) => JSON.stringify(u.formula) === persis) ?? t.umpanBalik?.find((u) => setara(u.formula, h.formula).setara)
  if (khusus) return khusus.teks
  return isi(X.penyangkal, {
    dunia: tulisDuniaAtom(lang, t.atom, h.penyangkal, t.tokohAtom),
    nilaiKalimat: nilai(t.formula, h.penyangkal) ? X.nilaiBenar : X.nilaiSalah,
    nilaiRumus: nilai(h.formula, h.penyangkal) ? X.nilaiBenar : X.nilaiSalah,
  })
}

export function TulisFormula({ t, lang, onSelesai }: { readonly t: TulisFormulaT; readonly lang: Lang; readonly onSelesai: () => void }) {
  const T = TEKS_UMUM[lang]
  const X = TEKS[lang]
  const id = useId()
  const kotak = useRef<HTMLInputElement>(null)
  const [teks, setTeks] = useState('')
  const [hasil, setHasil] = useState<{ h: HasilTulisFormula; pesan: string; tafsiran?: string } | null>(null)
  const [percobaan, setPercobaan] = useState(0)
  const selesai = hasil?.h.benar === true

  const sisip = (s: string) => {
    const el = kotak.current
    const a = el?.selectionStart ?? teks.length
    const b = el?.selectionEnd ?? teks.length
    const baru = teks.slice(0, a) + s + teks.slice(b)
    setTeks(baru)
    setHasil(null)
    requestAnimationFrame(() => {
      el?.setSelectionRange(a + s.length, a + s.length)
    })
  }
  const hapus = () => {
    const el = kotak.current
    const a = el?.selectionStart ?? teks.length
    const b = el?.selectionEnd ?? teks.length
    const [x, y] = a === b ? [Math.max(0, a - 1), a] : [a, b]
    setTeks(teks.slice(0, x) + teks.slice(y))
    setHasil(null)
    requestAnimationFrame(() => el?.setSelectionRange(x, x))
  }

  const periksa = () => {
    const h = periksaTulisFormula(t.formula, t.atom, teks)
    const f: Formula | undefined = h.benar || 'formula' in h ? h.formula : undefined
    setHasil({ h, pesan: pesanTulisFormula(t, h, lang), ...(f ? { tafsiran: tulis(f) } : {}) })
    if (!('galat' in h)) setPercobaan((p) => p + 1)
    if (h.benar) onSelesai()
  }

  const tombol = [...t.atom, '¬', '∧', '∨', '→', '↔', '(', ')']
  return (
    <div data-instrumen="tulis-formula" data-selesai={selesai ? 'ya' : 'tidak'} className="space-y-2">
      <label htmlFor={id} className="block text-sm text-slate-700 dark:text-slate-300">
        {t.prompt}
      </label>
      <form
        className="space-y-2"
        onSubmit={(e) => {
          e.preventDefault()
          if (!selesai && teks.trim()) periksa()
        }}
      >
        <input
          id={id}
          ref={kotak}
          data-isian-formula
          aria-label={X.label}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          value={teks}
          disabled={selesai}
          onChange={(e) => {
            setTeks(e.target.value)
            setHasil(null)
          }}
          className="h-12 w-full rounded-lg border-2 border-slate-300 bg-white px-3 font-mono text-lg tracking-wide text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
        />
        {!selesai && (
          <>
            <div role="group" aria-label={X.papan} className="grid grid-cols-5 gap-1.5 min-[480px]:grid-cols-11">
              {tombol.map((s) => (
                <button
                  key={s}
                  type="button"
                  data-tombol={s}
                  aria-label={NAMA_SIMBOL[lang][s] ?? s}
                  onClick={() => sisip(s)}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border-2 border-slate-300 bg-white font-mono text-lg font-semibold text-slate-900 transition active:scale-95 hover:border-indigo-400 motion-reduce:transition-none dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
                >
                  {s}
                </button>
              ))}
              <button
                type="button"
                data-tombol="hapus"
                aria-label={X.hapus}
                onClick={hapus}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border-2 border-slate-300 bg-slate-100 text-lg text-slate-800 active:scale-95 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
              >
                ⌫
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="submit" data-aksi="periksa" disabled={teks.trim() === ''} className={TOMBOL}>
                {T.periksa}
              </button>
              <button
                type="button"
                data-aksi="kosongkan"
                disabled={teks === ''}
                onClick={() => {
                  setTeks('')
                  setHasil(null)
                }}
                className={TOMBOL_SEKUNDER}
              >
                {X.kosongkan}
              </button>
            </div>
          </>
        )}
      </form>
      {hasil?.tafsiran && (
        <p data-tafsiran className="text-sm text-slate-700 dark:text-slate-300">
          {isi(X.tafsiran, { rumus: '' })}
          <span className="font-mono font-semibold">{hasil.tafsiran}</span>
        </p>
      )}
      {hasil && 'galat' in hasil.h ? (
        <p role="alert" data-hasil="galat" className="text-sm text-amber-800 dark:text-amber-200">
          {hasil.pesan}
        </p>
      ) : (
        hasil && <KotakHasil benar={hasil.h.benar} pesan={hasil.pesan} percobaan={percobaan} petunjuk={t.petunjuk} lang={lang} />
      )}
    </div>
  )
}

export default function TulisFormulaInstrumen({ t, lang, onSelesai }: PropsInstrumen<'tulis-formula'>) {
  return <TulisFormula t={t} lang={lang} onSelesai={onSelesai} />
}
