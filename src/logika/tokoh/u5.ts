import type { RegistriTokoh } from './tipe.js'

/**
 * Tokoh Unit 5 (06 §0.6). Milik agen Unit 5. Sebelas nama naskah diganti
 * karena sudah dipakai naskah Unit 1–4 (aturan nama: unit paling belakang
 * mengalah): Bonar→Badu, Gendis→Gading, Wening→Winda, Markus→Martin,
 * Rahmat→Rusdi, Bagas→Bimo, Kezia→Kemala, Arum→Anggi, Tiur→Tuti,
 * Wahyu→Wira, Asri→Arini. Palet #34 tetap berinisial unik A/E/G/M/O/S,
 * tidak ada yang J/P/T/L (tampilan simbol).
 */
export const TOKOH: RegistriTokoh = {
  // #29
  badu: { nama: 'Badu' },
  dayu: { nama: 'Dayu' },
  farhan: { nama: 'Farhan' },
  // #31
  hana: { nama: 'Hana', warnaBaju: '#ec4899' },
  ivan: { nama: 'Ivan', warnaBaju: '#0ea5e9' },
  joko: { nama: 'Joko', warnaBaju: '#f59e0b' },
  gading: { nama: 'Gading' },
  lian: { nama: 'Lian' },
  rafi: { nama: 'Rafi' },
  komang: { nama: 'Komang' },
  nayla: { nama: 'Nayla' },
  ujang: { nama: 'Ujang' },
  winda: { nama: 'Winda' },
  // #32
  martin: { nama: 'Martin' },
  neneng: { nama: 'Neneng' },
  rusdi: { nama: 'Rusdi' },
  bimo: { nama: 'Bimo' },
  kemala: { nama: 'Kemala' },
  yohana: { nama: 'Yohana' },
  // #33
  kevin: { nama: 'Kevin', warnaBaju: '#14b8a6' },
  laras: { nama: 'Laras', warnaBaju: '#a855f7' },
  mona: { nama: 'Mona', warnaBaju: '#f97316' },
  anggi: { nama: 'Anggi' },
  sigit: { nama: 'Sigit' },
  tuti: { nama: 'Tuti' },
  wira: { nama: 'Wira' },
  // #34 palet pembuat
  arini: { nama: 'Arini', warnaBaju: '#6366f1' },
  elang: { nama: 'Elang', warnaBaju: '#0ea5e9' },
  gusti: { nama: 'Gusti', warnaBaju: '#f59e0b' },
  mutia: { nama: 'Mutia', warnaBaju: '#ec4899' },
  oskar: { nama: 'Oskar', warnaBaju: '#14b8a6' },
  salma: { nama: 'Salma', warnaBaju: '#a855f7' },
}
