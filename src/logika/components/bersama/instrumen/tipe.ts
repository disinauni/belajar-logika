import type { Lang } from '../../../../inti/lib/bahasa.js'
import type { InstrumenLogika, KindLogika } from '../../../lib/instrumen.js'

/**
 * Props baku setiap komponen instrumen. Berkas komponen bernama persis
 * `kind`-nya (mis. `susun-topi.tsx`) dan mengekspor `default`. Komponen
 * milik unit ditaruh di `components/instrumen/<kind>.tsx` (berkas baru,
 * tanpa menyunting RenderInstrumen).
 */
export interface PropsInstrumen<K extends KindLogika> {
  readonly t: Extract<InstrumenLogika, { readonly kind: K }>
  readonly lang: Lang
  readonly onSelesai: () => void
}
