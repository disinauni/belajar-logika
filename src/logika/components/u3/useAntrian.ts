import { useEffect, useRef, useState } from 'react'
import { bolehGerak } from '../bersama/gerak.js'

/**
 * Antrean langkah animasi (silang terbang #16, rantai pensil #18):
 * satu langkah per `jeda` ms. Bila reduced-motion, tidak ada yang berjalan
 * sendiri: `berikut()` (tombol "Langkah berikutnya") menjalankan satu
 * langkah per ketukan (05 #16, L9).
 */
export function useAntrian<T>(jeda: number, terapkan: (x: T) => void) {
  const [antrian, setAntrian] = useState<readonly T[]>([])
  const fn = useRef(terapkan)
  fn.current = terapkan
  const gerak = bolehGerak()
  const ref = useRef<readonly T[]>([])
  ref.current = antrian
  const satu = () => {
    const [x, ...sisa] = ref.current
    if (x === undefined) return
    ref.current = sisa
    setAntrian(sisa)
    fn.current(x)
  }
  useEffect(() => {
    if (!gerak || antrian.length === 0) return
    const id = window.setTimeout(satu, jeda)
    return () => window.clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [antrian, gerak, jeda])
  return {
    antrian,
    sibuk: antrian.length > 0,
    manual: !gerak,
    tambah: (xs: readonly T[]) => {
      ref.current = [...ref.current, ...xs]
      setAntrian(ref.current)
    },
    berikut: satu,
    kosongkan: () => {
      ref.current = []
      setAntrian([])
    },
  }
}
