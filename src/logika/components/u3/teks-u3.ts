import type { Lang } from '../../../inti/lib/bahasa.js'
import type { SebabLangkah } from '../../lib/kisi.js'
import { namaTokoh } from '../../lib/tokoh.js'
import { isi } from '../bersama/teks.js'

/**
 * Teks bawaan komponen Unit 3 (kisi, meja, bangku, rak pelaku), dua
 * bahasa. Teks khas lesson (pemicu, petunjuk, umpan balik tebakan) tetap
 * di konten; di sini hanya teks yang sama di setiap pemakaian komponen.
 */
export const TEKS_U3 = {
  id: {
    centang: '✓',
    silang: '✗',
    kosong: 'kosong',
    pasti: 'pasti',
    bukan: 'bukan',
    pensilPasti: 'pensil: andaikan pasti',
    pensilBukan: 'pensil: andaikan bukan',
    labelSel: '{orang}, {benda}: {isi}. Ketuk untuk mengganti.',
    labelSelDiam: '{orang}, {benda}: {isi}.',
    petunjuk: 'Petunjuk',
    dilanggar: 'dilanggar',
    tidakDilanggar: 'tidak dilanggar',
    lolos: 'Tidak ada petunjuk yang dilanggar.',
    lepaskan: 'Lepaskan {p}',
    nanti: 'nanti',
    sudahDilepas: 'dilepas',
    langkahBerikut: 'Langkah berikutnya',
    karenaPetunjuk: 'karena {p}',
    barisSatu: 'baris {orang} tinggal satu',
    kolomSatu: 'kolom {benda} tinggal satu',
    jejak: 'Jejak langkah',
    langkahSilang: '{orang}: bukan {benda} ({sebab}).',
    langkahCentang: '{orang}: pasti {benda} ({sebab}).',
    // instrumen isi-kisi
    salahPetunjuk: 'Di susunanmu, petunjuk {p} dilanggar. Coba susunan lain.',
    belumLengkapMeja: 'Letakkan dulu semuanya: setiap orang perlu satu.',
    belumLengkapBangku: 'Dudukkan dulu semua orang.',
    barisPerluSatu: 'Setiap baris perlu tepat satu ✓.',
    kolomGanda: 'Dua orang tidak bisa memilih yang sama: lihat kolom {b}.',
    pensilTakDinilai: 'Tanda pensil tidak ikut diperiksa. Tebalkan dulu yang sudah pasti dengan tinta.',
    benarKisi: 'Tepat. Tidak ada petunjuk yang dilanggar, dan hanya susunan ini yang lolos.',
    tinta: 'Tinta',
    pensil: 'Pensil',
    hapusPensil: 'Hapus pensil',
    alatKisi: 'Ketuk kotak: kosong → ✓ → ✗ → kosong.',
    alatPensil: 'Pensil berarti "andaikan": tandanya bergaris putus dan bisa dihapus sekaligus.',
    pilihBenda: 'Ketuk sebuah benda di nampan, lalu ketuk orangnya. Ketuk benda di depan orang untuk mengembalikannya.',
    nampan: 'Nampan',
    nampanKosong: 'Nampan kosong.',
    labelBendaNampan: '{benda}: ketuk untuk memilih',
    labelBendaDipilih: '{benda}: terpilih',
    labelKursiMeja: 'Tempat {orang}: {benda}. Ketuk untuk meletakkan benda terpilih.',
    labelKursiKosong: 'Tempat {orang}: kosong. Ketuk untuk meletakkan benda terpilih.',
    diDepan: '{benda} di depan {orang}.',
    kembali: '{benda} kembali ke nampan.',
    // bangku
    kursi: 'kursi {n}',
    kiri: 'kiri',
    kanan: 'kanan',
    pilihOrang: 'Ketuk seseorang, lalu ketuk kursinya. Ketuk orang yang sudah duduk untuk membuatnya berdiri lagi.',
    berdiri: 'Belum duduk',
    labelKursi: 'Kursi {n}: {orang}. Ketuk untuk mendudukkan orang terpilih.',
    labelKursiKosongBangku: 'Kursi {n}: kosong. Ketuk untuk mendudukkan orang terpilih.',
    labelOrangBerdiri: '{orang}: belum duduk, ketuk untuk memilih',
    labelOrangDipilih: '{orang}: terpilih',
    duduk: '{orang} duduk di kursi {n}.',
    // pelaku
    yangBenar: 'yang berkata benar: {n}',
    kalauPelaku: 'Kalau {nama} pelakunya',
    pelaku: 'pelaku',
    pilihPelaku: 'Pilih pelakunya',
    bukaKartu: 'Buka kartu',
    dipilih: 'dipilih',
    salahHitung: 'Di dunia {nama}, yang berkata benar ada {n} orang. Aturannya {k}.',
    salahUcapan: 'Di dunia pilihanmu, ucapan {nama} tidak cocok dengan topinya.',
    salahAturanPembual: 'Di dunia pilihanmu ada {n} pembual. Aturannya {k}.',
    belumPilihPelaku: 'Pilih dulu pelakunya.',
    belumTopi: 'Pasang dulu semua topi.',
    ketukTopi: 'Ketuk caping untuk mengganti: kosong → Jujur → Pembual.',
    belumKisi: 'Setiap baris kisi perlu tepat satu ✓, dan tidak ada dua ✓ di satu kolom.',
    benarPelaku: 'Tepat. Hanya dunia ini yang cocok dengan semua ucapan dan aturannya.',
    dunia: 'dunia: {n}',
    angka: ['nol', 'hanya satu', 'dua', 'tiga', 'empat'],
  },
  en: {
    centang: '✓',
    silang: '✗',
    kosong: 'empty',
    pasti: 'for sure',
    bukan: 'no',
    pensilPasti: 'pencil: suppose yes',
    pensilBukan: 'pencil: suppose no',
    labelSel: '{orang}, {benda}: {isi}. Tap to change.',
    labelSelDiam: '{orang}, {benda}: {isi}.',
    petunjuk: 'Clue',
    dilanggar: 'broken',
    tidakDilanggar: 'not broken',
    lolos: 'No clue is broken.',
    lepaskan: 'Release {p}',
    nanti: 'later',
    sudahDilepas: 'released',
    langkahBerikut: 'Next step',
    karenaPetunjuk: 'because of {p}',
    barisSatu: '{orang}’s row has one left',
    kolomSatu: 'the {benda} column has one left',
    jejak: 'Steps',
    langkahSilang: '{orang}: not {benda} ({sebab}).',
    langkahCentang: '{orang}: {benda} for sure ({sebab}).',
    salahPetunjuk: 'In your arrangement, clue {p} is broken. Try another arrangement.',
    belumLengkapMeja: 'Place everything first: everyone needs one.',
    belumLengkapBangku: 'Seat everyone first.',
    barisPerluSatu: 'Each row needs exactly one ✓.',
    kolomGanda: 'Two people cannot pick the same thing: look at the {b} column.',
    pensilTakDinilai: 'Pencil marks are not checked. Ink in the ones that are certain first.',
    benarKisi: 'Correct. No clue is broken, and only this arrangement passes.',
    tinta: 'Ink',
    pensil: 'Pencil',
    hapusPensil: 'Rub out pencil',
    alatKisi: 'Tap a box: empty → ✓ → ✗ → empty.',
    alatPensil: 'Pencil means "suppose": its marks are dashed and can all be rubbed out at once.',
    pilihBenda: 'Tap an item on the tray, then tap the person. Tap an item in front of someone to send it back.',
    nampan: 'Tray',
    nampanKosong: 'The tray is empty.',
    labelBendaNampan: '{benda}: tap to pick',
    labelBendaDipilih: '{benda}: picked',
    labelKursiMeja: '{orang}’s place: {benda}. Tap to put the picked item here.',
    labelKursiKosong: '{orang}’s place: empty. Tap to put the picked item here.',
    diDepan: '{benda} in front of {orang}.',
    kembali: '{benda} back on the tray.',
    kursi: 'seat {n}',
    kiri: 'left',
    kanan: 'right',
    pilihOrang: 'Tap a person, then tap a seat. Tap someone who is seated to make them stand up again.',
    berdiri: 'Not seated yet',
    labelKursi: 'Seat {n}: {orang}. Tap to seat the picked person.',
    labelKursiKosongBangku: 'Seat {n}: empty. Tap to seat the picked person.',
    labelOrangBerdiri: '{orang}: not seated, tap to pick',
    labelOrangDipilih: '{orang}: picked',
    duduk: '{orang} sits in seat {n}.',
    yangBenar: 'telling the truth: {n}',
    kalauPelaku: 'If {nama} did it',
    pelaku: 'culprit',
    pilihPelaku: 'Choose who did it',
    bukaKartu: 'Open card',
    dipilih: 'chosen',
    salahHitung: 'In {nama}’s world, {n} people are telling the truth. The rule says {k}.',
    salahUcapan: 'In the world you chose, {nama}’s words do not match the hat.',
    salahAturanPembual: 'In the world you chose there are {n} Liars. The rule says {k}.',
    belumPilihPelaku: 'Choose who did it first.',
    belumTopi: 'Set every hat first.',
    ketukTopi: 'Tap a hat to change it: empty → Truth-teller → Liar.',
    belumKisi: 'Each grid row needs exactly one ✓, and no column can have two ✓.',
    benarPelaku: 'Correct. Only this world matches every statement and the rule.',
    dunia: 'worlds: {n}',
    angka: ['none', 'only one', 'two', 'three', 'four'],
  },
} as const

export type TeksU3 = (typeof TEKS_U3)[Lang]

/** "P1", "P2", … dari indeks petunjuk. */
export const namaP = (i: number): string => `P${i + 1}`

/** Label sebab langkah langsung (daftar jejak, 05 #16). */
export function teksSebab(lang: Lang, s: SebabLangkah, label: (benda: string) => string): string {
  const T = TEKS_U3[lang]
  if (s.jenis === 'petunjuk') return isi(T.karenaPetunjuk, { p: namaP(s.indeks) })
  if (s.jenis === 'baris') return isi(T.barisSatu, { orang: namaTokoh(s.orang) })
  return isi(T.kolomSatu, { benda: label(s.benda) })
}

/** Bilangan kecil sebagai kata ("hanya satu", "dua"); di atas empat: angka. */
export const kataBilangan = (lang: Lang, n: number): string => TEKS_U3[lang].angka[n] ?? String(n)

/** Satu langkah kisi sebagai kalimat (daftar jejak dan aria-live). */
export function teksLangkah(lang: Lang, l: { readonly aksi: 'silang' | 'centang'; readonly orang: string; readonly benda: string; readonly sebab: SebabLangkah }, label: (b: string) => string): string {
  const T = TEKS_U3[lang]
  return isi(l.aksi === 'silang' ? T.langkahSilang : T.langkahCentang, { orang: namaTokoh(l.orang), benda: label(l.benda), sebab: teksSebab(lang, l.sebab, label) })
}
