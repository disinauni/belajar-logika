import { useMemo, useState } from 'react'
import { entriKasus } from '../../lib/teka-teki/index.js'
import { periksaPilihPelaku } from '../../lib/periksa/pilih-pelaku.js'
import type { AturanKasus } from '../../lib/ruang-dunia.js'
import { namaTokoh } from '../../lib/tokoh.js'
import { TOMBOL } from '../bersama/gaya.js'
import { KotakHasil } from '../bersama/instrumen/Percobaan.js'
import type { PropsInstrumen } from '../bersama/instrumen/tipe.js'
import { isi, TEKS_UMUM } from '../bersama/teks.js'
import { infoTokoh } from '../../lib/tokoh.js'
import { jenisTopi } from '../bersama/teks.js'
import { Tokoh } from '../bersama/Tokoh.js'
import { kunciSel, type IsiSel } from '../u3/kisi-bantu.js'
import { KisiSilang } from '../u3/KisiSilang.js'
import { banyakBenar, nilaiPilihan, targetPembual } from '../u3/pelaku-bantu.js'
import { DeretUcapan, RakPelaku } from '../u3/RakPelaku.js'
import { kataBilangan, TEKS_U3 } from '../u3/teks-u3.js'

/**
 * `pilih-pelaku` (02 §D.1, milik Unit 3). Mode tersangka saja (#19):
 * kartu dunia boleh dibuka dulu (hitungan "yang berkata benar" tampil),
 * lalu pilih pelaku dan Periksa. Umpan balik menyebut hitungan dunia
 * pilihan, dihitung mesin. Mode bertopi (#20 L1): pilih pelaku dan
 * pasang caping; mode kisi bertopi (#21 L1): isi kisi ✓ dan pasang caping.
 * Keduanya dinilai sebagai satu dunia (kunci `ruangKasus`). Umpan balik:
 * ucapan pertama yang tidak cocok topinya, lalu hitungan pembual.
 */
export default function PilihPelaku({ t, lang, onSelesai }: PropsInstrumen<'pilih-pelaku'>) {
  const T = TEKS_U3[lang]
  const e = useMemo(() => entriKasus(t.kasus), [t.kasus])
  const k = e.kasus
  const aturan: readonly AturanKasus[] = t.aturan ?? k.aturan ?? []
  const kk = useMemo(() => ({ ...k, aturan }), [k, aturan])
  const [terbuka, setTerbuka] = useState<readonly string[]>([])
  const [pilihan, setPilihan] = useState<string | null>(null)
  const [hasil, setHasil] = useState<{ benar: boolean; pesan: string } | null>(null)
  const [percobaan, setPercobaan] = useState(0)
  const selesai = hasil?.benar === true
  const tokoh = k.tokoh ?? []
  const [topi, setTopi] = useState<Readonly<Record<string, boolean | null>>>({})
  const [tanda, setTanda] = useState<Readonly<Record<string, IsiSel>>>({})
  const label = (b: string) => t.labelBenda?.[b] ?? b

  const periksaBerlapis = () => {
    let fakta: string | Record<string, string>
    if (k.kisi) {
      const kisi = k.kisi
      const per = kisi.orang.map((o) => kisi.benda.filter((b) => tanda[kunciSel(o, b)] === 'centang'))
      const kolomGanda = kisi.benda.some((b) => kisi.orang.filter((o) => tanda[kunciSel(o, b)] === 'centang').length > 1)
      if (per.some((x) => x.length !== 1) || kolomGanda) {
        setHasil({ benar: false, pesan: T.belumKisi })
        return
      }
      fakta = Object.fromEntries(kisi.orang.map((o, i) => [o, per[i]?.[0] as string]))
    } else {
      if (pilihan === null) {
        setHasil({ benar: false, pesan: T.belumPilihPelaku })
        return
      }
      fakta = pilihan
    }
    if (tokoh.some((x) => topi[x] === undefined || topi[x] === null)) {
      setHasil({ benar: false, pesan: T.belumTopi })
      return
    }
    const v = Object.fromEntries(tokoh.map((x) => [x, topi[x] === true]))
    const h = nilaiPilihan(kk, fakta, v)
    setPercobaan((p) => p + 1)
    if (periksaPilihPelaku(k, h.kunci, t.aturan)) {
      setHasil({ benar: true, pesan: T.benarPelaku })
      onSelesai()
      return
    }
    const target = targetPembual(aturan) ?? 0
    setHasil({
      benar: false,
      pesan: h.ucapanSalah ? isi(T.salahUcapan, { nama: namaTokoh(h.ucapanSalah) }) : isi(T.salahAturanPembual, { n: h.pembual, k: kataBilangan(lang, target) }),
    })
  }

  const percobaanAda = (m: string) => !([T.belumPilihPelaku, T.belumTopi, T.belumKisi] as readonly string[]).includes(m)

  const periksa = () => {
    if (tokoh.length > 0) {
      periksaBerlapis()
      return
    }
    if (pilihan === null) {
      setHasil({ benar: false, pesan: T.belumPilihPelaku })
      return
    }
    const benar = periksaPilihPelaku(k, pilihan, t.aturan)
    setPercobaan((p) => p + 1)
    if (benar) {
      setHasil({ benar: true, pesan: T.benarPelaku })
      onSelesai()
      return
    }
    const a = aturan.find((x) => x.jenis === 'banyakBenar')
    const n = a && 'n' in a ? a.n : 1
    setHasil({ benar: false, pesan: isi(T.salahHitung, { nama: namaTokoh(pilihan), n: banyakBenar(kk, pilihan), k: kataBilangan(lang, n) }) })
  }

  return (
    <div data-instrumen="pilih-pelaku" data-selesai={selesai ? 'ya' : 'tidak'} className="space-y-3">
      {tokoh.length === 0 && t.ucapan && <DeretUcapan kasus={k} ucapan={t.ucapan} />}
      {tokoh.length === 0 ? (
        <>
        <p className="text-xs text-slate-600 dark:text-slate-400">{T.pilihPelaku}</p>
        <RakPelaku
          kasus={kk}
          lang={lang}
          terbuka={terbuka}
          onBuka={(x) => setTerbuka([...terbuka, x])}
          pilihan={pilihan}
          onPilih={(x) => {
            setPilihan(x)
            setHasil(null)
          }}
          nonaktif={selesai}
        />
        </>
      ) : (
        <>
          <ul className="grid gap-2" data-papan-topi>
            {k.ucapan.map((u) => {
              const info = infoTokoh(u.tokoh)
              return (
                <li key={u.tokoh} className="flex items-center gap-2">
                  <Tokoh
                    id={u.tokoh}
                    ukuran="kecil"
                    nama={info.nama}
                    topi={topi[u.tokoh] ?? null}
                    warnaBaju={info.warnaBaju}
                    labelAria={isi(TEKS_UMUM[lang].labelTopi, { nama: info.nama, jenis: jenisTopi(lang, topi[u.tokoh] ?? null) })}
                    huruf={{ jujur: TEKS_UMUM[lang].hurufJujur, pembual: TEKS_UMUM[lang].hurufPembual }}
                    nonaktif={selesai}
                    onKetuk={() => {
                      const s0 = topi[u.tokoh] ?? null
                      setTopi({ ...topi, [u.tokoh]: s0 === null ? true : s0 ? false : null })
                      setHasil(null)
                    }}
                  />
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-slate-800 dark:text-slate-100">{info.nama}</span>
                    <span className="block rounded-xl border border-slate-300 bg-white px-2.5 py-1 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100">“{t.ucapan?.[u.tokoh] ?? ''}”</span>
                  </span>
                </li>
              )
            })}
          </ul>
          <p className="text-xs text-slate-600 dark:text-slate-400">{T.ketukTopi}</p>
          {k.kisi ? (
            <>
              <p className="text-xs text-slate-600 dark:text-slate-400">{T.alatKisi}</p>
              <KisiSilang
                orang={k.kisi.orang}
                benda={k.kisi.benda}
                label={label}
                isiSel={tanda}
                lang={lang}
                nonaktif={selesai}
                onKetuk={(o, b) => {
                  const kk2 = kunciSel(o, b)
                  const s0 = tanda[kk2] ?? 'kosong'
                  setTanda({ ...tanda, [kk2]: s0 === 'kosong' ? 'centang' : s0 === 'centang' ? 'silang' : 'kosong' })
                  setHasil(null)
                }}
              />
            </>
          ) : (
            <div role="group" aria-label={T.pilihPelaku}>
              <p className="mb-1 text-xs text-slate-600 dark:text-slate-400">{T.pilihPelaku}</p>
              <div className="flex flex-wrap gap-1.5">
                {(k.tersangka ?? []).map((x) => (
                  <button
                    key={x}
                    type="button"
                    data-pilih={x}
                    aria-pressed={pilihan === x}
                    disabled={selesai}
                    onClick={() => {
                      setPilihan(x)
                      setHasil(null)
                    }}
                    className={`inline-flex min-h-11 items-center rounded-lg border-2 px-3 text-sm font-semibold ${
                      pilihan === x ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-indigo-300 bg-white text-indigo-800 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200'
                    }`}
                  >
                    {pilihan === x ? '● ' : '○ '}
                    {namaTokoh(x)}
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      )}
      {!selesai && (
        <button type="button" data-aksi="periksa" onClick={periksa} className={TOMBOL}>
          {TEKS_UMUM[lang].periksa}
        </button>
      )}
      {hasil && (hasil.benar || percobaanAda(hasil.pesan)) && <KotakHasil benar={hasil.benar} pesan={hasil.pesan} percobaan={percobaan} petunjuk={t.petunjuk} lang={lang} />}
      {hasil && !hasil.benar && !percobaanAda(hasil.pesan) && (
        <p role="alert" className="text-sm text-amber-800 dark:text-amber-200">
          {hasil.pesan}
        </p>
      )}
    </div>
  )
}
