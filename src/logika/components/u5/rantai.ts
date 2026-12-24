/**
 * Rantai 20 warga (#29 tahap lomba, 06 §0.1 `u5.rantai-20`): Warga k
 * (k = 1..19) berkata "Warga sesudahku pembual", Warga 20 berkata "Aku
 * dan Warga 1 sejenis". 20 atom melewati BATAS_ATOM (12), jadi rantai ini
 * TIDAK lewat `selesaikan()`. Penghitung mesin di layar dihitung dengan
 * rumus (2ⁿ kartu, 2ⁿ × n gelembung); tes unit mencocokkan rumus itu
 * dengan pencacah bit di bawah (Lampiran A).
 */
export const WARGA_RANTAI = 20

/** Bit i (0-based, Warga i+1) = 1 berarti Jujur. */
const jujurDi = (dunia: number, i: number) => ((dunia >> i) & 1) === 1

/** Isi ucapan Warga i+1 bernilai benar di dunia ini? */
export function isiRantai(dunia: number, i: number, n = WARGA_RANTAI): boolean {
  if (i < n - 1) return !jujurDi(dunia, i + 1)
  return jujurDi(dunia, n - 1) === jujurDi(dunia, 0)
}

/**
 * Pencacah bit penuh: coba setiap dunia dan periksa SETIAP gelembung
 * (seperti mesin di peraga, tanpa berhenti di ✗ pertama).
 */
export function cacahRantai(n = WARGA_RANTAI): { kartu: number; gelembung: number; solusi: number[] } {
  const solusi: number[] = []
  let gelembung = 0
  for (let d = 0; d < 2 ** n; d++) {
    let semua = true
    for (let i = 0; i < n; i++) {
      gelembung++
      if (jujurDi(d, i) !== isiRantai(d, i, n)) semua = false
    }
    if (semua) solusi.push(d)
  }
  return { kartu: 2 ** n, gelembung, solusi }
}

/**
 * Alat andaikan (#3) di rantai: pasang topi Warga 1, lalu setiap ucapan
 * memaksa topi berikutnya. Kembalikan topi yang terpasang dan apakah
 * gelembung Warga 20 bertahan. Langkah = n caping per andaian.
 */
export function andaikanRantai(warga1Jujur: boolean, n = WARGA_RANTAI): { topi: boolean[]; bertahan: boolean } {
  const topi = [warga1Jujur]
  // Warga k jujur ⇒ Warga k+1 pembual; Warga k pembual ⇒ Warga k+1 jujur
  for (let i = 1; i < n; i++) topi.push(!topi[i - 1])
  const isi20 = topi[n - 1] === topi[0]
  return { topi, bertahan: topi[n - 1] === isi20 }
}
