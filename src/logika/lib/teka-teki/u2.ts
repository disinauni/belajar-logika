import { atau, dan, jika, tidak, type Formula } from '../formula.js'
import { jujur, pembual, sejenis, tepatSatuJujur, type TekaTeki } from '../pulau.js'
import type { EntriKasus, EntriKisi, EntriTekaTeki } from './tipe.js'

/**
 * Teka-teki Unit 2 "Kata-kata Para Warga" (#8–#14), netral bahasa: id
 * tokoh + formula (04 §0.3). Milik agen Unit 2. Setiap klaim (status,
 * solusi, jejak, banyak solusi tanpa tiap ucapan) diperiksa tes registri
 * fondasi dan sama dengan Lampiran A naskah 04.
 *
 * Bentuk umum teka-teki jujur–pembual adalah folklor; tokoh, isi
 * kalimat, dan susunannya ditulis baru.
 */
const beda = (x: string, y: string) => tidak(sejenis(x, y))
/** "A atau B" dibaca ketat: tepat satu dari keduanya benar. */
export const ketat = (a: Formula, b: Formula): Formula => atau(dan(a, tidak(b)), dan(tidak(a), b))
const T = (id: string, tokoh: readonly string[], ucapan: TekaTeki['ucapan']): TekaTeki => ({ id, tokoh, ucapan })

/* ---------- #8 Kata "Tidak" ---------- */

/** L3: "bukan pembual" ⇔ "jujur". */
export const ILYAS_WINA_ZAKI: EntriTekaTeki = {
  tekaTeki: T('u2.ilyas-wina-zaki', ['ilyas', 'wina', 'zaki'], [
    { tokoh: 'ilyas', isi: pembual('wina') },
    { tokoh: 'wina', isi: jujur('zaki') },
    { tokoh: 'zaki', isi: dan(jujur('ilyas'), jujur('zaki')) },
  ]),
  harapan: 'tunggal',
  jujurDiSolusi: ['ilyas'],
  solusi: ['TFF'],
  jejak: [8, 4, 2, 1],
  tanpaTiap: [3, 3, 2],
}

/* ---------- #9 Kata "Dan" ---------- */

/** Peraga: Tasya "Aku pembual dan Rara jujur." Pembual yang benar di separuh kalimatnya. */
export const TASYA_RARA: EntriTekaTeki = {
  tekaTeki: T('u2.tasya-rara', ['tasya', 'rara'], [{ tokoh: 'tasya', isi: dan(pembual('tasya'), jujur('rara')) }]),
  harapan: 'tunggal',
  jujurDiSolusi: [],
  solusi: ['FF'],
  jejak: [4, 1],
  tanpaTiap: [4],
}

/** L1: satu bagian salah sudah cukup. */
export const GALIH_NIA_THEO: EntriTekaTeki = {
  tekaTeki: T('u2.galih-nia-theo', ['galih', 'nia', 'theo'], [
    { tokoh: 'galih', isi: dan(jujur('nia'), jujur('theo')) },
    { tokoh: 'nia', isi: jujur('galih') },
    { tokoh: 'theo', isi: dan(pembual('galih'), pembual('nia')) },
  ]),
  harapan: 'tunggal',
  jujurDiSolusi: ['theo'],
  solusi: ['FFT'],
  jejak: [8, 4, 3, 1],
  tanpaTiap: [2, 2, 3],
}

/* ---------- #10 Teh atau Kopi? ---------- */

/** Tahap pulau, "atau" longgar: Fikri "Aku pembual atau Hesti jujur." */
export const FIKRI_HESTI: EntriTekaTeki = {
  tekaTeki: T('u2.fikri-hesti', ['fikri', 'hesti'], [{ tokoh: 'fikri', isi: atau(pembual('fikri'), jujur('hesti')) }]),
  harapan: 'tunggal',
  jujurDiSolusi: ['fikri', 'hesti'],
  solusi: ['TT'],
  jejak: [4, 1],
}

/**
 * Kalimat yang sama dibaca ketat: salah satu bagian benar, tidak dua-duanya
 * (04 §0.3 menulisnya `tidak(syss(…))`; di sini bentuk setaranya yang
 * bisa di-render `kalimat.ts`, karena tes putar balik fondasi berlaku untuk
 * setiap ucapan registri). Tidak ditampilkan sebagai gelembung.
 */
export const FIKRI_HESTI_KETAT: EntriTekaTeki = {
  tekaTeki: T('u2.fikri-hesti-ketat', ['fikri', 'hesti'], [{ tokoh: 'fikri', isi: ketat(pembual('fikri'), jujur('hesti')) }]),
  harapan: 'banyak',
  solusi: ['TT', 'FT'],
  jejak: [4, 2],
}

/** L2 (longgar; dibaca ketat pun tetap tunggal, 04 Lampiran A). */
export const ARMAN_BENITA_CLARA: EntriTekaTeki = {
  tekaTeki: T('u2.arman-benita-clara', ['arman', 'benita', 'clara'], [
    { tokoh: 'arman', isi: pembual('benita') },
    { tokoh: 'benita', isi: atau(jujur('arman'), jujur('benita')) },
    { tokoh: 'clara', isi: atau(jujur('arman'), pembual('benita')) },
  ]),
  harapan: 'tunggal',
  jujurDiSolusi: ['benita'],
  solusi: ['FTF'],
  jejak: [8, 4, 2, 1],
  tanpaTiap: [3, 2, 2],
}

/* ---------- #11 Sejenis Denganku ---------- */

/** Peraga tahap 1: Gilang "Aku dan Kirana sejenis." Bocor, tapi Kirana Jujur di kedua dunia. */
export const GILANG_KIRANA_1: EntriTekaTeki = {
  tekaTeki: T('u2.gilang-kirana-1', ['gilang', 'kirana'], [{ tokoh: 'gilang', isi: sejenis('gilang', 'kirana') }]),
  harapan: 'banyak',
  solusi: ['TT', 'FT'],
  jejak: [4, 2],
}

/** Peraga tahap 2: + Kirana "Gilang pembual." */
export const GILANG_KIRANA: EntriTekaTeki = {
  tekaTeki: T('u2.gilang-kirana', ['gilang', 'kirana'], [
    { tokoh: 'gilang', isi: sejenis('gilang', 'kirana') },
    { tokoh: 'kirana', isi: pembual('gilang') },
  ]),
  harapan: 'tunggal',
  jujurDiSolusi: ['kirana'],
  solusi: ['FT'],
  jejak: [4, 2, 1],
  tanpaTiap: [2, 2],
}

/** L3: dua orang mengucapkan hal yang sama, dan keduanya berbohong. */
export const JOHAN_KEZIA_LESTARI: EntriTekaTeki = {
  tekaTeki: T('u2.johan-kezia-lestari', ['johan', 'kezia', 'lestari'], [
    { tokoh: 'johan', isi: pembual('kezia') },
    { tokoh: 'kezia', isi: beda('kezia', 'lestari') },
    { tokoh: 'lestari', isi: beda('kezia', 'lestari') },
  ]),
  harapan: 'tunggal',
  jujurDiSolusi: ['johan'],
  solusi: ['TFF'],
  jejak: [8, 4, 2, 1],
  tanpaTiap: [2, 2, 2],
}

/** L4: Markus "Aku dan Nabila beda jenis." Bocor, tapi Nabila Pembual di kedua dunia. */
export const MARKUS_NABILA: EntriTekaTeki = {
  tekaTeki: T('u2.markus-nabila', ['markus', 'nabila'], [{ tokoh: 'markus', isi: beda('markus', 'nabila') }]),
  harapan: 'banyak',
  solusi: ['TF', 'FF'],
  jejak: [4, 2],
}

/* ---------- #12 Janji Payung ---------- */

/** Tahap pulau: Lutfi "Kalau aku jujur, maka Yudi jujur." */
export const LUTFI_YUDI: EntriTekaTeki = {
  tekaTeki: T('u2.lutfi-yudi', ['lutfi', 'yudi'], [{ tokoh: 'lutfi', isi: jika(jujur('lutfi'), jujur('yudi')) }]),
  harapan: 'tunggal',
  jujurDiSolusi: ['lutfi', 'yudi'],
  solusi: ['TT'],
  jejak: [4, 1],
}

/** L2: dua janji yang syaratnya tidak terjadi. */
export const RENDRA_ASRI_TOMI: EntriTekaTeki = {
  tekaTeki: T('u2.rendra-asri-tomi', ['rendra', 'asri', 'tomi'], [
    { tokoh: 'rendra', isi: pembual('asri') },
    { tokoh: 'asri', isi: jika(pembual('asri'), jujur('rendra')) },
    { tokoh: 'tomi', isi: jika(jujur('rendra'), pembual('asri')) },
  ]),
  harapan: 'tunggal',
  jujurDiSolusi: ['asri', 'tomi'],
  solusi: ['FTT'],
  jejak: [8, 4, 2, 1],
  tanpaTiap: [3, 2, 2],
}

/* ---------- #13 Semua, Ada, Tepat Satu ---------- */

/** Tahap pulau: Andre "Kami bertiga semuanya pembual.", Puspa "Tepat satu …", Rizal diam. */
export const ANDRE_PUSPA_RIZAL: EntriTekaTeki = {
  tekaTeki: T('u2.andre-puspa-rizal', ['andre', 'puspa', 'rizal'], [
    { tokoh: 'andre', isi: dan(dan(pembual('andre'), pembual('puspa')), pembual('rizal')) },
    { tokoh: 'puspa', isi: tepatSatuJujur(['andre', 'puspa', 'rizal']) },
  ]),
  harapan: 'tunggal',
  jujurDiSolusi: ['puspa'],
  solusi: ['FTF'],
  jejak: [8, 3, 1],
  tanpaTiap: [3, 3],
}

/** L3: "paling sedikit satu pembual" cukup dibuktikan satu Pembual. */
export const ROSA_SANDI_TAUFIK: EntriTekaTeki = {
  tekaTeki: T('u2.rosa-sandi-taufik', ['rosa', 'sandi', 'taufik'], [
    { tokoh: 'rosa', isi: pembual('sandi') },
    { tokoh: 'sandi', isi: pembual('taufik') },
    { tokoh: 'taufik', isi: atau(atau(pembual('rosa'), pembual('sandi')), pembual('taufik')) },
  ]),
  harapan: 'tunggal',
  jujurDiSolusi: ['rosa', 'taufik'],
  solusi: ['TFT'],
  jejak: [8, 4, 2, 1],
  tanpaTiap: [2, 2, 2],
}

/* ---------- #14 Kamus Pulau ---------- */

/** L4: bocor sampai pelajar menyusun ucapan untuk Tika. Raka–Tika kembali di #23/#27 (Unit 4). */
export const RAKA_TIKA: EntriTekaTeki = {
  tekaTeki: T('u2.raka-tika', ['raka', 'tika'], [{ tokoh: 'raka', isi: pembual('tika') }]),
  harapan: 'banyak',
  solusi: ['TF', 'FT'],
  jejak: [4, 2],
  panggilanBalik: true,
}

export const TEKA_TEKI: readonly EntriTekaTeki[] = [
  ILYAS_WINA_ZAKI,
  TASYA_RARA,
  GALIH_NIA_THEO,
  FIKRI_HESTI,
  FIKRI_HESTI_KETAT,
  ARMAN_BENITA_CLARA,
  GILANG_KIRANA_1,
  GILANG_KIRANA,
  JOHAN_KEZIA_LESTARI,
  MARKUS_NABILA,
  LUTFI_YUDI,
  RENDRA_ASRI_TOMI,
  ANDRE_PUSPA_RIZAL,
  ROSA_SANDI_TAUFIK,
  RAKA_TIKA,
]

/** Kisi Unit 2 (tidak ada). */
export const KISI: readonly EntriKisi[] = []

/** Kasus detektif Unit 2 (tidak ada). */
export const KASUS: readonly EntriKasus[] = []

/** Kelompok teka-teki Unit 2 yang berbagi tokoh: varian cara baca (#10) dan tahap peraga (#11). */
export const KELANJUTAN: readonly (readonly string[])[] = [
  ['u2.fikri-hesti', 'u2.fikri-hesti-ketat'],
  ['u2.gilang-kirana-1', 'u2.gilang-kirana'],
]

/** Teka-teki unit lain yang dipakai ulang di Unit 2 (tidak ada). */
export const PANGGILAN_BALIK: readonly string[] = []

/** Tokoh unit lebih awal yang dipakai di teka-teki Unit 2 (tidak ada). */
export const TOKOH_PANGGILAN_BALIK: readonly string[] = []
