import type { Lang } from '../../../inti/lib/bahasa.js'
import { kunciDunia } from '../../lib/dunia.js'
import type { Valuasi } from '../../lib/formula.js'
import { duniaLolos, semuaDunia, type TekaTeki, type Ucapan } from '../../lib/pulau.js'
import { IsiKartuPulau, labelKartuPulau } from '../bersama/KartuPulau.js'
import { RakDunia, type TampilanRak } from '../bersama/RakDunia.js'

/**
 * Rak kartu dunia satu pulau untuk peraga Unit 1 (#5–#7): semua dunia
 * dalam urutan baku, kartu yang tidak lolos `aktif` (ucapan yang sudah
 * dilepas) jatuh. Hanya tampilan; tidak ada jawaban di DOM selain
 * keadaan tampil kartu.
 */
export function RakPulau({ t, aktif, lang, tampilan = 'otomatis' }: { readonly t: TekaTeki; readonly aktif: readonly Ucapan[]; readonly lang: Lang; readonly tampilan?: TampilanRak }) {
  const lolos = new Set(duniaLolos(t, aktif).map((v) => kunciDunia(v, t.tokoh)))
  const kunci = (v: Valuasi) => kunciDunia(v, t.tokoh)
  const keadaan = (v: Valuasi) => (lolos.has(kunci(v)) ? 'berdiri' : 'jatuh')
  return (
    <RakDunia
      dunia={semuaDunia(t)}
      kunci={kunci}
      keadaan={keadaan}
      tampilan={tampilan}
      isiKartu={(v, ukuran) => <IsiKartuPulau tokoh={t.tokoh} v={v} ukuran={ukuran} lang={lang} />}
      labelKartu={(v) => labelKartuPulau(lang, t.tokoh, v, keadaan(v))}
    />
  )
}

/** Banyak dunia yang lolos sejumlah ucapan. */
export const sisaDunia = (t: TekaTeki, aktif: readonly Ucapan[]): number => duniaLolos(t, aktif).length
