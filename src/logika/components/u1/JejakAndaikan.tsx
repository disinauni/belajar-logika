import { useEffect, useMemo, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { atomDi, type Valuasi } from '../../lib/formula.js'
import { ucapanCocok, type TekaTeki } from '../../lib/pulau.js'
import { cariTekaTeki } from '../../lib/teka-teki/index.js'
import { infoTokoh, namaTokoh } from '../../lib/tokoh.js'
import { TOMBOL, TOMBOL_SEKUNDER } from '../bersama/gaya.js'
import { Gelembung, type StatusGelembung } from '../bersama/Gelembung.js'
import { bolehGerak } from '../bersama/gerak.js'
import { isi, jenisTopi, TEKS_UMUM, teksUcapan, tulisDunia } from '../bersama/teks.js'
import { Tokoh } from '../bersama/Tokoh.js'
import { jejakAndaikan, type LangkahAndaikan } from './jejak-andaikan.js'
import { PilihanTebak } from './PilihanTebak.js'

/**
 * L-06 Jejak Andaikan (#3). Satu caping diandaikan, lalu akibatnya
 * berjalan sendiri ±400 ms per langkah (mesin `jejakAndaikan`), dengan
 * gelembung penyebab disorot dan daftar langkah tercatat di bawah
 * panggung. Tombol Jeda/Langkah (03 P11); dengan reduced-motion langkah
 * hanya maju lewat "Langkah berikutnya" (03 L9).
 *
 * Tahap 1: Gita–Hendra–Intan, tebak dulu (bertahan/runtuh), Gita J lalu
 * Gita P, kemudian mode bebas (ketuk caping siapa saja). Tahap 2:
 * Jefri–Kadek, dua andaian sama-sama bertahan. `onLengkap` sesudah
 * kedua sisi Gita dan kedua sisi Jefri dijalankan.
 */
/** Kunci templat: `diri` = topi yang dipasang adalah pengucapnya (kunci `pengucap` adalah kunci tetap). */
type TemplatLangkah = Readonly<Record<'isi' | 'diri' | 'runtuh', string>>

export interface TeksJejakAndaikan {
  readonly label: string
  readonly pemicu: string
  readonly opsiTebakan: readonly { readonly id: string; readonly teks: string }[]
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly tepat: string
  readonly meleset: string
  readonly pita: string
  readonly andaikan: string
  readonly templat: TemplatLangkah
  readonly kataBenar: string
  readonly kataSalah: string
  readonly bertahan: string
  readonly macet: string
  readonly hasilSisi: string
  readonly cobaSisi: string
  readonly bebas: string
  readonly gantiPanggung: string
  readonly tahapDua: string
  readonly sudahSelesai: string
  readonly ya: string
  readonly sisiLain: string
  readonly yaBalas: string
  readonly bertahanJuga: string
  readonly duaBertahan: string
  readonly jeda: string
  readonly lanjut: string
  readonly satuLangkah: string
  readonly langkahBerikut: string
  readonly judulJejak: string
  readonly karena: string
  readonly ariaMaka: string
  readonly ariaRuntuh: string
}

type Andaian = { readonly tokoh: string; readonly jujur: boolean }
type Tebakan = 'bertahan' | 'runtuh'
const JEDA_LANGKAH = 400
const kunciAndaian = (a: Andaian) => `${a.tokoh}:${a.jujur ? 'J' : 'P'}`

/** Teks satu langkah menurut templat naskah. */
export function teksLangkah(l: LangkahAndaikan, templat: TemplatLangkah, kata: { readonly benar: string; readonly salah: string }, lang: Lang): string {
  return isi(templat[l.jenis === 'pengucap' ? 'diri' : l.jenis], {
    pengucap: namaTokoh(l.pengucap),
    jenisPengucap: jenisTopi(lang, l.jujurPengucap),
    nilai: l.nilai ? kata.benar : kata.salah,
    x: namaTokoh(l.tokoh),
    jenisX: jenisTopi(lang, l.jujur),
  })
}

export interface JejakAndaikanProps {
  readonly teks: TeksJejakAndaikan
  readonly lang: Lang
  readonly onLengkap?: () => void
}

export function JejakAndaikan({ teks, lang, onLengkap }: JejakAndaikanProps) {
  const T = TEKS_UMUM[lang]
  const tGita = useMemo(() => cariTekaTeki('u1.gita-hendra-intan'), [])
  const tJefri = useMemo(() => cariTekaTeki('u1.jefri-kadek'), [])
  const [tahap, setTahap] = useState<1 | 2>(1)
  const [tebakan, setTebakan] = useState<Tebakan | null>(null)
  const [andaian, setAndaian] = useState<Andaian | null>(null)
  const [n, setN] = useState(0)
  const [jeda, setJeda] = useState(false)
  const [riwayat, setRiwayat] = useState<ReadonlySet<string>>(new Set())
  const [jawabJefri, setJawabJefri] = useState<'ya' | 'sisi' | null>(null)
  const gerak = bolehGerak()

  const t: TekaTeki = tahap === 1 ? tGita : tJefri
  const hasil = useMemo(() => (andaian ? jejakAndaikan(t, andaian) : null), [t, andaian])
  const total = hasil?.langkah.length ?? 0
  const selesaiJejak = hasil !== null && n >= total
  const status = !hasil ? 'siap' : !selesaiJejak ? 'berjalan' : hasil.status

  const mulai = (a: Andaian) => {
    setAndaian(a)
    setN(0)
    setJeda(false)
  }

  // langkah berjalan sendiri; reduced-motion atau jeda: hanya lewat tombol
  useEffect(() => {
    if (!hasil || selesaiJejak || jeda || !gerak) return
    const id = window.setTimeout(() => setN((k) => k + 1), JEDA_LANGKAH)
    return () => window.clearTimeout(id)
  }, [hasil, n, selesaiJejak, jeda, gerak])

  useEffect(() => {
    if (selesaiJejak && andaian) setRiwayat((r) => (r.has(kunciAndaian(andaian)) ? r : new Set([...r, kunciAndaian(andaian)])))
  }, [selesaiJejak, andaian])

  const lengkap = ['gita:J', 'gita:P', 'jefri:J', 'jefri:P'].every((k) => riwayat.has(k))
  useEffect(() => {
    if (lengkap) onLengkap?.()
  }, [lengkap]) // eslint-disable-line react-hooks/exhaustive-deps

  // topi yang sudah terpasang pada langkah ke-n
  const topi: Record<string, boolean> = {}
  if (andaian) topi[andaian.tokoh] = andaian.jujur
  for (const l of hasil?.langkah.slice(0, n) ?? []) if (l.jenis !== 'runtuh') topi[l.tokoh] = l.jujur
  const sebab = n > 0 ? hasil?.langkah[n - 1] : undefined

  const statusGelembung = (i: number): StatusGelembung => {
    const u = t.ucapan[i]
    if (!u) return 'netral'
    if (![u.tokoh, ...atomDi(u.isi)].every((x) => x in topi)) return 'netral'
    return ucapanCocok(u, topi as Valuasi) ? 'cocok' : 'tidak'
  }

  const bebasAktif = (tahap === 1 && riwayat.has('gita:J') && riwayat.has('gita:P') && selesaiJejak) || (tahap === 2 && lengkap && selesaiJejak)
  const ketukBebas = (x: string) => mulai({ tokoh: x, jujur: andaian?.tokoh === x ? !andaian.jujur : true })

  // pita "Andaikan: …" sebelum jejak dijalankan (caping belum terpasang)
  const pitaUntuk = (x: string): string | null => {
    if (andaian) return andaian.tokoh === x ? isi(teks.pita, { jenis: jenisTopi(lang, andaian.jujur) }) : null
    if (tahap === 1 && x === 'gita') return isi(teks.pita, { jenis: T.jujur })
    return null
  }

  const kata = { benar: teks.kataBenar, salah: teks.kataSalah }
  const daftar = hasil?.langkah.slice(0, n) ?? []
  const ringkas = [
    andaian ? isi(teks.andaikan, { nama: namaTokoh(andaian.tokoh), jenis: jenisTopi(lang, andaian.jujur) }) : '',
    ...daftar.map((l) =>
      isi(l.jenis === 'runtuh' ? teks.ariaRuntuh : teks.ariaMaka, { x: namaTokoh(l.tokoh), jenisX: jenisTopi(lang, l.jujur), pengucap: namaTokoh(l.pengucap) }),
    ),
    selesaiJejak && hasil?.status === 'bertahan' ? teks.bertahan : '',
  ]
    .filter(Boolean)
    .join(' ')

  const solusiTeks = hasil && hasil.status === 'bertahan' ? isi(teks.hasilSisi, { solusi: tulisDunia(lang, t.tokoh, hasil.topi) }) : ''
  const pesanAkhir = !selesaiJejak || !hasil ? null : hasil.status === 'bertahan' ? (tahap === 2 && andaian?.tokoh === 'jefri' && !andaian.jujur ? teks.bertahanJuga : teks.bertahan) : hasil.status === 'macet' ? teks.macet : null

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={tahap === 1 ? teks.pemicu : teks.tahapDua}
      tebakan={tahap === 1 ? <PilihanTebak<Tebakan> opsi={teks.opsiTebakan as readonly { readonly id: Tebakan; readonly teks: string }[]} nilai={tebakan} onPilih={(x) => { setTebakan(x); mulai({ tokoh: 'gita', jujur: true }) }} label={T.tebakanmu} /> : undefined}
      kontrol={
        hasil && !selesaiJejak ? (
          <div className="flex flex-wrap gap-2">
            {gerak && (
              <button type="button" data-aksi="jeda" aria-pressed={jeda} onClick={() => setJeda((j) => !j)} className={TOMBOL_SEKUNDER}>
                {jeda ? teks.lanjut : teks.jeda}
              </button>
            )}
            {(!gerak || jeda) && (
              <button type="button" data-aksi="langkah" onClick={() => setN((k) => Math.min(total, k + 1))} className={TOMBOL}>
                {gerak ? teks.satuLangkah : teks.langkahBerikut}
              </button>
            )}
          </div>
        ) : undefined
      }
      hasil={
        tebakan && riwayat.has('gita:J') ? (
          <div className="space-y-3">
            {tahap === 1 && (
              <HasilTebakan tepat={tebakan === 'runtuh'} judul={tebakan === 'runtuh' ? teks.tepat : teks.meleset}>
                {teks.umpanBalikTebakan[tebakan]}
              </HasilTebakan>
            )}
            {tahap === 1 && !riwayat.has('gita:P') && andaian && kunciAndaian(andaian) === 'gita:J' && selesaiJejak && (
              <button type="button" data-aksi="sisi-lain" onClick={() => mulai({ tokoh: 'gita', jujur: false })} className={TOMBOL}>
                {teks.cobaSisi}
              </button>
            )}
            {tahap === 1 && riwayat.has('gita:P') && selesaiJejak && (
              <div className="space-y-2">
                <p className="text-sm text-slate-700 dark:text-slate-300">{teks.bebas}</p>
                <button
                  type="button"
                  data-aksi="tahap-dua"
                  onClick={() => {
                    setTahap(2)
                    mulai({ tokoh: 'jefri', jujur: true })
                  }}
                  className={TOMBOL}
                >
                  {teks.gantiPanggung}
                </button>
              </div>
            )}
            {tahap === 2 && riwayat.has('jefri:J') && !riwayat.has('jefri:P') && selesaiJejak && (
              <div data-tanya-selesai className="space-y-2">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{teks.sudahSelesai}</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    data-aksi="ya-selesai"
                    onClick={() => {
                      setJawabJefri('ya')
                      mulai({ tokoh: 'jefri', jujur: false })
                    }}
                    className={TOMBOL_SEKUNDER}
                  >
                    {teks.ya}
                  </button>
                  <button
                    type="button"
                    data-aksi="coba-sisi"
                    onClick={() => {
                      setJawabJefri('sisi')
                      mulai({ tokoh: 'jefri', jujur: false })
                    }}
                    className={TOMBOL_SEKUNDER}
                  >
                    {teks.sisiLain}
                  </button>
                </div>
              </div>
            )}
            {tahap === 2 && jawabJefri === 'ya' && <p className="text-sm text-amber-900 dark:text-amber-200">{teks.yaBalas}</p>}
            {lengkap && (
              <p data-dua-bertahan className="text-sm font-medium text-slate-900 dark:text-slate-100">
                {teks.duaBertahan}
              </p>
            )}
            {lengkap && bebasAktif && tahap === 2 && <p className="text-sm text-slate-700 dark:text-slate-300">{teks.bebas}</p>}
          </div>
        ) : undefined
      }
    >
      <div data-jejak-andaikan data-tahap={tahap} data-andaian={andaian ? kunciAndaian(andaian) : ''} data-status={status} className="space-y-3">
        <div className="flex items-end justify-around gap-2">
          {t.tokoh.map((x) => {
            const info = infoTokoh(x)
            const i = t.ucapan.findIndex((u) => u.tokoh === x)
            const st = i >= 0 ? statusGelembung(i) : 'netral'
            const pita = pitaUntuk(x)
            const terpasang = x in topi ? topi[x] ?? null : null
            return (
              <div key={x} className="flex min-w-0 flex-1 flex-col items-center gap-2">
                {i >= 0 && (
                  <Gelembung
                    teks={teksUcapan(t, x, lang)}
                    status={st}
                    denyut={n}
                    labelStatus={st === 'cocok' ? T.cocok : st === 'tidak' ? T.tidakCocok : T.belumBisa}
                    sorot={sebab?.ucapan === i && !selesaiJejak}
                  />
                )}
                <Tokoh
                  id={x}
                  nama={info.nama}
                  topi={terpasang}
                  warnaBaju={info.warnaBaju}
                  labelAria={bebasAktif ? isi(T.labelTopi, { nama: info.nama, jenis: jenisTopi(lang, terpasang) }) : isi(T.labelTokoh, { nama: info.nama, jenis: jenisTopi(lang, terpasang) })}
                  huruf={{ jujur: T.hurufJujur, pembual: T.hurufPembual }}
                  {...(bebasAktif ? { onKetuk: () => ketukBebas(x) } : {})}
                />
                <span data-pita={pita ? '' : undefined} className={`min-h-6 rounded-full px-2 py-0.5 text-center text-xs font-semibold ${pita ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-100' : ''}`}>
                  {pita ?? ''}
                </span>
              </div>
            )
          })}
        </div>
        <p className="text-center text-xs text-slate-600 dark:text-slate-400">{T.sejenis}</p>

        {andaian && (
          <div className="rounded-lg border border-slate-200 p-2 dark:border-slate-700">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">{teks.judulJejak}</p>
            <ol className="mt-1 space-y-1 text-sm text-slate-800 dark:text-slate-200">
              <li data-langkah="0" className="font-medium">
                {isi(teks.andaikan, { nama: namaTokoh(andaian.tokoh), jenis: jenisTopi(lang, andaian.jujur) })}
              </li>
              {daftar.map((l, k) => (
                <li key={k} data-langkah={k + 1} data-jenis={l.jenis} className={`flex gap-1.5 ${l.jenis === 'runtuh' ? 'font-semibold text-red-800 dark:text-red-300' : ''}`}>
                  <span aria-hidden="true" className="shrink-0 text-slate-500 dark:text-slate-400">
                    {l.jenis === 'runtuh' ? '✗' : '→'}
                  </span>
                  <span>
                    {teksLangkah(l, teks.templat, kata, lang)}
                    {l.jenis !== 'runtuh' && <span className="ml-1 text-xs text-slate-500 dark:text-slate-400">({isi(teks.karena, { nama: namaTokoh(l.pengucap) })})</span>}
                  </span>
                </li>
              ))}
              {pesanAkhir && (
                <li data-langkah-akhir className="flex gap-1.5 font-semibold text-emerald-800 dark:text-emerald-300">
                  <span aria-hidden="true">✓</span>
                  <span>
                    {pesanAkhir} {solusiTeks && (tahap === 1 ? solusiTeks : '')}
                  </span>
                </li>
              )}
            </ol>
          </div>
        )}
        <p className="sr-only" aria-live="polite">
          {ringkas}
        </p>
      </div>
    </PanggungPeraga>
  )
}
