import { useEffect, useMemo, useState } from 'react'
import { HasilTebakan } from '../../../inti/components/HasilTebakan.js'
import { PanggungPeraga } from '../../../inti/components/PanggungPeraga.js'
import { TebakAngka } from '../../../inti/components/TebakAngka.js'
import type { Lang } from '../../../inti/lib/bahasa.js'
import { dan, nilai, type Formula, type Valuasi } from '../../lib/formula.js'
import { syaratUcapan } from '../../lib/pulau.js'
import { ruangPulau } from '../../lib/ruang-dunia.js'
import { cariTekaTeki } from '../../lib/teka-teki/index.js'
import { infoTokoh } from '../../lib/tokoh.js'
import { TOMBOL, TOMBOL_SEKUNDER } from '../bersama/gaya.js'
import { getar } from '../bersama/gerak.js'
import { PapanPulau } from '../bersama/PapanPulau.js'
import { isi, type ParafrasaUcapan } from '../bersama/teks.js'
import type { Topi } from '../bersama/Tokoh.js'
import { TabelDunia, type KolomTabel } from './TabelDunia.js'

/**
 * Peraga #28 "Kalimat Besar" (05 #28, proyek unit): teka-teki Ani–Budi
 * dari #1 (`u1.ani-budi`, panggilan balik) ditulis sebagai satu kalimat.
 *
 *   1. Susun: taruh kartu isi ke slot syarat tiap pengucap ("[X jujur]
 *      sejenis dengan [ucapan X]"). Isi yang salah memantul.
 *   2. Tebak (TebakAngka 0/1/2/4): berapa baris hijau.
 *   3. "Gabungkan dengan dan": tabel 4 baris terisi mesin (syarat Ani,
 *      syarat Budi, kalimat besar). Hanya baris Ani J–Budi P yang hijau;
 *      caping terpasang. Sakelar mode simbol tidak menggerakkan tabel.
 * Kolom dihitung `syaratUcapan` atas teka-teki terdaftar, bukan disalin.
 */
export interface KartuIsi {
  readonly id: string
  readonly teks: string
  readonly simbol: string
}

export interface TeksKalimatBesar {
  readonly label: string
  readonly tebakTanya: string
  readonly umpanBalikTebakan: Readonly<Record<string, string>>
  readonly tepat: string
  readonly meleset: string
  readonly pemicu: string
  readonly keterangan: string
  readonly jujurDi: string
  readonly sejenisDengan: string
  readonly slotKosong: string
  readonly kartu: readonly KartuIsi[]
  readonly bukanUcapan: string
  readonly pilihKartu: string
  readonly gabungkan: string
  readonly kolomSyarat: string
  readonly kolomBesar: string
  readonly labelTabel: string
  readonly modeSimbol: string
  readonly modeKata: string
  readonly kalimatKata: string
  readonly kalimatSimbol: string
  readonly legendaSimbol: string
  readonly teksBenar: string
  readonly teksSalah: string
  readonly aria: string
}

/** Kartu isi yang benar untuk tiap pengucap. */
const KUNCI_SLOT: Readonly<Record<string, string>> = { ani: 'budi-pembual', budi: 'budi-ani-sejenis' }
const JEDA = 80

export function PeragaKalimatBesar({
  teks,
  lang,
  ucapan,
  onDicoba,
}: {
  readonly teks: TeksKalimatBesar
  readonly lang: Lang
  readonly ucapan?: ParafrasaUcapan
  readonly onDicoba?: () => void
}) {
  const t = useMemo(() => cariTekaTeki('u1.ani-budi'), [])
  const ruang = useMemo(() => ruangPulau(t.tokoh), [t])
  const dunia = ruang.semua()
  const syarat = useMemo(() => t.ucapan.map((u) => ({ tokoh: u.tokoh, f: syaratUcapan(u) })), [t])
  const besar: Formula = useMemo(() => syarat.map((s) => s.f).reduce((a, b) => dan(a, b)), [syarat])
  // Urutan tetap saat render pertama (sama di server dan browser, supaya
  // hidrasi Astro tidak gagal), baru diacak sesudah terpasang.
  const [urut, setUrut] = useState(() => [...teks.kartu.keys()])
  useEffect(() => setUrut((u) => [...u].sort(() => Math.random() - 0.5)), [])
  const [dipilih, setDipilih] = useState<string | null>(null)
  const [slot, setSlot] = useState<Readonly<Record<string, string>>>({})
  const [pesan, setPesan] = useState<string | null>(null)
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [digabung, setDigabung] = useState(false)
  const [selesai, setSelesai] = useState(false)
  const [simbol, setSimbol] = useState(false)

  const penuh = t.tokoh.every((x) => slot[x])
  const hijau = (v: Valuasi) => nilai(besar, v)

  const taruh = (tokoh: string, el: HTMLElement) => {
    if (!dipilih || slot[tokoh]) return
    if (KUNCI_SLOT[tokoh] !== dipilih) {
      setPesan(isi(teks.bukanUcapan, { nama: infoTokoh(tokoh).nama }))
      getar(el)
      setDipilih(null)
      return
    }
    setSlot((s) => ({ ...s, [tokoh]: dipilih }))
    setDipilih(null)
    setPesan(null)
  }

  useEffect(() => {
    if (!digabung) return
    const id = window.setTimeout(() => setSelesai(true), dunia.length * JEDA * 3 + 300)
    return () => window.clearTimeout(id)
  }, [digabung, dunia.length])
  useEffect(() => {
    if (selesai) onDicoba?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- sekali
  }, [selesai])

  const kartuTeks = (id: string) => teks.kartu.find((k) => k.id === id)
  const nama = (x: string) => infoTokoh(x).nama
  const jumlahHijau = dunia.filter(hijau).length
  const topi: Record<string, Topi> = {}
  if (selesai) {
    const v = dunia.find(hijau)
    if (v) for (const x of t.tokoh) topi[x] = v[x] ?? null
  }

  const kolom: KolomTabel[] = digabung
    ? [
        ...syarat.map((s) => ({
          id: `syarat-${s.tokoh}`,
          judul: isi(teks.kolomSyarat, { nama: nama(s.tokoh) }),
          labelJudul: isi(teks.kolomSyarat, { nama: nama(s.tokoh) }),
          sel: (v: Valuasi) => ({ ya: nilai(s.f, v) }),
          terisi: true,
          labelYa: teks.teksBenar,
          labelTidak: teks.teksSalah,
        })),
        { id: 'besar', judul: teks.kolomBesar, labelJudul: teks.kolomBesar, sel: (v: Valuasi) => ({ ya: hijau(v) }), terisi: true, labelYa: teks.teksBenar, labelTidak: teks.teksSalah, tebal: true },
      ]
    : []

  const fase = !penuh ? 'susun' : !digabung ? 'tebak' : selesai ? 'selesai' : 'tabel'

  return (
    <PanggungPeraga
      label={teks.label}
      pemicu={teks.pemicu}
      tebakan={
        penuh ? (
          <div data-tebak-angka-wadah>
            <p className="mb-2 text-sm text-slate-800 dark:text-slate-200">{teks.tebakTanya}</p>
            <TebakAngka opsi={[0, 1, 2, 4]} nilai={tebakan} onPilih={setTebakan} lang={lang} />
          </div>
        ) : undefined
      }
      kontrol={
        penuh ? (
          <div className="flex flex-wrap gap-2">
            {!digabung && (
              <button type="button" data-aksi="gabungkan" disabled={tebakan === null} onClick={() => setDigabung(true)} className={TOMBOL}>
                {teks.gabungkan}
              </button>
            )}
            {selesai && (
              <button type="button" data-aksi="mode-simbol" aria-pressed={simbol} onClick={() => setSimbol((s) => !s)} className={TOMBOL_SEKUNDER}>
                {simbol ? teks.modeKata : teks.modeSimbol}
              </button>
            )}
          </div>
        ) : undefined
      }
      hasil={
        <>
          <p className="sr-only" aria-live="polite" data-aria-ringkas>
            {selesai ? teks.aria : ''}
          </p>
          {selesai && tebakan !== null && (
            <HasilTebakan tepat={tebakan === jumlahHijau} judul={tebakan === jumlahHijau ? teks.tepat : teks.meleset}>
              {teks.umpanBalikTebakan[String(tebakan)] ?? ''}
            </HasilTebakan>
          )}
        </>
      }
    >
      <div data-peraga="kalimat-besar" data-fase={fase} className="space-y-3">
        <PapanPulau tekaTeki={t} lang={lang} topi={topi} periksaLangsung={selesai} denyut={selesai ? 1 : 0} {...(ucapan ? { ucapan } : {})} />
        <p className="text-xs text-slate-600 dark:text-slate-400">{teks.keterangan}</p>
        <div className="space-y-2">
          {t.tokoh.map((x) => {
            const isiSlot = slot[x]
            return (
              <div key={x} className="flex flex-wrap items-center gap-1.5 text-sm">
                <span className="inline-flex min-h-11 items-center rounded-lg border-2 border-slate-400 bg-slate-100 px-2.5 font-semibold text-slate-800 dark:border-slate-500 dark:bg-slate-800 dark:text-slate-100">
                  {isi(teks.jujurDi, { nama: nama(x) })}
                </span>
                <span className="font-semibold text-indigo-800 dark:text-indigo-200">{teks.sejenisDengan}</span>
                <button
                  type="button"
                  data-slot={x}
                  data-terisi={isiSlot ? 'ya' : 'tidak'}
                  disabled={!!isiSlot || !dipilih}
                  onClick={(e) => taruh(x, e.currentTarget)}
                  className={`inline-flex min-h-11 min-w-32 items-center justify-center rounded-lg border-2 px-2.5 ${
                    isiSlot
                      ? 'border-emerald-600 bg-emerald-50 font-semibold text-emerald-900 dark:border-emerald-400 dark:bg-emerald-900/30 dark:text-emerald-100'
                      : 'border-dashed border-indigo-400 text-slate-500 enabled:hover:bg-indigo-50 dark:text-slate-400 dark:enabled:hover:bg-indigo-950'
                  }`}
                >
                  {isiSlot ? kartuTeks(isiSlot)?.teks : teks.slotKosong}
                </button>
              </div>
            )
          })}
        </div>
        {!penuh && (
          <div className="space-y-1">
            <p className="text-xs text-slate-600 dark:text-slate-400">{teks.pilihKartu}</p>
            <div className="flex flex-wrap gap-1.5">
              {urut
                .map((i) => teks.kartu[i] as KartuIsi)
                .filter((k) => !Object.values(slot).includes(k.id))
                .map((k) => (
                  <button
                    key={k.id}
                    type="button"
                    data-kartu-isi={k.id}
                    aria-pressed={dipilih === k.id}
                    onClick={() => {
                      setDipilih(k.id)
                      setPesan(null)
                    }}
                    className={`inline-flex min-h-11 items-center rounded-lg border-2 px-3 text-sm font-medium transition active:scale-95 motion-reduce:transition-none ${
                      dipilih === k.id
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-900 dark:bg-indigo-950 dark:text-indigo-100'
                        : 'border-slate-300 bg-white text-slate-800 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100'
                    }`}
                  >
                    {k.teks}
                  </button>
                ))}
            </div>
            {pesan && (
              <p role="alert" data-pesan-slot className="text-sm text-amber-800 dark:text-amber-200">
                {pesan}
              </p>
            )}
          </div>
        )}
        {digabung && (
          <>
            <p data-kalimat-besar data-mode={simbol ? 'simbol' : 'kata'} className={`rounded-lg bg-slate-800 px-3 py-2 text-center text-white dark:bg-slate-200 dark:text-slate-900 ${simbol ? 'font-mono text-base' : 'text-sm'}`}>
              {simbol ? teks.kalimatSimbol : teks.kalimatKata}
            </p>
            {simbol && <p className="text-center text-xs text-slate-600 dark:text-slate-400">{teks.legendaSimbol}</p>}
            <TabelDunia
              dunia={dunia}
              atom={t.tokoh}
              lang={lang}
              kolom={kolom}
              kunci={ruang.kunci}
              label={teks.labelTabel}
              jeda={JEDA}
              lebarKolom={3.25}
              keadaanBaris={(v) => (selesai ? (hijau(v) ? 'sorot' : 'redup') : 'biasa')}
              dataBaris={(v) => (selesai ? { 'data-hijau': hijau(v) ? 'ya' : 'tidak' } : {})}
            />
          </>
        )}
      </div>
    </PanggungPeraga>
  )
}
