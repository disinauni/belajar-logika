/**
 * Instrumen COCOK generik: setiap butir kiri dipasangkan ke satu golongan
 * kanan. Matematika punya empat Cocok*Exercise khusus lesson; fisika
 * memakai satu bentuk data. Umpan balik ditulis per (butir, pilihan salah)
 * supaya setiap salah pasang menamai miskonsepsinya sendiri.
 */
export interface ButirCocok {
  readonly id: string
  readonly teks: string
  readonly kunci: string
  /** Pesan per id golongan yang salah dipilih. */
  readonly umpanBalik?: Readonly<Record<string, string>>
}

export interface GolonganCocok {
  readonly id: string
  readonly teks: string
}

export interface HasilCocok {
  readonly semuaBenar: boolean
  /** id butir yang salah pasang. */
  readonly salah: readonly string[]
  /** id butir yang belum dipasang. */
  readonly kosong: readonly string[]
}

export function periksaCocok(butir: readonly ButirCocok[], jawaban: Readonly<Record<string, string | undefined>>): HasilCocok {
  const salah: string[] = []
  const kosong: string[] = []
  for (const b of butir) {
    const j = jawaban[b.id]
    if (j === undefined) kosong.push(b.id)
    else if (j !== b.kunci) salah.push(b.id)
  }
  return { semuaBenar: salah.length === 0 && kosong.length === 0, salah, kosong }
}
