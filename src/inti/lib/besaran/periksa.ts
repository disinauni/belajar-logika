import type { Lang } from '../bahasa.js'
import { bacaAngka } from './angka.js'
import { dimEqual, DIMENSIONLESS } from './dimensi.js'
import { bacaSatuan } from './satuan.js'

/**
 * Pemeriksa jawaban angka + satuan (instrumen NUM+sat korpus fisika).
 *
 * Lib hanya mengembalikan KODE + parameter; kalimat ID/EN dirangkai di
 * pesan.ts. Hasil punya tiga status, bukan dua: `klarifikasi` (1.000 ambigu,
 * huruf besar yang salah) TIDAK dihitung sebagai percobaan.
 *
 * Kebijakan pembulatan (jujur, v1 tidak menilai angka penting -- ⟂U5 belum
 * dipetakan): benar bila |x − x*| ≤ max(r·|x*|, a) dengan r bawaan 1%, ATAU
 * bila x* dibulatkan ke banyak angka penting yang ditulis pelajar (minimal
 * `angkaPentingMin`, bawaan 2) sama dengan jawaban pelajar.
 */
export interface Jebakan {
  /** Nilai salah yang dikenal, dalam satuan SOAL. */
  readonly nilai: number
  readonly toleransiRelatif?: number
  /** id miskonsepsi korpus, mis. 'mis.sudut-dari-permukaan'. */
  readonly miskonsepsi: string
  /** Ditulis dalam bahasa berkas konten (konten EN punya pesannya sendiri). */
  readonly pesan: string
}

export interface SoalBesaran {
  readonly nilai: number
  /** Satuan kunci; '' bila jawaban tak bersatuan (indeks bias, perbesaran). */
  readonly satuan: string
  readonly toleransiRelatif?: number
  readonly toleransiMutlak?: number
  /** Terima juga −nilai (jarak bertanda boleh ditulis tanpa tanda). Opsional, aditif Unit 5 (#29). */
  readonly terimaDuaTanda?: boolean
  readonly angkaPentingMin?: number
  /** 'ketat': satuan harus salah satu dari `satuanDiterima` (mis. ° bukan rad). */
  readonly modeSatuan?: 'dimensional' | 'ketat'
  readonly satuanDiterima?: readonly string[]
  readonly jebakan?: readonly Jebakan[]
  readonly deteksiRasio?: boolean
  /** Pesan tambahan saat benar (mis. "jadi f = 10,1 cm ± 0,3 cm"). Opsional, aditif Unit 4. */
  readonly pesanBenar?: string
  /** Pesan khusus soal per kode salah (mis. beda-besaran: "itu panjang fokus, bukan kekuatan"). Opsional, aditif Unit 4. */
  readonly pesanKode?: { readonly [K in KodeSalah]?: string }
}

export type KodeSalah =
  | 'angka-kosong'
  | 'angka-tak-terbaca'
  | 'satuan-hilang'
  | 'satuan-tak-dikenal'
  | 'satuan-tidak-perlu'
  | 'beda-besaran'
  | 'satuan-ejaan-ketat'
  | 'jebakan'
  | 'tanda-terbalik'
  | 'rasio-10^k'
  | 'faktor-dua'
  | 'terlalu-dibulatkan'
  | 'dekat'
  | 'nilai-meleset'

export type KodeKlarifikasi = 'klarifikasi-ribuan' | 'klarifikasi-huruf' | 'klarifikasi-ejaan'

export type Vonis =
  | { readonly status: 'benar'; readonly pesanKhusus?: string }
  | {
      readonly status: 'salah'
      readonly kode: KodeSalah
      readonly miskonsepsi?: string
      readonly pesanKhusus?: string
      readonly param?: Readonly<Record<string, string | number>>
    }
  | {
      readonly status: 'klarifikasi'
      readonly kode: KodeKlarifikasi
      /** Masukan pengganti yang bisa langsung diperiksa ulang. */
      readonly pilihan: readonly string[]
    }

/** Penanda tak berdimensi yang boleh ditulis pada jawaban tanpa satuan. */
const PENANDA_TAK_BERDIMENSI = new Set(['', 'x', '×', 'kali', 'times'])

function bulatkanKe(n: number, ap: number): number {
  if (n === 0) return 0
  return Number(n.toPrecision(Math.max(1, Math.min(ap, 15))))
}

function dekatRasio(r: number, target: number, tol = 0.02): boolean {
  return Math.abs(r / target - 1) <= tol
}

function formatAngka(n: number, lang: Lang): string {
  return n.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US', { maximumFractionDigits: 6 })
}

export function periksaBesaran(masukan: string, soal: SoalBesaran, lang: Lang): Vonis {
  const v = periksaInti(masukan, soal, lang)
  if (v.status === 'benar' && soal.pesanBenar !== undefined) return { status: 'benar', pesanKhusus: soal.pesanBenar }
  if (v.status === 'salah' && v.pesanKhusus === undefined) {
    const p = soal.pesanKode?.[v.kode]
    if (p !== undefined) return { ...v, pesanKhusus: p }
  }
  return v
}

function periksaInti(masukan: string, soal: SoalBesaran, lang: Lang): Vonis {
  const angka = bacaAngka(masukan, lang)
  if (angka.ok === false) return { status: 'salah', kode: angka.kode }
  if (angka.ok === 'ambigu') {
    const [a, b] = angka.tafsiran
    const ekor = angka.sisa.length > 0 ? ` ${angka.sisa}` : ''
    return { status: 'klarifikasi', kode: 'klarifikasi-ribuan', pilihan: [formatAngka(a, lang) + ekor, formatAngka(b, lang) + ekor] }
  }

  const tanpaSatuan = soal.satuan === ''
  let faktorMasuk = 1

  if (tanpaSatuan) {
    if (!PENANDA_TAK_BERDIMENSI.has(angka.sisa.toLowerCase())) {
      const s = bacaSatuan(angka.sisa)
      if (s.ok === true && !dimEqual(s.dim, DIMENSIONLESS)) return { status: 'salah', kode: 'satuan-tidak-perlu', param: { satuan: angka.sisa } }
      if (s.ok !== true) return { status: 'salah', kode: 'satuan-tak-dikenal', param: { satuan: angka.sisa } }
    }
  } else {
    if (angka.sisa.length === 0) return { status: 'salah', kode: 'satuan-hilang' }
    const s = bacaSatuan(angka.sisa)
    const kunci = bacaSatuan(soal.satuan)
    if (kunci.ok !== true) throw new Error(`Satuan kunci soal tidak terbaca: "${soal.satuan}"`)
    if (s.ok === 'ambigu') {
      const angkaTeks = masukan.trim().slice(0, masukan.trim().length - angka.sisa.length).trim()
      return {
        status: 'klarifikasi',
        kode: s.alasan === 'huruf' ? 'klarifikasi-huruf' : 'klarifikasi-ejaan',
        pilihan: [`${angkaTeks} ${s.saran}`],
      }
    }
    if (s.ok === false) return { status: 'salah', kode: 'satuan-tak-dikenal', param: { satuan: angka.sisa } }
    if (!dimEqual(s.dim, kunci.dim)) return { status: 'salah', kode: 'beda-besaran', param: { satuan: angka.sisa, kunci: soal.satuan } }
    if (soal.modeSatuan === 'ketat') {
      const diterima = (soal.satuanDiterima ?? [soal.satuan]).map((u) => {
        const b = bacaSatuan(u)
        return b.ok === true ? b.kanonik : u
      })
      if (!diterima.includes(s.kanonik)) return { status: 'salah', kode: 'satuan-ejaan-ketat', param: { daftar: (soal.satuanDiterima ?? [soal.satuan]).join(', ') } }
    }
    faktorMasuk = s.faktor / kunci.faktor
  }

  // Nilai pelajar dalam satuan soal.
  const x = angka.nilai * faktorMasuk
  const kunciNilai = soal.nilai
  const r = soal.toleransiRelatif ?? 0.01
  const a = soal.toleransiMutlak ?? (kunciNilai === 0 ? 1e-9 : 0)
  const batas = Math.max(r * Math.abs(kunciNilai), a)
  const apMin = soal.angkaPentingMin ?? 2
  const dalamToleransi =
    Math.abs(x - kunciNilai) <= batas * (1 + 1e-9) || (soal.terimaDuaTanda === true && Math.abs(x + kunciNilai) <= batas * (1 + 1e-9))
  // Pembulatan benar hanya bermakna bila pelajar menulis dalam satuan soal.
  const pembulatanBenar =
    faktorMasuk === 1 &&
    angka.angkaPenting >= apMin &&
    (bulatkanKe(kunciNilai, angka.angkaPenting) === angka.nilai || (soal.terimaDuaTanda === true && bulatkanKe(-kunciNilai, angka.angkaPenting) === angka.nilai))
  if (dalamToleransi || pembulatanBenar) return { status: 'benar' }

  for (const j of soal.jebakan ?? []) {
    const tol = Math.max((j.toleransiRelatif ?? r) * Math.abs(j.nilai), 1e-9)
    if (Math.abs(x - j.nilai) <= tol) return { status: 'salah', kode: 'jebakan', miskonsepsi: j.miskonsepsi, pesanKhusus: j.pesan }
  }

  if (angka.angkaPenting < apMin && kunciNilai !== 0 && Math.abs(x - kunciNilai) / Math.abs(kunciNilai) < 0.5)
    return { status: 'salah', kode: 'terlalu-dibulatkan', param: { p: apMin } }

  if (soal.deteksiRasio !== false && kunciNilai !== 0 && x !== 0) {
    const rasio = x / kunciNilai
    if (dekatRasio(rasio, -1)) return { status: 'salah', kode: 'tanda-terbalik' }
    for (const k of [1, 2, 3, 6, 9]) {
      if (dekatRasio(Math.abs(rasio), 10 ** k) || dekatRasio(Math.abs(rasio), 10 ** -k))
        return { status: 'salah', kode: 'rasio-10^k', param: { k: Math.abs(rasio) > 1 ? k : -k } }
    }
    if (dekatRasio(rasio, 2) || dekatRasio(rasio, 0.5)) return { status: 'salah', kode: 'faktor-dua' }
  }

  if (kunciNilai !== 0 && Math.abs(x - kunciNilai) / Math.abs(kunciNilai) <= 0.05) return { status: 'salah', kode: 'dekat' }
  return { status: 'salah', kode: 'nilai-meleset' }
}
