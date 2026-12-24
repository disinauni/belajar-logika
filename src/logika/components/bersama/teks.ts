import type { Lang } from '../../../inti/lib/bahasa.js'
import type { Valuasi } from '../../lib/formula.js'
import { kalimat } from '../../lib/kalimat.js'
import type { TekaTeki } from '../../lib/pulau.js'
import { namaTokoh } from '../../lib/tokoh.js'

/**
 * Teks bawaan komponen bersama, dua bahasa. Teks yang sama di setiap
 * lesson (huruf caping, label aksesibel, tombol Periksa) tinggal di sini,
 * bukan diulang di setiap berkas konten; teks khas lesson (pemicu,
 * prompt, umpan balik) tetap di konten.
 *
 * Istilah EN mengikuti 01 §6: Truth-teller / Liar, caping T / L.
 */
export const TEKS_UMUM = {
  id: {
    jujur: 'Jujur',
    pembual: 'Pembual',
    hurufJujur: 'J',
    hurufPembual: 'P',
    belum: 'belum ditebak',
    labelTopi: 'Topi {nama}: {jenis}. Ketuk untuk mengganti.',
    labelTokoh: '{nama}: {jenis}',
    cocok: 'cocok dengan topinya',
    tidakCocok: 'tidak cocok dengan topinya',
    belumBisa: 'belum bisa diperiksa',
    dibungkam: 'dibungkam',
    diam: 'diam saja',
    sejenis: 'Sejenis = sama-sama Jujur atau sama-sama Pembual.',
    pemisah: ', ',
    periksa: 'Periksa',
    lengkapiTopi: 'Pasang dulu semua topi.',
    benarTopi: 'Tepat. Hanya susunan ini yang cocok dengan semua ucapan.',
    salahTopi: 'Di susunan ini, ucapan {nama} tidak cocok dengan topinya. Coba susunan lain.',
    salahTopiTanpaUcapan: 'Belum tepat. Setiap ucapan cocok, tetapi ini bukan satu-satunya kemungkinan… coba periksa lagi.',
    petunjukAlat: 'Petunjuk: andaikan satu topi, lalu ikuti akibatnya ke ucapan lain.',
    percobaan: 'percobaan ke-{n}',
    duniaTersisa: 'dunia tersisa',
    labelKartu: 'Dunia: {isi}. {status}.',
    berdiri: 'berdiri',
    jatuh: 'jatuh',
    nyala: 'menyala',
    redup: 'redup',
    dipilih: 'dipilih',
    tumpukan: '{n} dari {total} dunia masih berdiri',
    pilihKartu: 'Ketuk kartu untuk memilih, ketuk lagi untuk membatalkan.',
    belumDipilih: 'Pilih paling sedikit satu kartu dulu.',
    benarPilih: 'Tepat. Itu persis kartu yang dimaksud.',
    salahPilih: 'Belum tepat. Periksa lagi setiap kartu satu per satu.',
    isianAngka: 'Jawabanmu',
    bukanBilangan: 'Tulis bilangan bulat, misalnya 12.',
    benarAngka: 'Tepat.',
    salahAngka: 'Belum tepat. Hitung lagi.',
    tebakSisa: 'Berapa dunia tersisa sesudah ucapan {nama}?',
    pilihUcapan: 'Ucapan siapa yang dilepas berikutnya? Ketuk salah satu.',
    tepatSisa: 'Tepat, {n} dunia bertahan.',
    salahSisa: 'Belum. Coba hitung kartu yang cocok dengan ucapan {nama}.',
    selesaiSisa: 'Semua ucapan sudah dilepas.',
    lepaskan: 'Lepaskan ucapan {nama}',
    tepatTebak: 'Tepat, {n} dunia bertahan.',
    melesetTebak: 'Ternyata {n} dunia bertahan.',
    alasanJatuh: 'Yang jatuh adalah dunia tempat topi {nama} tidak cocok dengan kalimatnya.',
    akhirSatu: 'Hanya satu dunia berdiri: {solusi}.',
    akhirNol: 'Tidak ada dunia yang bertahan: pulau ini tidak mungkin ada.',
    akhirBanyak: '{n} dunia masih berdiri: teka-teki ini bocor.',
    ganti: 'Ganti kalimat {nama}',
    tebakGanti: '{nama} kini berkata, “{kalimat}” Semua ucapan dilepas lagi. Berapa dunia akan bertahan?',
    putarUlang: 'Langkah berikutnya',
    ucapanAktif: 'Ucapan {nama}: aktif',
    bungkamUcapan: 'Ketuk ucapan untuk membungkam atau menyuarakannya lagi.',
    susunKalimat: 'Susun kalimat dari ubin di bawah.',
    kalimatBelum: 'Kalimat belum lengkap.',
    kalimatKosong: 'Belum ada ubin.',
    hapus: 'Hapus ubin terakhir',
    kosongkan: 'Kosongkan',
    labelUntai: 'Kalimatmu',
    labelPalet: 'Ubin',
    tebakanmu: 'Tebakanmu',
    lengkapiKalimat: 'Susun kalimat yang lengkap dulu.',
    benarKalimat: 'Tepat. Mesin memeriksa semua dunia: kalimatmu bekerja.',
    salahDunia: 'Belum tepat. Ada dunia yang dibenarkan kalimatmu padahal tidak dimaksud, atau sebaliknya.',
    salahSetara: 'Belum tepat. Ada dunia tempat kalimatmu dan kalimat sasaran berbeda nilai.',
    salahTunggal: 'Dengan kalimat ini, {n} dunia bertahan. Teka-tekinya belum tepat satu jawaban.',
    salahJawab: 'Belum. Di salah satu dunia, jawaban warga tidak menunjuk dengan benar.',
    kalimatLama: 'Kalimat lama dicoret; kalimat barumu menggantikannya.',
    ulangiDari: 'Ulangi dari {n} kartu',
    lulusSisa: 'Semua tebakanmu tepat dalam satu putaran.',
    belumLulusSisa: 'Putaran selesai, tapi ada tebakan yang meleset. Coba satu putaran lagi.',
    laci: 'Laci',
    pasti: 'pasti',
    mungkin: 'mungkin',
    mustahil: 'mustahil',
    pilihKeping: 'Ketuk sebuah keping, lalu ketuk lacinya.',
    kepingDi: 'Keping ini benar di {n} dari {m} kartu.',
    masukLaci: 'Keping “{keping}”: benar di {n} dari {m} kartu. Masuk laci {laci}.',
    lengkapiLaci: 'Masukkan semua keping ke laci dulu.',
    salahLaci: '“{keping}” benar di {n} dari {m} kartu yang tersisa, jadi ia {laci}.',
    benarLaci: 'Tepat. Semua keping ada di laci yang benar.',
  },
  en: {
    jujur: 'Truth-teller',
    pembual: 'Liar',
    hurufJujur: 'T',
    hurufPembual: 'L',
    belum: 'not guessed yet',
    labelTopi: '{nama}’s hat: {jenis}. Tap to change.',
    labelTokoh: '{nama}: {jenis}',
    cocok: 'matches the hat',
    tidakCocok: 'does not match the hat',
    belumBisa: 'cannot be checked yet',
    dibungkam: 'silenced',
    diam: 'says nothing',
    sejenis: 'Same kind = both Truth-tellers or both Liars.',
    pemisah: ', ',
    periksa: 'Check',
    lengkapiTopi: 'Set every hat first.',
    benarTopi: 'Correct. Only this arrangement matches every statement.',
    salahTopi: 'With these hats, {nama}’s words do not match the hat. Try another arrangement.',
    salahTopiTanpaUcapan: 'Not yet. Every statement matches, but this is not the only possibility… check again.',
    petunjukAlat: 'Hint: suppose one hat, then follow what it means for the other statements.',
    percobaan: 'attempt {n}',
    duniaTersisa: 'worlds left',
    labelKartu: 'World: {isi}. {status}.',
    berdiri: 'standing',
    jatuh: 'fallen',
    nyala: 'lit',
    redup: 'dimmed',
    dipilih: 'selected',
    tumpukan: '{n} of {total} worlds still standing',
    pilihKartu: 'Tap a card to select it, tap again to undo.',
    belumDipilih: 'Select at least one card first.',
    benarPilih: 'Correct. Those are exactly the right cards.',
    salahPilih: 'Not yet. Check every card one by one.',
    isianAngka: 'Your answer',
    bukanBilangan: 'Write a whole number, for example 12.',
    benarAngka: 'Correct.',
    salahAngka: 'Not yet. Count again.',
    tebakSisa: 'How many worlds are left after {nama}’s words?',
    pilihUcapan: 'Whose words are released next? Tap one.',
    tepatSisa: 'Right, {n} worlds survive.',
    salahSisa: 'Not yet. Count the cards that match {nama}’s words.',
    selesaiSisa: 'Every statement has been released.',
    lepaskan: 'Release {nama}’s words',
    tepatTebak: 'Right, {n} worlds survive.',
    melesetTebak: 'In fact, {n} worlds survive.',
    alasanJatuh: 'The worlds that fall are the ones where {nama}’s hat does not match the sentence.',
    akhirSatu: 'Only one world is still standing: {solusi}.',
    akhirNol: 'No world survives: this island cannot exist.',
    akhirBanyak: '{n} worlds are still standing: this puzzle leaks.',
    ganti: 'Change {nama}’s sentence',
    tebakGanti: '{nama} now says, “{kalimat}” Every statement is released again. How many worlds will survive?',
    putarUlang: 'Next step',
    ucapanAktif: '{nama}’s words: active',
    bungkamUcapan: 'Tap a statement to silence it or let it speak again.',
    susunKalimat: 'Build a sentence from the tiles below.',
    kalimatBelum: 'The sentence is not complete yet.',
    kalimatKosong: 'No tiles yet.',
    hapus: 'Remove the last tile',
    kosongkan: 'Clear',
    labelUntai: 'Your sentence',
    labelPalet: 'Tiles',
    tebakanmu: 'Your guess',
    lengkapiKalimat: 'Build a complete sentence first.',
    benarKalimat: 'Correct. The machine checked every world: your sentence works.',
    salahDunia: 'Not yet. Some world is accepted by your sentence when it should not be, or the other way round.',
    salahSetara: 'Not yet. In some world your sentence and the target sentence have different values.',
    salahTunggal: 'With this sentence, {n} worlds survive. The puzzle does not have exactly one answer yet.',
    salahJawab: 'Not yet. In one of the worlds, the islander’s answer does not point the right way.',
    kalimatLama: 'The old sentence is crossed out; your new sentence replaces it.',
    ulangiDari: 'Start again from {n} cards',
    lulusSisa: 'Every guess was right in one round.',
    belumLulusSisa: 'Round finished, but some guesses missed. Try one more round.',
    laci: 'Drawer',
    pasti: 'certain',
    mungkin: 'possible',
    mustahil: 'impossible',
    pilihKeping: 'Tap a piece, then tap its drawer.',
    kepingDi: 'This piece is true on {n} of the {m} cards.',
    masukLaci: 'Piece “{keping}”: true on {n} of {m} cards. Goes in the {laci} drawer.',
    lengkapiLaci: 'Put every piece in a drawer first.',
    salahLaci: '“{keping}” is true on {n} of the {m} cards left, so it is {laci}.',
    benarLaci: 'Correct. Every piece is in the right drawer.',
  },
} as const satisfies Record<Lang, Record<string, string>>

export type TeksUmum = (typeof TEKS_UMUM)[Lang]

/** Isi placeholder `{kunci}`. Kunci yang tidak dikenal dibiarkan. */
export const isi = (teks: string, nilai: Readonly<Record<string, string | number>>): string =>
  teks.replace(/\{(\w+)\}/g, (m, k: string) => (k in nilai ? String(nilai[k]) : m))

export const jenisTopi = (lang: Lang, topi: boolean | null | undefined): string =>
  topi === null || topi === undefined ? TEKS_UMUM[lang].belum : topi ? TEKS_UMUM[lang].jujur : TEKS_UMUM[lang].pembual

/** "Ani Jujur, Budi Pembual" untuk satu dunia, urut tokoh. */
export const tulisDunia = (lang: Lang, tokoh: readonly string[], v: Valuasi): string =>
  tokoh.map((x) => `${namaTokoh(x)} ${jenisTopi(lang, v[x])}`).join(TEKS_UMUM[lang].pemisah)

/** Parafrasa ucapan per tokoh (konten), diuji terbaca balik ke formulanya. */
export type ParafrasaUcapan = Readonly<Record<string, string>>

/**
 * Teks ucapan seorang tokoh: parafrasa konten bila ada, kalau tidak
 * kalimat render `kalimat.ts` dari formula. Ucapan konstanta (#2, "Air
 * laut asin") wajib punya parafrasa.
 */
export function teksUcapan(t: TekaTeki, tokoh: string, lang: Lang, parafrasa?: ParafrasaUcapan): string {
  const p = parafrasa?.[tokoh]
  if (p) return p
  const u = t.ucapan.find((x) => x.tokoh === tokoh)
  if (!u) return ''
  try {
    return kalimat(u.isi, { tokoh: t.tokoh, pengucap: tokoh }, lang)
  } catch {
    return '…'
  }
}
