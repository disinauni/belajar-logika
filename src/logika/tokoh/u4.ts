import type { RegistriTokoh } from './tipe.js'

/**
 * Tokoh Unit 4 (05 §Lampiran A, pemeran). Milik agen Unit 4.
 *
 * Nama yang bentrok dengan unit lebih awal diganti (aturan nama, unit
 * belakang mengalah; solusi tidak bergantung nama): Yanti (u1 #4) → Indah,
 * Tomi (u2 #12) → Ikhsan, Sinta (u1 #6) → Martha, Kezia & Lestari (u2 #11)
 * → Mahesa & Nindy, Clara (u2 #10) → Sofia. Ikhsan, Martha, dan Kak Wening
 * hanya muncul di kalimat (bukan teka-teki), tetapi didaftarkan supaya
 * namanya tidak dipakai ulang unit lain.
 *
 * Tokoh panggilan balik (Cici–Dodi–Euis, Ani–Budi, Jefri–Kadek dari u1;
 * Raka–Tika dan Bu Ratna dari u2) TIDAK didefinisikan ulang di sini.
 */
export const TOKOH: RegistriTokoh = {
  gede: { nama: 'Gede' },
  indah: { nama: 'Indah' },
  ruth: { nama: 'Ruth' },
  febri: { nama: 'Febri', warnaBaju: '#14b8a6' },
  ucok: { nama: 'Ucok' },
  ikhsan: { nama: 'Ikhsan' },
  martha: { nama: 'Martha' },
  wening: { nama: 'Kak Wening' },
  nadia: { nama: 'Nadia', warnaBaju: '#a855f7' },
  imam: { nama: 'Imam' },
  mahesa: { nama: 'Mahesa' },
  nindy: { nama: 'Nindy' },
  bagas: { nama: 'Bagas' },
  sofia: { nama: 'Sofia' },
  wahyu: { nama: 'Wahyu' },
}
