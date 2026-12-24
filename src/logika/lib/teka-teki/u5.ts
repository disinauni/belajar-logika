import { dan, tidak } from '../formula.js'
import { jujur as J, pembual as P, sejenis, type TekaTeki } from '../pulau.js'
import type { EntriKasus, EntriKisi, EntriTekaTeki } from './tipe.js'

/**
 * Teka-teki Unit 5 (06 §0.1), netral bahasa. Milik agen Unit 5; setiap
 * klaim diperiksa tes registri fondasi dan tes unit `__tests__/logika/u5`.
 * Nama naskah yang bentrok dengan Unit 1–4 sudah diganti (tokoh/u5.ts);
 * id teka-teki mengikuti nama baru. Rantai 20 warga (#29) TIDAK terdaftar
 * di sini: 20 atom melewati BATAS_ATOM, jadi dihitung dengan pencacah bit
 * di components/u5/rantai.ts.
 */
const beda = (x: string, y: string) => tidak(sejenis(x, y))
const duaP = (x: string, y: string) => dan(P(x), P(y))
const duaJ = (x: string, y: string) => dan(J(x), J(y))
const T = (id: string, tokoh: readonly string[], ucapan: TekaTeki['ucapan']): TekaTeki => ({ id, tokoh, ucapan })

/* ---------- #29 (juga #33 L3, #34 L1) ---------- */
export const BADU_DAYU_FARHAN: EntriTekaTeki = {
  tekaTeki: T('u5.badu-dayu-farhan', ['badu', 'dayu', 'farhan'], [
    { tokoh: 'badu', isi: sejenis('badu', 'dayu') },
    { tokoh: 'dayu', isi: P('farhan') },
    { tokoh: 'farhan', isi: P('badu') },
  ]),
  harapan: 'tunggal',
  solusi: ['TTF'],
  jejak: [8, 4, 2, 1],
  tanpaTiap: [2, 2, 2],
}

/* ---------- #31 Menambal Teka-teki Bocor ---------- */
const HANA = { tokoh: 'hana', isi: J('ivan') } as const
const IVAN = { tokoh: 'ivan', isi: J('hana') } as const
const HIJ = ['hana', 'ivan', 'joko'] as const

export const HANA_IVAN: EntriTekaTeki = {
  tekaTeki: T('u5.hana-ivan', ['hana', 'ivan'], [HANA, IVAN]),
  harapan: 'banyak',
  solusi: ['TT', 'FF'],
  jejak: [4, 2, 2],
}

/** Joko sudah datang tapi belum bicara: setiap kartu membelah, 4 dari 8. */
export const HANA_IVAN_JOKO: EntriTekaTeki = {
  tekaTeki: T('u5.hana-ivan-joko', HIJ, [HANA, IVAN]),
  harapan: 'banyak',
  solusi: ['TTT', 'TTF', 'FFT', 'FFF'],
  jejak: [8, 4, 4],
}

/** Calon A–D (urutan tampil tetap; kunci C di posisi ketiga). */
export const HANA_IVAN_JOKO_A: EntriTekaTeki = {
  tekaTeki: T('u5.hana-ivan-joko-a', HIJ, [HANA, IVAN, { tokoh: 'joko', isi: P('hana') }]),
  harapan: 'banyak',
  solusi: ['TTF', 'FFT'],
  jejak: [8, 4, 4, 2],
}
export const HANA_IVAN_JOKO_B: EntriTekaTeki = {
  tekaTeki: T('u5.hana-ivan-joko-b', HIJ, [HANA, IVAN, { tokoh: 'joko', isi: sejenis('joko', 'hana') }]),
  harapan: 'banyak',
  solusi: ['TTT', 'TTF'],
  jejak: [8, 4, 4, 2],
}
export const HANA_IVAN_JOKO_C: EntriTekaTeki = {
  tekaTeki: T('u5.hana-ivan-joko-c', HIJ, [HANA, IVAN, { tokoh: 'joko', isi: duaP('joko', 'hana') }]),
  harapan: 'tunggal',
  solusi: ['TTF'],
  jejak: [8, 4, 4, 1],
  tanpaTiap: [1, 1, 4],
}
export const HANA_IVAN_JOKO_D: EntriTekaTeki = {
  tekaTeki: T('u5.hana-ivan-joko-d', HIJ, [HANA, IVAN, { tokoh: 'joko', isi: beda('hana', 'ivan') }]),
  harapan: 'banyak',
  solusi: ['TTF', 'FFF'],
  jejak: [8, 4, 4, 2],
}

/** #31 L1: Rafi diam, tambalan untuk Rafi. */
export const GADING_LIAN_RAFI: EntriTekaTeki = {
  tekaTeki: T('u5.gading-lian-rafi', ['gading', 'lian', 'rafi'], [
    { tokoh: 'gading', isi: P('lian') },
    { tokoh: 'lian', isi: P('gading') },
  ]),
  harapan: 'banyak',
  solusi: ['TFT', 'TFF', 'FTT', 'FTF'],
  jejak: [8, 4, 4],
}

/** #31 L2: Winda baru datang (diam); tanpa Winda tersisa 2 dunia. */
export const KOMANG_NAYLA_UJANG_WINDA: EntriTekaTeki = {
  tekaTeki: T('u5.komang-nayla-ujang-winda', ['komang', 'nayla', 'ujang', 'winda'], [
    { tokoh: 'komang', isi: sejenis('nayla', 'ujang') },
    { tokoh: 'nayla', isi: duaP('komang', 'ujang') },
    { tokoh: 'ujang', isi: duaJ('ujang', 'komang') },
  ]),
  harapan: 'banyak',
  solusi: ['TFFT', 'TFFF', 'FTFT', 'FTFF'],
  jejak: [16, 8, 6, 4],
  tanpaTiap: [6, 6, 6],
}

/* ---------- #32 Menyelamatkan Pulau Mustahil ---------- */
export const MARTIN_NENENG_RUSDI: EntriTekaTeki = {
  tekaTeki: T('u5.martin-neneng-rusdi', ['martin', 'neneng', 'rusdi'], [
    { tokoh: 'martin', isi: sejenis('neneng', 'rusdi') },
    { tokoh: 'neneng', isi: beda('neneng', 'martin') },
    { tokoh: 'rusdi', isi: duaP('rusdi', 'martin') },
  ]),
  harapan: 'nol',
  tanpaTiap: [0, 1, 2],
}

export const BIMO_KEMALA_YOHANA: EntriTekaTeki = {
  tekaTeki: T('u5.bimo-kemala-yohana', ['bimo', 'kemala', 'yohana'], [
    { tokoh: 'bimo', isi: sejenis('bimo', 'yohana') },
    { tokoh: 'kemala', isi: P('yohana') },
    { tokoh: 'yohana', isi: duaJ('bimo', 'kemala') },
  ]),
  harapan: 'nol',
  tanpaTiap: [1, 1, 2],
}

/* ---------- #33 Kalimat Mana yang Bisa Dibuang? ---------- */
export const KEVIN_LARAS_MONA: EntriTekaTeki = {
  tekaTeki: T('u5.kevin-laras-mona', ['kevin', 'laras', 'mona'], [
    { tokoh: 'kevin', isi: P('laras') },
    { tokoh: 'laras', isi: duaP('laras', 'kevin') },
    { tokoh: 'mona', isi: P('laras') },
  ]),
  harapan: 'tunggal',
  solusi: ['TFT'],
  jejak: [8, 4, 2, 1],
  tanpaTiap: [1, 2, 2],
}

export const ANGGI_SIGIT_TUTI_WIRA: EntriTekaTeki = {
  tekaTeki: T('u5.anggi-sigit-tuti-wira', ['anggi', 'sigit', 'tuti', 'wira'], [
    { tokoh: 'anggi', isi: sejenis('sigit', 'tuti') },
    { tokoh: 'sigit', isi: duaP('anggi', 'wira') },
    { tokoh: 'tuti', isi: duaP('tuti', 'wira') },
    { tokoh: 'wira', isi: P('sigit') },
  ]),
  harapan: 'tunggal',
  solusi: ['TFFT'],
  jejak: [16, 8, 4, 1, 1],
  tanpaTiap: [2, 1, 3, 1],
}

/* ---------- #34 Teka-teki Buatanmu ---------- */
/** Keadaan awal peraga pembuat: bocor 4 dunia (rak tertutup sampai Periksa). */
export const AWAL_PEMBUAT: EntriTekaTeki = {
  tekaTeki: T('u5.awal-pembuat', ['arini', 'elang', 'gusti'], [
    { tokoh: 'arini', isi: J('elang') },
    { tokoh: 'elang', isi: J('arini') },
  ]),
  harapan: 'banyak',
  solusi: ['TTT', 'TTF', 'FFT', 'FFF'],
  jejak: [8, 4, 4],
}

export const TEKA_TEKI: readonly EntriTekaTeki[] = [
  BADU_DAYU_FARHAN,
  HANA_IVAN,
  HANA_IVAN_JOKO,
  HANA_IVAN_JOKO_A,
  HANA_IVAN_JOKO_B,
  HANA_IVAN_JOKO_C,
  HANA_IVAN_JOKO_D,
  GADING_LIAN_RAFI,
  KOMANG_NAYLA_UJANG_WINDA,
  MARTIN_NENENG_RUSDI,
  BIMO_KEMALA_YOHANA,
  KEVIN_LARAS_MONA,
  ANGGI_SIGIT_TUTI_WIRA,
  AWAL_PEMBUAT,
]

/** Kisi Unit 5 (tidak ada). */
export const KISI: readonly EntriKisi[] = []

/** Kasus detektif Unit 5 (tidak ada). */
export const KASUS: readonly EntriKasus[] = []

/**
 * Kelanjutan dalam Unit 5 (06 §0.6): Hana–Ivan(–Joko) #31 → #33 L2, #34 L1.
 * Badu–Dayu–Farhan (#29 → #33, #34) dan Kevin–Laras–Mona (#33 → #34) memakai
 * teka-teki yang SAMA, jadi tidak perlu kelompok.
 */
export const KELANJUTAN: readonly (readonly string[])[] = [
  ['u5.hana-ivan', 'u5.hana-ivan-joko', 'u5.hana-ivan-joko-a', 'u5.hana-ivan-joko-b', 'u5.hana-ivan-joko-c', 'u5.hana-ivan-joko-d'],
]

/**
 * Teka-teki unit lain yang dipakai ulang di Unit 5 (06 §0.6, Lampiran B
 * butir 6): Cici–Dodi–Euis mustahil (#5 → #32, #34 L1), Ani–Budi (#1 → #34
 * panel berdampingan), Sari–Tigor–Umar–Wulan (#7 → #34 L2, baru).
 */
export const PANGGILAN_BALIK: readonly string[] = ['u1.cici-dodi-euis-mustahil', 'u1.ani-budi', 'u1.sari-tigor-umar-wulan']

/**
 * Tokoh unit LEBIH AWAL yang dipakai di teka-teki baru Unit 5: tidak ada.
 * Semua panggilan balik Unit 5 memakai teka-teki asalnya utuh (di atas).
 */
export const TOKOH_PANGGILAN_BALIK: readonly string[] = []
