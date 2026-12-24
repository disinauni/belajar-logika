import { ruangKasus, selesaikanKasus, type AturanKasus, type Kasus } from '../ruang-dunia.js'

/**
 * `pilih-pelaku`: kunci dunia yang dipilih (pelaku, atau 'pelaku/TF…' bila
 * berlapis topi, #20 L1 "pilih-pelaku + susun-topi dinilai sebagai satu
 * dunia") = satu-satunya solusi. `aturan` menggantikan aturan kasus
 * (latihan "aturannya dibalik", #19 L2).
 */
export function periksaPilihPelaku(k: Kasus, kunciPilihan: string, aturan?: readonly AturanKasus[]): boolean {
  const kasus = aturan ? { ...k, aturan } : k
  const h = selesaikanKasus(kasus)
  if (h.status !== 'tunggal') throw new Error(`pilih-pelaku butuh kasus tunggal: ${k.id}`)
  return ruangKasus(kasus).kunci(h.solusi[0] as Parameters<ReturnType<typeof ruangKasus>['kunci']>[0]) === kunciPilihan
}
