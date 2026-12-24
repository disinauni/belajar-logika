import { langkahLangsung, memenuhi, ruangKisi, type Domain, type Kisi, type Langkah } from '../../lib/kisi.js'
import type { Penempatan } from '../../lib/ruang-dunia.js'

/**
 * Pembantu headless komponen Unit 3 di atas `kisi.ts` (fondasi). Tidak
 * menghitung sendiri: semua lewat ruang permutasi dan langkah langsung.
 */

export type SusunanSebagian = Readonly<Record<string, string | undefined>>

/** Susunan lengkap yang cocok dengan susunan sebagian (benda terpasang tetap). */
export function lengkapan(k: Kisi, s: SusunanSebagian): Penempatan[] {
  return ruangKisi(k)
    .semua()
    .filter((w) => k.orang.every((o) => s[o] === undefined || w[o] === s[o]))
}

/**
 * Petunjuk yang SUDAH dilanggar susunan sebagian: tidak ada satu pun cara
 * melengkapinya yang memenuhi petunjuk itu (peraga #15, 03 L12).
 */
export function petunjukDilanggar(k: Kisi, s: SusunanSebagian): number[] {
  const ws = lengkapan(k, s)
  return k.petunjuk.flatMap((p, i) => (ws.some((w) => memenuhi(w, p, k)) ? [] : [i]))
}

/** Kisi dengan sebagian petunjuk saja (urut indeks asli). */
export const kisiSebagian = (k: Kisi, idx: readonly number[]): Kisi => ({ ...k, petunjuk: idx.map((i) => k.petunjuk[i]).filter((p) => p !== undefined) })

/** Banyak susunan yang lolos petunjuk-petunjuk ber-indeks `idx`. */
export const sisaSusunan = (k: Kisi, idx: readonly number[]): Penempatan[] =>
  ruangKisi(k)
    .semua()
    .filter((w) => idx.every((i) => memenuhi(w, k.petunjuk[i] as Kisi['petunjuk'][number], k)))

/**
 * Langkah langsung tambahan sesudah petunjuk `baru` dilepas, mulai dari
 * domain sesudah `lama`. Indeks sebab petunjuk dipetakan balik ke indeks
 * asli, supaya label "karena P3" benar.
 */
export function langkahTambahan(k: Kisi, lama: readonly number[], baru: number, domain?: Domain): { langkah: Langkah[]; domain: Domain; keadaan: 'selesai' | 'macet' | 'runtuh' } {
  const idx = [...lama, baru]
  const h = langkahLangsung(kisiSebagian(k, idx), domain)
  return {
    domain: h.domain,
    keadaan: h.keadaan,
    langkah: lengkapiSilang(
      k,
      domain,
      h.langkah.map((l) => (l.sebab.jenis === 'petunjuk' ? { ...l, sebab: { jenis: 'petunjuk', indeks: idx[l.sebab.indeks] as number } } : l)),
    ),
  }
}

/**
 * Centang "kolom tinggal satu" di `kisi.ts` mengganti domain baris itu
 * langsung, tanpa mencatat silang untuk sisa barisnya. Untuk tampilan
 * kisi, silang tersirat itu dicatat sebagai langkah (sebab: baris orang
 * itu sudah punya ✓), supaya setiap sel yang dikeluarkan domain terisi.
 */
export function lengkapiSilang(k: Kisi, domain: Domain | undefined, langkah: readonly Langkah[]): Langkah[] {
  const tersilang = new Set(k.orang.flatMap((o) => k.benda.filter((b) => domain && !(domain[o] ?? []).includes(b)).map((b) => kunciSel(o, b))))
  const keluar: Langkah[] = []
  for (const l of langkah) {
    keluar.push(l)
    if (l.aksi === 'silang') tersilang.add(kunciSel(l.orang, l.benda))
    if (l.aksi === 'centang' && l.sebab.jenis === 'kolom')
      for (const b of k.benda)
        if (b !== l.benda && !tersilang.has(kunciSel(l.orang, b))) {
          tersilang.add(kunciSel(l.orang, b))
          keluar.push({ sebab: { jenis: 'baris', orang: l.orang }, aksi: 'silang', orang: l.orang, benda: b })
        }
  }
  return keluar
}

export type IsiSel = 'kosong' | 'silang' | 'centang' | 'pensil-silang' | 'pensil-centang'
export const kunciSel = (o: string, b: string): string => `${o}|${b}`
