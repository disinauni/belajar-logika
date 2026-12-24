import type { ComponentType, ReactNode } from 'react'
import type { Lang } from '../../../../inti/lib/bahasa.js'
import type { Instrumen } from '../../../../inti/lib/latihan.js'
import { adalahLogika, type InstrumenLesson, type InstrumenLogika, type KindLogika } from '../../../lib/instrumen.js'
import type { PropsInstrumen } from './tipe.js'

/**
 * Pemeta `kind` instrumen logika → komponen (02 §D.3), lewat slot
 * `khusus` LatihanBergerbang yang SUDAH ada di inti (inti tidak disunting,
 * 01 §11 butir 7).
 *
 * Komponen dicari otomatis: setiap berkas `<kind>.tsx` di folder ini
 * (instrumen dasar fondasi) dan di `components/instrumen/` (instrumen
 * milik unit, mis. `isi-kisi.tsx`) dengan ekspor `default`. Agen unit
 * menambah instrumen dengan BERKAS BARU, tanpa menyunting berkas ini.
 */
type KomponenInstrumen = ComponentType<PropsInstrumen<KindLogika>>

const modul = import.meta.glob<{ readonly default?: KomponenInstrumen }>(['./*.tsx', '../../instrumen/*.tsx'], { eager: true })

export const KOMPONEN_INSTRUMEN: Readonly<Record<string, KomponenInstrumen>> = (() => {
  const hasil: Record<string, KomponenInstrumen> = {}
  for (const [jalur, m] of Object.entries(modul)) {
    const kind = jalur.replace(/^.*\/|\.tsx$/g, '')
    if (!/^[a-z]+(-[a-z]+)*$/.test(kind) || !m.default) continue
    if (hasil[kind]) throw new Error(`Komponen instrumen "${kind}" ada dua (bersama/instrumen dan instrumen/)`)
    hasil[kind] = m.default
  }
  return hasil
})()

export function RenderInstrumen({ t, lang, onSelesai }: { readonly t: InstrumenLogika; readonly lang: Lang; readonly onSelesai: () => void }) {
  const K = KOMPONEN_INSTRUMEN[t.kind]
  if (!K) throw new Error(`Instrumen "${t.kind}" belum punya komponen (components/instrumen/${t.kind}.tsx)`)
  return <K t={t} lang={lang} onSelesai={onSelesai} />
}

/**
 * Ubah tahap lesson logika menjadi props `LatihanBergerbang`: instrumen
 * logika menjadi tahap `khusus` (judul tetap tampil sebagai label
 * tahap), dan rendernya digabung dengan slot `khusus` milik lesson.
 *
 *   const { tahap, khusus } = latihanBergerbang(k.latihan, lang, { 'kartu-x': … })
 *   <LatihanBergerbang tahap={tahap} khusus={khusus} … />
 */
export function latihanBergerbang(
  latihan: readonly InstrumenLesson[],
  lang: Lang,
  khususLesson: Readonly<Record<string, (onSelesai: () => void) => ReactNode>> = {},
): { tahap: readonly Instrumen[]; khusus: Readonly<Record<string, (onSelesai: () => void) => ReactNode>> } {
  const khusus: Record<string, (onSelesai: () => void) => ReactNode> = { ...khususLesson }
  const tahap = latihan.map((t): Instrumen => {
    if (!adalahLogika(t)) return t
    if (khusus[t.id]) throw new Error(`Id tahap "${t.id}" dipakai dua kali`)
    khusus[t.id] = (onSelesai) => <RenderInstrumen t={t} lang={lang} onSelesai={onSelesai} />
    return { kind: 'khusus', id: t.id, judul: t.judul }
  })
  return { tahap, khusus }
}
