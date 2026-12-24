import type { Lang } from '../../../inti/lib/bahasa.js'
import { atomDi, type Valuasi } from '../../lib/formula.js'
import { ucapanCocok, type TekaTeki } from '../../lib/pulau.js'
import { infoTokoh } from '../../lib/tokoh.js'
import { Gelembung, type StatusGelembung } from './Gelembung.js'
import { isi, jenisTopi, TEKS_UMUM, teksUcapan, type ParafrasaUcapan } from './teks.js'
import { Tokoh, type Topi } from './Tokoh.js'

/**
 * Baris warga pulau (L-01): gelembung ucapan di atas, tokoh bercaping di
 * bawah. Warna gelembung dihitung mesin (`pulau.ts`), tidak pernah ditulis
 * di konten. Nama dari registri tokoh, ucapan dari `kalimat.ts` (atau
 * parafrasa konten). 2–4 tokoh muat satu baris di 360 px (03 L8).
 */
export interface PapanPulauProps {
  readonly tekaTeki: TekaTeki
  readonly lang: Lang
  readonly topi: Readonly<Record<string, Topi>>
  readonly onKetuk?: (id: string) => void
  /** false = semua gelembung netral (mode soal sebelum diperiksa). */
  readonly periksaLangsung: boolean
  readonly denyut: number
  readonly ucapan?: ParafrasaUcapan
  /** Tokoh yang gelembungnya dipaksa merah (hasil Periksa yang gagal). */
  readonly sorot?: readonly string[]
  /** Tokoh yang ucapannya dibungkam (dicoret, tidak ikut diperiksa). */
  readonly bungkam?: ReadonlySet<string>
  /** Bila ada, gelembung bisa diketuk (mode bungkam #32). */
  readonly onKetukGelembung?: (id: string) => void
  readonly tampilkanSejenis?: boolean
}

export function statusUcapan(tekaTeki: TekaTeki, tokoh: string, topi: Readonly<Record<string, Topi>>): StatusGelembung {
  const u = tekaTeki.ucapan.find((x) => x.tokoh === tokoh)
  if (!u) return 'netral'
  const perlu = [u.tokoh, ...atomDi(u.isi)]
  if (perlu.some((x) => topi[x] === null || topi[x] === undefined)) return 'netral'
  return ucapanCocok(u, topi as Valuasi) ? 'cocok' : 'tidak'
}

/** Siklus ketukan topi: belum → Jujur → Pembual → Jujur → … */
export const topiBerikut = (t: Topi): boolean => (t === null ? true : !t)

export function PapanPulau({ tekaTeki, lang, topi, onKetuk, periksaLangsung, denyut, ucapan, sorot, bungkam, onKetukGelembung, tampilkanSejenis }: PapanPulauProps) {
  const T = TEKS_UMUM[lang]
  return (
    <div data-papan-pulau={tekaTeki.id}>
      <div className="flex items-end justify-around gap-2">
        {tekaTeki.tokoh.map((x) => {
          const info = infoTokoh(x)
          const bicara = tekaTeki.ucapan.some((u) => u.tokoh === x)
          const dibungkam = bungkam?.has(x) ?? false
          const status: StatusGelembung = dibungkam ? 'netral' : sorot?.includes(x) ? 'tidak' : periksaLangsung ? statusUcapan(tekaTeki, x, topi) : 'netral'
          const labelStatus = dibungkam ? T.dibungkam : status === 'cocok' ? T.cocok : status === 'tidak' ? T.tidakCocok : T.belumBisa
          return (
            <div key={x} className="flex min-w-0 flex-1 flex-col items-center gap-3">
              {bicara ? (
                <Gelembung
                  teks={teksUcapan(tekaTeki, x, lang, ucapan)}
                  status={status}
                  denyut={denyut}
                  labelStatus={labelStatus}
                  bungkam={dibungkam}
                  {...(onKetukGelembung ? { onKetuk: () => onKetukGelembung(x), labelKetuk: `${info.nama}: ${teksUcapan(tekaTeki, x, lang, ucapan)} (${labelStatus})` } : {})}
                />
              ) : (
                <div className="rounded-2xl border-2 border-dashed border-slate-300 px-2.5 py-1.5 text-sm italic text-slate-600 dark:border-slate-600 dark:text-slate-400">
                  … {T.diam}
                </div>
              )}
              <Tokoh
                id={x}
                nama={info.nama}
                topi={topi[x] ?? null}
                warnaBaju={info.warnaBaju}
                labelAria={onKetuk ? isi(T.labelTopi, { nama: info.nama, jenis: jenisTopi(lang, topi[x]) }) : isi(T.labelTokoh, { nama: info.nama, jenis: jenisTopi(lang, topi[x]) })}
                huruf={{ jujur: T.hurufJujur, pembual: T.hurufPembual }}
                {...(onKetuk ? { onKetuk: () => onKetuk(x) } : {})}
              />
            </div>
          )
        })}
      </div>
      {tampilkanSejenis && <p className="mt-2 text-center text-xs text-slate-600 dark:text-slate-400">{T.sejenis}</p>}
    </div>
  )
}
