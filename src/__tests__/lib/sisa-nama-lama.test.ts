import { readFileSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * Situs ini disalin dari kerangka belajar-fisika (yang disalin dari
 * belajar-matematika). Kunci localStorage,
 * URL, dan nama situs tersebar di banyak berkas; satu yang terlewat membuat
 * progres membaca kunci yang salah. Tes ini menggantikan grep manual.
 */
const AKAR = path.resolve(__dirname, '../../..')
const POLA = /belajar-matematika|Belajar Matematika|kom\.C\d|kombinatorika|belajar-fisika|Belajar Fisika|opt\.O\d|optika|Learn Physics/i

function berkas(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = path.join(dir, n)
    // src/inti dan src/logika adalah salinan 1:1 dari riset-prototype; inti
    // dipakai bersama keluarga situs dan konten logika sengaja menautkan
    // lesson situs saudara (mis. aturan perkalian di belajar-matematika).
    if (statSync(p).isDirectory()) return ['__tests__', 'inti', 'logika'].includes(n) ? [] : berkas(p)
    return /\.(ts|tsx|astro|mjs|mdx|css)$/.test(n) ? [p] : []
  })
}

describe('sisa nama situs lama', () => {
  it('tidak ada di src, public/manifest.json, astro.config.mjs, maupun package.json', () => {
    const daftar = [...berkas(path.join(AKAR, 'src')), ...['public/manifest.json', 'public/robots.txt', 'astro.config.mjs', 'package.json', '.github/workflows/ci.yml'].map((p) => path.join(AKAR, p))]
    const temuan = daftar.filter((p) => POLA.test(readFileSync(p, 'utf8'))).map((p) => path.relative(AKAR, p))
    expect(temuan).toEqual([])
  })
})
