import type { Lang } from '../../../inti/lib/bahasa.js'

/**
 * Bacaan opsional (`lihatJuga`, tidak dinilai, tanpa pelacakan progres).
 * `{lang}` di href diganti bahasa aktif supaya kunci tetap `href` sama di
 * ID dan EN.
 */
export function BacaanOpsional({ judul, teks, tautan, lang }: { readonly judul: string; readonly teks: string; readonly tautan: readonly { readonly href: string; readonly teks: string }[]; readonly lang: Lang }) {
  return (
    <aside data-lihat-juga className="rounded-lg border border-slate-200 px-4 py-3 text-sm dark:border-slate-700">
      <h4 className="font-semibold text-slate-900 dark:text-white">{judul}</h4>
      <p className="mt-1 text-slate-700 dark:text-slate-300">{teks}</p>
      <ul className="mt-2 space-y-1">
        {tautan.map((l) => (
          <li key={l.href}>
            <a href={l.href.replace('{lang}', lang)} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center text-indigo-700 underline underline-offset-2 hover:text-indigo-900 dark:text-indigo-300 dark:hover:text-indigo-100">
              {l.teks}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}
