/**
 * Formula logika proposisional sebagai AST bertag. Nol dependency.
 *
 * Atom adalah nama bebas (string). Di teka-teki jujur–pembual, atom `ani`
 * berarti "Ani jujur"; "Ani pembual" ditulis `tidak(atom('ani'))`.
 *
 * Konstanta `benar`/`salah` disediakan supaya formula kosong (mis.
 * "tepat satu" atas nol tokoh) tetap terdefinisi, bukan pengecualian.
 */
export type Formula =
  | { readonly kind: 'konst'; readonly nilai: boolean }
  | { readonly kind: 'atom'; readonly nama: string }
  | { readonly kind: 'tidak'; readonly isi: Formula }
  | { readonly kind: 'dan'; readonly kiri: Formula; readonly kanan: Formula }
  | { readonly kind: 'atau'; readonly kiri: Formula; readonly kanan: Formula }
  | { readonly kind: 'jika'; readonly kiri: Formula; readonly kanan: Formula }
  | { readonly kind: 'syss'; readonly kiri: Formula; readonly kanan: Formula }

/** Valuasi: nilai kebenaran untuk setiap atom. */
export type Valuasi = Readonly<Record<string, boolean>>

export const BENAR: Formula = { kind: 'konst', nilai: true }
export const SALAH: Formula = { kind: 'konst', nilai: false }

export const atom = (nama: string): Formula => ({ kind: 'atom', nama })
export const tidak = (isi: Formula): Formula => ({ kind: 'tidak', isi })
export const dan = (kiri: Formula, kanan: Formula): Formula => ({ kind: 'dan', kiri, kanan })
export const atau = (kiri: Formula, kanan: Formula): Formula => ({ kind: 'atau', kiri, kanan })
export const jika = (kiri: Formula, kanan: Formula): Formula => ({ kind: 'jika', kiri, kanan })
export const syss = (kiri: Formula, kanan: Formula): Formula => ({ kind: 'syss', kiri, kanan })

/** Konjungsi banyak suku; kosong = BENAR. */
export const danSemua = (fs: readonly Formula[]): Formula =>
  fs.length === 0 ? BENAR : fs.slice(1).reduce((acc, f) => dan(acc, f), fs[0] as Formula)

/** Disjungsi banyak suku; kosong = SALAH. */
export const atauSalahSatu = (fs: readonly Formula[]): Formula =>
  fs.length === 0 ? SALAH : fs.slice(1).reduce((acc, f) => atau(acc, f), fs[0] as Formula)

/** Tepat satu dari `fs` benar (disusun dari penghubung dasar, bukan operator baru). */
export const tepatSatu = (fs: readonly Formula[]): Formula =>
  atauSalahSatu(fs.map((_f, i) => danSemua(fs.map((g, j) => (i === j ? g : tidak(g))))))

/** Atom yang muncul, urut kemunculan pertama, tanpa duplikat. */
export function atomDi(f: Formula): string[] {
  const keluar: string[] = []
  const jalan = (g: Formula) => {
    switch (g.kind) {
      case 'konst':
        return
      case 'atom':
        if (!keluar.includes(g.nama)) keluar.push(g.nama)
        return
      case 'tidak':
        jalan(g.isi)
        return
      default:
        jalan(g.kiri)
        jalan(g.kanan)
    }
  }
  jalan(f)
  return keluar
}

/**
 * Nilai formula pada satu valuasi. Atom yang tidak ada di valuasi adalah
 * kesalahan pemrogram (teka-teki menyebut tokoh yang tidak didaftarkan),
 * jadi dilempar, bukan diam-diam dianggap salah.
 */
export function nilai(f: Formula, v: Valuasi): boolean {
  switch (f.kind) {
    case 'konst':
      return f.nilai
    case 'atom': {
      const x = v[f.nama]
      if (x === undefined) throw new Error(`Atom "${f.nama}" tidak punya nilai di valuasi`)
      return x
    }
    case 'tidak':
      return !nilai(f.isi, v)
    case 'dan':
      return nilai(f.kiri, v) && nilai(f.kanan, v)
    case 'atau':
      return nilai(f.kiri, v) || nilai(f.kanan, v)
    case 'jika':
      return !nilai(f.kiri, v) || nilai(f.kanan, v)
    case 'syss':
      return nilai(f.kiri, v) === nilai(f.kanan, v)
  }
}

const SIMBOL = { tidak: '¬', dan: '∧', atau: '∨', jika: '→', syss: '↔' } as const
const PRIORITAS = { syss: 1, jika: 2, atau: 3, dan: 4 } as const

/**
 * Tulis ulang formula dengan simbol Unicode dan kurung seperlunya
 * (prioritas ¬ > ∧ > ∨ > → > ↔; → mengelompok ke kanan). Inilah "tafsiran
 * mesin" yang ditampilkan kembali ke pelajar setelah parse.
 */
export function tulis(f: Formula): string {
  const t = (g: Formula, induk: number, sisiKanan: boolean, indukKind?: Formula['kind']): string => {
    switch (g.kind) {
      case 'konst':
        return g.nilai ? '⊤' : '⊥'
      case 'atom':
        return g.nama
      case 'tidak':
        return SIMBOL.tidak + t(g.isi, 5, false)
      default: {
        const p = PRIORITAS[g.kind]
        const s = `${t(g.kiri, p, false, g.kind)} ${SIMBOL[g.kind]} ${t(g.kanan, p, true, g.kind)}`
        // Kurung bila prioritas lebih rendah dari induk, atau sama tapi di
        // sisi yang salah untuk asosiativitasnya (→ kanan, sisanya kiri).
        const samaTapiSalahSisi = p === induk && indukKind === g.kind && (g.kind === 'jika' ? !sisiKanan : sisiKanan)
        return p < induk || samaTapiSalahSisi || (p === induk && indukKind !== g.kind) ? `(${s})` : s
      }
    }
  }
  return t(f, 0, false)
}
