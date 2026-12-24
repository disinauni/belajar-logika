import { U } from '../lib/kalimat.js'
import type { RegistriKosakata } from './tipe.js'

/**
 * Kosakata ubin Unit 5 (id berawalan 'u5-'). Milik agen Unit 5. Definisi
 * sama persis dengan tes fondasi `fondasi/kosakata.test.ts` (06 §0.2–§0.3).
 *
 * - `u5-persimpangan` (#30): dua atom bukan tokoh, `jujur` (penjawab
 *   jujur) dan `kiri` (desa di jalan kiri), plus tidak/dan/atau/sejenis dengan.
 *   Ruang pertanyaan baku: 40.
 * - `u5-warga` (#31, #32, #34): ubin non-nama untuk kalimat warga. Ubin
 *   nama dan "aku" ditambahkan pemakai sesuai tokoh pulaunya (Penyusun
 *   Warga Unit 5 memakai bentuk + slot 06 §0.2, bukan untaian bebas).
 */
export const KOSAKATA: RegistriKosakata = {
  'u5-persimpangan': {
    ubin: [U.atom('jujur'), U.atom('kiri'), U.tidak, U.dan, U.atau, U.sejenis, U.dengan],
    atomLain: {
      jujur: { id: 'kamu jujur', en: 'you tell the truth', tidak: { id: 'kamu tidak jujur', en: 'you do not tell the truth' } },
      kiri: {
        id: 'jalan kiri menuju desa',
        en: 'the left road leads to the village',
        tidak: { id: 'jalan kiri tidak menuju desa', en: 'the left road does not lead to the village' },
      },
    },
    keterangan: { sejenis: { id: 'sejenis = sama-sama benar atau sama-sama salah', en: 'same kind = both true or both false' } },
  },
  'u5-warga': {
    ubin: [U.aku, U.kami, U.jujur, U.pembual, U.dan, U.atau, U.kalau, U.maka, U.sejenis, U.beda, U.tepatSatu],
  },
}
