import { useEffect, useRef } from 'react'
import { putar } from './gerak.js'

/**
 * Warga pulau bergambar dengan caping (L-01). Jenis dibawa TIGA cara,
 * bukan warna saja (03 L5): huruf (J/P, T/L), bentuk (caping Jujur
 * tegak, caping Pembual miring; belum ditebak bergaris putus), dan
 * label aksesibel dari pemanggil. Warna baju hanya membedakan orang.
 */
export type Topi = boolean | null

export interface TokohProps {
  readonly nama: string
  readonly topi: Topi
  readonly warnaBaju: string
  /** Label aksesibel lengkap; dibuat pemanggil (dua bahasa). */
  readonly labelAria: string
  readonly huruf: { readonly jujur: string; readonly pembual: string }
  readonly onKetuk?: () => void
  /** 'besar' = papan pulau (76 px), 'kecil' = kartu dunia (22 px). */
  readonly ukuran?: 'besar' | 'kecil'
  readonly id?: string
  readonly nonaktif?: boolean
}

export const WARNA_TOPI = { jujur: '#16a34a', pembual: '#dc2626', belum: '#94a3b8' } as const

export function Tokoh({ nama, topi, warnaBaju, labelAria, huruf, onKetuk, ukuran = 'besar', id, nonaktif = false }: TokohProps) {
  const topiRef = useRef<SVGGElement>(null)
  const pertama = useRef(true)
  useEffect(() => {
    if (pertama.current) {
      pertama.current = false
      return
    }
    putar(topiRef.current)
  }, [topi])

  const kecil = ukuran === 'kecil'
  const warna = topi === null ? WARNA_TOPI.belum : topi ? WARNA_TOPI.jujur : WARNA_TOPI.pembual
  const tanda = topi === null ? '?' : topi ? huruf.jujur : huruf.pembual
  const lebar = kecil ? 22 : 76
  const dataTopi = topi === null ? 'belum' : topi ? 'jujur' : 'pembual'
  const gambar = (
    <svg viewBox="0 0 76 100" width={lebar} height={(lebar * 100) / 76} aria-hidden="true" className="block">
      <path d="M18 98 Q18 64 38 62 Q58 64 58 98 Z" fill={warnaBaju} />
      <circle cx="38" cy="46" r="15" fill="#f2c79b" />
      <circle cx="33" cy="47" r="1.8" fill="#334155" />
      <circle cx="43" cy="47" r="1.8" fill="#334155" />
      <path d="M33 53 Q38 56.5 43 53" stroke="#334155" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <g ref={topiRef} style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
        {/* caping Pembual miring: bentuk ikut membawa jenis, bukan warna saja */}
        <g transform={topi === false ? 'rotate(-14 38 28)' : undefined}>
          <path
            d="M4 36 L38 8 L72 36 Q38 42 4 36 Z"
            fill={warna}
            stroke={topi === null ? '#475569' : '#0f172a'}
            strokeOpacity={topi === null ? 0.7 : 0.25}
            strokeWidth="1.5"
            strokeDasharray={topi === null ? '4 3' : undefined}
          />
          <text x="38" y="31" textAnchor="middle" fontSize="15" fontWeight="700" fill="white" fontFamily="system-ui, sans-serif">
            {tanda}
          </text>
        </g>
      </g>
    </svg>
  )

  const isiTokoh = (
    <>
      {gambar}
      {!kecil && <span className="mt-0.5 block text-center text-sm font-semibold text-slate-800 dark:text-slate-100">{nama}</span>}
    </>
  )

  if (!onKetuk)
    return (
      <span role="img" aria-label={labelAria} data-tokoh={id} data-topi={dataTopi} className="inline-block">
        {isiTokoh}
      </span>
    )
  return (
    <button
      type="button"
      onClick={onKetuk}
      disabled={nonaktif}
      aria-label={labelAria}
      data-tokoh={id}
      data-topi={dataTopi}
      className="inline-block min-h-11 min-w-11 rounded-xl p-1 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-indigo-500 active:scale-95 disabled:cursor-default disabled:hover:bg-transparent dark:hover:bg-slate-800"
    >
      {isiTokoh}
    </button>
  )
}
