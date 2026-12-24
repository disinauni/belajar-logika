import type { Lang } from '../../../inti/lib/bahasa.js'
import type { Valuasi } from '../../lib/formula.js'
import { infoTokoh } from '../../lib/tokoh.js'
import type { KeadaanKartu, UkuranKartu } from './RakDunia.js'
import { isi, jenisTopi, TEKS_UMUM, tulisDunia } from './teks.js'
import { Tokoh, WARNA_TOPI } from './Tokoh.js'

/**
 * Isi kartu dunia jujur–pembual (03 L4): caping mini per tokoh, urutan
 * tokoh selalu sama. Kartu penuh memakai `Tokoh` kecil; kartu mini
 * hanya keping caping berhuruf (tetap huruf + bentuk, bukan warna saja).
 */
export function IsiKartuPulau({ tokoh, v, ukuran, lang }: { readonly tokoh: readonly string[]; readonly v: Valuasi; readonly ukuran: UkuranKartu; readonly lang: Lang }) {
  const T = TEKS_UMUM[lang]
  if (ukuran === 'penuh')
    return (
      <div className="flex">
        {tokoh.map((x) => (
          <Tokoh key={x} ukuran="kecil" nama={infoTokoh(x).nama} topi={v[x] ?? null} warnaBaju={infoTokoh(x).warnaBaju} labelAria="" huruf={{ jujur: T.hurufJujur, pembual: T.hurufPembual }} />
        ))}
      </div>
    )
  return (
    <div className="flex gap-px" aria-hidden="true">
      {tokoh.map((x) => (
        <span
          key={x}
          className={`inline-flex h-3.5 w-3 items-center justify-center text-[8px] font-bold leading-none text-white ${v[x] ? 'rounded-t-full' : 'rounded-sm -skew-x-12'}`}
          style={{ background: v[x] ? WARNA_TOPI.jujur : WARNA_TOPI.pembual }}
        >
          {v[x] ? T.hurufJujur : T.hurufPembual}
        </span>
      ))}
    </div>
  )
}

export const labelKartuPulau = (lang: Lang, tokoh: readonly string[], v: Valuasi, k: KeadaanKartu, dipilih = false): string =>
  isi(TEKS_UMUM[lang].labelKartu, { isi: tulisDunia(lang, tokoh, v), status: TEKS_UMUM[lang][k] + (dipilih ? `, ${TEKS_UMUM[lang].dipilih}` : '') })

export { jenisTopi }
