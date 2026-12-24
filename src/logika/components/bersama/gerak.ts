/**
 * Gerak kecil lewat Web Animations API, bukan @keyframes di CSS, supaya
 * komponen bisa disalin ke situs tanpa ikut membawa stylesheet. Semua
 * gerak dilewati kalau pengguna meminta prefers-reduced-motion.
 */
export const bolehGerak = (): boolean =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false

export function getar(el: Element | null) {
  if (!el || !bolehGerak() || typeof el.animate !== 'function') return
  el.animate(
    [
      { transform: 'translateX(0)' },
      { transform: 'translateX(-6px)' },
      { transform: 'translateX(6px)' },
      { transform: 'translateX(-4px)' },
      { transform: 'translateX(4px)' },
      { transform: 'translateX(0)' },
    ],
    { duration: 380, easing: 'ease-out' },
  )
}

export function letup(el: Element | null) {
  if (!el || !bolehGerak() || typeof el.animate !== 'function') return
  el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'ease-out' })
}

/** Putaran topi: menyempit ke garis lalu melebar lagi dengan warna baru. */
export function putar(el: Element | null) {
  if (!el || !bolehGerak() || typeof el.animate !== 'function') return
  el.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0.05)' }, { transform: 'scaleX(1)' }], { duration: 320, easing: 'ease-in-out' })
}

/** Isi placeholder `{kunci}` di teks konten. Kunci yang tidak dikenal dibiarkan apa adanya. */
export const isi = (teks: string, nilai: Readonly<Record<string, string | number>>): string =>
  teks.replace(/\{(\w+)\}/g, (m, k: string) => (k in nilai ? String(nilai[k]) : m))
