import { BENAR, dan, SALAH, tidak, type Formula } from '../formula.js'
import { gantiUcapan, jujur, pembual, sejenis, tepatSatuJujur, type TekaTeki } from '../pulau.js'
import type { EntriTekaTeki } from './tipe.js'

/**
 * Teka-teki Unit 1 (#1–#7), netral bahasa: id tokoh + formula. Kalimat
 * ID/EN di-render `kalimat.ts`. Milik agen Unit 1; klaim diperiksa tes
 * fondasi. Semua angka di sini sama dengan lampiran 01 §10.
 *
 * Bentuk umum teka-teki jujur–pembual adalah folklor; tokoh, isi
 * kalimat, dan susunannya ditulis baru.
 */
const beda = (x: string, y: string) => tidak(sejenis(x, y))
const T = (id: string, tokoh: readonly string[], ucapan: TekaTeki['ucapan']): TekaTeki => ({ id, tokoh, ucapan })

/* ---------- #1 Siapa yang Berbohong? ---------- */

/** P2 Pulau Jujur–Pembual: Ani "Budi itu pembual.", Budi "Aku dan Ani sejenis." */
export const ANI_BUDI: EntriTekaTeki = {
  tekaTeki: T('u1.ani-budi', ['ani', 'budi'], [
    { tokoh: 'ani', isi: pembual('budi') },
    { tokoh: 'budi', isi: sejenis('budi', 'ani') },
  ]),
  harapan: 'tunggal',
  jujurDiSolusi: ['ani'],
  solusi: ['TF'],
  jejak: [4, 2, 1],
  tanpaTiap: [2, 2],
  panggilanBalik: true,
}

/** Citra "Aku pembual." Tidak ada warga yang bisa mengucapkannya. */
export const CITRA: EntriTekaTeki = {
  tekaTeki: T('u1.citra', ['citra'], [{ tokoh: 'citra', isi: pembual('citra') }]),
  harapan: 'nol',
  jejak: [2, 0],
}

/** Dewi "Aku jujur." Bisa diucapkan siapa saja: teka-teki bocor. */
export const DEWI: EntriTekaTeki = {
  tekaTeki: T('u1.dewi', ['dewi'], [{ tokoh: 'dewi', isi: jujur('dewi') }]),
  harapan: 'banyak',
  solusi: ['T', 'F'],
  jejak: [2, 2],
}

/** Eko "Kami berdua pembual." Fajar diam. */
export const EKO_FAJAR: EntriTekaTeki = {
  tekaTeki: T('u1.eko-fajar', ['eko', 'fajar'], [{ tokoh: 'eko', isi: dan(pembual('eko'), pembual('fajar')) }]),
  harapan: 'tunggal',
  jujurDiSolusi: ['fajar'],
  solusi: ['FT'],
  jejak: [4, 1],
}

/** Latihan baru #1 (01 §1.3): Lala "Kami berdua jujur.", Mira "Lala pembual." */
export const LALA_MIRA: EntriTekaTeki = {
  tekaTeki: T('u1.lala-mira', ['lala', 'mira'], [
    { tokoh: 'lala', isi: dan(jujur('lala'), jujur('mira')) },
    { tokoh: 'mira', isi: pembual('lala') },
  ]),
  harapan: 'tunggal',
  jujurDiSolusi: ['mira'],
  solusi: ['FT'],
  jejak: [4, 3, 1],
  tanpaTiap: [2, 3],
}

/* ---------- #2 Kalimat Apa yang Bisa Jadi Petunjuk? ---------- */

/** Gita "Air laut asin." (fakta yang benar, ditulis sebagai konstanta BENAR). */
export const HAKIM_GITA: EntriTekaTeki = {
  tekaTeki: T('u1.hakim-gita', ['gita'], [{ tokoh: 'gita', isi: BENAR, fakta: true }]),
  harapan: 'tunggal',
  solusi: ['T'],
  jejak: [2, 1],
}

/** Hendra "Kucing bisa terbang." (fakta yang salah: konstanta SALAH). */
export const HAKIM_HENDRA: EntriTekaTeki = {
  tekaTeki: T('u1.hakim-hendra', ['hendra'], [{ tokoh: 'hendra', isi: SALAH, fakta: true }]),
  harapan: 'tunggal',
  solusi: ['F'],
  jejak: [2, 1],
}

/** #2 L3: Ratih "Ayam berkaki empat." (fakta salah), Poltak "Ratih pembual.", Samuel "Ratih dan Poltak sejenis." */
export const RATIH_POLTAK_SAMUEL: EntriTekaTeki = {
  tekaTeki: T('u1.ratih-poltak-samuel', ['ratih', 'poltak', 'samuel'], [
    { tokoh: 'ratih', isi: SALAH, fakta: true },
    { tokoh: 'poltak', isi: pembual('ratih') },
    { tokoh: 'samuel', isi: sejenis('ratih', 'poltak') },
  ]),
  harapan: 'tunggal',
  jujurDiSolusi: ['poltak'],
  solusi: ['FTF'],
  jejak: [8, 4, 2, 1],
  tanpaTiap: [2, 2, 2],
}

/* ---------- #3 Andaikan Gita Jujur… ---------- */

export const GITA_HENDRA_INTAN: EntriTekaTeki = {
  tekaTeki: T('u1.gita-hendra-intan', ['gita', 'hendra', 'intan'], [
    { tokoh: 'gita', isi: pembual('hendra') },
    { tokoh: 'hendra', isi: pembual('intan') },
    { tokoh: 'intan', isi: dan(pembual('gita'), pembual('hendra')) },
  ]),
  harapan: 'tunggal',
  solusi: ['FTF'],
  jejak: [8, 4, 2, 1],
  tanpaTiap: [3, 2, 2],
}

export const JEFRI_KADEK: EntriTekaTeki = {
  tekaTeki: T('u1.jefri-kadek', ['jefri', 'kadek'], [
    { tokoh: 'jefri', isi: jujur('kadek') },
    { tokoh: 'kadek', isi: jujur('jefri') },
  ]),
  harapan: 'banyak',
  solusi: ['TT', 'FF'],
  jejak: [4, 2, 2],
  panggilanBalik: true, // #3→#26 (05 D10, disetujui pemimpin)
}

/** #3 L1: Kinan "Yusuf jujur.", Yusuf "Bonar pembual.", Bonar "Kinan dan aku sejenis." */
export const KINAN_YUSUF_BONAR: EntriTekaTeki = {
  tekaTeki: T('u1.kinan-yusuf-bonar', ['kinan', 'yusuf', 'bonar'], [
    { tokoh: 'kinan', isi: jujur('yusuf') },
    { tokoh: 'yusuf', isi: pembual('bonar') },
    { tokoh: 'bonar', isi: sejenis('kinan', 'bonar') },
  ]),
  harapan: 'tunggal',
  jujurDiSolusi: ['kinan', 'yusuf'],
  solusi: ['TTF'],
  jejak: [8, 4, 2, 1],
  tanpaTiap: [2, 2, 2],
}

/* ---------- #5 Mesin Dunia-dunia ---------- */

/** P4 (dipindah dari R01). Dipanggil ulang #22 dan #32. */
export const CICI_DODI_EUIS: EntriTekaTeki = {
  tekaTeki: T('u1.cici-dodi-euis', ['cici', 'dodi', 'euis'], [
    { tokoh: 'cici', isi: pembual('dodi') },
    { tokoh: 'dodi', isi: sejenis('cici', 'euis') },
    { tokoh: 'euis', isi: jujur('dodi') },
  ]),
  harapan: 'tunggal',
  jujurDiSolusi: ['cici'],
  solusi: ['TFF'],
  jejak: [8, 4, 2, 1],
  tanpaTiap: [2, 2, 2],
  panggilanBalik: true,
}

/** Kalimat Euis diganti "Di antara kami bertiga, tepat satu yang jujur." */
export const CICI_DODI_EUIS_MUSTAHIL: EntriTekaTeki = {
  tekaTeki: gantiUcapan(CICI_DODI_EUIS.tekaTeki, 'euis', tepatSatuJujur(['cici', 'dodi', 'euis']), 'u1.cici-dodi-euis-mustahil'),
  harapan: 'nol',
  jejak: [8, 4, 2, 0],
  tanpaTiap: [1, 0, 2],
  panggilanBalik: true,
}

export const OKI_PUTRI_RANI: EntriTekaTeki = {
  tekaTeki: T('u1.oki-putri-rani', ['oki', 'putri', 'rani'], [
    { tokoh: 'oki', isi: pembual('rani') },
    { tokoh: 'putri', isi: sejenis('oki', 'rani') },
    { tokoh: 'rani', isi: beda('rani', 'oki') },
  ]),
  harapan: 'tunggal',
  solusi: ['FFT'],
  jejak: [8, 4, 2, 1],
  tanpaTiap: [2, 2, 2],
}

/* ---------- #6 Tiga Nasib Sebuah Teka-teki ---------- */

export const LINGKAR_TIGA: EntriTekaTeki = {
  tekaTeki: T('u1.lingkar-tiga', ['lusi', 'maria', 'nanda'], [
    { tokoh: 'lusi', isi: pembual('maria') },
    { tokoh: 'maria', isi: pembual('nanda') },
    { tokoh: 'nanda', isi: pembual('lusi') },
  ]),
  harapan: 'nol',
  jejak: [8, 4, 2, 0],
  tanpaTiap: [2, 2, 2],
}

export const LINGKAR_EMPAT: EntriTekaTeki = {
  tekaTeki: T('u1.lingkar-empat', ['lusi', 'maria', 'nanda', 'wayan'], [
    { tokoh: 'lusi', isi: pembual('maria') },
    { tokoh: 'maria', isi: pembual('nanda') },
    { tokoh: 'nanda', isi: pembual('wayan') },
    { tokoh: 'wayan', isi: pembual('lusi') },
  ]),
  harapan: 'banyak',
  solusi: ['TFTF', 'FTFT'],
  jejak: [16, 8, 4, 2, 2],
  tanpaTiap: [2, 2, 2, 2],
}

/** Tahap 3 #6: Lusi menambah kalimat kedua. Dua ucapan dari tokoh yang sama (04 §0.1 butir 13). */
const tambahLusi = (id: string, isi: Formula): TekaTeki => ({ ...LINGKAR_EMPAT.tekaTeki, id, ucapan: [...LINGKAR_EMPAT.tekaTeki.ucapan, { tokoh: 'lusi', isi }] })

/** + Lusi "Nanda jujur.": tetap bocor (2 → 2). */
export const LINGKAR_EMPAT_NANDA: EntriTekaTeki = {
  tekaTeki: tambahLusi('u1.lingkar-empat-nanda', jujur('nanda')),
  harapan: 'banyak',
  solusi: ['TFTF', 'FTFT'],
  jejak: [16, 8, 4, 2, 2, 2],
}

/** + Lusi "Wayan jujur.": jadi mustahil (2 → 0). */
export const LINGKAR_EMPAT_WAYAN: EntriTekaTeki = {
  tekaTeki: tambahLusi('u1.lingkar-empat-wayan', jujur('wayan')),
  harapan: 'nol',
  jejak: [16, 8, 4, 2, 2, 0],
}

/** + Lusi "Maria dan Nanda beda jenis.": jadi bagus (2 → 1). */
export const LINGKAR_EMPAT_BEDA: EntriTekaTeki = {
  tekaTeki: tambahLusi('u1.lingkar-empat-beda', beda('maria', 'nanda')),
  harapan: 'tunggal',
  jujurDiSolusi: ['lusi', 'nanda'],
  solusi: ['TFTF'],
  jejak: [16, 8, 4, 2, 2, 1],
}

/** #6 L1: Bonita "Rahmat jujur.", Rahmat diam. */
export const BONITA_RAHMAT: EntriTekaTeki = {
  tekaTeki: T('u1.bonita-rahmat', ['bonita', 'rahmat'], [{ tokoh: 'bonita', isi: jujur('rahmat') }]),
  harapan: 'banyak',
  solusi: ['TT', 'FF'],
  jejak: [4, 2],
}

/** #6 L1: Fitri "Daniel jujur.", Daniel "Fitri pembual." */
export const FITRI_DANIEL: EntriTekaTeki = {
  tekaTeki: T('u1.fitri-daniel', ['fitri', 'daniel'], [
    { tokoh: 'fitri', isi: jujur('daniel') },
    { tokoh: 'daniel', isi: pembual('fitri') },
  ]),
  harapan: 'nol',
  jejak: [4, 2, 0],
  tanpaTiap: [2, 2],
}

/** #6 L1: Pandu "Sinta pembual.", Sinta "Pandu dan aku dua-duanya jujur." */
export const PANDU_SINTA: EntriTekaTeki = {
  tekaTeki: T('u1.pandu-sinta', ['pandu', 'sinta'], [
    { tokoh: 'pandu', isi: pembual('sinta') },
    { tokoh: 'sinta', isi: dan(jujur('pandu'), jujur('sinta')) },
  ]),
  harapan: 'tunggal',
  jujurDiSolusi: ['pandu'],
  solusi: ['TF'],
  jejak: [4, 2, 1],
  tanpaTiap: [3, 2],
}

/** #6 L3: Okta "Pingkan jujur.", Pingkan "Reza jujur.", Reza "Okta jujur." */
export const OKTA_PINGKAN_REZA: EntriTekaTeki = {
  tekaTeki: T('u1.okta-pingkan-reza', ['okta', 'pingkan', 'reza'], [
    { tokoh: 'okta', isi: jujur('pingkan') },
    { tokoh: 'pingkan', isi: jujur('reza') },
    { tokoh: 'reza', isi: jujur('okta') },
  ]),
  harapan: 'banyak',
  solusi: ['TTT', 'FFF'],
  jejak: [8, 4, 2, 2],
  tanpaTiap: [2, 2, 2],
}

/* ---------- #7 Pulau Empat Warga ---------- */

export const SARI_TIGOR_UMAR_WULAN: EntriTekaTeki = {
  tekaTeki: T('u1.sari-tigor-umar-wulan', ['sari', 'tigor', 'umar', 'wulan'], [
    { tokoh: 'sari', isi: dan(pembual('sari'), pembual('tigor')) },
    { tokoh: 'tigor', isi: sejenis('umar', 'wulan') },
    { tokoh: 'umar', isi: jujur('sari') },
  ]),
  harapan: 'tunggal',
  solusi: ['FTFF'],
  jejak: [16, 4, 2, 1],
  tanpaTiap: [4, 2, 2],
  panggilanBalik: true, // #34 L2 (06 Lampiran B, disetujui pemimpin)
}

/** Sama, tapi Umar dulu: jejak 16 → 8 → 4 → 1. */
export const SARI_TIGOR_UMAR_WULAN_UMAR_DULU: EntriTekaTeki = {
  tekaTeki: { ...SARI_TIGOR_UMAR_WULAN.tekaTeki, id: 'u1.sari-tigor-umar-wulan-umar-dulu', ucapan: [...SARI_TIGOR_UMAR_WULAN.tekaTeki.ucapan].reverse() },
  harapan: 'tunggal',
  solusi: ['FTFF'],
  jejak: [16, 8, 4, 1],
}

/** #7 L1–L2: Galuh "Hasan jujur.", Hasan "Jaka pembual.", Irene "Galuh dan aku dua-duanya pembual.", Jaka diam. */
export const GALUH_HASAN_IRENE_JAKA: EntriTekaTeki = {
  tekaTeki: T('u1.galuh-hasan-irene-jaka', ['galuh', 'hasan', 'irene', 'jaka'], [
    { tokoh: 'galuh', isi: jujur('hasan') },
    { tokoh: 'hasan', isi: pembual('jaka') },
    { tokoh: 'irene', isi: dan(pembual('galuh'), pembual('irene')) },
  ]),
  harapan: 'tunggal',
  jujurDiSolusi: ['galuh', 'hasan'],
  solusi: ['TTFF'],
  jejak: [16, 8, 4, 1],
  tanpaTiap: [2, 2, 4],
}

export const TEKA_TEKI: readonly EntriTekaTeki[] = [
  ANI_BUDI,
  CITRA,
  DEWI,
  EKO_FAJAR,
  LALA_MIRA,
  HAKIM_GITA,
  HAKIM_HENDRA,
  RATIH_POLTAK_SAMUEL,
  GITA_HENDRA_INTAN,
  JEFRI_KADEK,
  KINAN_YUSUF_BONAR,
  CICI_DODI_EUIS,
  CICI_DODI_EUIS_MUSTAHIL,
  OKI_PUTRI_RANI,
  LINGKAR_TIGA,
  LINGKAR_EMPAT,
  LINGKAR_EMPAT_NANDA,
  LINGKAR_EMPAT_WAYAN,
  LINGKAR_EMPAT_BEDA,
  BONITA_RAHMAT,
  FITRI_DANIEL,
  PANDU_SINTA,
  OKTA_PINGKAN_REZA,
  SARI_TIGOR_UMAR_WULAN,
  SARI_TIGOR_UMAR_WULAN_UMAR_DULU,
  GALUH_HASAN_IRENE_JAKA,
]

/**
 * Kelanjutan dalam Unit 1: teka-teki satu kelompok boleh berbagi tokoh
 * (01 §6: #2→#3, varian pulau yang sama). Di luar kelompok, satu nama
 * hanya untuk satu teka-teki per unit (tes pemeran, 02 §G).
 */
export const KELANJUTAN: readonly (readonly string[])[] = [
  ['u1.hakim-gita', 'u1.hakim-hendra', 'u1.gita-hendra-intan'],
  ['u1.cici-dodi-euis', 'u1.cici-dodi-euis-mustahil'],
  ['u1.lingkar-tiga', 'u1.lingkar-empat', 'u1.lingkar-empat-nanda', 'u1.lingkar-empat-wayan', 'u1.lingkar-empat-beda'],
  ['u1.sari-tigor-umar-wulan', 'u1.sari-tigor-umar-wulan-umar-dulu'],
]

/** Teka-teki unit lain yang dipakai ulang di Unit 1 (harus `panggilanBalik: true`). */
export const PANGGILAN_BALIK: readonly string[] = []

/**
 * Tokoh unit LEBIH AWAL yang sengaja dipakai di teka-teki baru Unit 1
 * (panggilan balik tokoh, mis. 'jefri' #3→#26). Tidak didefinisikan ulang
 * di `tokoh/u1.ts` (aturan nama, lib/tokoh.ts).
 */
export const TOKOH_PANGGILAN_BALIK: readonly string[] = []
