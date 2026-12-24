import { atau, dan, jika, tidak } from '../formula.js'
import { jujur, pembual, sejenis, type TekaTeki } from '../pulau.js'
import type { EntriKasus, EntriKisi, EntriTekaTeki } from './tipe.js'

/**
 * Teka-teki Unit 4 (#22–#28, 05 §0.3). Milik agen Unit 4. Id berawalan
 * `u4.`. Klaim (`harapan`, `solusi`, `jejak`, `tanpaTiap`) diperiksa tes
 * registri fondasi dan tes unit `__tests__/logika/u4/`.
 *
 * Nama diganti dari naskah karena bentrok dengan Unit 1–2 (lihat
 * `tokoh/u4.ts`): Yanti → Indah, Kezia/Lestari → Mahesa/Nindy,
 * Clara → Sofia. Solusi tidak bergantung nama (diverifikasi ulang).
 *
 * Kalimat tanpa pengucap (Raka–Tika #23/#27, janji payung #24, kalimat
 * Ikhsan–Martha #25) bukan teka-teki pulau; formulanya ada di konten dan
 * diuji di tes unit.
 */
const T = (id: string, tokoh: readonly string[], ucapan: TekaTeki['ucapan']): TekaTeki => ({ id, tokoh, ucapan })

/* ---------- #22 Kartu Menjadi Baris ---------- */

/** L1: Gede "Indah dan Ruth dua-duanya jujur." Baris lolos 1, 6, 7, 8. */
export const GEDE: EntriTekaTeki = {
  tekaTeki: T('u4.latihan-22-gede', ['gede', 'indah', 'ruth'], [{ tokoh: 'gede', isi: dan(jujur('indah'), jujur('ruth')) }]),
  harapan: 'banyak',
  solusi: ['TTT', 'FTF', 'FFT', 'FFF'],
  jejak: [8, 4],
}

/* ---------- #25 Tiga Kalimat Aneh ---------- */

export const FEBRI_1: EntriTekaTeki = {
  tekaTeki: T('u4.febri-1', ['febri'], [{ tokoh: 'febri', isi: atau(jujur('febri'), pembual('febri')) }]),
  harapan: 'tunggal',
  solusi: ['T'],
  jejak: [2, 1],
}
export const FEBRI_2: EntriTekaTeki = {
  tekaTeki: T('u4.febri-2', ['febri'], [{ tokoh: 'febri', isi: dan(jujur('febri'), pembual('febri')) }]),
  harapan: 'tunggal',
  solusi: ['F'],
  jejak: [2, 1],
}
export const FEBRI_3: EntriTekaTeki = {
  tekaTeki: T('u4.febri-3', ['febri'], [{ tokoh: 'febri', isi: pembual('febri') }]),
  harapan: 'nol',
  jejak: [2, 0],
}

/** L2: Ucok "Kalau aku pembual, maka aku jujur." Dua-duanya bisa. */
export const UCOK: EntriTekaTeki = {
  tekaTeki: T('u4.latihan-25-ucok', ['ucok'], [{ tokoh: 'ucok', isi: jika(pembual('ucok'), jujur('ucok')) }]),
  harapan: 'banyak',
  solusi: ['T', 'F'],
  jejak: [2, 2],
}

/* ---------- #26 Yang Pasti dan yang Mungkin ---------- */

/** Jefri–Kadek dari #3 (tokoh u1) ditambah Nadia. Bocor: JJP, PPP. */
export const JEFRI_KADEK_NADIA: EntriTekaTeki = {
  tekaTeki: T('u4.jefri-kadek-nadia', ['jefri', 'kadek', 'nadia'], [
    { tokoh: 'jefri', isi: jujur('kadek') },
    { tokoh: 'kadek', isi: jujur('jefri') },
    { tokoh: 'nadia', isi: tidak(sejenis('jefri', 'kadek')) },
  ]),
  harapan: 'banyak',
  solusi: ['TTF', 'FFF'],
  jejak: [8, 4, 4, 2],
  tanpaTiap: [2, 2, 4],
}

/** L1: saling tuduh (naskah: Imam, Kezia, Lestari). */
export const IMAM: EntriTekaTeki = {
  tekaTeki: T('u4.latihan-26-imam', ['imam', 'mahesa', 'nindy'], [
    { tokoh: 'imam', isi: pembual('mahesa') },
    { tokoh: 'mahesa', isi: pembual('imam') },
    { tokoh: 'nindy', isi: dan(jujur('imam'), jujur('mahesa')) },
  ]),
  harapan: 'banyak',
  solusi: ['TFF', 'FTF'],
  jejak: [8, 4, 4, 2],
}

/** L2: tiga dunia (naskah: Bagas, Clara, Wahyu). Wahyu diam. */
export const BAGAS: EntriTekaTeki = {
  tekaTeki: T('u4.latihan-26-bagas', ['bagas', 'sofia', 'wahyu'], [
    { tokoh: 'bagas', isi: atau(jujur('sofia'), jujur('wahyu')) },
    { tokoh: 'sofia', isi: sejenis('sofia', 'bagas') },
  ]),
  harapan: 'banyak',
  solusi: ['TTT', 'TTF', 'TFT'],
  jejak: [8, 4, 3],
}

export const TEKA_TEKI: readonly EntriTekaTeki[] = [GEDE, FEBRI_1, FEBRI_2, FEBRI_3, UCOK, JEFRI_KADEK_NADIA, IMAM, BAGAS]

/** Kisi Unit 4: tidak ada. */
export const KISI: readonly EntriKisi[] = []

/** Kasus detektif Unit 4: tidak ada. */
export const KASUS: readonly EntriKasus[] = []

/** Febri mengucapkan tiga kartu di satu peraga (#25): satu warga, tiga varian. */
export const KELANJUTAN: readonly (readonly string[])[] = [['u4.febri-1', 'u4.febri-2', 'u4.febri-3']]

/** Teka-teki Unit 1 yang dipakai ulang: Cici–Dodi–Euis (#5 → #22, #28 L1), Ani–Budi (#1 → #28). */
export const PANGGILAN_BALIK: readonly string[] = ['u1.cici-dodi-euis', 'u1.ani-budi']

/**
 * Tokoh unit lebih awal di teka-teki baru Unit 4: Jefri dan Kadek (#3 → #26,
 * 05 D10). Bu Ratna (`ratna`, milik u2, #12 → #24) hanya tampil di peraga
 * janji payung, bukan di teka-teki; lihat catatan PR.
 */
export const TOKOH_PANGGILAN_BALIK: readonly string[] = ['jefri', 'kadek']
