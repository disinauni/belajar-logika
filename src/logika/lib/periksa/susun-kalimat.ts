import { kunciDunia, semuaValuasi, setara } from '../dunia.js'
import { nilai, type Formula, type Valuasi } from '../formula.js'
import type { SasaranKalimat } from '../instrumen.js'
import { selesaikan, type TekaTeki } from '../pulau.js'
import { cariTekaTeki } from '../teka-teki/index.js'
import { normalKode } from './pilih-dunia.js'

export type HasilSusunKalimat =
  | { readonly benar: true }
  | {
      readonly benar: false
      readonly alasan: 'dunia-beda' | 'tidak-setara' | 'tidak-tunggal' | 'jawaban-salah'
      /** dunia pembeda untuk umpan balik (bila ada) */
      readonly penyangkal?: Valuasi
      readonly banyak?: number
    }

/**
 * `susun-kalimat` (02 §D.1): empat bentuk sasaran, semuanya dihitung mesin.
 * `tokoh` = atom bawaan untuk sasaran `dunia` tanpa `atom`.
 */
export function periksaSusunKalimat(sasaran: SasaranKalimat, f: Formula, tokoh: readonly string[] = []): HasilSusunKalimat {
  if ('dunia' in sasaran) {
    const atom = sasaran.atom ?? tokoh
    if (atom.length === 0) throw new Error('sasaran dunia butuh atom atau tokoh')
    const ws = semuaValuasi(atom)
    const mau = new Set(sasaran.dunia.map(normalKode))
    const beda = ws.find((v) => nilai(f, v) !== mau.has(kunciDunia(v, atom)))
    return beda ? { benar: false, alasan: 'dunia-beda', penyangkal: beda } : { benar: true }
  }
  if ('setaraDengan' in sasaran) {
    const h = setara(f, sasaran.setaraDengan)
    return h.setara ? { benar: true } : { benar: false, alasan: 'tidak-setara', penyangkal: h.penyangkal }
  }
  if ('tunggalUntuk' in sasaran) {
    const t = tekaTekiDenganKalimat(sasaran.tunggalUntuk, f)
    const h = selesaikan(t)
    return h.status === 'tunggal' ? { benar: true } : { benar: false, alasan: 'tidak-tunggal', banyak: h.solusi.length }
  }
  const { sasaran: s, penjawab, ruang } = sasaran.jawabYaJika
  const salah = semuaValuasi(ruang).find((v) => jawabYa(f, penjawab, v) !== nilai(s, v))
  return salah ? { benar: false, alasan: 'jawaban-salah', penyangkal: salah } : { benar: true }
}

/** Jawaban "ya" penjawab di dunia v untuk pertanyaan Q (06 §0.3, L-20): ya ⇔ syss(penjawab, Q). */
export const jawabYa = (q: Formula, penjawab: string, v: Valuasi): boolean => v[penjawab] === nilai(q, v)

/**
 * Teka-teki sesudah kalimat `f` dipasang untuk `tokoh` (mode tambah/ganti).
 * Mode yang tidak cocok dengan teka-teki (mengganti warga yang diam, atau
 * menambah ucapan kedua) adalah kesalahan konten (dilempar).
 */
export function tekaTekiDenganKalimat(s: { readonly tekaTeki: string; readonly tokoh: string; readonly mode?: 'tambah' | 'ganti' }, f: Formula): TekaTeki {
  const t = cariTekaTeki(s.tekaTeki)
  const x = s.tokoh
  const bicara = t.ucapan.some((u) => u.tokoh === x)
  if ((s.mode ?? 'tambah') === 'ganti' ? !bicara : bicara)
    throw new Error(`${t.id}: mode ${s.mode ?? 'tambah'} tidak cocok, ${x} ${bicara ? 'sudah' : 'belum'} berucap`)
  const tokoh = t.tokoh.includes(x) ? t.tokoh : [...t.tokoh, x]
  return { ...t, tokoh, ucapan: [...t.ucapan.filter((u) => u.tokoh !== x), { tokoh: x, isi: f }] }
}
