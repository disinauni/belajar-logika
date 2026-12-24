import { useEffect, useMemo, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import { TebakAngka } from '../../../inti/components/TebakAngka.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { kunciDunia } from '../../lib/dunia.js'
import { nilai, type Valuasi } from '../../lib/formula.js'
import { selesaikan, ucapanCocok } from '../../lib/pulau.js'
import { ruangPulau } from '../../lib/ruang-dunia.js'
import { cariTekaTeki } from '../../lib/teka-teki/index.js'
import { TOMBOL } from '../bersama/gaya.js'
import { IsiKartuPulau, labelKartuPulau } from '../bersama/KartuPulau.js'
import { PapanPulau, topiBerikut } from '../bersama/PapanPulau.js'
import { RakDunia, type KeadaanKartu } from '../bersama/RakDunia.js'
import { isi, tulisDunia, type ParafrasaUcapan } from '../bersama/teks.js'
import type { Topi } from '../bersama/Tokoh.js'
import { LiveRingkas } from './LiveRingkas.js'
import { Rangkaian } from './Rangkaian.js'

/**
 * Peraga #9 "Dua Saklar, Satu Lampu". Teka-teki `u2.tasya-rara`:
 * Tasya "Aku pembual dan Rara jujur." Tebak dulu di berapa kartu
 * kalimatnya salah; sesudah dikunci, caping bisa diketuk dan saklar
 * menutup/membuka sendiri menurut caping (saklar 1 = "Tasya pembual",
 * saklar 2 = "Rara jujur"). Kartu yang sudah dicoba diberi tanda ✓/✗.
 * "Saring semua kartu" menjatuhkan tiga kartu.
 *
 * Bagian kalimat diambil dari formula registri (dan(kiri, kanan)), jadi
 * saklar selalu setia pada mesin. onDicoba saat kartu disaring (saat
 * jawaban tebakan terbuka).
 */
export interface TeksPeragaDan {
  readonly label: string
  readonly pemicu: string
  readonly opsiAngka: readonly number[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly tepat: string
  readonly meleset: string
  readonly tebakDulu: string
  readonly ketukTopi: string
  readonly bagian1: string
  readonly bagian2: string
  readonly lampu: string
  readonly tertutup: string
  readonly terbuka: string
  readonly belum: string
  readonly nyala: string
  readonly padam: string
  readonly labelRangkaian: string
  readonly judulRak: string
  readonly dikunjungi: string
  readonly saring: string
  readonly sisaSatu: string
  readonly liveSusunan: string
  readonly kataBenar: string
  readonly kataSalah: string
  readonly cocokJenis: string
  readonly tidakCocokJenis: string
  readonly liveSaring: string
}

export function PeragaDanLampu({ teks, ucapan, lang, onDicoba }: { readonly teks: TeksPeragaDan; readonly ucapan?: ParafrasaUcapan; readonly lang: Lang; readonly onDicoba?: () => void }) {
  const t = useMemo(() => cariTekaTeki('u2.tasya-rara'), [])
  const ruang = useMemo(() => ruangPulau(t.tokoh), [t])
  const u = t.ucapan[0]
  if (!u || u.isi.kind !== 'dan') throw new Error('u2.tasya-rara harus satu ucapan "dan"')
  const [kiri, kanan] = [u.isi.kiri, u.isi.kanan]
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [topi, setTopi] = useState<Record<string, Topi>>({ tasya: null, rara: null })
  const [denyut, setDenyut] = useState(0)
  const [dicoba, setDicoba] = useState<ReadonlySet<string>>(new Set())
  const [disaring, setDisaring] = useState(false)
  const [live, setLive] = useState('')
  const salahDi = ruang.semua().filter((v) => !nilai(u.isi, v)).length
  const solusi = useMemo(() => selesaikan(t).solusi[0], [t])
  const terkunci = tebakan === null

  useEffect(() => {
    if (disaring) onDicoba?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- sekali
  }, [disaring])

  const lengkapTopi = topi.tasya !== null && topi.rara !== null
  const v: Valuasi | null = lengkapTopi ? { tasya: topi.tasya === true, rara: topi.rara === true } : null
  const kunciKini = v ? kunciDunia(v, t.tokoh) : null

  const ketuk = (id: string) => {
    if (terkunci || disaring) return
    const baru = { ...topi, [id]: topiBerikut(topi[id] ?? null) }
    setTopi(baru)
    setDenyut((d) => d + 1)
    if (baru.tasya !== null && baru.rara !== null) {
      const w = { tasya: baru.tasya === true, rara: baru.rara === true }
      setDicoba((s) => new Set([...s, kunciDunia(w, t.tokoh)]))
      const b1 = nilai(kiri, w)
      const b2 = nilai(kanan, w)
      const lampu = b1 && b2
      setLive(
        isi(teks.liveSusunan, {
          dunia: tulisDunia(lang, t.tokoh, w),
          b1: b1 ? teks.kataBenar : teks.kataSalah,
          b2: b2 ? teks.kataBenar : teks.kataSalah,
          lampu: lampu ? teks.nyala : teks.padam,
          nilai: lampu ? teks.kataBenar : teks.kataSalah,
          cocok: ucapanCocok(u, w) ? teks.cocokJenis : teks.tidakCocokJenis,
        }),
      )
    }
  }
  const saring = () => {
    setDisaring(true)
    if (solusi) setTopi({ tasya: solusi.tasya ?? null, rara: solusi.rara ?? null })
    setDenyut((d) => d + 1)
    setLive(teks.liveSaring)
  }

  const keadaan = (w: Valuasi): KeadaanKartu => (disaring ? (ucapanCocok(u, w) ? 'nyala' : 'jatuh') : kunciDunia(w, t.tokoh) === kunciKini ? 'nyala' : 'berdiri')
  const tutup = (f: typeof kiri): boolean | null => (v ? nilai(f, v) : null)
  const s1 = tutup(kiri)
  const s2 = tutup(kanan)
  const st = (x: boolean | null) => (x === null ? teks.belum : x ? teks.tertutup : teks.terbuka)
  const lengkap = dicoba.size === ruang.semua().length && disaring

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={<TebakAngka opsi={teks.opsiAngka} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
      kontrol={
        <div className="space-y-2">
          <p className="text-xs text-slate-600 dark:text-slate-400">{terkunci ? teks.tebakDulu : teks.ketukTopi}</p>
          {!disaring && (
            <button type="button" data-aksi="saring" onClick={saring} disabled={terkunci} className={TOMBOL}>
              {teks.saring}
            </button>
          )}
        </div>
      }
      hasil={
        disaring && tebakan !== null ? (
          <div className="space-y-2">
            <HasilTebakan tepat={tebakan === salahDi} judul={isi(tebakan === salahDi ? teks.tepat : teks.meleset, { n: salahDi })}>
              {teks.umpanBalikTebakan[String(tebakan)] ?? ''}
            </HasilTebakan>
            {solusi && (
              <p data-sisa-satu className="text-sm font-medium text-slate-900 dark:text-slate-100">
                {isi(teks.sisaSatu, { solusi: tulisDunia(lang, t.tokoh, solusi) })}
              </p>
            )}
          </div>
        ) : undefined
      }
    >
      <div data-peraga-dan data-lengkap={lengkap ? 'ya' : 'tidak'} className="space-y-4">
        <div className="mx-auto max-w-xs">
          <PapanPulau tekaTeki={t} lang={lang} topi={topi} periksaLangsung={!terkunci} denyut={denyut} {...(ucapan ? { ucapan } : {})} {...(!terkunci && !disaring ? { onKetuk: ketuk } : {})} />
        </div>
        <Rangkaian
          bagian={[
            { label: teks.bagian1, tertutup: s1, sorot: disaring },
            { label: teks.bagian2, tertutup: s2 },
          ]}
          labelLampu={teks.lampu}
          teks={teks}
          labelAria={isi(teks.labelRangkaian, { b1: teks.bagian1, b2: teks.bagian2, s1: st(s1), s2: st(s2), lampu: s1 && s2 ? teks.nyala : teks.padam })}
        />
        <div>
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">{teks.judulRak}</p>
          <RakDunia
            dunia={ruang.semua()}
            kunci={ruang.kunci}
            keadaan={keadaan}
            tampilan="penuh"
            isiKartu={(w, ukuran) => (
              <span className="flex flex-col items-center" data-dikunjungi={dicoba.has(ruang.kunci(w)) ? 'ya' : 'tidak'}>
                <IsiKartuPulau tokoh={t.tokoh} v={w} ukuran={ukuran} lang={lang} />
                <span aria-hidden="true" className="h-4 text-xs font-bold leading-4">
                  {dicoba.has(ruang.kunci(w)) ? (ucapanCocok(u, w) ? '✓' : '✗') : ''}
                </span>
              </span>
            )}
            labelKartu={(w) => labelKartuPulau(lang, t.tokoh, w, keadaan(w)) + (dicoba.has(ruang.kunci(w)) ? ` ${teks.dikunjungi}.` : '')}
          />
        </div>
      </div>
      <LiveRingkas teks={live} />
    </PanggungPeraga>
  )
}
