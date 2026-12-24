import type { Lang } from '../../../inti/lib/bahasa.js'

/**
 * Format bilangan Unit 5 (06 konvensi angka): ID titik ribuan + koma
 * desimal, EN koma ribuan + titik desimal. Ditulis tangan (bukan
 * toLocaleString) supaya sama persis di Node dan semua browser.
 */
export function ribuan(n: bigint | number, lang: Lang): string {
  const s = (typeof n === 'bigint' ? n : BigInt(Math.round(n))).toString()
  const neg = s.startsWith('-')
  const d = neg ? s.slice(1) : s
  const pis = lang === 'en' ? ',' : '.'
  const keluar = d.replace(/\B(?=(\d{3})+(?!\d))/g, pis)
  return neg ? `-${keluar}` : keluar
}

/** Satu desimal: 12,7 / 12.7; bagian bulat ikut dikelompokkan ribuan. */
export function satuDesimal(x: number, lang: Lang): string {
  const persepuluh = Math.round(x * 10)
  const bulat = Math.floor(persepuluh / 10)
  return `${ribuan(bulat, lang)}${lang === 'en' ? '.' : ','}${persepuluh % 10}`
}

/** Kecepatan mesin yang dinyatakan di layar #29: satu juta dunia per detik. */
export const DUNIA_PER_DETIK = 1_000_000

export const banyakDunia = (w: number): bigint => 2n ** BigInt(w)

const SATUAN = {
  id: { detik: 'detik', menit: 'menit', jam: 'jam', hari: 'hari', tahun: 'tahun', kurang: 'kurang dari 0,1 detik' },
  en: { detik: 'seconds', menit: 'minutes', jam: 'hours', hari: 'days', tahun: 'years', kurang: 'less than 0.1 seconds' },
} as const

/**
 * Waktu mesin untuk w warga = 2ʷ ÷ 10⁶ detik, satuan terbesar yang ≥1
 * (06 #29): detik (<60), menit (<60), jam (<48), hari (<730), tahun
 * (365,25 hari); satu desimal; di bawah 0,1 detik: "kurang dari 0,1 detik".
 */
export function waktuMesin(w: number, lang: Lang): string {
  const S = SATUAN[lang]
  const detik = Number(banyakDunia(w)) / DUNIA_PER_DETIK
  if (detik < 0.05) return S.kurang
  if (detik < 60) return `${satuDesimal(detik, lang)} ${S.detik}`
  const menit = detik / 60
  if (menit < 60) return `${satuDesimal(menit, lang)} ${S.menit}`
  const jam = menit / 60
  if (jam < 48) return `${satuDesimal(jam, lang)} ${S.jam}`
  const hari = jam / 24
  if (hari < 730) return `${satuDesimal(hari, lang)} ${S.hari}`
  return `${satuDesimal(hari / 365.25, lang)} ${S.tahun}`
}
