import { nilai, type Formula, type Valuasi } from '../../../logika/lib/formula.js'

/**
 * Pembaca dunia yang disebut teks umpan balik Unit 4 ("Raka Jujur, Tika
 * Pembual" / "Raka a Truth-teller, Tika a Liar"), supaya tes bisa
 * memastikan dunia yang diklaim teks memang dunia pembeda.
 */
export function duniaDisebut(teks: string, nama: Readonly<Record<string, string>>): Valuasi | null {
  const v: Record<string, boolean> = {}
  for (const [id, n] of Object.entries(nama)) {
    const m = new RegExp(`${n} (?:a )?(Jujur|Pembual|Truth-teller|Liar)`).exec(teks)
    if (!m) return null
    v[id] = m[1] === 'Jujur' || m[1] === 'Truth-teller'
  }
  return v
}

export const beda = (a: Formula, b: Formula, v: Valuasi) => nilai(a, v) !== nilai(b, v)
