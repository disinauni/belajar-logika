/**
 * Dua saklar seri dan satu lampu (#9). Saklar tertutup = bagian kalimat
 * benar; lampu menyala hanya bila keduanya tertutup. Keadaan dibawa
 * bentuk (tuas lurus vs terangkat), tulisan (tertutup/terbuka,
 * MENYALA/PADAM), dan label aksesibel, bukan warna saja (03 L5).
 */
export interface BagianRangkaian {
  readonly label: string
  /** null = belum diketahui (topi belum dipasang) */
  readonly tertutup: boolean | null
  readonly sorot?: boolean
}

export interface RangkaianProps {
  readonly bagian: readonly [BagianRangkaian, BagianRangkaian]
  readonly labelLampu: string
  readonly teks: { readonly tertutup: string; readonly terbuka: string; readonly belum: string; readonly nyala: string; readonly padam: string }
  readonly labelAria: string
}

function Saklar({ x, b }: { readonly x: number; readonly b: BagianRangkaian }) {
  const tutup = b.tertutup === true
  return (
    <g>
      {b.sorot && <rect x={x - 6} y={18} width={62} height={40} rx={8} fill="none" stroke="#6366f1" strokeWidth="3" strokeDasharray="5 3" />}
      <circle cx={x} cy={40} r={4} fill="currentColor" />
      <circle cx={x + 50} cy={40} r={4} fill="currentColor" />
      <line
        x1={x}
        y1={40}
        x2={x + 50}
        y2={40}
        stroke={tutup ? '#16a34a' : '#64748b'}
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray={b.tertutup === null ? '4 5' : undefined}
        style={{ transformOrigin: `${x}px 40px`, transform: tutup ? 'rotate(0deg)' : 'rotate(-32deg)', transition: 'transform 300ms ease' }}
        className="motion-reduce:transition-none"
      />
    </g>
  )
}

export function Rangkaian({ bagian, labelLampu, teks, labelAria }: RangkaianProps) {
  const [a, b] = bagian
  const nyala = a.tertutup === true && b.tertutup === true
  const status = (x: BagianRangkaian) => (x.tertutup === null ? teks.belum : x.tertutup ? teks.tertutup : teks.terbuka)
  return (
    <div data-saklar-seri data-lampu={nyala ? 'nyala' : 'padam'} role="img" aria-label={labelAria} className="text-slate-700 dark:text-slate-300">
      <svg viewBox="0 0 300 84" className="block h-auto w-full" aria-hidden="true">
        {/* kabel */}
        <path d="M14 40 H40 M90 40 H130 M180 40 H222 M262 40 H286 V76 H14 V40" fill="none" stroke="currentColor" strokeWidth="2.5" />
        {/* baterai */}
        <rect x="6" y="50" width="16" height="22" rx="3" fill="#475569" />
        <rect x="10" y="46" width="8" height="5" rx="1" fill="#475569" />
        <Saklar x={40} b={a} />
        <Saklar x={130} b={b} />
        {/* lampu */}
        {nyala && (
          <g stroke="#f59e0b" strokeWidth="3" strokeLinecap="round">
            <line x1="242" y1="8" x2="242" y2="2" />
            <line x1="222" y1="16" x2="216" y2="11" />
            <line x1="262" y1="16" x2="268" y2="11" />
          </g>
        )}
        <circle cx="242" cy="34" r="18" fill={nyala ? '#fcd34d' : '#e2e8f0'} stroke={nyala ? '#d97706' : '#64748b'} strokeWidth="2.5" style={{ transition: 'fill 300ms' }} />
        <path d="M235 40 L239 30 L245 38 L249 28" fill="none" stroke={nyala ? '#92400e' : '#64748b'} strokeWidth="2" />
        <rect x="234" y="52" width="16" height="8" rx="2" fill="#64748b" />
      </svg>
      <div className="mt-1 grid grid-cols-3 gap-1 text-center text-xs leading-tight">
        {[a, b].map((x, i) => (
          <p key={i} data-bagian={i + 1} data-tertutup={x.tertutup === null ? 'belum' : x.tertutup ? 'true' : 'false'}>
            <span className="block font-semibold text-slate-900 dark:text-white">“{x.label}”</span>
            <span className={x.tertutup ? 'font-bold text-emerald-700 dark:text-emerald-300' : ''}>{status(x)}</span>
          </p>
        ))}
        <p>
          <span className="block font-semibold text-slate-900 dark:text-white">{labelLampu}</span>
          <span className={nyala ? 'font-extrabold text-amber-700 dark:text-amber-300' : 'font-semibold'}>{nyala ? teks.nyala : teks.padam}</span>
        </p>
      </div>
    </div>
  )
}
