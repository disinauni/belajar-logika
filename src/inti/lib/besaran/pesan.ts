import type { Lang } from '../bahasa.js'
import type { KodeKlarifikasi, KodeSalah, Vonis } from './periksa.js'

/**
 * Kalimat ramah awam untuk setiap kode hasil periksaBesaran, dua bahasa.
 * Satu-satunya tempat teks pemeriksa angka ditulis; lib tidak pernah
 * merangkai kalimat (pelajaran prototipe lama: `detail` berbahasa Indonesia
 * ikut tampil di halaman EN).
 */
type Teks = (p: Readonly<Record<string, string | number>>) => string

const SALAH: Readonly<Record<KodeSalah, { readonly id: Teks; readonly en: Teks }>> = {
  'angka-kosong': { id: () => 'Tulis dulu jawabanmu.', en: () => 'Type your answer first.' },
  'angka-tak-terbaca': {
    id: () => 'Angkanya belum terbaca. Tulis misalnya 1,5 atau 3×10^8.',
    en: () => "We can't read the number. Try something like 1.5 or 3×10^8.",
  },
  'satuan-hilang': {
    id: () => 'Angkanya sudah ada, satuannya mana? Tulis misalnya 20 cm.',
    en: () => 'You have the number. What is the unit? For example 20 cm.',
  },
  'satuan-tak-dikenal': {
    id: (p) => `Satuan "${p.satuan ?? ''}" belum kami kenal. Coba simbol biasa, misalnya cm, m, °, D.`,
    en: (p) => `We don't recognise the unit "${p.satuan ?? ''}". Try a standard symbol such as cm, m, °, D.`,
  },
  'satuan-tidak-perlu': {
    id: (p) => `Besaran ini tidak bersatuan, jadi "${p.satuan ?? ''}" tidak perlu ditulis.`,
    en: (p) => `This quantity has no unit, so "${p.satuan ?? ''}" is not needed.`,
  },
  'beda-besaran': {
    id: (p) => `Satuan ${p.satuan ?? ''} tidak bisa diubah menjadi ${p.kunci ?? ''}. Besaran apa yang ditanyakan soal?`,
    en: (p) => `${p.satuan ?? ''} can't be converted to ${p.kunci ?? ''}. Which quantity is the question asking for?`,
  },
  'satuan-ejaan-ketat': {
    id: (p) => `Besarannya benar, tapi soal ini minta satuan ${p.daftar ?? ''}.`,
    en: (p) => `Right quantity, but this question wants the unit ${p.daftar ?? ''}.`,
  },
  jebakan: { id: () => 'Belum tepat.', en: () => 'Not quite.' },
  'tanda-terbalik': {
    id: () => 'Besarnya benar, tandanya terbalik. Arah mana yang dianggap positif?',
    en: () => 'Right size, wrong sign. Which direction counts as positive?',
  },
  'rasio-10^k': {
    id: (p) => `Angkamu berbeda tepat ${fmtPangkat(Number(p.k))} kali. Periksa konversi satuannya (cm, m, mm...).`,
    en: (p) => `Off by exactly a factor of ${fmtPangkat(Number(p.k))}. Check the unit conversion (cm, m, mm...).`,
  },
  'faktor-dua': {
    id: () => 'Angkamu tepat dua kali (atau separuh) jawabannya. Ada yang terhitung dua kali, atau terlewat?',
    en: () => 'Exactly double (or half) the answer. Was something counted twice, or left out?',
  },
  'terlalu-dibulatkan': {
    id: (p) => `Arahnya benar, tapi pembulatanmu terlalu kasar. Tulis minimal ${p.p ?? 2} angka penting.`,
    en: (p) => `Right idea, but rounded too much. Use at least ${p.p ?? 2} significant figures.`,
  },
  dekat: {
    id: () => 'Hampir! Selisihnya kecil. Mungkin ada pembulatan di tengah jalan?',
    en: () => 'Very close. Did you round somewhere along the way?',
  },
  'nilai-meleset': {
    id: () => 'Satuannya sudah pas, tapi angkanya belum.',
    en: () => "The unit is fine, but the number isn't right yet.",
  },
}

const KLARIFIKASI: Readonly<Record<KodeKlarifikasi, { readonly id: string; readonly en: string }>> = {
  'klarifikasi-ribuan': { id: 'Maksudmu yang mana?', en: 'Which did you mean?' },
  'klarifikasi-huruf': {
    id: 'Maksudmu ini? Huruf besar dan kecil di satuan berbeda arti (M = mega, m = meter atau mili).',
    en: 'Did you mean this? Capital and small letters differ in units (M = mega, m = metre or milli).',
  },
  'klarifikasi-ejaan': { id: 'Maksudmu ini?', en: 'Did you mean this?' },
}

function fmtPangkat(k: number): string {
  const n = 10 ** Math.abs(k)
  return k > 0 ? String(n) : `1/${n}`
}

/** Kalimat untuk hasil periksaBesaran. Pesan jebakan khusus selalu menang. */
export function pesanVonis(v: Vonis, lang: Lang): string {
  if (v.status === 'benar') return (lang === 'id' ? 'Tepat!' : 'Correct!') + (v.pesanKhusus !== undefined ? ` ${v.pesanKhusus}` : '')
  if (v.status === 'klarifikasi') return KLARIFIKASI[v.kode][lang]
  if (v.pesanKhusus !== undefined) return v.pesanKhusus
  return SALAH[v.kode][lang](v.param ?? {})
}
