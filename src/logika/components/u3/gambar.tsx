import { infoTokoh } from '../../lib/tokoh.js'

/**
 * Gambar kecil Unit 3: orang TANPA caping (pelanggan angkringan, warga
 * bangku, tersangka kue bukan warga pulau, 05 #19) dan ikon benda.
 * Ikon hanya penghias: nama benda selalu tertulis di sebelahnya, jadi
 * warna/bentuk bukan satu-satunya pembawa makna (03 L5).
 */
export function Orang({ id, ukuran = 44 }: { readonly id: string; readonly ukuran?: number }) {
  const t = infoTokoh(id)
  return (
    <svg viewBox="0 0 60 64" width={ukuran} height={(ukuran * 64) / 60} aria-hidden="true" className="block">
      <path d="M10 64 Q10 38 30 36 Q50 38 50 64 Z" fill={t.warnaBaju} />
      <circle cx="30" cy="22" r="14" fill="#f2c79b" />
      <path d="M16 20 Q18 6 30 7 Q43 6 44 20 Q38 13 30 14 Q21 13 16 20 Z" fill="#3f2a1d" />
      <circle cx="25" cy="23" r="1.7" fill="#334155" />
      <circle cx="35" cy="23" r="1.7" fill="#334155" />
      <path d="M25 29 Q30 32.5 35 29" stroke="#334155" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

type Bentuk = 'gelas' | 'piring' | 'layang' | 'tanaman' | 'balon' | 'bulat'

/** Bentuk + warna per id benda; id lain jatuh ke bulatan abu-abu. */
const IKON: Readonly<Record<string, readonly [Bentuk, string, string?]>> = {
  esteh: ['gelas', '#d97706'],
  kopi: ['gelas', '#5b3416'],
  jahe: ['gelas', '#eab308'],
  nasi: ['piring', '#f8fafc'],
  sate: ['piring', '#9a3412'],
  tempe: ['piring', '#ca8a04'],
  bakso: ['piring', '#a16207'],
  soto: ['piring', '#facc15'],
  gado: ['piring', '#65a30d'],
  klepon: ['bulat', '#16a34a'],
  lemper: ['bulat', '#e5e7eb'],
  onde: ['bulat', '#d6a253'],
  serabi: ['bulat', '#fde68a'],
  biru: ['layang', '#2563eb', 'garis'],
  hijau: ['layang', '#16a34a', 'titik'],
  kuning: ['layang', '#eab308', 'polos'],
  merah: ['layang', '#dc2626', 'silang'],
  cabai: ['tanaman', '#dc2626'],
  tomat: ['tanaman', '#f97316'],
  terong: ['tanaman', '#7e22ce'],
  kangkung: ['tanaman', '#15803d'],
  balon: ['balon', '#e11d48'],
  kerupuk: ['bulat', '#fef3c7'],
  jagung: ['bulat', '#facc15'],
  nasgor: ['piring', '#c2410c'],
  bakmi: ['piring', '#eab308'],
  pecel: ['piring', '#4d7c0f'],
}

export function IkonBenda({ id, ukuran = 24 }: { readonly id: string; readonly ukuran?: number }) {
  const [bentuk, warna, pola] = IKON[id] ?? ['bulat', '#94a3b8']
  const garis = '#334155'
  return (
    <svg viewBox="0 0 24 24" width={ukuran} height={ukuran} aria-hidden="true" className="block shrink-0">
      {bentuk === 'gelas' && (
        <>
          <path d="M6 3 H18 L16.5 21 H7.5 Z" fill="#e0f2fe" stroke={garis} strokeWidth="1.2" />
          <path d="M6.9 9 H17.1 L16.5 21 H7.5 Z" fill={warna} />
        </>
      )}
      {bentuk === 'piring' && (
        <>
          <ellipse cx="12" cy="15" rx="10" ry="5" fill="#f1f5f9" stroke={garis} strokeWidth="1.2" />
          <ellipse cx="12" cy="13" rx="5.5" ry="3.2" fill={warna} stroke={garis} strokeWidth="0.8" />
        </>
      )}
      {bentuk === 'bulat' && <circle cx="12" cy="12" r="8" fill={warna} stroke={garis} strokeWidth="1.2" />}
      {bentuk === 'balon' && (
        <>
          <ellipse cx="12" cy="9" rx="6.5" ry="7.5" fill={warna} stroke={garis} strokeWidth="1.2" />
          <path d="M12 16.5 Q10 20 13 23" stroke={garis} strokeWidth="1" fill="none" />
        </>
      )}
      {bentuk === 'tanaman' && (
        <>
          <path d="M12 22 V12" stroke="#15803d" strokeWidth="1.6" />
          <path d="M12 15 Q6 13 5 8 Q10 9 12 15 Z" fill="#22c55e" />
          <circle cx="15" cy="9" r="5" fill={warna} stroke={garis} strokeWidth="1" />
        </>
      )}
      {bentuk === 'layang' && (
        <>
          <path d="M12 1.5 L21 10 L12 22.5 L3 10 Z" fill={warna} stroke={garis} strokeWidth="1.2" />
          {pola === 'garis' && <path d="M7.5 5.8 L16.5 14.3 M5 9 L14 17.5" stroke="white" strokeWidth="1.6" />}
          {pola === 'titik' && (
            <>
              <circle cx="12" cy="7" r="1.6" fill="white" />
              <circle cx="8.5" cy="11" r="1.6" fill="white" />
              <circle cx="15.5" cy="11" r="1.6" fill="white" />
              <circle cx="12" cy="15" r="1.6" fill="white" />
            </>
          )}
          {pola === 'silang' && <path d="M12 1.5 V22.5 M3 10 H21" stroke="white" strokeWidth="1.6" />}
        </>
      )}
    </svg>
  )
}

/** Keping benda: ikon + nama (nama selalu tampil). */
export function KepingBenda({ id, label, kecil = false }: { readonly id: string; readonly label: string; readonly kecil?: boolean }) {
  return (
    <span className="inline-flex min-w-0 items-center gap-1">
      <IkonBenda id={id} ukuran={kecil ? 18 : 24} />
      <span className={`min-w-0 leading-tight ${kecil ? 'text-[11px]' : 'text-xs'} font-medium text-slate-800 dark:text-slate-100`}>{label}</span>
    </span>
  )
}
