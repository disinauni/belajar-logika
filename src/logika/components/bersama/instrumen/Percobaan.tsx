import type { Lang } from '../../../../inti/lib/bahasa.js'
import { KOTAK_BELUM, KOTAK_BENAR } from '../gaya.js'
import { isi, TEKS_UMUM } from '../teks.js'

/**
 * Kotak hasil "Periksa" bersama: hijau bila benar, jingga bila belum,
 * dengan nomor percobaan. Sesudah 3 kali meleset, petunjuk alat (bukan
 * jawaban) ikut tampil (02 §D.2).
 */
export function KotakHasil({
  benar,
  pesan,
  percobaan,
  petunjuk,
  lang,
}: {
  readonly benar: boolean
  readonly pesan: string
  readonly percobaan: number
  readonly petunjuk?: string | undefined
  readonly lang: Lang
}) {
  return (
    <div role={benar ? 'status' : 'alert'} data-hasil={benar ? 'benar' : 'belum'} className={benar ? KOTAK_BENAR : KOTAK_BELUM}>
      <p>
        {pesan} <span className="text-xs opacity-80">({isi(TEKS_UMUM[lang].percobaan, { n: percobaan })})</span>
      </p>
      {!benar && percobaan >= 3 && petunjuk && (
        <p data-petunjuk className="mt-1 font-medium">
          {petunjuk}
        </p>
      )}
    </div>
  )
}
