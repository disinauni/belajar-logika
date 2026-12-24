import { U } from '../lib/kalimat.js'
import type { RegistriKosakata } from './tipe.js'

/**
 * Kosakata ubin Unit 2 (id berawalan 'u2-'). Milik agen Unit 2.
 * #14 Kamus Pulau: kosakata penuh Unit 2 tanpa simbol (simbol baru #27).
 * `u2-kamus-aku` menambah "aku" (= pengucap) untuk L4.
 */
const KAMUS = [
  U.nama('raka'),
  U.nama('tika'),
  U.jujur,
  U.pembual,
  U.tidak,
  U.buka,
  U.tutup,
  U.dan,
  U.atau,
  U.sejenis,
  U.beda,
  U.kalau,
  U.maka,
  U.semua,
  U.ada,
  U.tepatSatu,
] as const

export const KOSAKATA: RegistriKosakata = {
  'u2-kamus': { ubin: KAMUS },
  'u2-kamus-aku': { ubin: [U.aku, ...KAMUS] },
}
